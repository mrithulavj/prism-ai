import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Sparkles, 
  Check, 
  Copy, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  MessageSquare, 
  ShieldCheck, 
  TrendingUp, 
  Database, 
  FileText, 
  AlertCircle,
  Clock,
  ExternalLink,
  CornerDownRight
} from 'lucide-react';
import { AdvancedOptimizationData, ContentRewrite, CtaOptimization, FaqSuggestion, EntityGap, EeatImprovement, PromptCoverageAnalysisItem } from '../types';
import { cn } from '../lib/utils';

interface OptimizationDashboardProps {
  data: AdvancedOptimizationData;
  onBack: () => void;
}

export default function OptimizationDashboard({ data, onBack }: OptimizationDashboardProps) {
  const [activeTab, setActiveTab] = useState<'rewrites' | 'ai-search' | 'conversion' | 'eeat' | 'faq-schema' | 'full-page'>('rewrites');
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const [copiedAll, setCopiedAll] = useState(false);

  const copyMasterPrompt = () => {
    const masterPrompt = `I need help implementing these Advanced Optimizations for ${data.productName} in my codebase:

1. Optimized Title Tag: ${data.seoEnhancements.titleTag}
2. Optimized Meta Description: ${data.seoEnhancements.metaDescription}

Please assist me in coding the component layouts and integrating these refined copies starting with the Critical Priorities.`;
    
    navigator.clipboard.writeText(masterPrompt);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const scoreMetrics = [
    { label: 'Overall Optimization', score: data.optimizationScore, icon: Sparkles, color: 'text-amber-500 bg-amber-50' },
    { label: 'Conversion Score', score: data.conversionScore, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-50' },
    { label: 'E-E-A-T Score', score: data.eeatScore, icon: ShieldCheck, color: 'text-indigo-500 bg-indigo-50' },
    { label: 'AI Search Score', score: data.aiSeoScore, icon: Database, color: 'text-purple-500 bg-purple-50' }
  ];

  const helperMetrics = [
    { label: 'SEO Score', score: data.seoScore },
    { label: 'Citation Readiness', score: data.citationReadiness },
    { label: 'Prompt Coverage', score: data.promptCoverage },
    { label: 'Entity Coverage', score: data.entityCoverage }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-zinc-600" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-zinc-900">{data.productName}</h1>
                <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-full border border-amber-100 uppercase tracking-wider">
                  Advanced Optimization Engine
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-medium tracking-wide">
                Live URL: <a href={data.context.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-zinc-700 inline-flex items-center gap-0.5">
                  {data.context.url} <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={copyMasterPrompt}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all shadow-md active:scale-95",
                copiedAll ? "bg-emerald-500 text-white" : "bg-zinc-900 hover:bg-zinc-800 text-white"
              )}
            >
              {copiedAll ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />}
              {copiedAll ? "Copied!" : "Copy Master Prompt"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        
        {/* Core Metrics Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {scoreMetrics.map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-zinc-400 tracking-wider uppercase">{m.label}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-zinc-900">{m.score}</span>
                  <span className="text-xs font-medium text-zinc-400">/100</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-xl", m.color)}>
                <m.icon className="w-6 h-6" />
              </div>
            </div>
          ))}
        </section>

        {/* Sub Metrics list */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-zinc-900 text-white p-6 rounded-3xl">
          {helperMetrics.map((m, i) => (
            <div key={i} className="space-y-1 text-center md:text-left border-r border-zinc-800 last:border-0 pr-4">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{m.label}</span>
              <div className="text-2xl font-black text-white">{m.score}%</div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden mt-2">
                <div className="bg-amber-400 h-full rounded-full" style={{ width: `${m.score}%` }} />
              </div>
            </div>
          ))}
        </section>

        {/* Layout Tabs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-2">
            {[
              { id: 'rewrites', label: 'Copywriting Rewrites', icon: FileText, count: data.contentRewrites.length },
              { id: 'ai-search', label: 'GEO & AI Search', icon: Database, count: data.promptCoverageAnalysis.length },
              { id: 'conversion', label: 'Conversion & CTAs', icon: TrendingUp, count: data.ctaOptimizations.length },
              { id: 'eeat', label: 'E-E-A-T Integrity', icon: ShieldCheck, count: data.eeatImprovements.length },
              { id: 'faq-schema', label: 'FAQs & Schema', icon: HelpCircle, count: data.faqSuggestions.length },
              { id: 'full-page', label: 'Ready-To-Use Page', icon: BookOpen, highlight: true }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-xl text-left font-bold transition-all border",
                    isActive 
                      ? "bg-zinc-900 text-white border-zinc-900 shadow-lg scale-[1.02]" 
                      : "bg-white text-zinc-600 hover:bg-zinc-50 border-zinc-200/60",
                    tab.highlight && !isActive && "border-amber-200/80 bg-amber-50/40 text-amber-900"
                  )}
                >
                  <div className="flex items-center gap-3">
                    {Icon && <Icon className={cn("w-5 h-5", isActive ? "text-amber-400" : "text-zinc-400")} />}
                    {tab.id === 'full-page' && <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />}
                    <span className="text-sm">{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-black",
                      isActive ? "bg-zinc-800 text-zinc-200" : "bg-zinc-100 text-zinc-500"
                    )}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Contents Panel */}
          <div className="lg:col-span-9 bg-white rounded-3xl border border-zinc-200/60 p-8 shadow-sm min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                
                {/* 1. COPYWRITING REWRITES */}
                {activeTab === 'rewrites' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-zinc-900">Copywriting Rewrites</h3>
                      <p className="text-sm text-zinc-500 mt-1">Ready-to-use professional layout transformations built for maximum readability and emotional trigger.</p>
                    </div>

                    <div className="space-y-6">
                      {data.contentRewrites.map((rw) => (
                        <div key={rw.id} className="border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
                          <div className="bg-zinc-50 px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
                            <span className="font-bold text-zinc-800 text-sm flex items-center gap-2">
                              <FileText className="w-4 h-4 text-zinc-400" /> {rw.section}
                            </span>
                            <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                              Confidence: {rw.confidence}%
                            </span>
                          </div>
                          
                          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
                            <div className="space-y-2">
                              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Current Content</span>
                              <div className="p-4 bg-zinc-50 text-zinc-500 rounded-xl text-sm italic border border-zinc-100">
                                "{rw.currentContent}"
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest block">Optimized Transformation</span>
                                <button
                                  onClick={() => copyToClipboard(rw.optimizedContent, rw.id)}
                                  className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1 font-bold"
                                >
                                  {copiedStates[rw.id] ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                  {copiedStates[rw.id] ? 'Copied' : 'Copy Copy'}
                                </button>
                              </div>
                              <div className="p-4 bg-amber-50/20 text-zinc-900 rounded-xl text-sm font-bold border border-amber-100/60 leading-relaxed">
                                {rw.optimizedContent}
                              </div>
                            </div>
                          </div>

                          <div className="bg-zinc-50/50 px-6 py-4 border-t border-zinc-150 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div>
                              <span className="font-bold text-zinc-500">Reason:</span>{' '}
                              <span className="text-zinc-700">{rw.reason}</span>
                            </div>
                            <div>
                              <span className="font-bold text-zinc-500">Expected Conversion Impact:</span>{' '}
                              <span className="text-zinc-700">{rw.expectedImpact}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. GEO & AI SEARCH */}
                {activeTab === 'ai-search' && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-extrabold text-zinc-900">AI Engine Optimization (GEO)</h3>
                      <p className="text-sm text-zinc-500 mt-1">Structure your brand elements to guarantee citations across LLM index engines.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200">
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block mb-2">AI Overview Ready Summary</span>
                        <p className="text-sm text-zinc-700 leading-relaxed font-medium">
                          {data.aiOverviewVersion}
                        </p>
                        <button
                          onClick={() => copyToClipboard(data.aiOverviewVersion, 'aiOverview')}
                          className="mt-4 text-xs font-bold text-zinc-500 hover:text-zinc-900 flex items-center gap-1.5"
                        >
                          {copiedStates['aiOverview'] ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          Copy Block
                        </button>
                      </div>

                      <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200">
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block mb-2">Citation-Friendly Index</span>
                        <p className="text-sm text-zinc-700 leading-relaxed font-medium">
                          {data.citationReadySummary}
                        </p>
                        <button
                          onClick={() => copyToClipboard(data.citationReadySummary, 'citationSummary')}
                          className="mt-4 text-xs font-bold text-zinc-500 hover:text-zinc-900 flex items-center gap-1.5"
                        >
                          {copiedStates['citationSummary'] ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          Copy Block
                        </button>
                      </div>
                    </div>

                    {/* Entity gaps */}
                    <div className="space-y-4">
                      <span className="text-xs font-black text-zinc-400 uppercase tracking-widest block">Required Entity Enrichments</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.entityGaps.map((gap, i) => (
                          <div key={i} className="p-5 rounded-xl border border-zinc-200 bg-white space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-zinc-900 text-sm">{gap.entity}</span>
                              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Gap ID: #{i+1}</span>
                            </div>
                            <p className="text-xs text-zinc-500 leading-relaxed italic">"{gap.gapDescription}"</p>
                            <div className="pt-2 border-t border-zinc-100 bg-zinc-50 p-3 rounded-lg text-xs font-semibold text-zinc-800">
                              {gap.contentToInclude}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Prompt coverage */}
                    <div className="space-y-4">
                      <span className="text-xs font-black text-zinc-400 uppercase tracking-widest block">LLM Query Prompt Coverage Analysis</span>
                      <div className="space-y-3">
                        {data.promptCoverageAnalysis.map((item, i) => (
                          <div key={i} className="p-5 rounded-2xl border border-zinc-200 bg-white space-y-3">
                            <div className="flex items-start justify-between gap-4">
                              <div className="space-y-1">
                                <span className="text-[10px] bg-zinc-100 text-zinc-700 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">{item.platform}</span>
                                <h4 className="font-bold text-zinc-900 text-sm">"{item.query}"</h4>
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-semibold text-zinc-400">Coverage Score</span>
                                <div className="text-lg font-black text-zinc-800">{item.coverageScore}%</div>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-3 border-t border-zinc-100">
                              <div>
                                <span className="font-bold text-red-500">Missing Parameter:</span>{' '}
                                <p className="text-zinc-600 mt-1">{item.missingInformation}</p>
                              </div>
                              <div>
                                <span className="font-bold text-emerald-600">Recommended Resolution Copy:</span>{' '}
                                <p className="text-zinc-800 mt-1 font-bold italic">"{item.recommendedContent}"</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. CONVERSION & CTAS */}
                {activeTab === 'conversion' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-zinc-900">Conversion & CTA Optimization</h3>
                      <p className="text-sm text-zinc-500 mt-1">High-intent CTA copies with built-in behavioral psychology triggers to replace standard buttons.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.ctaOptimizations.map((cta, i) => (
                        <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{cta.element}</span>
                            <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200/50 px-2 py-0.5 rounded-full font-bold">
                              {cta.psychologicalTrigger}
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-xs text-zinc-400">Current text: <span className="line-through">"{cta.originalText}"</span></div>
                            <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-100 flex items-center justify-between">
                              <span className="font-bold text-zinc-900 text-sm">"{cta.optimizedText}"</span>
                              <button
                                onClick={() => copyToClipboard(cta.optimizedText, `cta-${i}`)}
                                className="text-zinc-500 hover:text-zinc-900"
                              >
                                {copiedStates[`cta-${i}`] ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>

                          <div className="text-xs text-zinc-500 italic leading-relaxed">
                            <span className="font-bold text-zinc-700">Reasoning:</span> {cta.reason}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. E-E-A-T INTEGRITY */}
                {activeTab === 'eeat' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-zinc-900">E-E-A-T Integrity Enhancement</h3>
                      <p className="text-sm text-zinc-500 mt-1">Strengthen Experience, Expertise, Authoritativeness, and Trustworthiness scores across search systems.</p>
                    </div>

                    <div className="space-y-6">
                      {data.eeatImprovements.map((item, i) => (
                        <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-4">
                          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                            <span className="font-bold text-zinc-900 text-base flex items-center gap-2">
                              <ShieldCheck className="w-5 h-5 text-indigo-500" /> {item.aspect} Improvement
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div>
                              <span className="font-bold text-zinc-400 uppercase tracking-widest block mb-1">Detected Trust Gap</span>
                              <p className="text-zinc-600 leading-relaxed">{item.gap}</p>
                            </div>
                            <div>
                              <span className="font-bold text-zinc-400 uppercase tracking-widest block mb-1">E-E-A-T Recommendation</span>
                              <p className="text-zinc-800 font-bold leading-relaxed">{item.recommendation}</p>
                            </div>
                          </div>

                          <div className="bg-zinc-50 p-4 rounded-xl space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Rewritten Compliance & Trust Statement</span>
                              <button
                                onClick={() => copyToClipboard(item.fullRewriteText, `eeat-${i}`)}
                                className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1 font-bold"
                              >
                                {copiedStates[`eeat-${i}`] ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                Copy statement
                              </button>
                            </div>
                            <p className="text-xs text-zinc-700 leading-relaxed font-medium italic">
                              "{item.fullRewriteText}"
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. FAQS & SCHEMA */}
                {activeTab === 'faq-schema' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-zinc-900">FAQ Snippets & JSON-LD Schema</h3>
                      <p className="text-sm text-zinc-500 mt-1">Copy ready FAQ schema scripts to trigger featured snippets and clear semantic structures in Google.</p>
                    </div>

                    <div className="space-y-6">
                      {data.faqSuggestions.map((faq, i) => (
                        <div key={i} className="border border-zinc-200 rounded-2xl overflow-hidden">
                          <div className="bg-zinc-50 px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
                            <span className="font-bold text-zinc-900 text-sm">FAQ #{i+1} — {faq.searchType}</span>
                            <button
                              onClick={() => copyToClipboard(faq.schemaSnippet, `faq-schema-${i}`)}
                              className="text-xs font-bold text-zinc-500 hover:text-zinc-900 flex items-center gap-1"
                            >
                              {copiedStates[`faq-schema-${i}`] ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                              Copy FAQ Schema
                            </button>
                          </div>
                          <div className="p-6 space-y-4 bg-white">
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-zinc-400 uppercase block">Question</span>
                              <p className="font-bold text-zinc-900 text-base">{faq.question}</p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-emerald-600 uppercase block">AI Search Friendly Answer</span>
                              <p className="text-sm text-zinc-700 leading-relaxed font-semibold bg-emerald-50/20 p-4 rounded-xl border border-emerald-100/50">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. FULL READY PAGE */}
                {activeTab === 'full-page' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-extrabold text-zinc-900">Ready-To-Use Master Landing Copy</h3>
                        <p className="text-sm text-zinc-500 mt-1">The complete rebuilt homepage layout with proper typography and semantic H1/H2 structures built-in.</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(data.fullPageRewrite, 'fullPage')}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-950 text-white rounded-xl text-sm font-bold shadow-md hover:bg-zinc-800 transition-all"
                      >
                        {copiedStates['fullPage'] ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        {copiedStates['fullPage'] ? 'Copied Everything!' : 'Copy Entire Page'}
                      </button>
                    </div>

                    <div className="border border-zinc-200 rounded-3xl p-8 bg-zinc-50/50 font-mono text-xs overflow-auto whitespace-pre-wrap leading-relaxed shadow-inner max-h-[600px]">
                      {data.fullPageRewrite}
                    </div>

                    {/* Metadata Box */}
                    <div className="bg-amber-50/30 border border-amber-200/60 rounded-2xl p-6 space-y-4">
                      <h4 className="font-bold text-amber-900 text-base flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" /> Technical Header SEO Metadata
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-zinc-700">
                        <div>
                          <span className="font-bold text-zinc-500">Title Tag:</span>
                          <p className="font-bold text-zinc-900 mt-1">{data.seoEnhancements.titleTag}</p>
                        </div>
                        <div>
                          <span className="font-bold text-zinc-500">Meta Description:</span>
                          <p className="font-bold text-zinc-900 mt-1">{data.seoEnhancements.metaDescription}</p>
                        </div>
                        <div className="md:col-span-2">
                          <span className="font-bold text-zinc-500">H1 Header Target:</span>
                          <p className="font-bold text-zinc-900 mt-1">{data.seoEnhancements.h1}</p>
                        </div>
                        <div className="md:col-span-2">
                          <span className="font-bold text-zinc-500">H2 Structuring Order:</span>
                          <div className="flex flex-col gap-1 mt-1 font-semibold text-zinc-800">
                            {data.seoEnhancements.h2Structure.map((h2, i) => (
                              <span key={i} className="flex items-center gap-1.5 text-zinc-900">
                                <CornerDownRight className="w-3.5 h-3.5 text-zinc-400" /> {h2}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </main>
    </div>
  );
}
