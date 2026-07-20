'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { LanguageSwitcher } from '@/ds/atoms';
import { ExperienceCard, Footer, RecommendationsSection } from '@/features';
import { CV_DATA, EXPERIENCE_ORDER, STACK_CATEGORY_ORDER } from '@/config/cv-data';
import { scrollToTop } from '@/lib/scroll-to-top';

function WhatsAppIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function LinkedInIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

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

            <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-ink-soft wrap-normal hyphens-none">
              {t('hero.keywords')}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg font-medium leading-snug text-ink wrap-normal hyphens-none sm:text-xl">
              {t('hero.tagline')}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft wrap-normal hyphens-none">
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
          className="scroll-mt-28 border-t border-line py-16 md:scroll-mt-24"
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
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {t('contact.email')}
            </a>

            <a
              href={CV_DATA.contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-surface-hover"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              {t('contact.whatsapp')}
            </a>

            <a
              href={CV_DATA.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-surface-hover"
            >
              <LinkedInIcon className="size-4 shrink-0" />
              {t('contact.linkedin')}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
