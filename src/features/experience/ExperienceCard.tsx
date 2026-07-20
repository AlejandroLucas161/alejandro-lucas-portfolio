'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { ExperienceKey } from '@/config/cv-data';

export type ExperienceCardProps = Readonly<{
  experienceKey: ExperienceKey;
}>;

export function ExperienceCard({ experienceKey }: ExperienceCardProps) {
  const { t } = useTranslation();

  const rawTags = t(`experience.${experienceKey}.tags`, {
    returnObjects: true,
  });
  const tags = Array.isArray(rawTags) ? (rawTags as string[]) : [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-surface-hover"
    >
      <p className="text-lg font-bold leading-snug tracking-tight text-ink [overflow-wrap:normal] hyphens-none">
        {t(`experience.${experienceKey}.company`)}
      </p>
      <p className="mt-1 text-sm font-semibold text-accent [overflow-wrap:normal] hyphens-none">
        {t(`experience.${experienceKey}.role`)}
      </p>

      <p className="mt-4 flex-1 text-pretty leading-relaxed text-ink-faint [overflow-wrap:normal] hyphens-none">
        {t(`experience.${experienceKey}.description`)}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-canvas px-2.5 py-1 text-xs font-semibold text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
