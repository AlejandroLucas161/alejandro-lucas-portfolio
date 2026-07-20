'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Box, Shield, Zap } from 'lucide-react';
import {
  ENGINEERING_PRINCIPLES,
  type EngineeringPrincipleIcon,
} from '@/config/cv-data';

const ICONS: Record<
  EngineeringPrincipleIcon,
  typeof Shield
> = {
  shield: Shield,
  zap: Zap,
  box: Box,
};

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32 } },
} as const;

export function EngineeringPrinciplesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="engineering-principles"
      className="mt-24 pt-10 border-t border-slate-800 scroll-mt-24"
      aria-labelledby="engineering-principles-heading"
    >
      <h2
        id="engineering-principles-heading"
        className="text-2xl md:text-3xl font-black tracking-tight text-white"
      >
        {t('principles.section_title')}
      </h2>

      <motion.ul
        className="mt-10 grid gap-6 md:grid-cols-3"
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
      >
        {ENGINEERING_PRINCIPLES.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <motion.li
              key={item.id}
              variants={itemVariants}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">
                {t(`principles.${item.id}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {t(`principles.${item.id}.body`)}
              </p>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
