import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

/** Pass-line and don't-pass-line frequencies for two six-sided dice. */
const PASS_WIN_PROBABILITY = 244 / 495;
const PASS_LOSS_PROBABILITY = 251 / 495;
const DONT_PASS_WIN_PROBABILITY = 949 / 1980;
const DONT_PASS_PUSH_PROBABILITY = 1 / 36;
const DONT_PASS_LOSS_PROBABILITY = 976 / 1980;

export const crapsVariants: GameVariant[] = [
  buildCalibratedVariant({
    id: 'pass-line',
    label: 'Pass line (1:1)',
    ruleSet: 'Pass line · even money · free odds available behind the line',
    outcomes: [
      {
        label: 'Win',
        payout: 2,
        probability: PASS_WIN_PROBABILITY,
      },
      { label: 'Loss', payout: 0, probability: PASS_LOSS_PROBABILITY },
    ],
  }),
  buildCalibratedVariant({
    id: 'dont-pass',
    label: "Don't pass (1:1)",
    ruleSet: "Don't pass line · even money · push on a come-out 12",
    outcomes: [
      {
        label: 'Win',
        payout: 2,
        probability: DONT_PASS_WIN_PROBABILITY,
      },
      {
        label: 'Push',
        payout: 1,
        probability: DONT_PASS_PUSH_PROBABILITY,
      },
      {
        label: 'Loss',
        payout: 0,
        probability: DONT_PASS_LOSS_PROBABILITY,
      },
    ],
  }),
  buildCalibratedVariant({
    id: 'any-7',
    label: 'Any 7 (4:1)',
    ruleSet: 'One-roll proposition · wins when the next roll totals 7',
    outcomes: [
      { label: 'Win', payout: 5, probability: 1 / 6 },
      { label: 'Loss', payout: 0, probability: 5 / 6 },
    ],
  }),
  buildCalibratedVariant({
    id: 'any-craps',
    label: 'Any craps (7:1)',
    ruleSet: 'One-roll proposition · wins on 2, 3, or 12',
    outcomes: [
      { label: 'Win', payout: 8, probability: 1 / 9 },
      { label: 'Loss', payout: 0, probability: 8 / 9 },
    ],
  }),
];
