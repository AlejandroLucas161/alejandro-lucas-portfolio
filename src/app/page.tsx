import type { Metadata } from 'next';
import { HomePageClient } from '@/features/home/HomePageClient';
import { getServerDictionary } from '@/lib/server-dictionary';
import { getRequestLocale } from '@/lib/server-locale';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const dict = getServerDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default function Home() {
  return <HomePageClient />;
}
