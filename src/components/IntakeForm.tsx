import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Upload, Check, Info, Search, Layout, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { AuditContext, SeoContext, OptimizationContext } from '../types';

interface IntakeFormProps {
  onSubmitUx: (data: AuditContext) => void;
  onSubmitSeo: (data: SeoContext) => void;
  onSubmitOptimization: (data: OptimizationContext) => void;
}


const AUDIENCE_OPTIONS = [
  "General public",
  "Business professionals",
  "Elderly users (65+)",
  "People with disabilities",
  "Children / teenagers",
  "Non-native language speakers",
  "Mobile-first users",
  "Technical / developer audience"
];

const GOAL_OPTIONS = [
  "Complete a purchase / checkout",
  "Sign up / create an account",
  "Find information / read content",
  "Book / schedule something",
  "Fill out a form",
  "Explore / browse",
  "Use a tool or dashboard",
  "Contact or get support"
];

const PLATFORM_OPTIONS = [
  "Desktop web",
  "Mobile web",
  "Both equally",
  "Native mobile app",
  "Web app / SaaS dashboard"
];

const CONCERN_OPTIONS = [
  "Users are confused or getting lost",
  "Too many people drop off before converting",
  "It doesn't work well on mobile",
  "It may not be accessible to disabled users",
  "The design looks outdated",
  "Forms or flows feel too complicated",
  "It loads or responds too slowly",
  "I don't know — audit everything"
];

const INTENT_OPTIONS = [
  { id: 'informational', label: 'Informational', description: 'Users looking for answers or learning' },
  { id: 'transactional', label: 'Transactional', description: 'Users looking to buy or complete a task' },
  { id: 'navigational', label: 'Navigational', description: 'Users looking for a specific page or site' }
];

const OPTIMIZE_OPTIONS = [
  { id: 'traditional', label: 'Traditional Search', description: 'Google, Bing, etc.' },
  { id: 'ai', label: 'AI Overviews', description: 'ChatGPT, Perplexity, Google AI Overviews' },
  { id: 'both', label: 'Both', description: 'Comprehensive optimization' }
];

