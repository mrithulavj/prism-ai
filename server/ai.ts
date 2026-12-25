import { GoogleGenAI, type Part } from "@google/genai";

// Tried in order. A model that is busy, out of quota or retired is skipped.
const GEMINI_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
];
const ROUNDS = 2;
const RETRY_DELAY_MS = 4000;
const TIMEOUT_MS = 120_000;
// Vercel stops the function at 300s, so give up with a clear message before that.
const BUDGET_MS = 280_000;
const MIN_ATTEMPT_MS = 10_000;

export class AiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function parseJson<T>(text: string | null | undefined, required: string[]): T {
  const start = text?.indexOf("{") ?? -1;
  if (start === -1) throw new Error("The model did not return JSON.");
  const data = JSON.parse(text!.slice(start, text!.lastIndexOf("}") + 1));
  // The dashboards crash on a missing section, so treat that as a failed reply.
  const missing = required.filter(key => data[key] == null);
  if (missing.length) throw new Error(`The reply is missing: ${missing.join(", ")}`);
  return data as T;
}

async function askOpenRouter<T>(prompt: string, required: string[], timeout: number, imageUrl?: string): Promise<T> {
  const content = imageUrl
    ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: imageUrl } }]
    : prompt;
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "openrouter/free", messages: [{ role: "user", content }] }),
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) throw Object.assign(new Error(await res.text()), { status: res.status });
  const data = await res.json();
  return parseJson<T>(data.choices?.[0]?.message?.content, required);
}

/** Sends a prompt (and optional screenshot) and returns the parsed JSON reply. */
export async function generateJson<T>(prompt: string, required: string[], imageData?: string): Promise<T> {
  const GEMINI_KEY = process.env.GEMINI_API_KEY;
  const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY;
  if (!GEMINI_KEY && !OPENROUTER_KEY) {
    throw new AiError("No API key is configured on the server.", 500);
  }
  const deadline = Date.now() + BUDGET_MS;
  // Leave time for the backup provider when there is one.
  const geminiDeadline = deadline - (OPENROUTER_KEY ? 90_000 : 0);

  const mimeType = imageData?.match(/^data:([^;]+);/)?.[1] ?? "image/jpeg";
  const base64 = imageData?.split(",").pop();
  const parts: Part[] = [{ text: prompt }];
  if (base64) parts.push({ inlineData: { mimeType, data: base64 } });

  let lastError: any;

  if (GEMINI_KEY) {
    const ai = new GoogleGenAI({ apiKey: GEMINI_KEY });
    const models = new Set(GEMINI_MODELS);

    for (let round = 0; round < ROUNDS && models.size > 0; round++) {
      if (round > 0) await sleep(RETRY_DELAY_MS);
      for (const model of models) {
        const timeout = Math.min(TIMEOUT_MS, geminiDeadline - Date.now());
        if (timeout < MIN_ATTEMPT_MS) break;
        try {
          const response = await ai.models.generateContent({
            model,
            contents: { parts },
            config: { responseMimeType: "application/json", httpOptions: { timeout } },
          });
          return parseJson<T>(response.text, required);
        } catch (error: any) {
          console.warn(`${model} failed:`, error);
          lastError = error;
          // A bad key or bad request fails the same way on every model.
          if ([400, 401, 403].includes(error?.status)) {
            models.clear();
            break;
          }
          // Don't retry a model that doesn't exist.
          if (error?.status === 404) models.delete(model);
        }
      }
    }
  }

  if (OPENROUTER_KEY) {
    try {
      const url = base64 ? `data:${mimeType};base64,${base64}` : undefined;
      return await askOpenRouter<T>(prompt, required, Math.min(TIMEOUT_MS, deadline - Date.now()), url);
    } catch (error) {
      console.warn("OpenRouter fallback failed:", error);
      lastError = error;
    }
  }

  if (lastError?.status === 429) {
    throw new AiError("The free usage limit is used up for now. Wait a while and try again.", 429);
  }
  if ([400, 401, 403].includes(lastError?.status)) {
    throw new AiError("The AI provider rejected the request. The site's API key may be invalid.", 502);
  }
  throw new AiError("The AI service is busy or unavailable. Please try again in a few minutes.", 503);
}
