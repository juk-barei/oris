import { cn } from '@/lib/utils';
import { Stat } from '@/components/atom';
import { useLanguage } from '@/i18n';
import {
  formatCompactNumber,
  formatCount,
  formatPercentValue,
} from '@/lib/format';

export interface CoverageMetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface CoverageSummaryProps {
  metrics?: CoverageMetricItem[];
  gamesCount?: number;
  className?: string;
}

export function CoverageSummary({
  metrics,
  gamesCount,
  className,
}: CoverageSummaryProps) {
  const { dict, language } = useLanguage();
  const defaultMetrics: CoverageMetricItem[] = [
    {
      label: dict.landingMetrics.gamesTracked,
      value: formatCount(gamesCount ?? 15, language),
      note: dict.landingMetrics.gamesTrackedNote,
    },
    {
      label: dict.landingMetrics.roundsAnalyzed,
      value: formatCompactNumber(12_400_000, language),
      note: dict.landingMetrics.roundsAnalyzedNote,
    },
    {
      label: dict.landingMetrics.medianRtp,
      value: formatPercentValue(97.8, 1, language),
      note: dict.landingMetrics.medianRtpNote,
    },
    {
      label: dict.landingMetrics.dataSources,
      value: formatCount(6, language),
      note: dict.landingMetrics.dataSourcesNote,
    },
  ];

  const items = metrics ?? defaultMetrics;

  return (
    <section
      aria-label={dict.landingMetrics.sectionLabel}
      className={cn('border-y border-line bg-subtle', className)}
    >
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line px-0 md:grid-cols-4">
        {items.map((metric) => (
          <Stat
            key={metric.label}
            label={metric.label}
            value={metric.value}
            hint={metric.note}
            size="lg"
            className="bg-surface px-5 py-5"
          />
        ))}
      </dl>
    </section>
  );
}

export default CoverageSummary;
