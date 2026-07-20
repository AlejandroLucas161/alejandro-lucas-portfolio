'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from '@/ds/atoms';
import { ExperienceCard, Footer, RecommendationsSection } from '@/features';
import { CV_DATA, EXPERIENCE_ORDER, STACK_CATEGORY_ORDER } from '@/config/cv-data';

export function HomePageClient() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen bg-canvas font-sans text-ink">
      <div className="pointer-events-none absolute inset-0 bg-page-glow" aria-hidden />

      <nav className="fixed top-0 z-50 w-full border-b border-line/80 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
            aria-label={t('nav.brand_home')}
            className="text-xl font-bold tracking-tighter text-ink transition-colors hover:text-accent"
          >
            AL<span className="text-accent">.</span>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
            <a
              href="#experience"
              className="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
            >
              {t('nav.experience')}
            </a>
            <a
              href={`mailto:${CV_DATA.contact.email}`}
              className="text-sm text-ink-faint transition-colors hover:text-accent"
            >
              {t('nav.contact')}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <main className="relative mx-auto max-w-6xl px-6 pb-20">
        <section
          id="about"
          className="relative scroll-mt-24 overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
          aria-labelledby="hero-name"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {t('hero.role')}
            </p>

            <h1
              id="hero-name"
              className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              {CV_DATA.name}
            </h1>

            <p className="mt-4 text-base font-medium text-ink-faint sm:text-lg">
              {t('hero.experience', { years: CV_DATA.yearsOfExperience })}
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-balance text-sm leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none sm:text-base">
              {t('hero.keywords')}
            </p>

            <p className="mx-auto mt-8 max-w-2xl text-pretty text-xl font-medium leading-snug text-ink [overflow-wrap:normal] hyphens-none sm:text-2xl lg:text-[1.75rem]">
              {t('hero.tagline')}
            </p>

            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-faint [overflow-wrap:normal] hyphens-none sm:text-lg">
              {t('hero.direction')}
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${CV_DATA.contact.email}`}
                className="rounded-lg bg-accent px-8 py-3 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
              >
                {t('nav.contact')}
              </a>

              <a
                href={CV_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line-strong bg-transparent px-8 py-3 text-sm font-bold text-ink transition-colors hover:bg-surface-hover"
              >
                {t('hero.linkedin')}
              </a>
            </div>
          </motion.div>
        </section>

        <motion.section
          id="stack"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          className="scroll-mt-24 border-t border-line pt-10"
          aria-labelledby="stack-heading"
        >
          <p
            id="stack-heading"
            className="mb-3 text-xs font-bold uppercase tracking-widest text-ink-faint"
          >
            {t('stack.section_title')}
          </p>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
            {t('stack.lead')}
          </p>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {STACK_CATEGORY_ORDER.map((categoryId) => {
              const skills = CV_DATA.stack[categoryId];
              if (!skills?.length) return null;

              return (
                <div key={categoryId}>
                  <h3 className="text-sm font-semibold text-accent">
                    {t(`stack.groups.${categoryId}`)}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skillId) => (
                      <li
                        key={skillId}
                        className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink-soft"
                      >
                        {t(`stack.skills.${skillId}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </motion.section>

        <section
          id="experience"
          className="mt-24 scroll-mt-24 border-t border-line pt-10"
        >
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {t('experience.title')}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {EXPERIENCE_ORDER.map((key) => (
              <ExperienceCard key={key} experienceKey={key} />
            ))}
          </div>
        </section>

        <RecommendationsSection />
      </main>

      <Footer />
    </div>
  );
}
