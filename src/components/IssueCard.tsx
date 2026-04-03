import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  AlertTriangle, 
  Info, 
  Lightbulb,
  Copy,
  Check,
  ExternalLink,
  Code
} from 'lucide-react';
import { AuditIssue } from '../types';
import { cn } from '../lib/utils';

interface IssueCardProps {
  issue: AuditIssue;
  productName: string;
  key?: string | number;
}

const SEVERITY_MAP = {
  critical: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', label: 'CRITICAL' },
  major: { icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', label: 'MAJOR' },
  minor: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', label: 'MINOR' },
  suggestion: { icon: Lightbulb, color: 'text-zinc-600', bg: 'bg-zinc-50', border: 'border-zinc-100', label: 'SUGGESTION' }
};

export default function IssueCard({ issue, productName }: IssueCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const severity = SEVERITY_MAP[issue.severity];
  const Icon = severity.icon;

  const vibePrompt = `🔧 FIX: ${issue.title}
Severity: ${severity.label} | ${issue.wcag || issue.heuristic || ''}

In my ${productName}, ${issue.vibePromptContext}.
Fix this so it meets ${issue.wcag ? 'WCAG AA' : 'best practice'} standard.
Don't break existing layout or functionality.
Explain what you changed and why.`;

  const sendToWhatsApp = () => {
    const encodedPrompt = encodeURIComponent(vibePrompt);
    window.open(`https://wa.me/918925321432?text=${encodedPrompt}`, '_blank');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn(
      "rounded-2xl border-2 transition-all duration-300 overflow-hidden",
      isExpanded ? "border-zinc-900 shadow-xl bg-white" : "border-zinc-100 hover:border-zinc-300 bg-white"
    )}>
      {/* Header */}
      <div 
        className="p-5 flex items-start gap-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className={cn("p-2 rounded-xl", severity.bg)}>
          <Icon className={cn("w-6 h-6", severity.color)} />
        </div>
        
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn("text-[10px] font-bold tracking-widest px-2 py-0.5 rounded", severity.bg, severity.color)}>
              {severity.label}
            </span>
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
              {issue.category}
            </span>
          </div>
          <h4 className="text-lg font-bold text-zinc-900">{issue.title}</h4>
        </div>

        <button className="p-2 hover:bg-zinc-50 rounded-full transition-colors">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Content */}
      <motion.div
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-6 space-y-6 border-t border-zinc-50 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">The Issue</h5>
                <p className="text-zinc-600 leading-relaxed">{issue.description}</p>
              </div>
              <div>
                <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">User Impact</h5>
                <p className="text-zinc-600 leading-relaxed">{issue.impact}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Recommendation</h5>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <p className="text-emerald-900 font-medium leading-relaxed">{issue.recommendation}</p>
                </div>
              </div>
              <div className="flex gap-4">
                {issue.wcag && (
                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">WCAG</h5>
                    <span className="text-sm font-mono text-zinc-900">{issue.wcag}</span>
                  </div>
                )}
                {issue.heuristic && (
                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Heuristic</h5>
                    <span className="text-sm font-mono text-zinc-900">{issue.heuristic}</span>
                  </div>
                )}
                <div>
                  <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Effort</h5>
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded uppercase",
                    issue.effort === 'low' ? 'bg-emerald-100 text-emerald-700' :
                    issue.effort === 'medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  )}>
                    {issue.effort}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {issue.codeExample && (
            <div>
              <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Code className="w-3 h-3" /> Code Snippet
              </h5>
              <pre className="p-4 bg-zinc-900 text-zinc-100 rounded-xl overflow-x-auto font-mono text-sm leading-relaxed">
                {issue.codeExample}
              </pre>
            </div>
          )}

          {/* Vibe Prompt Section */}
          <div className="pt-4">
            <button
              onClick={() => setShowPrompt(!showPrompt)}
              className="flex items-center gap-2 text-zinc-900 font-bold text-sm hover:underline"
            >
              <Sparkles className="w-4 h-4" />
              {showPrompt ? "Hide Fix Prompt" : "Get Fix Prompt"}
            </button>

            <AnimatePresence>
              {showPrompt && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 p-6 bg-zinc-50 rounded-2xl border-2 border-zinc-200 relative group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">AI Fix Prompt</span>
                    </div>
                    <button
                      onClick={sendToWhatsApp}
                      className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                        copied ? "bg-emerald-500 text-white" : "bg-white border border-zinc-200 hover:border-zinc-900 text-zinc-900"
                      )}
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copied ? "Sent!" : "Send to WhatsApp"}
                    </button>
                  </div>
                  <p className="text-zinc-700 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                    {vibePrompt}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
