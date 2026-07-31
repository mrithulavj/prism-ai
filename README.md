# Prism 💎

**AI-powered product optimization platform that unifies UX, accessibility, SEO, and conversion analysis into actionable, prioritized recommendations—powered by Google Gemini.**

Prism consolidates fragmented product evaluation workflows into a single interface. Instead of switching between separate UX audit tools, SEO checkers, accessibility analyzers, copywriting tools, and AI assistants, teams receive comprehensive product analysis, structured implementation guidance, and copyable AI prompts—all in one unified experience.

## The Problem

Product optimization today requires expertise across multiple disciplines and tools:

- **Fragmented workflows**: Teams evaluate UX, accessibility, SEO, conversion copy, and AI-search visibility through separate tools, losing context and efficiency.
- **Time-intensive audits**: Manual product analysis across multiple dimensions requires significant expertise and effort, often taking days or weeks.
- **Unclear prioritization**: Audit feedback can be overwhelming and unfocused, making it difficult for developers and product managers to determine where to start.
- **AI-search complexity**: Traditional SEO workflows may not address how AI-powered search systems (LLMs, AI assistants, generative engines) discover, interpret, and reference content.
- **Implementation gap**: Many audit tools provide feedback without practical, actionable guidance for developers—the people who actually implement changes.

## The Market Gap

Modern product teams need a unified AI-assisted approach to optimization that spans:

- UX and usability evaluation
- Accessibility recommendations
- SEO and search-intent analysis
- Generative Engine Optimization (GEO) for AI-powered discovery
- Conversion-focused copywriting and messaging
- E-E-A-T (Expertise, Authoritativeness, Trustworthiness) trust-signal recommendations
- Prioritized implementation guidance with actionable fixes

Prism bridges this gap by combining these workflows into a single, AI-powered platform that reduces tool fragmentation, speeds up analysis, and delivers developer-friendly recommendations.

## The Solution

Prism streamlines product optimization through a structured, AI-assisted workflow:

1. **Guided Intake**: Users provide product or website information through an intuitive intake form, including URLs, descriptions, target audiences, and business goals.
2. **Unified AI Analysis**: Prism sends structured context to Google Gemini, which analyzes the product across UX, accessibility, SEO, GEO, conversion, and trust dimensions simultaneously.
3. **Organized Results**: Analysis results are organized into dedicated, easy-to-scan dashboards for each optimization area.
4. **Prioritized Recommendations**: Findings are ranked by expected impact and implementation urgency, helping teams focus on high-ROI improvements first.
5. **Actionable Implementation**: Teams receive specific fixes, rewritten copy, structured data suggestions, and ready-to-use AI prompts for developers and product teams.

## Key Features

### UX and Accessibility Audits

- **Heuristic evaluation**: Analyze interface design against established UX principles.
- **Visual hierarchy analysis**: Assess visual flow, emphasis, and content organization.
- **Navigation and usability**: Evaluate information architecture, task flows, and user pathways.
- **Accessibility recommendations**: Identify WCAG compliance gaps and suggest improvements.
- **Mobile responsiveness**: Review mobile experience and touch-target sizing.
- **Feedback-loop analysis**: Assess how the interface communicates status, errors, and success to users.
- **Prioritized action matrix**: Clear guidance on what to fix and in what order.

### SEO and GEO Analysis

- **Search-intent coverage**: Identify whether content addresses key search queries and user needs.
- **AI-search visibility**: Analyze how AI-powered search systems (ChatGPT, Claude, Perplexity, etc.) might discover and reference your content.
- **Entity and content-gap identification**: Detect missing topics, concepts, and information structures.
- **FAQ and schema recommendations**: Structured suggestions for FAQ content and JSON-LD markup.
- **Search query alignment**: Ensure content language matches how users and AI systems search for solutions.

### Product and Conversion Optimization

- **Landing-page copy recommendations**: Improve headlines, value propositions, and messaging.
- **Content structure improvements**: Better organization for scannability and comprehension.
- **CTA optimization**: Clearer, more compelling calls-to-action aligned with user intent.
- **Conversion-focused messaging**: Messaging adjustments to reduce friction and increase confidence.
- **E-E-A-T trust signals**: Recommendations for demonstrating expertise, authority, and trustworthiness.
- **Implementation prompts**: Copy-paste AI prompts for developers to generate implementation-ready code.

## How Prism Works

```mermaid
flowchart LR
    A[Product Information] --> B[Guided Intake Form]
    B --> C[Gemini AI Analysis]
    C --> D[UX & Accessibility Audit]
    C --> E[SEO & GEO Analysis]
    C --> F[Conversion & Copy Optimization]
    D --> G[Prioritized Dashboard]
    E --> G
    F --> G
    G --> H[Actionable Recommendations & Implementation Prompts]
```

## Tech Stack

| Technology       | Purpose                          |
| ---------------- | -------------------------------- |
| React 19         | User interface framework         |
| TypeScript       | Type-safe JavaScript development |
| Tailwind CSS v4  | Utility-first styling            |
| Motion           | Interface animations             |
| Google Gemini    | AI-powered product analysis      |
| Lucide React     | Consistent icon library          |
| Vite             | Fast development and builds      |
| Node.js 18+      | JavaScript runtime environment   |

## Architecture

Prism is a **frontend-first React application** that leverages Google Gemini for AI analysis. The architecture consists of three main layers:

### Frontend Layer (React Components)
The user interface is built with React 19 and TypeScript, providing a responsive, interactive experience. Components handle the intake form, dashboard views, data visualization, and user interactions.

