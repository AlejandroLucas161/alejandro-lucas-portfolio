'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CV_DATA,
  RECOMMENDATION_ORDER,
  type RecommendationKey,
} from '@/config/cv-data';

function RecommendationComment({
  itemKey,
}: Readonly<{
  itemKey: RecommendationKey;
}>) {
  const { t } = useTranslation();
  const company = t(`recommendations.items.${itemKey}.company`);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.3 }}
      className="border-l-2 border-line pl-5 sm:pl-6"
    >
      <header className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <p className="text-sm font-semibold text-ink [overflow-wrap:normal] hyphens-none">
          {t(`recommendations.items.${itemKey}.author`)}
        </p>
        {company ? (
          <p className="text-xs font-medium text-ink-faint [overflow-wrap:normal] hyphens-none">
            · {company}
          </p>
        ) : null}
      </header>

      <blockquote className="mt-2.5 text-pretty text-[0.9375rem] leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none">
        {t(`recommendations.items.${itemKey}.quote`)}
      </blockquote>
    </motion.article>
  );
}

export function RecommendationsSection() {
  const { t } = useTranslation();

  return (
    <section
      id="recommendations"
      className="scroll-mt-28 border-t border-line py-16 md:scroll-mt-24"
      aria-labelledby="recommendations-heading"
    >
      <h2
        id="recommendations-heading"
        className="text-2xl font-bold tracking-tight text-ink md:text-3xl"
      >
        {t('recommendations.title')}
      </h2>

      <div className="mt-10 max-w-2xl space-y-8">
        {RECOMMENDATION_ORDER.map((key) => (
          <RecommendationComment key={key} itemKey={key} />
        ))}
      </div>

      <p className="mt-10">
        <a
          href={CV_DATA.contact.linkedinRecommendations}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          {t('recommendations.linkedin')}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </p>
    </section>
  );
}
