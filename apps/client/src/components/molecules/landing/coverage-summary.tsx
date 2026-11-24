import { cn } from '@/lib/utils';
import { Stat } from '@/components/atom';
import { en } from '@/i18n';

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
  const defaultMetrics: CoverageMetricItem[] = [
    {
      label: en.landingMetrics.gamesTracked,
      value: String(gamesCount ?? 15),
      note: en.landingMetrics.gamesTrackedNote,
    },
    {
      label: en.landingMetrics.roundsAnalyzed,
      value: '12.4M',
      note: en.landingMetrics.roundsAnalyzedNote,
    },
    {
      label: en.landingMetrics.medianRtp,
      value: '97.8%',
      note: en.landingMetrics.medianRtpNote,
    },
    {
      label: en.landingMetrics.dataSources,
      value: '6',
      note: en.landingMetrics.dataSourcesNote,
    },
  ];

  const items = metrics ?? defaultMetrics;

  return (
    <section
      aria-label={en.landingMetrics.sectionLabel}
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
