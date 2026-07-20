'use client';

import { useTranslation } from 'react-i18next';
import {
  RECOMMENDATION_ORDER,
  type RecommendationKey,
} from '@/config/cv-data';

function RecommendationCard({
  itemKey,
  ariaHidden,
}: Readonly<{
  itemKey: RecommendationKey;
  ariaHidden?: boolean;
}>) {
  const { t } = useTranslation();
  const company = t(`recommendations.items.${itemKey}.company`);

  return (
    <article
      aria-hidden={ariaHidden || undefined}
      className="flex w-[min(20rem,85vw)] shrink-0 flex-col rounded-2xl border border-line bg-surface p-5"
    >
      <blockquote className="h-[5.75rem] text-pretty text-[0.9375rem] leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none">
        “{t(`recommendations.items.${itemKey}.quote`)}”
      </blockquote>
      <footer className="mt-3 border-t border-line pt-3">
        <p className="text-sm font-semibold leading-snug text-ink [overflow-wrap:normal] hyphens-none">
          {t(`recommendations.items.${itemKey}.author`)}
        </p>
        <p className="mt-1 min-h-[1rem] text-xs font-medium leading-snug text-ink-faint [overflow-wrap:normal] hyphens-none">
          {company || '\u00a0'}
        </p>
      </footer>
    </article>
  );
}

export function RecommendationsSection() {
  const { t } = useTranslation();
  const track = [...RECOMMENDATION_ORDER, ...RECOMMENDATION_ORDER];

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

      <div className="group relative mt-8 -mx-6 overflow-hidden px-6">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas to-transparent sm:w-16"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas to-transparent sm:w-16"
          aria-hidden
        />

        <div className="recommendations-marquee flex w-max items-stretch gap-5 py-1 group-hover:[animation-play-state:paused]">
          {track.map((key, index) => (
            <RecommendationCard
              key={`${key}-${index}`}
              itemKey={key}
              ariaHidden={index >= RECOMMENDATION_ORDER.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
