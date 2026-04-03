import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, History, Plus, Trash2, AlertCircle } from 'lucide-react';
import IntakeForm from './components/IntakeForm';
import LoadingScreen from './components/LoadingScreen';
import AuditDashboard from './components/AuditDashboard';
import { runAudit } from './services/geminiService';
import { AuditContext, AuditData } from './types';
import { cn } from './lib/utils';

const STORAGE_KEY = 'audit_ai_history';

export default function App() {
  const [view, setView] = useState<'landing' | 'intake' | 'loading' | 'dashboard'>('landing');
  const [currentAudit, setCurrentAudit] = useState<AuditData | null>(null);
  const [history, setHistory] = useState<AuditData[]>([]);
  const [loadingContext, setLoadingContext] = useState<AuditContext | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const handleStartNew = () => {
    setView('intake');
    setError(null);
  };

  const handleAuditSubmit = async (context: AuditContext) => {
    setLoadingContext(context);
    setView('loading');
    setError(null);

    try {
      const result = await runAudit(context);
      setCurrentAudit(result);
      setHistory(prev => [result, ...prev]);
      setView('dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during the audit.");
      setView('landing');
    }
  };

  const handleViewAudit = (audit: AuditData) => {
    setCurrentAudit(audit);
    setView('dashboard');
  };

  const handleDeleteAudit = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-6 py-12 lg:py-24"
          >
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              <div className="flex-grow space-y-8 lg:max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-bold tracking-tight">
                  <Sparkles className="w-4 h-4" /> Powered by Gemini 2.0 Flash
                </div>
                
                <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
                  AUDIT <span className="text-zinc-400">YOUR</span> UX <br />
                  <span className="italic font-serif font-light text-zinc-500">with</span> AI.
                </h1>
                
                <p className="text-xl text-zinc-500 leading-relaxed max-w-lg">
                  Stop guessing. Get a production-grade UX and accessibility audit in 60 seconds. 
                  Personalized to your audience, platform, and goals.
                </p>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-900">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleStartNew}
                  className="group relative inline-flex items-center gap-4 px-10 py-6 bg-zinc-900 text-white rounded-full text-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-zinc-200"
                >
                  Start New Audit
                  <Plus className="w-6 h-6 transition-transform group-hover:rotate-90" />
                </button>
              </div>

              <div className="w-full lg:w-96 shrink-0 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                    <History className="w-4 h-4" /> Recent Audits
                  </h3>
                  <span className="text-xs font-bold text-zinc-300">{history.length} total</span>
                </div>

                <div className="space-y-3">
                  {history.length === 0 ? (
                    <div className="p-8 rounded-3xl border-2 border-dashed border-zinc-100 text-center space-y-2">
                      <p className="text-sm font-medium text-zinc-400">No audits yet.</p>
                      <p className="text-xs text-zinc-300">Your history will appear here.</p>
                    </div>
                  ) : (
                    history.map(audit => (
                      <button
                        key={audit.id}
                        onClick={() => handleViewAudit(audit)}
                        className="w-full p-5 rounded-2xl border border-zinc-100 bg-white hover:border-zinc-900 hover:shadow-lg transition-all text-left group relative overflow-hidden"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                            {new Date(audit.timestamp).toLocaleDateString()}
                          </span>
                          <div className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest",
                            audit.overallScore > 80 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                          )}>
                            Score: {audit.overallScore}
                          </div>
                        </div>
                        <h4 className="font-bold text-zinc-900 truncate pr-8">{audit.productName}</h4>
                        <p className="text-xs text-zinc-500 mt-1 truncate">{audit.context.description}</p>
                        
                        <button
                          onClick={(e) => handleDeleteAudit(audit.id, e)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 rounded-full transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'intake' && (
          <motion.div
            key="intake"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <IntakeForm onSubmit={handleAuditSubmit} />
          </motion.div>
        )}

        {view === 'loading' && loadingContext && (
          <LoadingScreen 
            productName={loadingContext.productName}
            audience={loadingContext.audience}
            goal={loadingContext.goals[0]}
          />
        )}

        {view === 'dashboard' && currentAudit && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AuditDashboard 
              data={currentAudit} 
              onBack={() => setView('landing')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
