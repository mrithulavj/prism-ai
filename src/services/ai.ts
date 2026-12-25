import { GoogleGenAI, type Part } from "@google/genai";

const GEMINI_KEY = process.env.GEMINI_API_KEY;
const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY;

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

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function parseJson<T>(text: string | null | undefined): T {
  const start = text?.indexOf("{") ?? -1;
  if (start === -1) throw new Error("The model did not return JSON.");
  return JSON.parse(text!.slice(start, text!.lastIndexOf("}") + 1)) as T;
}

async function askOpenRouter<T>(prompt: string, imageUrl?: string): Promise<T> {
  const content = imageUrl
    ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: imageUrl } }]
    : prompt;
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${OPENROUTER_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "openrouter/free", messages: [{ role: "user", content }] }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw Object.assign(new Error(await res.text()), { status: res.status });
  const data = await res.json();
  return parseJson<T>(data.choices?.[0]?.message?.content);
}

/** Sends a prompt (and optional screenshot) and returns the parsed JSON reply. */
export async function generateJson<T>(prompt: string, imageData?: string): Promise<T> {
  if (!GEMINI_KEY && !OPENROUTER_KEY) {
    throw new Error("No API key configured. Add GEMINI_API_KEY to .env.local and restart.");
  }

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
        try {
          const response = await ai.models.generateContent({
            model,
            contents: { parts },
            config: { responseMimeType: "application/json", httpOptions: { timeout: TIMEOUT_MS } },
          });
          return parseJson<T>(response.text);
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
      return await askOpenRouter<T>(prompt, url);
    } catch (error) {
      console.warn("OpenRouter fallback failed:", error);
      lastError = error;
    }
  }

  if (lastError?.status === 429) {
    throw new Error("The free usage limit is used up for now. Wait a while and try again.");
  }
  if ([400, 401, 403].includes(lastError?.status)) {
    throw new Error("The API rejected the request. Check that your API key is valid.");
  }
  throw new Error("The AI service is busy or unavailable. Please try again in a few minutes.");
}