// Vercel rejects requests over 4.5 MB, so scale screenshots down before sending.
async function shrinkImage(file: File, maxSide = 1600): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export default function IntakeForm({ onSubmitUx, onSubmitSeo, onSubmitOptimization }: IntakeFormProps) {
  const [auditType, setAuditType] = useState<'ux' | 'seo' | 'optimization'>('ux');
  const [step, setStep] = useState(0);
  
  // UX Form Data
  const [uxData, setUxData] = useState<AuditContext>({
    productName: '',
    description: '',
    audience: [],
    goals: [],
    platform: '',
    concerns: [],
    focusArea: '',
    fullDescription: '',
    imageData: ''
  });

  // SEO Form Data
  const [seoData, setSeoData] = useState<SeoContext>({
    productName: '',
    url: '',
    keywords: [],
    competitors: [],
    intent: 'informational',
    optimizeFor: 'both',
    description: ''
  });

  // Optimization Form Data
  const [optData, setOptData] = useState<OptimizationContext>({
    productName: '',
    description: '',
    audience: [],
    goals: [],
    platform: '',
    concerns: [],
    focusArea: '',
    fullDescription: '',
    url: '',
    keywords: [],
    competitors: [],
    intent: 'informational',
    optimizeFor: 'both'
  });

  const uxSteps = 8;
  const seoSteps = 6;
  const optSteps = 6;
  const totalSteps = auditType === 'ux' ? uxSteps : auditType === 'seo' ? seoSteps : optSteps;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      if (auditType === 'ux') {
        onSubmitUx(uxData);
      } else if (auditType === 'seo') {
        onSubmitSeo(seoData);
      } else {
        onSubmitOptimization(optData);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const toggleMultiSelect = (field: keyof AuditContext, value: string, max?: number) => {
    setUxData(prev => {
      const current = (prev[field] as string[]) || [];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter(v => v !== value) };
      }
      if (max && current.length >= max) return prev;
      return { ...prev, [field]: [...current, value] };
    });
  };

  const toggleOptMultiSelect = (field: 'audience' | 'goals' | 'concerns', value: string, max?: number) => {
    setOptData(prev => {
      const current = (prev[field] as string[]) || [];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter(v => v !== value) };
      }
      if (max && current.length >= max) return prev;
      return { ...prev, [field]: [...current, value] };
    });
  };


  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imageData = await shrinkImage(file);
      setUxData(prev => ({ ...prev, imageData }));
    } catch (err) {
      console.error(err);
      alert("That image couldn't be read. Try a PNG or JPEG screenshot.");
    }
  };

  const renderUxStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What's the URL or name of the product you want audited?</h2>
            <input
              type="text"
              autoFocus
              placeholder="e.g. Acme SaaS or https://acme.com"
              className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
              value={uxData.productName}
              onChange={e => setUxData({ ...uxData, productName: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && uxData.productName && handleNext()}
            />
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">In one sentence, what does your product do?</h2>
            <p className="text-zinc-500 italic">e.g. "It helps freelancers send invoices"</p>
            <textarea
              autoFocus
              placeholder="Describe the core value..."
              className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent resize-none h-32"
              value={uxData.description}
              onChange={e => setUxData({ ...uxData, description: e.target.value })}
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Who is your primary audience?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AUDIENCE_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleMultiSelect('audience', opt)}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    uxData.audience.includes(opt)
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What do most users come to your product to do?</h2>
            <p className="text-zinc-500">Pick up to 2 main goals.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOAL_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleMultiSelect('goals', opt, 2)}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    uxData.goals.includes(opt)
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Where does your product primarily live?</h2>
            <div className="grid grid-cols-1 gap-3">
              {PLATFORM_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => setUxData({ ...uxData, platform: opt })}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    uxData.platform === opt
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What worries you most about your current UX?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONCERN_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleMultiSelect('concerns', opt)}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    uxData.concerns.includes(opt)
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Is there a specific page or flow to focus on?</h2>
            <p className="text-zinc-500">e.g. "The checkout flow", "The signup page", "Homepage"</p>
            <input
              type="text"
              autoFocus
              placeholder="Focus area (optional)"
              className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
              value={uxData.focusArea}
              onChange={e => setUxData({ ...uxData, focusArea: e.target.value })}
            />
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Tell us as much as you can about your product.</h2>
            <p className="text-zinc-500">The more detail you give, the more accurate your audit will be.</p>
            <textarea
              autoFocus
              placeholder="Paste description, list pages, mention colors, fonts, or known issues..."
              className="w-full p-4 text-lg border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-48"
              value={uxData.fullDescription}
              onChange={e => setUxData({ ...uxData, fullDescription: e.target.value })}
            />
            
            <div className="mt-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className={cn(
                  "p-3 rounded-full border-2 border-dashed transition-all",
                  uxData.imageData ? "border-emerald-500 bg-emerald-50" : "border-zinc-300 group-hover:border-zinc-900"
                )}>
                  {uxData.imageData ? <Check className="w-5 h-5 text-emerald-600" /> : <Upload className="w-5 h-5 text-zinc-500 group-hover:text-zinc-900" />}
                </div>
                <span className="text-sm font-medium text-zinc-600 group-hover:text-zinc-900">
                  {uxData.imageData ? "Image uploaded!" : "Upload a screenshot (optional)"}
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderSeoStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What's the URL and name of the product?</h2>
            <div className="space-y-4">
              <input
                type="text"
                autoFocus
                placeholder="Product Name"
                className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
                value={seoData.productName}
                onChange={e => setSeoData({ ...seoData, productName: e.target.value })}
              />
              <input
                type="text"
                placeholder="Live URL (e.g. https://acme.com)"
                className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
                value={seoData.url}
                onChange={e => setSeoData({ ...seoData, url: e.target.value })}
              />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What are your target keywords?</h2>
            <p className="text-zinc-500 italic">Separate with commas (e.g. "invoice tool, freelance billing")</p>
            <textarea
              autoFocus
              placeholder="Enter keywords..."
              className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent resize-none h-32"
              value={seoData.keywords.join(', ')}
              onChange={e => setSeoData({ ...seoData, keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k !== '') })}
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Who are your main competitors?</h2>
            <p className="text-zinc-500 italic">Enter URLs (e.g. "https://competitor.com")</p>
            <textarea
              autoFocus
              placeholder="Enter competitor URLs..."
              className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent resize-none h-32"
              value={seoData.competitors.join(', ')}
              onChange={e => setSeoData({ ...seoData, competitors: e.target.value.split(',').map(k => k.trim()).filter(k => k !== '') })}
            />
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What is the primary search intent?</h2>
            <div className="grid grid-cols-1 gap-3">
              {INTENT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSeoData({ ...seoData, intent: opt.id as any })}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    seoData.intent === opt.id
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  <div className="font-bold">{opt.label}</div>
                  <div className={cn("text-xs", seoData.intent === opt.id ? "text-zinc-300" : "text-zinc-500")}>{opt.description}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What do you want to optimize for?</h2>
            <div className="grid grid-cols-1 gap-3">
              {OPTIMIZE_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSeoData({ ...seoData, optimizeFor: opt.id as any })}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    seoData.optimizeFor === opt.id
                      ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                      : "border-zinc-100 hover:border-zinc-300 bg-white"
                  )}
                >
                  <div className="font-bold">{opt.label}</div>
                  <div className={cn("text-xs", seoData.optimizeFor === opt.id ? "text-zinc-300" : "text-zinc-500")}>{opt.description}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Briefly describe your product's SEO goals.</h2>
            <textarea
              autoFocus
              placeholder="e.g. Rank for 'invoice software', improve AI overview visibility..."
              className="w-full p-4 text-lg border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-48"
              value={seoData.description}
              onChange={e => setSeoData({ ...seoData, description: e.target.value })}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const renderOptStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">What's your product name and URL?</h2>
            <div className="space-y-4">
              <input
                type="text"
                autoFocus
                placeholder="Product Name"
                className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
                value={optData.productName}
                onChange={e => setOptData({ ...optData, productName: e.target.value })}
              />
              <input
                type="text"
                placeholder="Live URL (e.g. https://acme.com)"
                className="w-full p-4 text-xl border-b-2 border-zinc-200 focus:border-zinc-900 outline-none transition-colors bg-transparent"
                value={optData.url}
                onChange={e => setOptData({ ...optData, url: e.target.value })}
              />
              <textarea
                placeholder="Core value proposition or 1-sentence elevator pitch"
                className="w-full p-4 text-lg border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-24"
                value={optData.description}
                onChange={e => setOptData({ ...optData, description: e.target.value })}
              />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Define your primary audience & goals</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Primary Audience (Select 1-2)</label>
                <div className="flex flex-wrap gap-2">
                  {AUDIENCE_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => toggleOptMultiSelect('audience', opt, 2)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm border font-medium transition-all",
                        optData.audience.includes(opt)
                          ? "bg-zinc-900 border-zinc-900 text-white"
                          : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Primary User Goals (Select 1-2)</label>
                <div className="flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => toggleOptMultiSelect('goals', opt, 2)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm border font-medium transition-all",
                        optData.goals.includes(opt)
                          ? "bg-zinc-900 border-zinc-900 text-white"
                          : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Target keywords and competitors</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Target Keywords (comma separated)</label>
                <textarea
                  placeholder="e.g. developer portal, api logging, telemetry monitor"
                  className="w-full p-4 text-base border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-24"
                  value={optData.keywords.join(', ')}
                  onChange={e => setOptData({ ...optData, keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k !== '') })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Competitors (comma separated)</label>
                <textarea
                  placeholder="e.g. https://datadog.com, https://loggly.com"
                  className="w-full p-4 text-base border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-24"
                  value={optData.competitors.join(', ')}
                  onChange={e => setOptData({ ...optData, competitors: e.target.value.split(',').map(k => k.trim()).filter(k => k !== '') })}
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Platform details, focus areas & concerns</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Product Platform</label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORM_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => setOptData({ ...optData, platform: opt })}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm border font-medium transition-all",
                        optData.platform === opt
                          ? "bg-zinc-900 border-zinc-900 text-white"
                          : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Key Focus Area</label>
                <input
                  type="text"
                  placeholder="e.g. Copywriting, Conversion funnel, E-E-A-T trust signals"
                  className="w-full p-3 border-2 border-zinc-100 rounded-xl focus:border-zinc-900 outline-none transition-colors"
                  value={optData.focusArea}
                  onChange={e => setOptData({ ...optData, focusArea: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Top Product Concerns (Select up to 2)</label>
                <div className="flex flex-wrap gap-2">
                  {CONCERN_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => toggleOptMultiSelect('concerns', opt, 2)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm border font-medium transition-all",
                        optData.concerns.includes(opt)
                          ? "bg-zinc-900 border-zinc-900 text-white"
                          : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Search intent & optimization target</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Primary Search Intent</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {INTENT_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setOptData({ ...optData, intent: opt.id as any })}
                      className={cn(
                        "p-4 text-left rounded-xl border-2 transition-all duration-200",
                        optData.intent === opt.id
                          ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                          : "border-zinc-100 hover:border-zinc-300 bg-white"
                      )}
                    >
                      <div className="font-bold text-sm">{opt.label}</div>
                      <div className={cn("text-[10px] mt-1 leading-snug", optData.intent === opt.id ? "text-zinc-300" : "text-zinc-500")}>
                        {opt.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Optimization Target</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {OPTIMIZE_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setOptData({ ...optData, optimizeFor: opt.id as any })}
                      className={cn(
                        "p-4 text-left rounded-xl border-2 transition-all duration-200",
                        optData.optimizeFor === opt.id
                          ? "border-zinc-900 bg-zinc-900 text-white shadow-lg scale-[1.02]"
                          : "border-zinc-100 hover:border-zinc-300 bg-white"
                      )}
                    >
                      <div className="font-bold text-sm">{opt.label}</div>
                      <div className={cn("text-[10px] mt-1 leading-snug", optData.optimizeFor === opt.id ? "text-zinc-300" : "text-zinc-500")}>
                        {opt.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Provide full product details and existing copy</h2>
            <p className="text-zinc-500 text-xs leading-relaxed">
              Paste in details about your product features, current hero text, founders, or compliance specs. The Advanced Optimization Engine will rewrite and build E-E-A-T and conversion blocks from this.
            </p>
            <textarea
              autoFocus
              placeholder="Paste existing homepage content, feature list, about info, or any detailed notes..."
              className="w-full p-4 text-base border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 outline-none transition-colors bg-white h-56"
              value={optData.fullDescription}
              onChange={e => setOptData({ ...optData, fullDescription: e.target.value })}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const isNextDisabled = () => {
    if (auditType === 'ux') {
      if (step === 0) return !uxData.productName;
      if (step === 1) return !uxData.description;
      if (step === 2) return uxData.audience.length === 0;
      if (step === 3) return uxData.goals.length === 0;
      if (step === 4) return !uxData.platform;
      if (step === 5) return uxData.concerns.length === 0;
      if (step === 7) return !uxData.fullDescription;
    } else if (auditType === 'seo') {
      if (step === 0) return !seoData.productName || !seoData.url;
      if (step === 1) return seoData.keywords.length === 0;
      if (step === 5) return !seoData.description;
    } else {
      if (step === 0) return !optData.productName || !optData.url || !optData.description;
      if (step === 1) return optData.audience.length === 0 || optData.goals.length === 0;
      if (step === 2) return optData.keywords.length === 0;
      if (step === 3) return !optData.platform || optData.concerns.length === 0 || !optData.focusArea;
      if (step === 5) return !optData.fullDescription;
    }
    return false;
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 min-h-[80vh] flex flex-col">
      {/* Audit Type Toggle (Only on first step) */}
      {step === 0 && (
        <div className="flex bg-zinc-100 p-1 rounded-2xl mb-12 self-start flex-wrap gap-1">
          <button
            onClick={() => { setAuditType('ux'); setStep(0); }}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
              auditType === 'ux' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Layout className="w-4 h-4" />
            UX Audit
          </button>
          <button
            onClick={() => { setAuditType('seo'); setStep(0); }}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
              auditType === 'seo' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Search className="w-4 h-4" />
            SEO & AI EO
          </button>
          <button
            onClick={() => { setAuditType('optimization'); setStep(0); }}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
              auditType === 'optimization' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            Optimization Engine
          </button>
        </div>
      )}

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-zinc-100 rounded-full mb-12 overflow-hidden">
        <motion.div
          className="h-full bg-zinc-900"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "circOut" }}
        />
      </div>

      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${auditType}-${step}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {auditType === 'ux' ? renderUxStep() : auditType === 'seo' ? renderSeoStep() : renderOptStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={handleBack}
          disabled={step === 0}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all",
            step === 0 ? "opacity-0 pointer-events-none" : "hover:bg-zinc-100 text-zinc-600"
          )}
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={isNextDisabled()}
          className={cn(
            "flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all shadow-xl",
            isNextDisabled() ? "bg-zinc-200 cursor-not-allowed shadow-none" : "bg-zinc-900 hover:bg-zinc-800 hover:scale-105 active:scale-95"
          )}
        >
          {step === totalSteps - 1 ? "Run Optimization" : "Continue"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

