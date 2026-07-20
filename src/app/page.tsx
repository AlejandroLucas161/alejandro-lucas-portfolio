import type { Metadata } from 'next';
import { HomePageClient } from '@/features/home/HomePageClient';
import { buildPersonJsonLd } from '@/lib/person-json-ld';
import { getServerDictionary } from '@/lib/server-dictionary';
import { getRequestLocale } from '@/lib/server-locale';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const dict = getServerDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: 'profile',
    },
  };
}

export default async function Home() {
  const locale = await getRequestLocale();
  const dict = getServerDictionary(locale);
  const jsonLd = buildPersonJsonLd(dict);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
