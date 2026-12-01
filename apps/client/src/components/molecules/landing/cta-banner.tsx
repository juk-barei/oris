import { useLanguage } from '@/i18n';
import { cn } from '@/lib/utils';

export interface CtaBannerProps {
  className?: string;
}

export function CtaBanner({ className }: CtaBannerProps) {
  const { dict } = useLanguage();

  return (
    <section
      aria-labelledby="landing-cta-heading"
      className={cn('mx-auto max-w-6xl px-5 py-14', className)}
    >
      <div className="rounded-sm bg-action px-6 py-8 text-on-action md:flex md:items-center md:justify-between md:gap-8 md:px-8">
        <div>
          <h2
            id="landing-cta-heading"
            className="text-xl font-bold tracking-tight"
          >
            {dict.landingCta.title}
          </h2>
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-on-action-muted">
            {dict.landingCta.body}
          </p>
        </div>
        <a
          href="#overview"
          className="mt-5 inline-flex rounded-sm bg-surface px-4 py-2 text-xs font-semibold text-action transition-colors duration-100 hover:bg-action-soft md:mt-0"
        >
          {dict.landingCta.backToTop}
        </a>
      </div>
    </section>
  );
}

export default CtaBanner;
