'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  RECOMMENDATION_ORDER,
  type RecommendationKey,
} from '@/config/cv-data';

function TimelineCopy({
  itemKey,
}: Readonly<{
  itemKey: RecommendationKey;
}>) {
  const { t } = useTranslation();
  const company = t(`recommendations.items.${itemKey}.company`);

  return (
    <article>
      <p className="text-base font-bold leading-snug tracking-tight text-ink [overflow-wrap:normal] hyphens-none sm:text-lg">
        {t(`recommendations.items.${itemKey}.author`)}
      </p>
      {company ? (
        <p className="mt-1 text-xs font-medium text-accent [overflow-wrap:normal] hyphens-none">
          {company}
        </p>
      ) : null}
      <blockquote className="mt-3 text-pretty text-sm leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none sm:text-[0.9375rem]">
        “{t(`recommendations.items.${itemKey}.quote`)}”
      </blockquote>
    </article>
  );
}

function RecommendationTimelineItem({
  itemKey,
  index,
  isLast,
}: Readonly<{
  itemKey: RecommendationKey;
  index: number;
  isLast: boolean;
}>) {
  const isLeft = index % 2 === 0;
  const spacing = isLast ? '' : 'pb-10 md:pb-14';

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35 }}
    >
      {/* Mobile: spine left, text right */}
      <div className={`grid grid-cols-[2rem_1fr] gap-x-4 md:hidden ${spacing}`}>
        <div className="relative flex justify-center pt-1.5" aria-hidden>
          <span className="size-3 shrink-0 rounded-full bg-accent ring-4 ring-canvas" />
        </div>
        <TimelineCopy itemKey={itemKey} />
      </div>

      {/* Desktop: alternating sides around center spine */}
      <div
        className={`hidden md:grid md:grid-cols-[1fr_2.5rem_1fr] ${spacing}`}
      >
        <div className="pr-8 text-right">
          {isLeft ? <TimelineCopy itemKey={itemKey} /> : null}
        </div>
        <div className="relative flex justify-center pt-1.5" aria-hidden>
          <span className="size-3.5 shrink-0 rounded-full bg-accent ring-4 ring-canvas" />
        </div>
        <div className="pl-8 text-left">
          {!isLeft ? <TimelineCopy itemKey={itemKey} /> : null}
        </div>
      </div>
    </motion.li>
  );
}

export function RecommendationsSection() {
  const { t } = useTranslation();

  return (
    <section
      id="recommendations"
      className="mt-24 scroll-mt-24 border-t border-line pt-10"
      aria-labelledby="recommendations-heading"
    >
      <h2
        id="recommendations-heading"
        className="text-2xl font-bold tracking-tight text-ink md:text-3xl"
      >
        {t('recommendations.title')}
      </h2>

      <ol className="relative mt-12">
        {/* Continuous spine: mobile (left) */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 bottom-6 left-[0.9375rem] w-px bg-line md:hidden"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-[0.9375rem] h-6 w-px bg-gradient-to-b from-line to-transparent md:hidden"
        />

        {/* Continuous spine: desktop (center) */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 bottom-6 left-1/2 hidden w-px -translate-x-1/2 bg-line md:block"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-6 w-px -translate-x-1/2 bg-gradient-to-b from-line to-transparent md:block"
        />

        {RECOMMENDATION_ORDER.map((key, index) => (
          <RecommendationTimelineItem
            key={key}
            itemKey={key}
            index={index}
            isLast={index === RECOMMENDATION_ORDER.length - 1}
          />
        ))}
      </ol>
    </section>
  );
}
