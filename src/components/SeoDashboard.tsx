import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Zap, 
  LayoutGrid,
  Search,
  Globe,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Check,
  XCircle,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';
import { SeoAuditData, AuditIssue, AuditData } from '../types';
import IssueCard from './IssueCard';
import { cn } from '../lib/utils';

interface SeoDashboardProps {
  data: SeoAuditData;
  onBack: () => void;
}

export default function SeoDashboard({ data, onBack }: SeoDashboardProps) {
  const [copiedAll, setCopiedAll] = useState(false);

  const copyMasterPrompt = () => {
    const masterPrompt = `I need to fix multiple SEO and AI EO issues in ${data.productName}. 
Here is a prioritized list of issues to address:

${data.issues.map((issue, i) => `${i + 1}. ${issue.title} (${issue.severity.toUpperCase()})
   Context: ${issue.vibePromptContext}`).join('\n\n')}

Please help me implement these fixes one by one, starting with the critical issues.`;
    
    navigator.clipboard.writeText(masterPrompt);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-zinc-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-zinc-900">{data.productName} SEO Audit</h1>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">
                {new Date(data.timestamp).toLocaleDateString()} • {data.context.url}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={copyMasterPrompt}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all",
                copiedAll ? "bg-emerald-500 text-white" : "bg-zinc-900 text-white hover:bg-zinc-800"
              )}
            >
              {copiedAll ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              {copiedAll ? "Copied!" : "Copy Master Prompt"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-100">
              <CheckCircle2 className="w-3 h-3" /> SEO Audit Complete
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
              {data.summary}
            </h2>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-zinc-200 text-sm font-medium text-zinc-600">
                <Globe className="w-4 h-4 text-zinc-400" />
                URL: <a href={data.context.url} target="_blank" rel="noopener noreferrer" className="text-zinc-900 font-bold hover:underline inline-flex items-center gap-1">
                  {data.context.url.replace('https://', '')} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-zinc-200 text-sm font-medium text-zinc-600">
                <Search className="w-4 h-4 text-zinc-400" />
                Keywords: <span className="text-zinc-900 font-bold">{data.context.keywords.length} tracked</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-zinc-200 text-sm font-medium text-zinc-600">
                <BarChart3 className="w-4 h-4 text-zinc-400" />
                Intent: <span className="text-zinc-900 font-bold capitalize">{data.context.intent}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <ScoreRing score={data.overallScore} label="Overall SEO" />
          </div>
        </section>

        {/* Category Scores */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { key: 'AI EO', score: data.scores.aiEo },
            { key: 'Keyword Coverage', score: data.scores.keywordCoverage },
            { key: 'On-Page Health', score: data.scores.onPageHealth },
            { key: 'Schema Completeness', score: data.scores.schemaCompleteness }
          ].map((item) => (
            <div key={item.key} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">{item.key}</div>
              <div className="flex items-end gap-1">
                <span className="text-3xl font-bold text-zinc-900">{item.score}</span>
                <span className="text-zinc-400 text-sm font-medium mb-1">/100</span>
              </div>
              <div className="mt-4 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={cn(
                    "h-full rounded-full",
                    item.score > 80 ? "bg-emerald-500" : item.score > 60 ? "bg-amber-500" : "bg-red-500"
                  )}
                />
              </div>
            </div>
          ))}
        </section>

        {/* Keyword Status Table */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Search className="w-6 h-6 text-zinc-900" />
            <h3 className="text-2xl font-bold text-zinc-900">Keyword Analysis</h3>
          </div>
          <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-100">
                  <th className="px-6 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Keyword</th>
                  <th className="px-6 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Density</th>
                  <th className="px-6 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Intent Match</th>
                  <th className="px-6 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {data.keywordAnalysis.map((k, i) => (
                  <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-zinc-900">{k.keyword}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest",
                        k.presence === 'found' ? "bg-emerald-50 text-emerald-600" : 
                        k.presence === 'weak' ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                      )}>
                        {k.presence}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{k.density}%</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-grow h-1.5 bg-zinc-100 rounded-full overflow-hidden max-w-[60px]">
                          <div className="h-full bg-zinc-900 rounded-full" style={{ width: `${k.intentMatch}%` }} />
                        </div>
                        <span className="text-xs font-bold text-zinc-900">{k.intentMatch}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-500 leading-relaxed max-w-xs">{k.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI EO Readiness Panel */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-zinc-900" />
            <h3 className="text-2xl font-bold text-zinc-900">AI EO Readiness</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.aiEoSignals.map((signal, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-900">{signal.label}</span>
                  {signal.status === 'pass' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {signal.status === 'pass' ? "Optimized correctly." : signal.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Priority Matrix */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-6 h-6 text-zinc-900" />
            <h3 className="text-2xl font-bold text-zinc-900">Priority Matrix</h3>
          </div>
          <PriorityMatrix matrix={data.priorityMatrix} issues={data.issues} />
        </section>

        {/* Issues List */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-zinc-900" />
              <h3 className="text-2xl font-bold text-zinc-900">SEO & AI EO Issues</h3>
            </div>
            <div className="text-sm font-medium text-zinc-500">
              Showing {data.issues.length} issues
            </div>
          </div>
          
          <div className="space-y-4">
            {data.issues
              .sort((a, b) => {
                const severityOrder = { critical: 0, major: 1, minor: 2, suggestion: 3 };
                return severityOrder[a.severity] - severityOrder[b.severity];
              })
              .map(issue => (
                <IssueCard key={issue.id} issue={issue} productName={data.productName} />
              ))}
          </div>
        </section>

        {/* Competitor Gaps & Strengths */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 space-y-6">
            <h3 className="text-2xl font-bold text-emerald-900 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6" /> Strengths
            </h3>
            <ul className="space-y-4">
              {data.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-emerald-800 font-medium">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Zap className="w-6 h-6 text-amber-400" /> Competitor Gaps
            </h3>
            <ul className="space-y-4">
              {data.competitorGaps.map((g, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-300 font-medium">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

function ScoreRing({ score, label }: { score: number, label: string }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-zinc-100"
        />
        <motion.circle
          cx="96"
          cy="96"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={cn(
            score > 80 ? "text-emerald-500" : score > 60 ? "text-amber-500" : "text-red-500"
          )}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="text-5xl font-black text-zinc-900"
        >
          {score}
        </motion.span>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
}

function PriorityMatrix({ matrix, issues }: { matrix: AuditData['priorityMatrix'], issues: AuditIssue[] }) {
  const getIssueTitle = (id: string) => issues.find(i => i.id === id)?.title || id;

  const Quadrant = ({ title, subtitle, items, color }: { title: string, subtitle: string, items: string[], color: string }) => (
    <div className={cn("p-6 rounded-2xl border-2", color)}>
      <div className="mb-4">
        <h4 className="font-bold text-zinc-900">{title}</h4>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{subtitle}</p>
      </div>
      <ul className="space-y-2">
        {items.map(id => (
          <li key={id} className="text-sm text-zinc-600 flex items-start gap-2">
            <div className="mt-1.5 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
            {getIssueTitle(id)}
          </li>
        ))}
        {items.length === 0 && <li className="text-xs text-zinc-400 italic">No issues assigned</li>}
      </ul>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Quadrant 
        title="Do First" 
        subtitle="High Impact • Low Effort" 
        items={matrix.doFirst} 
        color="bg-emerald-50/50 border-emerald-100" 
      />
      <Quadrant 
        title="Schedule" 
        subtitle="High Impact • High Effort" 
        items={matrix.schedule} 
        color="bg-blue-50/50 border-blue-100" 
      />
      <Quadrant 
        title="Delegate" 
        subtitle="Low Impact • Low Effort" 
        items={matrix.delegate} 
        color="bg-zinc-50 border-zinc-100" 
      />
      <Quadrant 
        title="Defer" 
        subtitle="Low Impact • High Effort" 
        items={matrix.defer} 
        color="bg-zinc-50 border-zinc-100 opacity-60" 
      />
    </div>
  );
}
