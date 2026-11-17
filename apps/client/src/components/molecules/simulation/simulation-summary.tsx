import { Badge, Stat } from '@/components/atom';
import type { SimulationResult } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedFractionPercent,
} from '@/lib/simulation/format';

export interface SimulationSummaryProps {
  result: SimulationResult;
  variantLabel: string;
  strategyLabel: string;
}

export function SimulationSummary({
  result,
  variantLabel,
  strategyLabel,
}: SimulationSummaryProps) {
  const { summary, theoretical, params } = result;

  return (
    <section
      aria-label="Simulation summary"
      className="rounded-sm border border-line bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={SECTION_LABEL_CLASS}>Simulation summary</h2>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline">{variantLabel}</Badge>
          <Badge variant="outline">{strategyLabel}</Badge>
          <Badge variant="outline">seed {params.seed}</Badge>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
        <Stat
          label="Mean final bankroll"
          value={formatCurrency(summary.meanFinal)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="Median final bankroll"
          value={formatCurrency(summary.medianFinal)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="10th percentile"
          value={formatCurrency(summary.p10Final)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="90th percentile"
          value={formatCurrency(summary.p90Final)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="Ruin probability"
          value={formatFractionPercent(summary.ruinProbability, 1)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="Mean rounds played"
          value={summary.meanRoundsPlayed.toFixed(0)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="Simulated return"
          value={formatFractionPercent(summary.empiricalRtpFraction)}
          hint={`theoretical ${formatFractionPercent(theoretical.rtpFraction)}`}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label="Net per $1 staked"
          value={formatSignedFractionPercent(summary.meanNetPerUnit)}
          hint={`theoretical ${formatSignedFractionPercent(theoretical.netPerUnit)}`}
          className="bg-surface px-4 py-4"
        />
      </dl>

      <p className="mt-3 font-mono text-[10px] text-ink-muted">
        {params.players.toLocaleString('en-US')} players ·{' '}
        {params.rounds.toLocaleString('en-US')} rounds ·{' '}
        {formatCurrency(params.bankroll)} bankroll ·{' '}
        {formatCurrency(params.baseWager)} base wager ·{' '}
        {(result.durationMs / 1000).toFixed(1)}s
      </p>
    </section>
  );
}

export default SimulationSummary;