### Service Layer (Gemini Integration)
Service modules (`geminiService.ts`, `seoService.ts`, `optimizationService.ts`) encapsulate API communication, prompt engineering, and response parsing. This layer abstracts the complexity of interacting with Gemini and normalizes AI-generated output.

### Type Definitions
TypeScript types (`types.ts`) ensure type safety across components and services, reducing runtime errors and improving developer experience.

### Data Flow
1. User submits product information through the intake form.
2. React state manages form data and UI state.
3. Service layer sends structured prompts to Gemini.
4. Gemini returns analysis across multiple dimensions.
5. Components parse and display results in dedicated dashboards.
6. Users can view, filter, and export recommendations.

**Note**: Prism is a client-side application with no backend server, database, or authentication layer. API communication is direct from the browser to Google Gemini.

## Project Structure

```
prism/
├── public/                          # Static assets (favicon, fonts, etc.)
├── src/
│   ├── components/                  # React UI components
│   │   ├── IntakeForm.tsx          # User input form for product/URL info
│   │   ├── AuditDashboard.tsx      # UX and accessibility findings display
│   │   ├── SeoDashboard.tsx        # SEO and GEO analysis results
│   │   ├── OptimizationDashboard.tsx # Conversion and copy recommendations
│   │   ├── IssueCard.tsx           # Reusable card component for findings
│   │   └── LoadingScreen.tsx       # Loading state UI during analysis
│   ├── services/                    # Gemini API integration layer
│   │   ├── geminiService.ts        # Core Gemini API communication
│   │   ├── seoService.ts           # SEO-specific prompt and parsing logic
│   │   └── optimizationService.ts  # Conversion-specific prompt and parsing logic
│   ├── types.ts                     # TypeScript interfaces and types
│   ├── App.tsx                      # Root component and routing logic
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
├── metadata.json                    # Project metadata
├── index.html                       # HTML entry point
├── package.json                     # Dependencies and scripts
├── vite.config.ts                   # Vite build configuration
└── .env.local                       # Local environment variables (git-ignored)
```

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- A Google Gemini API key (free tier available at [Google AI Studio](https://aistudio.google.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/prism.git
   cd prism
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Add your Gemini API key**
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
   Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal).

### Notes on Environment Variables
- Ensure `.env.local` is in `.gitignore` to prevent accidental exposure of API keys.
- The variable name `VITE_GEMINI_API_KEY` is required for Vite to inject the key into the client bundle.
- Do **not** commit `.env.local` to version control.

## Available Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot-reload |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | [TO BE VERIFIED] Run ESLint and TypeScript checks |

**[TO BE VERIFIED]**: Confirm exact linting configuration and whether `npm run lint` runs TypeScript type checking.

## Screenshots

### Intake Form
![Prism Intake Form](./docs/screenshots/intake-form.png)
*User-friendly form for submitting product or website information.*

### UX and Accessibility Audit Dashboard
![UX Audit Dashboard](./docs/screenshots/ux-audit-dashboard.png)
*Organized findings and recommendations for usability and accessibility.*

### SEO and GEO Analysis Dashboard
![SEO Dashboard](./docs/screenshots/seo-dashboard.png)
*Search-intent coverage and AI-search visibility analysis.*

### Conversion and Optimization Dashboard
![Optimization Dashboard](./docs/screenshots/optimization-dashboard.png)
*Conversion-focused copy improvements and implementation prompts.*

## Limitations

Please be aware of the following limitations:

- **AI recommendations require human review**: All AI-generated recommendations should be reviewed and validated by qualified designers, developers, SEO specialists, or domain experts before implementation.
- **Input quality affects output quality**: Analysis quality depends on the completeness and accuracy of the product information provided during intake.
- **No guarantees**: Prism provides recommendations and insights, but does **not** guarantee:
  - Search engine rankings or visibility
  - AI citations or mentions in LLM responses
  - WCAG accessibility compliance (testing and validation required)
  - Conversion rate improvements or business outcomes
- **Structured data validation required**: All AI-generated JSON-LD schema and structured data should be validated before deployment.
- **Content updates needed**: Recommendations are based on information provided at audit time; product changes require new analysis.

## Future Scope

Potential future enhancements to expand Prism's capabilities:

- **Website URL crawling**: Automatically analyze live websites by crawling content directly.
- **Screenshot analysis**: Automated visual analysis of provided or crawled screenshots.
- **GitHub repository analysis**: Direct integration with GitHub to analyze codebase, documentation, and readme files.
- **Accessibility testing integrations**: Automated accessibility testing tools (Axe, PA11y) embedded in the audit flow.
- **SEO data integrations**: Real performance metrics from Google Search Console, Ahrefs, or Semrush.
- **Team collaboration**: Multi-user audit projects with shared dashboards and comment threads.
- **Audit history and versioning**: Track changes across multiple audits of the same product.
- **Exportable reports**: PDF and HTML reports for sharing with stakeholders.
- **Automated implementation**: AI-assisted code generation and direct deployment workflows.

## Contributing

We welcome contributions from developers, designers, and product enthusiasts!

### How to Contribute

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "Add feature description"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request with a clear description of your changes

### Areas for Contribution

- UI/UX improvements and component refinements
- Enhanced Gemini prompt engineering for better recommendations
- Additional audit dimensions (performance, mobile, etc.)
- Improved documentation and examples
- Bug fixes and performance optimizations
- Accessibility and internationalization improvements

### Development Guidelines

- Use TypeScript for all new code
- Follow existing code style and component patterns
- Test changes locally before submitting a PR
- Include descriptive commit messages
- Update documentation as needed

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

---

**Built with ❤️ to help product teams ship better products faster.**
