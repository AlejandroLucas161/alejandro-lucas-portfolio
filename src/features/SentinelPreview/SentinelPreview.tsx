'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Zap, Terminal } from 'lucide-react';

export const SentinelPreview = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-xl bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl overflow-hidden shadow-2xl"
    >
      <div className="bg-slate-800/50 px-4 py-2 flex items-center justify-between border-b border-slate-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
        </div>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
          <Terminal size={12} />
          {t('sentinel.title')}
        </div>
      </div>

      <div className="p-6 font-mono text-xs lg:text-sm space-y-4">
        <div className="flex gap-2">
          <span className="text-emerald-500 font-bold tracking-widest">→</span>
          <span className="text-slate-300 italic">{t('sentinel.status')}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-red-500/10 border-l-2 border-red-500 p-3"
        >
          <span className="text-red-400 font-bold block mb-1">
            {t('sentinel.finding_critical')}
          </span>
          <p className="text-slate-400 text-[11px]">
            [DEV] src/ds/atoms/Button.tsx: Interface mismatch with Figma design
            tokens.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="bg-emerald-500/10 border-l-2 border-emerald-500 p-3"
        >
          <span className="text-emerald-400 font-bold block mb-1">
            {t('sentinel.finding_success')}
          </span>
          <p className="text-slate-400 text-[11px]">
            State Management: Zustand store optimized. Immutability verified.
          </p>
        </motion.div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-800/50">
          <div className="flex items-center gap-2 text-slate-500">
            <Zap size={14} className="text-yellow-500" />
            <span>Review ready: sentinel-report.md</span>
          </div>
          <ShieldCheck size={16} className="text-emerald-500/50" />
        </div>
      </div>
    </motion.div>
  );
};
