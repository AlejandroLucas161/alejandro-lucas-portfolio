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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl border border-slate-800 bg-slate-950/30 p-6 backdrop-blur-sm hover:border-emerald-600/40 hover:bg-slate-950/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-white font-bold tracking-tight text-lg leading-snug">
            {t(`experience.${experienceKey}.company`)}
          </p>
          <p className="mt-1 text-sm text-emerald-400 font-semibold">
            {t(`experience.${experienceKey}.role`)}
          </p>
        </div>
      </div>

      <p className="mt-4 text-slate-400 leading-relaxed">
        {t(`experience.${experienceKey}.description`)}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-semibold text-slate-300/90 bg-slate-900/70 border border-slate-800 px-2.5 py-1 rounded-full group-hover:border-emerald-600/30 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
