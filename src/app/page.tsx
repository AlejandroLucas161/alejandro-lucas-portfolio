'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from '@/ds/atoms';
import { SentinelPreview } from '@/features';
import { CV_DATA } from '@/config/cv-data';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-roboto selection:bg-emerald-500/30">
      {/* --- NAV BAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tighter text-xl">
            AL<span className="text-emerald-500">.</span>
          </span>

          <div className="flex items-center gap-6">
            <a
              href="#experience"
              className="text-sm hover:text-emerald-400 transition-colors"
            >
              {t('nav.experience')}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl lg:text-7xl font-black leading-tight text-white">
              {CV_DATA.name}
            </h1>

            <h2 className="text-xl lg:text-2xl mt-4 text-emerald-400 font-medium">
              {t('hero.title')}
            </h2>

            <p className="mt-6 text-slate-400 leading-relaxed max-w-lg">
              {t('hero.subtitle')}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg shadow-emerald-900/20">
                {t('nav.contact')}
              </button>

              <a
                href={CV_DATA.contact.linkedin}
                target="_blank"
                className="border border-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-bold transition-all"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* --- SENTINEL PREVIEW (Visual Engineering) --- */}
          <div className="relative">
            <div className="absolute -inset-4 bg-emerald-500/10 blur-3xl rounded-full" />
            <SentinelPreview />
          </div>
        </div>

        {/* --- STACK SECTION (Minimalist) --- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-10 border-t border-slate-800"
        >
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-8">
            Technical Ecosystem
          </p>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {CV_DATA.stack.frontend.map((skill) => (
              <span
                key={skill}
                className="text-slate-500 font-medium hover:text-emerald-400 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
