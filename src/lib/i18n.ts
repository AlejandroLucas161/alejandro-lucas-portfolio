import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from '../locales/en/translation.json';
import esTranslation from '../locales/es/translation.json';

/** Idioma del primer paint (SSR + hidratación); la preferencia del usuario se aplica en el cliente tras montar. */
export const DEFAULT_LNG = 'es' as const;

export const LNG_STORAGE_KEY = 'portfolioLng';

i18n.use(initReactI18next).init({
  lng: DEFAULT_LNG,
  resources: {
    en: { translation: enTranslation },
    es: { translation: esTranslation },
  },
  fallbackLng: DEFAULT_LNG,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
