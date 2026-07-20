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
      className="group flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 transition-colors hover:bg-surface-hover"
    >
      <Languages
        size={14}
        className="text-ink-faint transition-colors group-hover:text-accent"
      />
      <span className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">
        {targetIsEn ? t('nav.locale_code_en') : t('nav.locale_code_es')}
      </span>
    </motion.button>
  );
};
