import type { ReactNode } from 'react';

export interface SiteFooterProps {
  note?: ReactNode;
}

export function SiteFooter({
  note = 'Mock catalog data for layout verification only.',
}: SiteFooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 font-mono text-[11px] text-gray-500 md:flex-row md:items-center md:justify-between">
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
