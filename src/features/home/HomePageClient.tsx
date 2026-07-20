'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from '@/ds/atoms';
import { ExperienceCard, Footer } from '@/features';
import { CV_DATA, EXPERIENCE_ORDER, STACK_CATEGORY_ORDER } from '@/config/cv-data';

export function HomePageClient() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-roboto selection:bg-emerald-500/30">
      <nav className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            aria-label={t('nav.brand_home')}
            className="font-bold tracking-tighter text-xl text-white hover:text-emerald-100/90 transition-colors"
          >
            AL<span className="text-emerald-500">.</span>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
            <a
              href="#experience"
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
            >
              {t('nav.experience')}
            </a>
            <a
              href={`mailto:${CV_DATA.contact.email}`}
              className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
            >
              {t('nav.contact')}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <section
          id="about"
          className="relative scroll-mt-24 overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
          aria-labelledby="hero-name"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[min(85vw,520px)] w-[min(95vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.11)_0%,transparent_75%)]"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto max-w-2xl text-center"
          >
            <h1
              id="hero-name"
              className="text-4xl font-black leading-tight tracking-[0.04em] text-white sm:text-5xl sm:tracking-[0.045em] lg:text-6xl"
            >
              {CV_DATA.name}
            </h1>

            <p className="mt-4 text-base font-semibold text-emerald-400/95 sm:text-lg">
              {t('hero.role')}
            </p>

            <p className="mt-2 text-sm font-medium text-slate-400 sm:text-base">
              {t('hero.experience', { years: CV_DATA.yearsOfExperience })}
            </p>

            <p className="mt-8 text-pretty text-lg font-semibold leading-snug text-slate-100 sm:text-xl lg:text-2xl">
              {t('hero.tagline')}
            </p>

            <p className="mt-4 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              {t('hero.direction')}
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${CV_DATA.contact.email}`}
                className="rounded-lg bg-emerald-500 px-8 py-3 text-sm font-bold text-white shadow-md shadow-emerald-950/40 transition-colors hover:bg-emerald-400"
              >
                {t('nav.contact')}
              </a>

              <a
                href={CV_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-900"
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
          className="scroll-mt-24 border-t border-slate-800 pt-10"
          aria-labelledby="stack-heading"
        >
          <p
            id="stack-heading"
            className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500"
          >
            {t('stack.section_title')}
          </p>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
            {t('stack.lead')}
          </p>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {STACK_CATEGORY_ORDER.map((categoryId) => {
              const skills = CV_DATA.stack[categoryId];
              if (!skills?.length) return null;

              return (
                <div key={categoryId}>
                  <h3 className="text-sm font-semibold text-emerald-400/90">
                    {t(`stack.groups.${categoryId}`)}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skillId) => (
                      <li
                        key={skillId}
                        className="rounded-md border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-sm font-medium text-slate-200"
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
          className="mt-24 pt-10 border-t border-slate-800 scroll-mt-24"
        >
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            {t('experience.title')}
          </h2>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {EXPERIENCE_ORDER.map((key) => (
              <ExperienceCard key={key} experienceKey={key} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
