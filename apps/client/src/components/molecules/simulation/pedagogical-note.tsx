import type { SimulationResult } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedFractionPercent,
} from '@/lib/simulation/format';

export interface PedagogicalNoteProps {
  result: SimulationResult;
  variantLabel: string;
}

const strategyNotes: Record<SimulationResult['params']['strategy'], string> = {
  flat: 'Flat betting isolates the house edge: the average loss should converge toward the theoretical expected value.',
  martingale:
    'Martingale doubles the wager after a loss. The progression looks safe in short runs but forces a wager above the remaining bankroll during long losing streaks.',
  dalembert:
    "D'Alembert raises the wager by one base unit after a loss and lowers it by one unit after a win.",
  fibonacci:
    'Fibonacci advances one step after a loss and retreats two steps after a win. It grows more slowly than Martingale but still exposes the bankroll to long streaks.',
};

export function PedagogicalNote({
  result,
  variantLabel,
}: PedagogicalNoteProps) {
  const { summary, params } = result;
  const ruin = formatFractionPercent(summary.ruinProbability, 1);
  const ruinSentence =
    summary.ruinProbability === 0
      ? 'No simulated player hit ruin in this horizon.'
      : summary.ruinProbability >= 1
        ? 'Every simulated player hit ruin in this horizon.'
        : `${ruin} of simulated players hit ruin before the horizon ended.`;

  return (
    <section className="rounded-sm border border-line bg-surface p-5">
      <h2 className={SECTION_LABEL_CLASS}>What this shows</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        Across {params.players.toLocaleString('en-US')} simulated players with a{' '}
        {formatCurrency(params.bankroll)} bankroll and a{' '}
        {formatCurrency(params.baseWager)} base wager on {variantLabel},{' '}
        {ruinSentence} The median ending bankroll was{' '}
        {formatCurrency(summary.medianFinal)} (10th–90th percentile:{' '}
        {formatCurrency(summary.p10Final)}–{formatCurrency(summary.p90Final)}).
        The empirical return was{' '}
        {formatFractionPercent(summary.empiricalRtpFraction)} versus the{' '}
        {formatFractionPercent(result.theoretical.rtpFraction)} theoretical RTP,
        a net of {formatSignedFractionPercent(summary.meanNetPerUnit)} per $1
        staked.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {strategyNotes[params.strategy]}
      </p>
    </section>
  );
}

export default PedagogicalNote;
