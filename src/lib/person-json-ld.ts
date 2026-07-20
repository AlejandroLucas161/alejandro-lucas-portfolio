import { CV_DATA } from '@/config/cv-data';
import type { TranslationDict } from '@/lib/server-dictionary';

export function buildPersonJsonLd(dict: TranslationDict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: CV_DATA.name,
    jobTitle: dict.hero.role,
    description: dict.meta.description,
    email: CV_DATA.contact.email,
    telephone: `+${CV_DATA.contact.phoneE164}`,
    url: 'https://github.com/AlejandroLucas161',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Capital Federal',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    sameAs: [CV_DATA.contact.linkedin, CV_DATA.contact.github],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'Frontend Engineering',
      'Cursor',
      'Claude Code',
    ],
  } as const;
}
