'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Zap, Terminal } from 'lucide-react';

export function SentinelPreview() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full border border-slate-800 rounded-xl bg-slate-900/50 overflow-hidden shadow-xl"
    >
      <div className="bg-slate-900/80 px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex gap-1.5">
          <div className="h-2 w-2 rounded-full bg-slate-600" />
          <div className="h-2 w-2 rounded-full bg-slate-600" />
          <div className="h-2 w-2 rounded-full bg-slate-600" />
        </div>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
          <Terminal size={12} className="text-slate-500" />
          {t('sentinel.title')}
        </div>
      </div>

      <div className="p-5 font-mono text-xs lg:text-sm space-y-3">
        <div className="flex gap-2">
          <span className="text-emerald-500/90 font-bold tracking-widest">→</span>
          <span className="text-slate-400">{t('sentinel.status')}</span>
        </div>

        <div className="rounded-lg border border-slate-800/90 bg-slate-950/40 px-3 py-2.5 border-l-2 border-l-amber-500/50">
          <span className="text-amber-400/90 font-semibold block mb-1 text-[11px]">
            {t('sentinel.finding_critical')}
          </span>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            {t('sentinel.finding_critical_body')}
          </p>
        </div>

        <div className="rounded-lg border border-slate-800/90 bg-slate-950/40 px-3 py-2.5 border-l-2 border-l-emerald-500/45">
          <span className="text-emerald-400/90 font-semibold block mb-1 text-[11px]">
            {t('sentinel.finding_success')}
          </span>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            {t('sentinel.finding_success_body')}
          </p>
        </div>

        <div className="pt-3 flex items-center justify-between border-t border-slate-800/60">
          <div className="flex items-center gap-2 text-slate-600 text-[11px]">
            <Zap size={13} className="text-emerald-500/40" />
            <span>{t('sentinel.review_ready')}</span>
          </div>
          <ShieldCheck size={15} className="text-emerald-500/35" />
        </div>
      </div>
    </motion.div>
  );
}
