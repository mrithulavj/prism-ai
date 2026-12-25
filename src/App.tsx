import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, History, Plus, Trash2, AlertCircle, Search, Layout, Cpu } from 'lucide-react';
import IntakeForm from './components/IntakeForm';
import LoadingScreen from './components/LoadingScreen';
import AuditDashboard from './components/AuditDashboard';
import SeoDashboard from './components/SeoDashboard';
import OptimizationDashboard from './components/OptimizationDashboard';
import { runUxAudit, runSeoAudit, runDeepOptimization } from './services/api';
import { AuditContext, AuditData, SeoContext, SeoAuditData, OptimizationContext, AdvancedOptimizationData } from './types';
import { cn } from './lib/utils';

const STORAGE_KEY = 'audit_ai_history';

export default function App() {
  const [view, setView] = useState<'landing' | 'intake' | 'loading' | 'dashboard'>('landing');
  const [currentAudit, setCurrentAudit] = useState<AuditData | SeoAuditData | AdvancedOptimizationData | null>(null);
  const [history, setHistory] = useState<(AuditData | SeoAuditData | AdvancedOptimizationData)[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
      console.error("Failed to load history", e);
      return [];
    }
  });
  const [loadingContext, setLoadingContext] = useState<AuditContext | SeoContext | OptimizationContext | null>(null);
  const [error, setError] = useState<string | null>(null);


  // Save history
  useEffect(() => {
    // Screenshots would fill up localStorage within a few audits, so leave them out.
    const slim = JSON.stringify(history, (key, value) => (key === 'imageData' ? undefined : value));
    try {
      localStorage.setItem(STORAGE_KEY, slim);
    } catch (e) {
      console.error("Failed to save history", e);
    }
  }, [history]);

  const handleStartNew = () => {
    setView('intake');
    setError(null);
  };

  const handleUxSubmit = async (context: AuditContext) => {
    setLoadingContext(context);
    setView('loading');
    setError(null);

    try {
      const result = await runUxAudit(context);
      setCurrentAudit(result);
      setHistory(prev => [result, ...prev]);
      setView('dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during the UX audit.");
      setView('landing');
    }
  };

  const handleSeoSubmit = async (context: SeoContext) => {
    setLoadingContext(context);
    setView('loading');
    setError(null);

    try {
      const result = await runSeoAudit(context);
      setCurrentAudit(result);
      setHistory(prev => [result, ...prev]);
      setView('dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during the SEO audit.");
      setView('landing');
    }
  };

  const handleOptimizationSubmit = async (context: OptimizationContext) => {
    setLoadingContext(context);
    setView('loading');
    setError(null);

    try {
      const result = await runDeepOptimization(context);
      setCurrentAudit(result);
      setHistory(prev => [result, ...prev]);
      setView('dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during product optimization.");
      setView('landing');
    }
  };

  const handleViewAudit = (audit: AuditData | SeoAuditData | AdvancedOptimizationData) => {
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
            className="max-w-7xl mx-auto px-6 py-8 lg:py-16"
          >
            {/* Top Brand Header */}
            <div className="flex items-center justify-between pb-12 border-b border-zinc-100 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-zinc-900 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-zinc-200">
                  P
                </div>
                <div>
                  <span className="text-xl font-black tracking-tight text-zinc-900 block leading-none">PRISM</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 block mt-1">UX • SEO • GEO Optimization</span>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-zinc-500 bg-zinc-50 border border-zinc-200/60 px-3 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                Gemini-Powered Intelligence
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-16 items-start">
              <div className="flex-grow space-y-8 lg:max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-bold tracking-tight">
                  <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" /> Powered by Gemini Flash
                </div>
                
                <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
                  OPTIMIZE <span className="text-zinc-400">YOUR</span> PRODUCT <br />
                  <span className="italic font-serif font-light text-zinc-500">with</span> AI.
                </h1>
                
                <p className="text-xl text-zinc-500 leading-relaxed max-w-lg">
                  Stop guessing. Get production-grade UX, SEO, AI Search (GEO), or high-fidelity Copywriting optimizations in 60 seconds.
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
                  Start New Journey
                  <Plus className="w-6 h-6 transition-transform group-hover:rotate-90" />
                </button>
              </div>

              <div className="w-full lg:w-96 shrink-0 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                    <History className="w-4 h-4" /> Recent Audits & Runs
                  </h3>
                  <span className="text-xs font-bold text-zinc-300">{history.length} total</span>
                </div>

                <div className="space-y-3">
                  {history.length === 0 ? (
                    <div className="p-8 rounded-3xl border-2 border-dashed border-zinc-100 text-center space-y-2">
                      <p className="text-sm font-medium text-zinc-400">No runs yet.</p>
                      <p className="text-xs text-zinc-300">Your optimization runs will appear here.</p>
                    </div>
                  ) : (
                    history.map(audit => {
                      const score = audit.type === 'optimization' 
                        ? (audit as AdvancedOptimizationData).optimizationScore 
                        : audit.overallScore;
                      return (
                        <button
                          key={audit.id}
                          onClick={() => handleViewAudit(audit)}
                          className="w-full p-5 rounded-2xl border border-zinc-100 bg-white hover:border-zinc-900 hover:shadow-lg transition-all text-left group relative overflow-hidden"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {audit.type === 'ux' && <Layout className="w-3 h-3 text-zinc-400" />}
                              {audit.type === 'seo' && <Search className="w-3 h-3 text-zinc-400" />}
                              {audit.type === 'optimization' && <Cpu className="w-3 h-3 text-amber-500" />}
                              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                                {new Date(audit.timestamp).toLocaleDateString()}
                              </span>
                            </div>
                            <div className={cn(
                              "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest",
                              score > 80 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                            )}>
                              Score: {score}
                            </div>
                          </div>
                          <h4 className="font-bold text-zinc-900 truncate pr-8">{audit.productName}</h4>
                          <p className="text-xs text-zinc-500 mt-1 truncate">
                            {audit.type === 'ux' && (audit.context as AuditContext).description}
                            {audit.type === 'seo' && (audit.context as SeoContext).url}
                            {audit.type === 'optimization' && (audit.context as OptimizationContext).url}
                          </p>
                          
                          <button
                            onClick={(e) => handleDeleteAudit(audit.id, e)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 rounded-full transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </button>
                      );
                    })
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
            <IntakeForm 
              onSubmitUx={handleUxSubmit} 
              onSubmitSeo={handleSeoSubmit} 
              onSubmitOptimization={handleOptimizationSubmit} 
            />
          </motion.div>
        )}

        {view === 'loading' && loadingContext && (
          <LoadingScreen 
            productName={loadingContext.productName}
            audience={'audience' in loadingContext ? loadingContext.audience : ['SEO Searchers']}
            goal={'goals' in loadingContext ? loadingContext.goals[0] : 'SEO Optimization'}
          />
        )}

        {view === 'dashboard' && currentAudit && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {currentAudit.type === 'ux' ? (
              <AuditDashboard 
                data={currentAudit as AuditData} 
                onBack={() => setView('landing')} 
              />
            ) : currentAudit.type === 'seo' ? (
              <SeoDashboard 
                data={currentAudit as SeoAuditData} 
                onBack={() => setView('landing')} 
              />
            ) : (
              <OptimizationDashboard 
                data={currentAudit as AdvancedOptimizationData} 
                onBack={() => setView('landing')} 
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
