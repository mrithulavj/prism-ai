import { GoogleGenAI } from "@google/genai";
import { AuditContext, AuditData } from "../types";

const API_KEY = process.env.GEMINI_API_KEY;

export async function runAudit(context: AuditContext): Promise<AuditData> {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
  You are a senior UX researcher and accessibility auditor.
  Analyze the product described below and return ONLY a raw
  JSON object. No markdown, no backticks, no explanation.
  Just the JSON. Any extra text will break the parser.

  PRODUCT CONTEXT:
  Name/URL: ${context.productName}
  What it does: ${context.description}
  Primary audience: ${context.audience.join(", ")}
  Main user goal: ${context.goals.join(", ")}
  Platform: ${context.platform}
  Biggest concern: ${context.concerns.join(", ")}
  Focus area: ${context.focusArea || "General audit"}
  Full description: ${context.fullDescription}

  Tailor every single issue and recommendation specifically
  to the audience, goals, and platform above.
  Generic advice is useless. Be ruthlessly specific.

  Return this exact JSON structure:
  {
    "overallScore": <0-100>,
    "summary": "<2-3 sentence executive summary>",
    "scores": {
      "heuristics": <0-100>,
      "accessibility": <0-100>,
      "visual": <0-100>,
      "interaction": <0-100>,
      "mobile": <0-100>,
      "content": <0-100>
    },
    "issues": [
      {
        "id": "issue_01",
        "category": "<heuristics|accessibility|visual|interaction|mobile|content>",
        "severity": "<critical|major|minor|suggestion>",
        "title": "<short title>",
        "description": "<detailed explanation>",
        "impact": "<who is affected and how>",
        "wcag": "<WCAG criterion or null>",
        "heuristic": "<Nielsen heuristic or null>",
        "recommendation": "<specific actionable fix>",
        "codeExample": "<HTML/CSS snippet or null>",
        "effort": "<low|medium|high>",
        "vibePromptContext": "<2-3 sentences describing the exact change needed so an AI coding assistant can implement it — include component names, CSS properties, ARIA attributes etc.>"
      }
    ],
    "strengths": ["<strength 1>", "<strength 2>"],
    "quickWins": ["<quick win 1>", "<quick win 2>", "<quick win 3>"],
    "priorityMatrix": {
      "doFirst": ["<issue_id>"],
      "schedule": ["<issue_id>"],
      "delegate": ["<issue_id>"],
      "defer": ["<issue_id>"]
    }
  }

  Generate 10-15 issues minimum across at least 4 categories.
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (context.imageData) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: context.imageData.split(',')[1] || context.imageData // Handle data URL or raw base64
      }
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: { parts },
  });

  const raw = response.text || "";
  const cleaned = raw.replace(/```json|```/g, "").trim();
  
  try {
    const data = JSON.parse(cleaned);
    return {
      ...data,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      context
    };
  } catch (e) {
    console.error("Failed to parse Gemini response:", raw);
    throw new Error("Failed to generate a valid audit report. Please try again.");
  }
}
