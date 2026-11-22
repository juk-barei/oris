import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

interface RouletteVariantInput {
  id: string;
  label: string;
  ruleSet: string;
  /** Total pockets on the wheel: 37 for single-zero, 38 for double-zero. */
  pockets: number;
  /** Pockets that cover the wager. */
  winningPockets: number;
  /** Total return per 1 unit staked, e.g. 36 for a 35:1 straight-up. */
  payout: number;
}

function buildRouletteVariant({
  id,
  label,
  ruleSet,
  pockets,
  winningPockets,
  payout,
}: RouletteVariantInput): GameVariant {
  const winProbability = winningPockets / pockets;

  return buildCalibratedVariant({
    id,
    label,
    ruleSet,
    outcomes: [
      { label: 'Win', payout, probability: winProbability },
      { label: 'Loss', payout: 0, probability: 1 - winProbability },
    ],
  });
}

/**
 * Single-zero wheel. Every standard bet carries the same 2.70% edge; the
 * variants differ in hit frequency and variance.
 */
export const europeanRouletteVariants: GameVariant[] = [
  buildRouletteVariant({
    id: 'eu-even-money',
    label: 'Even money (1:1)',
    ruleSet: 'Single-zero wheel · red/black, odd/even, high/low',
    pockets: 37,
    winningPockets: 18,
    payout: 2,
  }),
  buildRouletteVariant({
    id: 'eu-straight-up',
    label: 'Straight-up (35:1)',
    ruleSet: 'Single-zero wheel · one numbered pocket',
    pockets: 37,
    winningPockets: 1,
    payout: 36,
  }),
  buildRouletteVariant({
    id: 'eu-dozen',
    label: 'Dozen / column (2:1)',
    ruleSet: 'Single-zero wheel · twelve-number dozen or column',
    pockets: 37,
    winningPockets: 12,
    payout: 3,
  }),
  buildRouletteVariant({
    id: 'eu-corner',
    label: 'Corner (8:1)',
    ruleSet: 'Single-zero wheel · four-number intersection',
    pockets: 37,
    winningPockets: 4,
    payout: 9,
  }),
];

/**
 * Double-zero wheel. Standard bets carry a 5.26% edge; the five-number basket
 * bet carries the 7.89% maximum quoted in the catalog.
 */
export const americanRouletteVariants: GameVariant[] = [
  buildRouletteVariant({
    id: 'us-even-money',
    label: 'Even money (1:1)',
    ruleSet: 'Double-zero wheel · red/black, odd/even, high/low',
    pockets: 38,
    winningPockets: 18,
    payout: 2,
  }),
  buildRouletteVariant({
    id: 'us-straight-up',
    label: 'Straight-up (35:1)',
    ruleSet: 'Double-zero wheel · one numbered pocket',
    pockets: 38,
    winningPockets: 1,
    payout: 36,
  }),
  buildRouletteVariant({
    id: 'us-dozen',
    label: 'Dozen / column (2:1)',
    ruleSet: 'Double-zero wheel · twelve-number dozen or column',
    pockets: 38,
    winningPockets: 12,
    payout: 3,
  }),
  buildRouletteVariant({
    id: 'us-five-number',
    label: 'Five-number (6:1)',
    ruleSet: 'Double-zero wheel · 0, 00, 1, 2, 3 basket',
    pockets: 38,
    winningPockets: 5,
    payout: 7,
  }),
];
