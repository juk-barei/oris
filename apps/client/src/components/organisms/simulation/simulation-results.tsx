import { BarChart3 } from 'lucide-react';
import { Badge, ProgressBar, Skeleton } from '@/components/atom';
import { EmptyState } from '@/components/molecules/common';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import {
  ConvergenceChart,
  ExportMenu,
  PedagogicalNote,
  RuinCurveChart,
  SamplePathChart,
  SimulationSummary,
  TerminalWealthChart,
  VariantComparison,
} from '@/components/molecules/simulation';
import { getVariantColor } from '@/components/molecules/simulation/chart-utils';
import type { SimulationStatus } from '@/hooks/use-simulation';
import type { GameVariant, SimulationResult } from '@/lib/simulation/types';

export interface SimulationResultsProps {
  status: SimulationStatus;
  progress: number;
  result: SimulationResult | null;
  comparisons: Array<{ result: SimulationResult; label: string }>;
  error: string | null;
  variantLabel: string;
  strategyLabel: string;
  stale: boolean;
  /** Rule variant the primary result was run with; enables data export. */
  resultVariant?: GameVariant;
  gameName?: string;
}

export function SimulationResults({
  status,
  progress,
  result,
  comparisons,
  error,
  variantLabel,
  strategyLabel,
  stale,
  resultVariant,
  gameName,
}: SimulationResultsProps) {
  if (status === 'running') {
    return (
      <section
        aria-busy="true"
        aria-label="Simulation progress"
        className="rounded-sm border border-line bg-surface p-5"
      >
        <h2 className={SECTION_LABEL_CLASS}>Running simulation</h2>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          The Monte Carlo loop is running in a Web Worker. The interface stays
          responsive while players are evaluated.
        </p>
        <ProgressBar
          className="mt-4"
          value={progress}
          label={`${Math.round(progress * 100)}% complete`}
        />
        <div className="mt-6 space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <div className="grid gap-4">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
          <Skeleton className="h-20" />
        </div>
      </section>
    );
  }

  if (status === 'error') {
    return (
      <EmptyState
        icon={<BarChart3 aria-hidden="true" className="h-5 w-5" />}
        title="Simulation failed"
        description={error ?? 'The simulation could not be completed.'}
      />
    );
  }

  if (!result) {
    return (
      <EmptyState
        icon={<BarChart3 aria-hidden="true" className="h-5 w-5" />}
        title="No simulation yet"
        description="Choose a rule variant and bankroll on the left, then run the simulation to generate the charts and interpretation."
      />
    );
  }

  const coloredComparisons = comparisons.map((comparison, index) => ({
    ...comparison,
    color: getVariantColor(index + 1),
  }));

  const variantEntries = [
    { result, label: variantLabel, color: getVariantColor(0) },
    ...coloredComparisons,
  ];

  return (
    <div className="space-y-6">
      {(stale || (status === 'success' && resultVariant)) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {stale ? (
            <Badge variant="warning">
              Parameters changed — run again for fresh results
            </Badge>
          ) : (
            <span />
          )}
          {status === 'success' && resultVariant && (
            <ExportMenu
              result={result}
              variant={resultVariant}
              gameName={gameName}
            />
          )}
        </div>
      )}

      <SimulationSummary
        result={result}
        variantLabel={variantLabel}
        strategyLabel={strategyLabel}
      />

      {coloredComparisons.length > 0 && (
        <VariantComparison entries={variantEntries} />
      )}

      <div className="grid gap-4">
        <SamplePathChart result={result} />
        <TerminalWealthChart result={result} />
        <ConvergenceChart
          result={result}
          variantLabel={variantLabel}
          comparisons={coloredComparisons}
        />
        <RuinCurveChart
          result={result}
          variantLabel={variantLabel}
          comparisons={coloredComparisons}
        />
      </div>

      <PedagogicalNote result={result} variantLabel={variantLabel} />
    </div>
  );
}

export default SimulationResults;
