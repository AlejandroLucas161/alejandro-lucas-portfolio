'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { LNG_STORAGE_KEY } from '@/lib/i18n';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLng = i18n.language.startsWith('es') ? 'en' : 'es';
    void i18n.changeLanguage(nextLng);
    try {
      localStorage.setItem(LNG_STORAGE_KEY, nextLng);
    } catch {
      // ignore
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-emerald-500/50 transition-all group"
    >
      <Languages
        size={14}
        className="text-slate-400 group-hover:text-emerald-400"
      />
      <span className="text-[10px] font-bold tracking-widest text-slate-300 uppercase">
        {i18n.language.startsWith('es') ? 'EN' : 'ES'}
      </span>
    </motion.button>
  );
};
