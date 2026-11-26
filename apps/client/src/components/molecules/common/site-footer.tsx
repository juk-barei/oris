import type { ReactNode } from 'react';
import { en } from '@/i18n';

export interface SiteFooterProps {
  note?: ReactNode;
  variant?: 'default' | 'landing';
}

export function SiteFooter({
  note = 'Run the simulation with different betting strategies.',
  variant = 'default',
}: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-[11px] text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          Copyright {new Date().getFullYear()} Oris. {en.landingFooter.disclaimer}
        </p>
        {variant === 'landing' ? (
          <nav aria-label={en.landingFooter.navLabel} className="flex gap-4">
            <a href="#games" className="hover:text-ink">
              {en.landingFooter.sampleData}
            </a>
            <a href="#overview" className="hover:text-ink">
              {en.landingFooter.overview}
            </a>
            <a href="#methodology" className="hover:text-ink">
              {en.landingFooter.methodology}
            </a>
          </nav>
        ) : (
          <p>{note}</p>
        )}
      </div>
    </footer>
  );
}

export default SiteFooter;
