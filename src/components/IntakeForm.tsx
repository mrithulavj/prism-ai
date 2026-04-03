import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Upload, Check, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { AuditContext } from '../types';

interface IntakeFormProps {
  onSubmit: (data: AuditContext) => void;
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

export default function IntakeForm({ onSubmit }: IntakeFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<AuditContext>({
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

  const totalSteps = 8;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      onSubmit(formData);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const toggleMultiSelect = (field: keyof AuditContext, value: string, max?: number) => {
    setFormData(prev => {
      const current = (prev[field] as string[]) || [];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter(v => v !== value) };
      }
      if (max && current.length >= max) return prev;
      return { ...prev, [field]: [...current, value] };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageData: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const renderStep = () => {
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
              value={formData.productName}
              onChange={e => setFormData({ ...formData, productName: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && formData.productName && handleNext()}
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
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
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
                    formData.audience.includes(opt)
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
                    formData.goals.includes(opt)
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
                  onClick={() => setFormData({ ...formData, platform: opt })}
                  className={cn(
                    "p-4 text-left rounded-xl border-2 transition-all duration-200",
                    formData.platform === opt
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
                    formData.concerns.includes(opt)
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
              value={formData.focusArea}
              onChange={e => setFormData({ ...formData, focusArea: e.target.value })}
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
              value={formData.fullDescription}
              onChange={e => setFormData({ ...formData, fullDescription: e.target.value })}
            />
            
            <div className="mt-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className={cn(
                  "p-3 rounded-full border-2 border-dashed transition-all",
                  formData.imageData ? "border-emerald-500 bg-emerald-50" : "border-zinc-300 group-hover:border-zinc-900"
                )}>
                  {formData.imageData ? <Check className="w-5 h-5 text-emerald-600" /> : <Upload className="w-5 h-5 text-zinc-500 group-hover:text-zinc-900" />}
                </div>
                <span className="text-sm font-medium text-zinc-600 group-hover:text-zinc-900">
                  {formData.imageData ? "Image uploaded!" : "Upload a screenshot (optional)"}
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

  const isNextDisabled = () => {
    if (step === 0) return !formData.productName;
    if (step === 1) return !formData.description;
    if (step === 2) return formData.audience.length === 0;
    if (step === 3) return formData.goals.length === 0;
    if (step === 4) return !formData.platform;
    if (step === 5) return formData.concerns.length === 0;
    if (step === 7) return !formData.fullDescription;
    return false;
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 min-h-[80vh] flex flex-col">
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
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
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
          {step === totalSteps - 1 ? "Run Audit" : "Continue"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
