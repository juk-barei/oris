import { Stat } from '@/components/atom';
import { en } from '@/i18n';
import type { SimulationResult } from '@/lib/simulation/types';
import { summarizeStrategyRuns } from '@/lib/simulation/strategy-stats';
import { StrategyComparison } from './strategy-comparison';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedCurrency,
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
  const text = en.simulationSummary;
  const theoreticalFinal =
    result.theoreticalPath[result.theoreticalPath.length - 1] ??
    params.bankroll;
  const averageTurnover =
    params.players > 0 ? summary.totalStaked / params.players : 0;

  return (
    <section
      aria-label={text.title}
      className="rounded-sm border border-line bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={SECTION_LABEL_CLASS}>{text.title}</h2>
        <p className="text-xs text-ink-muted">
          {variantLabel} · {strategyLabel} · {text.seed}{' '}
          <span className="font-mono">{params.seed}</span>
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
        <Stat
          label={text.ruinRate}
          value={formatFractionPercent(summary.ruinProbability, 1)}
          hint={text.ruinHint}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.profitableCohort}
          value={formatFractionPercent(summary.profitableProbability, 1)}
          hint={text.profitableCohortHint}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.averageNetProfit}
          value={formatSignedCurrency(summary.meanNetProfit)}
          hint={`${text.theoretical} ${formatSignedCurrency(
            theoreticalFinal - params.bankroll,
          )}`}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.totalTurnover}
          value={formatCurrency(summary.totalStaked)}
          hint={`${formatCurrency(averageTurnover)} ${text.perPlayer}`}
          className="bg-surface px-4 py-4"
        />

        <Stat
          label={text.meanFinal}
          value={formatCurrency(summary.meanFinal)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.medianFinal}
          value={formatCurrency(summary.medianFinal)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.p10}
          value={formatCurrency(summary.p10Final)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.p90}
          value={formatCurrency(summary.p90Final)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.meanRounds}
          value={summary.meanRoundsPlayed.toFixed(0)}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.simulatedReturn}
          value={formatFractionPercent(summary.empiricalRtpFraction)}
          hint={`${text.theoretical} ${formatFractionPercent(
            theoretical.rtpFraction,
          )}`}
          className="bg-surface px-4 py-4"
        />
        <Stat
          label={text.netPerUnit}
          value={formatSignedFractionPercent(summary.meanNetPerUnit)}
          hint={`${text.theoretical} ${formatSignedFractionPercent(
            theoretical.netPerUnit,
          )}`}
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
      <StrategyComparison
        summaries={
          result.strategySummaries ?? summarizeStrategyRuns(result.runResults)
        }
      />
    </section>
  );
}

export default SimulationSummary;
