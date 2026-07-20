import { cookies } from 'next/headers';
import {
  DEFAULT_LNG,
  LNG_STORAGE_KEY,
  type AppLocale,
} from '@/lib/i18n-constants';

export type { AppLocale };

/** Idioma para RSC (cookie `portfolioLng`, misma clave que en el cliente). */
export async function getRequestLocale(): Promise<AppLocale> {
  const jar = await cookies();
  const stored = jar.get(LNG_STORAGE_KEY)?.value;
  if (stored === 'en' || stored === 'es') return stored;
  return DEFAULT_LNG;
}
