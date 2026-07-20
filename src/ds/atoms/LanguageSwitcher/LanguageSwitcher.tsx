'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { LNG_STORAGE_KEY } from '@/lib/i18n-constants';

const ONE_YEAR_SEC = 60 * 60 * 24 * 365;

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const router = useRouter();

  const toggleLanguage = () => {
    const nextLng = i18n.language.startsWith('es') ? 'en' : 'es';
    void i18n.changeLanguage(nextLng);
    try {
      localStorage.setItem(LNG_STORAGE_KEY, nextLng);
      document.cookie = `${LNG_STORAGE_KEY}=${nextLng}; path=/; max-age=${ONE_YEAR_SEC}; SameSite=Lax`;
    } catch {
      // ignore
    }
    router.refresh();
  };

  const targetIsEn = i18n.language.startsWith('es');

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      aria-label={
        targetIsEn ? t('nav.switch_to_english') : t('nav.switch_to_spanish')
      }
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-emerald-500/50 transition-all group"
    >
      <Languages
        size={14}
        className="text-slate-400 group-hover:text-emerald-400"
      />
      <span className="text-[10px] font-bold tracking-widest text-slate-300 uppercase">
        {targetIsEn ? t('nav.locale_code_en') : t('nav.locale_code_es')}
      </span>
    </motion.button>
  );
};
