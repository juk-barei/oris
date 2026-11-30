import type { SimulationResult } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import { en } from '@/i18n';
import { STRATEGY_OPTIONS } from './types';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedCurrency,
} from '@/lib/simulation/format';

export interface PedagogicalNoteProps {
  result: SimulationResult;
  variantLabel: string;
}

const strategyNotes: Record<SimulationResult['params']['strategy'], string> = {
  FLAT: en.simulation.flatNote,
  MARTINGALE: en.simulation.martingaleNote,
  REVERSE_MARTINGALE: en.simulation.reverseMartingaleNote,
};

export function PedagogicalNote({
  result,
  variantLabel,
}: PedagogicalNoteProps) {
  const { summary, params } = result;
  const ruin = formatFractionPercent(summary.ruinProbability, 1);
  const ruinSentence = `${ruin} of simulated players hit ruin before the horizon ended.`;
  const strategyLabel = STRATEGY_OPTIONS.find((option) => option.value === params.strategy)?.label;

  return (
    <section className="rounded-sm border border-line bg-surface p-5">
      <h2 className={SECTION_LABEL_CLASS}>What this shows</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        Across {params.players.toLocaleString('en-US')} simulated players with a{' '}
        {formatCurrency(params.bankroll)} bankroll and a{' '}
        {formatCurrency(params.baseWager)} base wager on {variantLabel} using{' '}
        {strategyLabel},{' '}
        {ruinSentence} The median ending bankroll was{' '}
        {formatCurrency(summary.medianFinal)} (10th–90th percentile:{' '}
        {formatCurrency(summary.p10Final)}–{formatCurrency(summary.p90Final)}).
        The empirical return was{' '}
        {formatFractionPercent(summary.empiricalRtpFraction)} versus the{' '}
        {formatFractionPercent(result.theoretical.rtpFraction)} theoretical RTP,
        a net of {formatSignedCurrency(summary.meanNetPerUnit, 4)} per $1
        staked. The theoretical net is{' '}
        {formatSignedCurrency(result.theoretical.netPerUnit, 4)} per $1 staked.
        Betting progressions cannot remove the house edge; a finite sample can
        differ from this expectation.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {strategyNotes[params.strategy]}
      </p>
    </section>
  );
}

export default PedagogicalNote;
