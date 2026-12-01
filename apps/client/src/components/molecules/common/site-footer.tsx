import type { ReactNode } from 'react';
import { interpolate, useLanguage } from '@/i18n';

export interface SiteFooterProps {
  note?: ReactNode;
  variant?: 'default' | 'landing';
}

export function SiteFooter({ note, variant = 'default' }: SiteFooterProps) {
  const { dict } = useLanguage();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-[11px] text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          {interpolate(dict.landingFooter.copyright, {
            year: new Date().getFullYear(),
            brand: dict.landingNav.brand,
          })}{' '}
          {dict.landingFooter.disclaimer}
        </p>
        {variant === 'landing' ? (
          <nav aria-label={dict.landingFooter.navLabel} className="flex gap-4">
            <a href="#games" className="hover:text-ink">
              {dict.landingFooter.sampleData}
            </a>
            <a href="#overview" className="hover:text-ink">
              {dict.landingFooter.overview}
            </a>
            <a href="#methodology" className="hover:text-ink">
              {dict.landingFooter.methodology}
            </a>
          </nav>
        ) : (
          <p>{note ?? dict.simulation.footerNote}</p>
        )}
      </div>
    </footer>
  );
}

export default SiteFooter;
