import type { GameVariant, Outcome } from './types';

export interface CalibratedVariantInput {
  id: string;
  label: string;
  ruleSet: string;
  outcomes: Outcome[];
}

/**
 * Derives the published RTP, house edge, and hit frequency from an outcome
 * distribution so a variant cannot drift from its own probabilities.
 */
export function buildCalibratedVariant({
  id,
  label,
  ruleSet,
  outcomes,
}: CalibratedVariantInput): GameVariant {
  let rtpFraction = 0;
  let hitFrequencyFraction = 0;

  for (const outcome of outcomes) {
    rtpFraction += outcome.probability * outcome.payout;
    if (outcome.payout > 1) {
      hitFrequencyFraction += outcome.probability;
    }
  }

  return {
    id,
    label,
    ruleSet,
    rtpPercent: rtpFraction * 100,
    houseEdgePercent: (1 - rtpFraction) * 100,
    hitFrequencyPercent: hitFrequencyFraction * 100,
    outcomes,
  };
}
