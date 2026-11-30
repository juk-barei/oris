import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

interface JokerPokerPayTableRow {
  label: string;
  /** Total return per 1 unit staked. */
  payout: number;
  /** Published combination count for this outcome. */
  combinations: number;
}

interface JokerPokerVariantInput {
  id: string;
  label: string;
  ruleSet: string;
  totalCombinations: number;
  rows: JokerPokerPayTableRow[];
}

/**
 * Joker Poker pays a fixed multiple for each final hand, so a round can be
 * modelled as a calibrated outcome draw. Probabilities come from the published
 * combination counts for a 53-card deck with one wild joker played at the
 * maximum-coin pay table.
 */
function buildJokerPokerVariant({
  id,
  label,
  ruleSet,
  totalCombinations,
  rows,
}: JokerPokerVariantInput): GameVariant {
  return buildCalibratedVariant({
    id,
    label,
    ruleSet,
    outcomes: rows.map((row) => ({
      label: row.label,
      payout: row.payout,
      probability: row.combinations / totalCombinations,
    })),
  });
}

/**
 * Kings or Better Joker Poker, 53 cards with one wild joker. The first table
 * matches the catalog's 98.44% published return; the other two show common
 * pay-table variations so the variant comparison is meaningful.
 */
export const jokerPokerVariants: GameVariant[] = [
  buildJokerPokerVariant({
    id: 'kings-17',
    label: 'Kings or Better · 98.44%',
    ruleSet:
      '53 cards · one joker wild · optimal hold · 940/200/100/50/17/7/5/3/2/1/1 pay table',
    totalCombinations: 24_568_865_521_200,
    rows: [
      {
        label: 'Natural royal flush',
        payout: 940,
        combinations: 638_523_960,
      },
      { label: 'Five of a kind', payout: 200, combinations: 2_281_449_900 },
      { label: 'Wild royal flush', payout: 100, combinations: 2_633_285_568 },
      { label: 'Straight flush', payout: 50, combinations: 14_594_156_664 },
      {
        label: 'Four of a kind',
        payout: 17,
        combinations: 208_753_193_640,
      },
      { label: 'Full house', payout: 7, combinations: 383_560_080_840 },
      { label: 'Flush', payout: 5, combinations: 392_506_720_488 },
      { label: 'Straight', payout: 3, combinations: 414_601_317_756 },
      {
        label: 'Three of a kind',
        payout: 2,
        combinations: 3_270_621_882_900,
      },
      { label: 'Two pair', payout: 1, combinations: 2_716_016_848_740 },
      {
        label: 'Kings or better',
        payout: 1,
        combinations: 3_439_349_659_596,
      },
      { label: 'No win', payout: 0, combinations: 13_723_308_401_148 },
    ],
  }),
  buildJokerPokerVariant({
    id: 'kings-18',
    label: 'Kings or Better · 99.29%',
    ruleSet:
      '53 cards · one joker wild · optimal hold · 940/200/100/50/18/7/5/3/2/1/1 pay table',
    totalCombinations: 2_047_405_460_550,
    rows: [
      { label: 'Natural royal flush', payout: 940, combinations: 53_210_970 },
      { label: 'Five of a kind', payout: 200, combinations: 190_690_095 },
      { label: 'Wild royal flush', payout: 100, combinations: 220_463_724 },
      { label: 'Straight flush', payout: 50, combinations: 1_188_505_342 },
      {
        label: 'Four of a kind',
        payout: 18,
        combinations: 17_456_819_040,
      },
      { label: 'Full house', payout: 7, combinations: 32_019_543_810 },
      { label: 'Flush', payout: 5, combinations: 32_379_404_729 },
      { label: 'Straight', payout: 3, combinations: 34_462_396_753 },
      {
        label: 'Three of a kind',
        payout: 2,
        combinations: 273_204_657_945,
      },
      { label: 'Two pair', payout: 1, combinations: 226_476_670_545 },
      {
        label: 'Kings or better',
        payout: 1,
        combinations: 286_778_054_108,
      },
      { label: 'No win', payout: 0, combinations: 1_142_975_043_489 },
    ],
  }),
  buildJokerPokerVariant({
    id: 'kings-1000',
    label: 'Kings or Better · 98.60%',
    ruleSet:
      '53 cards · one joker wild · optimal hold · 1000/200/100/50/17/7/5/3/2/1/1 pay table',
    totalCombinations: 2_047_405_460_100,
    rows: [
      { label: 'Natural royal flush', payout: 1_000, combinations: 53_360_535 },
      { label: 'Five of a kind', payout: 200, combinations: 190_121_385 },
      { label: 'Wild royal flush', payout: 100, combinations: 219_754_959 },
      { label: 'Straight flush', payout: 50, combinations: 1_215_932_377 },
      {
        label: 'Four of a kind',
        payout: 17,
        combinations: 17_396_286_750,
      },
      { label: 'Full house', payout: 7, combinations: 31_947_736_905 },
      { label: 'Flush', payout: 5, combinations: 32_706_673_579 },
      { label: 'Straight', payout: 3, combinations: 34_553_340_778 },
      {
        label: 'Three of a kind',
        payout: 2,
        combinations: 272_559_510_315,
      },
      { label: 'Two pair', payout: 1, combinations: 226_202_937_120 },
      {
        label: 'Kings or better',
        payout: 1,
        combinations: 286_670_873_923,
      },
      { label: 'No win', payout: 0, combinations: 1_143_688_931_474 },
    ],
  }),
];
