'use client';

import { useTranslation } from 'react-i18next';
import { CV_DATA } from '@/config/cv-data';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative border-t border-line bg-canvas-deep/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="text-lg font-bold tracking-tighter text-ink">
            AL<span className="text-accent">.</span>
          </span>
          <p className="mt-2 text-sm text-ink-faint">
            {t(`location.${CV_DATA.locationKey}`)}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {CV_DATA.socials
            .filter((link) => link.platform !== 'email')
            .map((link) => (
              <a
                key={link.platform}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-sm font-semibold text-ink-soft transition-colors hover:text-accent"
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
