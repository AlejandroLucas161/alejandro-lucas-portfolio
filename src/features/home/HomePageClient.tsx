'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from '@/ds/atoms';
import { ExperienceCard, Footer, RecommendationsSection } from '@/features';
import { CV_DATA, EXPERIENCE_ORDER, STACK_CATEGORY_ORDER } from '@/config/cv-data';
import { scrollToTop } from '@/lib/scroll-to-top';

export function HomePageClient() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen bg-canvas font-sans text-ink">
      <div className="pointer-events-none absolute inset-0 bg-page-glow" aria-hidden />

      <nav className="fixed top-0 z-50 w-full border-b border-line/80 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 md:h-16 md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
          <div className="flex items-center justify-between md:contents">
            <a
              href="#top"
              onClick={scrollToTop}
              aria-label={t('nav.brand_home')}
              className="shrink-0 text-xl font-bold tracking-tighter text-ink transition-colors hover:text-accent"
            >
              AL<span className="text-accent">.</span>
            </a>

            <div className="md:hidden">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="flex items-center gap-6 md:justify-end">
            <ul className="flex w-full items-center justify-between text-xs font-medium text-ink-soft md:w-auto md:gap-5 md:text-sm">
              <li>
                <a
                  href="#experience"
                  className="transition-colors hover:text-ink"
                >
                  {t('nav.experience')}
                </a>
              </li>
              <li>
                <a
                  href="#recommendations"
                  className="transition-colors hover:text-ink"
                >
                  {t('nav.recommendations')}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-ink"
                >
                  {t('nav.contact')}
                </a>
              </li>
            </ul>

            <div className="hidden shrink-0 md:block">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative mx-auto max-w-6xl px-6">
        <section
          id="home"
          className="relative scroll-mt-28 overflow-hidden pt-28 pb-16 md:scroll-mt-24 md:pt-24 lg:pt-28"
          aria-labelledby="hero-name"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative mx-auto max-w-3xl text-center"
          >
            <h1
              id="hero-name"
              className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {CV_DATA.name}
            </h1>

            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              {t('hero.role')}
            </p>

            <p className="mt-2 text-sm font-medium text-ink-faint sm:text-base">
              {t('hero.experience', { years: CV_DATA.yearsOfExperience })}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none">
              {t('hero.keywords')}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg font-medium leading-snug text-ink [overflow-wrap:normal] hyphens-none sm:text-xl">
              {t('hero.tagline')}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft [overflow-wrap:normal] hyphens-none">
              {t('hero.body')}
            </p>

            <p className="mx-auto mt-5 text-sm font-medium text-ink-faint">
              {t(`location.${CV_DATA.locationKey}`)}
            </p>
          </motion.div>
        </section>

        <motion.section
          id="stack"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          className="scroll-mt-28 border-t border-line py-16 md:scroll-mt-24"
          aria-labelledby="stack-heading"
        >
          <h2
            id="stack-heading"
            className="text-2xl font-bold tracking-tight text-ink md:text-3xl"
          >
            {t('stack.section_title')}
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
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
          className="scroll-mt-28 border-t border-line py-16 md:scroll-mt-24"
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

        <section
          id="contact"
          className="scroll-mt-28 border-t border-line pt-16 pb-8 md:scroll-mt-24"
          aria-labelledby="contact-heading"
        >
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-ink md:text-3xl"
          >
            {t('contact.section_title')}
          </h2>

          <p className="mt-3 text-sm text-ink-faint">
            {t(`location.${CV_DATA.locationKey}`)}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${CV_DATA.contact.email}`}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {t('contact.email')}
            </a>

            <a
              href={CV_DATA.contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-surface-hover"
            >
              {t('contact.whatsapp')}
            </a>

            <a
              href={CV_DATA.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-surface-hover"
            >
              {t('contact.linkedin')}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
