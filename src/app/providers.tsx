'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';
import { LNG_STORAGE_KEY } from '@/lib/i18n-constants';

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    try {
      const stored =
        localStorage.getItem(LNG_STORAGE_KEY) ??
        localStorage.getItem('i18nextLng');
      if (stored === 'en' || stored === 'es') {
        void i18n.changeLanguage(stored);
      }
    } catch {
      // private mode / no storage
    }
  }, []);

  useEffect(() => {
    const applyDocumentLang = (lng: string) => {
      document.documentElement.lang = lng.startsWith('es') ? 'es' : 'en';
    };
    applyDocumentLang(i18n.language);
    const onLanguageChanged = (lng: string) => applyDocumentLang(lng);
    i18n.on('languageChanged', onLanguageChanged);
    return () => {
      i18n.off('languageChanged', onLanguageChanged);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
