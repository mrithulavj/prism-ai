import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Search, ShieldCheck, Zap } from 'lucide-react';

interface LoadingScreenProps {
  productName: string;
  audience: string[];
  goal: string;
}

const MESSAGES = [
  { text: "Scanning [productName] for usability issues...", icon: Search },
  { text: "Checking accessibility for [audience]...", icon: ShieldCheck },
  { text: "Evaluating [goal] flow...", icon: Zap },
  { text: "Generating vibe prompts for every fix...", icon: Sparkles },
];

export default function LoadingScreen({ productName, audience, goal }: LoadingScreenProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentMessage = MESSAGES[index];
  const Icon = currentMessage.icon;

  const formattedText = currentMessage.text
    .replace('[productName]', productName)
    .replace('[audience]', audience[0] || 'users')
    .replace('[goal]', goal.toLowerCase());

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6">
      <div className="relative w-24 h-24 mb-12">
        <motion.div
          className="absolute inset-0 border-4 border-zinc-100 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 border-4 border-zinc-900 rounded-full border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-zinc-900" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex flex-col items-center text-center max-w-md"
        >
          <div className="p-3 bg-zinc-50 rounded-2xl mb-4">
            <Icon className="w-6 h-6 text-zinc-900" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 mb-2">Analyzing...</h3>
          <p className="text-zinc-500 text-lg leading-relaxed">
            {formattedText}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-12 flex gap-1.5">
        {MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-zinc-900" : "w-1.5 bg-zinc-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
