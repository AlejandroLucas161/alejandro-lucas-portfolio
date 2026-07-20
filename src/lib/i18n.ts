import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from '../locales/en/translation.json';
import esTranslation from '../locales/es/translation.json';
import { DEFAULT_LNG } from '@/lib/i18n-constants';

export { DEFAULT_LNG, LNG_STORAGE_KEY } from '@/lib/i18n-constants';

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
