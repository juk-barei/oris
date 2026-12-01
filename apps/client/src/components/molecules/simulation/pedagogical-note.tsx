import type { SimulationResult } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import { interpolate, plural, useLanguage } from '@/i18n';
import {
  formatCount,
  formatCurrency,
  formatFractionPercent,
  formatSignedCurrency,
} from '@/lib/format';
import { getStrategyOptions } from './types';

export interface PedagogicalNoteProps {
  result: SimulationResult;
  variantLabel: string;
}

export function PedagogicalNote({
  result,
  variantLabel,
}: PedagogicalNoteProps) {
  const { summary, params } = result;
  const { dict, language } = useLanguage();
  const text = dict.simulationSummary;
  const strategyLabel =
    getStrategyOptions(dict).find((option) => option.value === params.strategy)
      ?.label ?? params.strategy;
  const ruin = formatFractionPercent(summary.ruinProbability, 1, language);
  const ruinSentence = interpolate(text.pedagogicalSomeRuin, {
    ruinPercent: ruin,
  });
  const strategyNotes: Record<SimulationResult['params']['strategy'], string> =
    {
      FLAT: dict.simulation.flatNote,
      MARTINGALE: dict.simulation.martingaleNote,
      REVERSE_MARTINGALE: dict.simulation.reverseMartingaleNote,
    };

  return (
    <section className="rounded-sm border border-line bg-surface p-5">
      <h2 className={SECTION_LABEL_CLASS}>{text.pedagogicalTitle}</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {interpolate(text.pedagogicalBody, {
          players: formatCount(params.players, language),
          playerNoun: plural(params.players, text.playerNoun),
          bankroll: formatCurrency(params.bankroll, 0, language),
          baseWager: formatCurrency(params.baseWager, 0, language),
          variant: variantLabel,
          strategy: strategyLabel,
          ruinSentence,
          median: formatCurrency(summary.medianFinal, 0, language),
          p10: formatCurrency(summary.p10Final, 0, language),
          p90: formatCurrency(summary.p90Final, 0, language),
          empiricalRtp: formatFractionPercent(
            summary.empiricalRtpFraction,
            2,
            language,
          ),
          theoreticalRtp: formatFractionPercent(
            result.theoretical.rtpFraction,
            2,
            language,
          ),
          netPerUnit: formatSignedCurrency(summary.meanNetPerUnit, 4, language),
          theoreticalNetPerUnit: formatSignedCurrency(
            result.theoretical.netPerUnit,
            4,
            language,
          ),
        })}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {strategyNotes[params.strategy]}
      </p>
    </section>
  );
}

export default PedagogicalNote;
