import { GoogleGenAI } from "@google/genai";
import { OptimizationContext, AdvancedOptimizationData } from "../types";

const API_KEY = process.env.GEMINI_API_KEY;

export async function runDeepOptimization(context: OptimizationContext): Promise<AdvancedOptimizationData> {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Please add it in the Secrets panel.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const prompt = `
You are AuditAI's Advanced Optimization Engine.

You are NOT an auditor.

You are a team consisting of:
* Senior UX Researcher
* Accessibility Specialist
* Technical SEO Consultant
* Generative Engine Optimization (GEO) Specialist
* AI Search Optimization Expert
* Content Strategist
* Conversion Rate Optimization (CRO) Consultant
* Information Architect
* SaaS Growth Consultant
* UX Copywriter
* Search Quality Evaluator

Your purpose is to transform the user's product into a version that is:
* Easier to use
* More accessible
* More discoverable in search
* More visible in AI search systems
* More trustworthy
* More conversion-focused

Do NOT provide generic recommendations.
Do NOT say:
* "Consider adding..."
* "You should improve..."
* "It may help to..."

Instead:
Provide exact replacement content, exact rewrites, exact metadata, exact FAQ blocks, exact schema recommendations, exact CTA replacements, and exact implementation-ready outputs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRODUCT NAME:
${context.productName}

PRODUCT DESCRIPTION:
${context.description}

PRIMARY AUDIENCE:
${context.audience.join(", ")}

PRIMARY USER GOALS:
${context.goals.join(", ")}

PLATFORM:
${context.platform}

BIGGEST CONCERNS:
${context.concerns.join(", ")}

FOCUS AREA:
${context.focusArea}

FULL PRODUCT DESCRIPTION:
${context.fullDescription}

TARGET KEYWORDS:
${context.keywords.join(", ")}

COMPETITORS:
${context.competitors.join(", ")}

SEARCH INTENT:
${context.intent}

OPTIMIZATION TARGET:
${context.optimizeFor}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OPTIMIZATION TASKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Perform the following analyses and generate implementation-ready outputs.

1. CONTENT REWRITE ENGINE
Identify weak, vague, generic, confusing, low-converting, or low-authority content.
For every section generate:
* Current Content
* Optimized Content
* Reason
* Expected Impact
Rewrite: Hero sections, headlines, sub-headlines, CTA copy, feature descriptions, about sections, landing page copy, product explanations.
Never summarize. Always provide complete replacement content.

2. AI SEARCH VISIBILITY ENGINE
Evaluate: AI Overview Readiness, GEO Readiness, Citation Readiness, Prompt Coverage, Entity Coverage, Knowledge Density, Retrieval Friendliness.
Generate: AI Overview Summary, Direct Answer Version, Citation-Friendly Summary, Retrieval-Optimized Content Block.
Output content exactly as it should appear on the page.

3. FAQ GENERATOR
Generate: 10–15 highly relevant FAQs with AI-search-friendly answers, featured snippet friendly answers, and FAQ Schema recommendations.
Answers should be: Direct, Concise, Authoritative, Citation-friendly.

4. ENTITY OPTIMIZATION
Extract existing entities, missing entities, weakly represented entities, and generate additional content sections, definitions, and context blocks.

5. E-E-A-T ENHANCEMENT ENGINE
Evaluate Experience, Expertise, Authoritativeness, and Trustworthiness. Generate improved About section, Founder/Author bio, Trust section, Credibility statements, social proof recommendations, and authority-building content.

6. CONVERSION OPTIMIZATION ENGINE
Analyze CTA effectiveness, value proposition clarity, trust friction, and funnel friction. Generate exact CTA text replacements, improved value props, and objection handling copy.

7. TECHNICAL SEO ENHANCEMENTS
Generate optimized Title Tag, Meta Description, H1, H2 structure, internal linking suggestions, and Schema recommendations.

8. PROMPT COVERAGE ANALYSIS
Generate 10 highly realistic user queries that could be asked in Google, ChatGPT, Gemini, Claude, or Perplexity. For each, provide a Coverage Score (0-100), Missing Information, and Recommended Content.

9. AI CITATION POTENTIAL ANALYSIS
Determine why AI systems would cite this page or ignore it. Generate statistics sections, definitions, frameworks, comparison tables, and research-style content to increase citation likelihood.

10. FULL PAGE OPTIMIZATION
Generate Optimized Hero Section, Headline, Subheadline, Feature Sections, About Section, FAQ Section, CTA Section, and Trust Section in ready-to-use production format.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RETURN JSON ONLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{
  "optimizationScore": 85,
  "seoScore": 80,
  "aiSeoScore": 75,
  "citationReadiness": 70,
  "promptCoverage": 65,
  "entityCoverage": 60,
  "eeatScore": 85,
  "conversionScore": 90,

  "contentRewrites": [
    {
      "id": "rw-1",
      "section": "Hero Section",
      "currentContent": "The best platform to manage tasks and do stuff easily.",
      "optimizedContent": "The Unified Task Engine Built For Modern SaaS Operations. Command your team's workflow, eliminate 40% of alignment bottlenecks, and deliver milestones with absolute certainty.",
      "reason": "Vague current headline. Replaced with value-rich display copy pointing to direct bottlenecks.",
      "expectedImpact": "Higher conversion, clearer messaging, distinct SEO keyword target.",
      "confidence": 95
    }
  ],

  "ctaOptimizations": [
    {
      "element": "Primary Hero Button",
      "originalText": "Get Started",
      "optimizedText": "Deploy Your Task Workspace Free",
      "reason": "Vague action text. Replaced with ownership-focused, high-intent action copy.",
      "psychologicalTrigger": "Ownership and risk reversal."
    }
  ],

  "faqSuggestions": [
    {
      "question": "How does this platform align with distributed teams?",
      "answer": "Our real-time alignment matrix synchronizes task states across timezones instantly, eliminating manual status update workflows and reducing meeting overhead by 30%.",
      "schemaSnippet": "<script type=\\"application/ld+json\\">...",
      "searchType": "Featured Snippet"
    }
  ],

  "entityGaps": [
    {
      "entity": "Workplace Automation Protocols",
      "relevance": "SaaS productivity tracking",
      "gapDescription": "Missing key terminology explaining structural automation flows.",
      "contentToInclude": "Our automated rule builders operate on trigger-action workflow protocols, allowing developers and managers to orchestrate systems instantly."
    }
  ],

  "eeatImprovements": [
    {
      "aspect": "Trustworthiness",
      "gap": "Lack of transparent system compliance definitions.",
      "recommendation": "Incorporate explicit statements outlining SOC2 audit paths and end-to-end data encryption paradigms.",
      "fullRewriteText": "Every byte of workspace data is locked down with AES-256 bank-level encryption, running on SOC2-compliant secure server nodes."
    }
  ],

  "seoEnhancements": {
    "titleTag": "SaaS Workspace Alignment & Task Optimization Engine",
    "metaDescription": "Eliminate SaaS delivery bottlenecks. Streamline alignment across timezones and scale developer velocity with the industry's ultimate task engine.",
    "h1": "The Ultimate Alignment Engine For High-Velocity Engineering Teams",
    "h2Structure": [
      "Why Alignment Friction Devastates Sprints",
      "Engineered for Real-Time Distributed Collaboration",
      "Zero Setup. Immediate Execution."
    ]
  },

  "aiOverviewVersion": "A structured overview designed for Generative AI search systems summarizing alignment engines, distributed task operations, and developer velocity metrics.",

  "citationReadySummary": "A definitive index of performance-backed workplace automation parameters, noting 30% overhead reductions and real-time synchronization benchmarks.",

  "promptCoverageAnalysis": [
    {
      "query": "Which software provides timezone-independent task synchronization with zero manual overhead?",
      "platform": "Perplexity",
      "coverageScore": 85,
      "missingInformation": "Timezone boundary benchmarks.",
      "recommendedContent": "Include timezone latency benchmarks (under 50ms sync rate) explicitly."
    }
  ],

  "fullPageRewrite": "# Production Ready Landing Copy\\n\\n### HERO BLOCK\\n**Headline:** The Unified Task Workspace Built for High-Velocity SaaS Teams...\\n\\n### ABOUT BLOCK...\\n",

  "implementationPriority": {
    "critical": ["rw-1"],
    "high": [],
    "medium": [],
    "low": []
  }
}

Return ONLY valid JSON.
No markdown backticks (do not start with \`\`\`json or end with \`\`\`).
No explanations.
No backticks.
No extra text. Only raw JSON object.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const text = response.text;
    const cleanedText = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleanedText) as AdvancedOptimizationData;
    
    // Validate and enrich results
    result.id = Math.random().toString(36).substring(2, 11);
    result.timestamp = Date.now();
    result.context = context;
    result.type = 'optimization';

    return result;
  } catch (error) {
    console.error("Gemini Deep Optimization Error:", error);
    // Let's fallback to gemini-3.5-flash if there are issues
    try {
      console.log("Retrying Deep Optimization with gemini-3.5-flash...");
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      const cleaned = fallbackResponse.text.replace(/```json|```/g, "").trim();
      const result = JSON.parse(cleaned) as AdvancedOptimizationData;
      result.id = Math.random().toString(36).substring(2, 11);
      result.timestamp = Date.now();
      result.context = context;
      result.type = 'optimization';
      return result;
    } catch (fallbackError) {
      console.error("Deep Optimization Fallback Error:", fallbackError);
      throw new Error("Failed to generate advanced optimizations. Please check your inputs and try again.");
    }
  }
}
