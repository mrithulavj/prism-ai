import { GoogleGenAI } from "@google/genai";
import { SeoContext, SeoAuditData } from "../types";

const API_KEY = process.env.GEMINI_API_KEY;

export async function runSeoAudit(context: SeoContext): Promise<SeoAuditData> {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Please add it in the Secrets panel.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const prompt = `
  You are a senior SEO strategist and AI Engine Optimization (AI EO) expert.
  Analyze the product described below and return ONLY a raw
  JSON object. No markdown, no backticks, no explanation.
  Just the JSON. Any extra text will break the parser.

  PRODUCT CONTEXT:
  Name: ${context.productName}
  URL: ${context.url}
  Target Keywords: ${context.keywords.join(", ")}
  Competitors: ${context.competitors.join(", ")}
  Search Intent: ${context.intent}
  Optimize For: ${context.optimizeFor}
  Description: ${context.description}

  INSTRUCTIONS:
  1. Act as a senior SEO strategist and AI Engine Optimization (AI EO) expert.
  2. Perform a comprehensive analysis of the provided context.
  3. Return a strict JSON structure containing:
     - overallScore: (0-100)
     - summary: 2-3 sentence executive summary.
     - scores: { overall: number, aiEo: number, keywordCoverage: number, onPageHealth: number, schemaCompleteness: number }
     - keywordAnalysis: array of { keyword, presence: 'found'|'missing'|'weak', density: number, variants: string[], intentMatch: number, recommendation: string }
     - aiEoSignals: array of { label, status: 'pass'|'fail', fix: string }
     - issues: array of AuditIssue objects (category: 'keyword'|'on-page'|'ai-eo'|'schema', severity: 'critical'|'major'|'minor'|'suggestion', title, description, impact, wcag: null, heuristic: null, recommendation, codeExample, effort: 'low'|'medium'|'high', vibePromptContext)
     - strengths: array of strings
     - quickWins: array of strings
     - priorityMatrix: { doFirst: [ids], schedule: [ids], delegate: [ids], defer: [ids] }
     - competitorGaps: array of strings

  AI EO (AI Engine Optimization) focuses on making content quotable and citable by AI models (ChatGPT, Perplexity, Google AI Overviews).
  Check for:
  - Definitional clarity (defining brand/product clearly near the top)
  - Entity disambiguation
  - Direct answer patterns ("X is...")
  - FAQ schema (FAQPage JSON-LD)
  - Quotable statistics and sourced claims
  - Topical authority breadth
  - Author/brand trust signals (E-E-A-T)

  Return this exact JSON structure:
  {
    "id": "unique-id",
    "type": "seo",
    "timestamp": 123456789,
    "productName": "...",
    "overallScore": 85,
    "summary": "...",
    "scores": { "overall": 85, "aiEo": 70, "keywordCoverage": 60, "onPageHealth": 90, "schemaCompleteness": 50 },
    "keywordAnalysis": [...],
    "aiEoSignals": [...],
    "issues": [...],
    "strengths": [...],
    "quickWins": [...],
    "priorityMatrix": { "doFirst": [], "schedule": [], "delegate": [], "defer": [] },
    "competitorGaps": [...],
    "context": { ... }
  }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const text = response.text;
    const cleanedText = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleanedText) as SeoAuditData;
    
    // Ensure IDs and timestamps are set correctly
    result.id = Math.random().toString(36).substring(2, 11);
    result.timestamp = Date.now();
    result.context = context;
    result.type = 'seo';

    return result;
  } catch (error) {
    console.error("Gemini SEO Audit Error:", error);
    throw new Error("Failed to generate SEO audit. Please try again.");
  }
}
