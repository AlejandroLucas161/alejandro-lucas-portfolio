import enTranslation from '@/locales/en/translation.json';
import esTranslation from '@/locales/es/translation.json';
import type { AppLocale } from '@/lib/i18n-constants';

export type TranslationDict = typeof enTranslation;

export function getServerDictionary(locale: AppLocale): TranslationDict {
  return (locale === 'en' ? enTranslation : esTranslation) as TranslationDict;
}
