import type { IncomingMessage, ServerResponse } from "node:http";
import { AiError } from "../server/ai.js";
import { runAudit } from "../server/geminiService.js";
import { runSeoAudit } from "../server/seoService.js";
import { runDeepOptimization } from "../server/optimizationService.js";

const RUNNERS: Record<string, (context: any) => Promise<unknown>> = {
  ux: runAudit,
  seo: runSeoAudit,
  optimization: runDeepOptimization,
};

const MAX_BODY_BYTES = 4_500_000;
const MAX_TEXT_CHARS = 20_000;

// Best effort only: each server instance counts separately.
const LIMIT = 5;
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(time => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

function reply(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

/** Vercel parses the body for us; the Vite dev server does not. */
async function readBody(req: IncomingMessage & { body?: unknown }): Promise<any> {
  if (req.body !== undefined) return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error("Body too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString());
}

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  if (req.method !== "POST") return reply(res, 405, { error: "Use POST." });

  const ip = String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress).split(",")[0];
  if (tooMany(ip)) return reply(res, 429, { error: "Too many requests. Wait a minute and try again." });

  let type: string, context: any;
  try {
    ({ type, context } = await readBody(req));
    const { imageData, ...text } = context;
    if (!Object.hasOwn(RUNNERS, type) || JSON.stringify(text).length > MAX_TEXT_CHARS) throw new Error();
    if (imageData !== undefined && typeof imageData !== "string") throw new Error();
  } catch {
    return reply(res, 400, { error: "That request was invalid or too long." });
  }

  try {
    reply(res, 200, await RUNNERS[type](context));
  } catch (error) {
    console.error(error);
    if (error instanceof AiError) return reply(res, error.status, { error: error.message });
    reply(res, 500, { error: "Something went wrong on the server." });
  }
}
