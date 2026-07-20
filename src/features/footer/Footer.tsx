'use client';

import { useTranslation } from 'react-i18next';
import { CV_DATA } from '@/config/cv-data';

export function Footer() {
  const { t } = useTranslation();

  const availabilityLabel = t('footer.availability_label');
  const availabilityText = t(
    `footer.availability.${CV_DATA.availability.status}`,
  );

  return (
    <footer className="border-t border-slate-800 bg-slate-950/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline justify-between gap-6">
          <span className="font-bold tracking-tighter text-lg text-white">
            AL<span className="text-emerald-500">.</span>
          </span>
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-slate-400">
              {availabilityLabel}
            </span>
            <span className="mx-2 text-slate-700">·</span>
            <span className="text-slate-400">{availabilityText}</span>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {CV_DATA.socials.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="text-sm font-semibold text-slate-400 hover:text-emerald-400 transition-colors"
            >
              {t(`footer.social.${link.platform}`, {
                defaultValue: link.platform,
              })}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
