import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

/**
 * Slots — sample A (5 reels · 243 ways).
 * Calibrated against the 94.12% target RTP and 28.4% hit frequency.
 */
export const slotsSampleAVariants: GameVariant[] = [
  buildCalibratedVariant({
    id: 'sample-a-243ways',
    label: '5 Reels · 243 Ways',
    ruleSet: '5 reels · 243 ways-to-win · standard symbol paytable',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.716 },
      { label: 'Low pay', payout: 1.5, probability: 0.18872 },
      { label: 'Medium pay', payout: 4.0, probability: 0.07828 },
      { label: 'High pay', payout: 15.0, probability: 0.015 },
      { label: 'Bonus / Feature', payout: 60.0, probability: 0.002 },
    ],
  }),
  buildCalibratedVariant({
    id: 'sample-a-free-spins',
    label: 'Free-Spin Feature',
    ruleSet: '5 reels · 243 ways · scatter-triggered free spin bonus',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.8 },
      { label: 'Bonus line hit', payout: 2.0, probability: 0.16735 },
      { label: 'Medium multiplier', payout: 10.0, probability: 0.03065 },
      { label: 'Mega free-spin win', payout: 150.0, probability: 0.002 },
    ],
  }),
];

/**
 * Slots — sample B (5 reels · 1024 ways · high volatility).
 * Calibrated against the 91.50% target RTP and 24.1% hit frequency.
 */
export const slotsSampleBVariants: GameVariant[] = [
  buildCalibratedVariant({
    id: 'sample-b-1024ways',
    label: '5 Reels · 1024 Ways',
    ruleSet: '5 reels · 1024 ways · high-variance paytable',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.759 },
      { label: 'Low pay', payout: 1.5, probability: 0.16 },
      { label: 'Medium pay', payout: 4.0, probability: 0.065 },
      { label: 'High pay', payout: 25.0, probability: 0.015 },
      { label: 'Jackpot', payout: 40.0, probability: 0.001 },
    ],
  }),
  buildCalibratedVariant({
    id: 'sample-b-expanding-wilds',
    label: 'Expanding Wild Feature',
    ruleSet: '5 reels · 1024 ways · expanding wilds covering entire reels',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.82 },
      { label: 'Expanded low pay', payout: 2.0, probability: 0.14 },
      { label: 'Multi-way wild hit', payout: 8.0, probability: 0.035 },
      { label: 'Mega wild win', payout: 71.0, probability: 0.005 },
    ],
  }),
];

/**
 * Slots — 3-reel classic (single payline · medium volatility).
 * Calibrated against the 95.00% target RTP and 30.0% hit frequency.
 */
export const slotsClassic3ReelVariants: GameVariant[] = [
  buildCalibratedVariant({
    id: 'classic-1payline',
    label: '3 Reels · 1 Payline',
    ruleSet: '3 reels · 1 center payline · classic symbols',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.7 },
      { label: 'Any Cherry', payout: 1.5, probability: 0.18 },
      { label: 'Single Bar', payout: 3.0, probability: 0.09 },
      { label: 'Double/Triple Bar', payout: 7.0, probability: 0.02 },
      { label: 'Red Sevens', payout: 20.0, probability: 0.008 },
      { label: 'Jackpot 777', payout: 55.0, probability: 0.002 },
    ],
  }),
  buildCalibratedVariant({
    id: 'classic-bars-sevens',
    label: 'Bars & Sevens',
    ruleSet: '3 reels · 1 payline · max coins with enhanced jackpot',
    outcomes: [
      { label: 'Loss', payout: 0, probability: 0.75 },
      { label: 'Cherry combination', payout: 2.0, probability: 0.1985 },
      { label: 'Bars combination', payout: 6.0, probability: 0.0505 },
      { label: 'Triple Sevens Jackpot', payout: 250.0, probability: 0.001 },
    ],
  }),
];

export const slotsVariants: GameVariant[] = [
  ...slotsSampleAVariants,
  ...slotsSampleBVariants,
  ...slotsClassic3ReelVariants,
];
