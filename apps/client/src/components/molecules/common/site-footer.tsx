import type { ReactNode } from 'react';

export interface SiteFooterProps {
  note?: ReactNode;
}

export function SiteFooter({
  note = 'Run the simulation with different betting strategies.',
}: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 font-mono text-[11px] text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} Oris. Statistical analysis, not gambling
          advice.
        </p>
        <p>{note}</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
