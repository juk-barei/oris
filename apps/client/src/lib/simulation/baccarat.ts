import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

/** Eight-deck hand outcome frequencies. */
const BANKER_WIN_PROBABILITY = 0.4585974;
const PLAYER_WIN_PROBABILITY = 0.4462466;
const TIE_PROBABILITY = 0.095156;

/** Banker wins pay 19:20 after the 5% commission. */
const BANKER_PAYOUT = 1.95;
const PLAYER_PAYOUT = 2;
const TIE_PAYOUT = 9;

export const baccaratVariants: GameVariant[] = [
  buildCalibratedVariant({
    id: 'banker-19to20',
    label: 'Banker (19:20)',
    ruleSet: '8 decks · Banker bet · 5% commission on wins',
    outcomes: [
      {
        label: 'Banker win',
        payout: BANKER_PAYOUT,
        probability: BANKER_WIN_PROBABILITY,
      },
      { label: 'Tie', payout: 1, probability: TIE_PROBABILITY },
      {
        label: 'Player win',
        payout: 0,
        probability: PLAYER_WIN_PROBABILITY,
      },
    ],
  }),
  buildCalibratedVariant({
    id: 'player-1to1',
    label: 'Player (1:1)',
    ruleSet: '8 decks · Player bet · no commission',
    outcomes: [
      {
        label: 'Player win',
        payout: PLAYER_PAYOUT,
        probability: PLAYER_WIN_PROBABILITY,
      },
      { label: 'Tie', payout: 1, probability: TIE_PROBABILITY },
      {
        label: 'Banker win',
        payout: 0,
        probability: BANKER_WIN_PROBABILITY,
      },
    ],
  }),
  buildCalibratedVariant({
    id: 'tie-8to1',
    label: 'Tie (8:1)',
    ruleSet: '8 decks · Tie bet · both hands finish level',
    outcomes: [
      { label: 'Tie', payout: TIE_PAYOUT, probability: TIE_PROBABILITY },
      {
        label: 'No tie',
        payout: 0,
        probability: BANKER_WIN_PROBABILITY + PLAYER_WIN_PROBABILITY,
      },
    ],
  }),
];
