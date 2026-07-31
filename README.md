# Prism 💎 — AI Product UX, SEO & GEO Optimization Engine

**Prism** is a production-grade AI product optimization platform powered by Google Gemini. It analyzes web applications, landing pages, and digital products to deliver actionable UX/UI audits, SEO & GEO (Generative Engine Optimization) insights, conversion-driven copywriting rewrites, and E-E-A-T trust signal enhancements in seconds.

---

## ✨ Features

### 🎨 1. UX & Accessibility Audits
- **Heuristic Evaluation**: Detailed analysis across visual hierarchy, feedback loops, mobile responsiveness, navigation clarity, and accessibility.
- **Prioritized Action Matrix**: Categorized into *Do First (Critical)*, *Schedule (Major)*, *Delegate (Minor)*, and *Defer*.
- **Copyable AI Fix Prompts**: Generate ready-to-use prompts for direct implementation in your codebase.

### 🔍 2. SEO & GEO (Generative Engine Optimization)
- **AI Search & LLM Indexing**: Optimize content for citation in AI Search Overviews (Perplexity, ChatGPT, Gemini, Copilot).
- **Prompt Coverage Analysis**: Analyze how well your product answers common user search queries.
- **Entity Gap Identification**: Pinpoint missing structural concepts required for search engine trust.
- **FAQ & JSON-LD Schema Generator**: Generate structured data snippets to boost search visibility.

### ⚡ 3. Advanced Product Optimization Engine
- **Full-Page Copywriting Rewrites**: Rebuild entire landing page copies with high-impact headline structures (H1, H2) and emotional triggers.
- **Conversion CTA Optimization**: High-intent CTA replacements built on psychological decision triggers.
- **E-E-A-T Integrity Score**: Enhance Experience, Expertise, Authoritativeness, and Trustworthiness metrics.
- **Master Implementation Prompts**: One-click copying of structured prompts for fast team execution.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`)
- **AI Engine**: Google Gemini API (`@google/genai` SDK with `gemini-3.5-flash`)
- **Icons**: Lucide React
- **Build System**: Vite, TSX

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **bun**
- **Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/prism.git
   cd prism
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or copy from `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 📦 Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the development server on port 3000 |
| `npm run build` | Builds the app for production with Vite |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type checking |

---

## 📁 Project Structure

```
prism/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── IntakeForm.tsx           # Multi-step conversational intake
│   │   ├── AuditDashboard.tsx       # UX audit visualizer & action matrix
│   │   ├── SeoDashboard.tsx         # SEO & AI search dashboard
│   │   ├── OptimizationDashboard.tsx# Advanced optimization & copywriting suite
│   │   ├── IssueCard.tsx            # Expandable issue & fix card
│   │   └── LoadingScreen.tsx        # Animated loading state
│   ├── services/           # Gemini API integrations
│   │   ├── geminiService.ts         # UX audit engine
│   │   ├── seoService.ts            # SEO analysis engine
│   │   └── optimizationService.ts   # Deep product rewrite engine
│   ├── types.ts            # TypeScript interfaces & definitions
│   ├── App.tsx             # Root application flow & view state
│   ├── main.tsx            # Entry point
│   └── index.css           # Global Tailwind CSS styles
├── metadata.json           # Platform app configuration
├── index.html              # Main HTML entry
├── package.json            # Dependencies & build scripts
└── vite.config.ts          # Vite configuration
```

---

## 📄 License

MIT License. Free to use and modify for personal and commercial projects.
