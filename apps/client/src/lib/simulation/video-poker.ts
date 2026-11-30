import type { GameVariant } from './types';
import { buildCalibratedVariant } from './variant';

/**
 * Video poker variants use exact optimal-play outcome distributions rather
 * than a card-by-card hold engine. Probabilities are stored as the published
 * combination counts divided by the total deal-and-draw combinations, which
 * keeps the derived RTP aligned with the catalog without rounding drift.
 *
 * Hands that return exactly the stake (payout 1) are pushes. The calibrated
 * helper therefore reports hit frequency as the share of profit-making hands;
 * the catalog's video-poker hit frequency uses a broader win-including-push
 * convention.
 */

/**
 * Total deal-and-draw combinations for a five-card poker hand from a 52-card
 * deck, used by the four non-Joker pay tables. Joker Poker uses a 53-card deck
 * and therefore has its own total.
 */
const DEAL_AND_DRAW_COMBINATIONS = 19_933_230_517_200;

interface VideoPokerOutcomeInput {
  label: string;
  /** Total return per 1 unit staked: 0 = loss, 1 = push, 940 = natural royal. */
  payout: number;
  combinations: number;
}

interface VideoPokerVariantInput {
  id: string;
  label: string;
  ruleSet: string;
  totalCombinations: number;
  outcomes: VideoPokerOutcomeInput[];
}

function buildVideoPokerVariant({
  id,
  label,
  ruleSet,
  totalCombinations,
  outcomes,
}: VideoPokerVariantInput): GameVariant {
  return buildCalibratedVariant({
    id,
    label,
    ruleSet,
    outcomes: outcomes.map((outcome) => ({
      label: outcome.label,
      payout: outcome.payout,
      probability: outcome.combinations / totalCombinations,
    })),
  });
}

/**
 * 9/6 Jacks or Better, optimal hold.
 * Source: https://wizardofodds.com/games/video-poker/tables/jacks-or-better/
 * Published optimal return: 99.5439%.
 */
export const jacksOrBetterVariants: GameVariant[] = [
  buildVideoPokerVariant({
    id: 'jacks-or-better-9-6',
    label: '9/6 Full Pay · Optimal Hold',
    ruleSet: '9/6 pay table · five-card draw · optimal hold strategy',
    totalCombinations: DEAL_AND_DRAW_COMBINATIONS,
    outcomes: [
      { label: 'Royal flush', payout: 800, combinations: 493_512_264 },
      { label: 'Straight flush', payout: 50, combinations: 2_178_883_296 },
      { label: 'Four of a kind', payout: 25, combinations: 47_093_167_764 },
      { label: 'Full house', payout: 9, combinations: 229_475_482_596 },
      { label: 'Flush', payout: 6, combinations: 219_554_786_160 },
      { label: 'Straight', payout: 4, combinations: 223_837_565_784 },
      { label: 'Three of a kind', payout: 3, combinations: 1_484_003_070_324 },
      { label: 'Two pair', payout: 2, combinations: 2_576_946_164_148 },
      { label: 'Jacks or better', payout: 1, combinations: 4_277_372_890_968 },
      { label: 'Nothing', payout: 0, combinations: 10_872_274_993_896 },
    ],
  }),
];

/**
 * 8/5 Bonus Poker, optimal hold.
 * Source: https://wizardofodds.com/games/video-poker/strategy/bonus-poker/8-5/
 * Published optimal return: 99.17%.
 */
export const bonusPokerVariants: GameVariant[] = [
  buildVideoPokerVariant({
    id: 'bonus-poker-8-5',
    label: '8/5 Bonus · Optimal Hold',
    ruleSet: '8/5 pay table · five-card draw · optimal hold strategy',
    totalCombinations: DEAL_AND_DRAW_COMBINATIONS,
    outcomes: [
      { label: 'Royal flush', payout: 800, combinations: 495_443_136 },
      { label: 'Straight flush', payout: 50, combinations: 2_129_604_264 },
      { label: 'Four aces', payout: 80, combinations: 3_903_775_812 },
      { label: 'Four 2s–4s', payout: 40, combinations: 10_509_866_328 },
      { label: 'Four 5s–Kings', payout: 25, combinations: 32_688_417_336 },
      { label: 'Full house', payout: 8, combinations: 229_516_869_924 },
      { label: 'Flush', payout: 5, combinations: 216_873_645_000 },
      { label: 'Straight', payout: 4, combinations: 223_676_319_912 },
      { label: 'Three of a kind', payout: 3, combinations: 1_484_391_167_856 },
      { label: 'Two pair', payout: 2, combinations: 2_577_523_603_752 },
      { label: 'Jacks or better', payout: 1, combinations: 4_290_810_981_444 },
      { label: 'Nothing', payout: 0, combinations: 10_860_710_822_436 },
    ],
  }),
];

/**
 * 9/7/5 Double Bonus, optimal hold.
 * Source: https://wizardofodds.com/games/video-poker/tables/double-bonus/
 * Published optimal return: 99.11%.
 */
export const doubleBonusVariants: GameVariant[] = [
  buildVideoPokerVariant({
    id: 'double-bonus-9-7-5',
    label: '9/7/5 Double Bonus · Optimal Hold',
    ruleSet: '9/7/5 pay table · five-card draw · optimal hold strategy',
    totalCombinations: DEAL_AND_DRAW_COMBINATIONS,
    outcomes: [
      { label: 'Royal flush', payout: 800, combinations: 414_973_476 },
      { label: 'Straight flush', payout: 50, combinations: 2_255_533_176 },
      { label: 'Four aces', payout: 160, combinations: 4_364_665_980 },
      { label: 'Four 2s–4s', payout: 80, combinations: 10_446_064_476 },
      { label: 'Four 5s–Kings', payout: 50, combinations: 31_969_127_784 },
      { label: 'Full house', payout: 9, combinations: 211_872_080_016 },
      { label: 'Flush', payout: 7, combinations: 303_428_337_828 },
      { label: 'Straight', payout: 5, combinations: 299_409_572_148 },
      { label: 'Three of a kind', payout: 3, combinations: 1_452_555_860_172 },
      { label: 'Two pair', payout: 1, combinations: 2_370_561_008_868 },
      { label: 'Jacks or better', payout: 1, combinations: 3_921_754_413_384 },
      { label: 'Nothing', payout: 0, combinations: 11_324_198_879_892 },
    ],
  }),
];

/**
 * Deuces Wild, 20/12/10/4/4/3 pay table, optimal hold.
 * Source: https://wizardofodds.com/games/video-poker/tables/deuces-wild/
 * Published optimal return: 97.58%.
 */
export const deucesWildVariants: GameVariant[] = [
  buildVideoPokerVariant({
    id: 'deuces-wild-20-12-10',
    label: '20/12/10 Deuces Wild · Optimal Hold',
    ruleSet: 'Deuces wild · 20/12/10/4/4/3 pay table · optimal hold strategy',
    totalCombinations: DEAL_AND_DRAW_COMBINATIONS,
    outcomes: [
      { label: 'Natural royal flush', payout: 800, combinations: 452_258_388 },
      { label: 'Four deuces', payout: 200, combinations: 3_681_116_136 },
      { label: 'Wild royal flush', payout: 20, combinations: 35_519_655_168 },
      { label: 'Five of a kind', payout: 12, combinations: 59_450_103_984 },
      { label: 'Straight flush', payout: 10, combinations: 109_163_645_748 },
      { label: 'Four of a kind', payout: 4, combinations: 1_213_460_173_776 },
      { label: 'Full house', payout: 4, combinations: 520_454_143_512 },
      { label: 'Flush', payout: 3, combinations: 420_473_233_680 },
      { label: 'Straight', payout: 2, combinations: 1_160_573_109_144 },
      { label: 'Three of a kind', payout: 1, combinations: 5_318_990_094_612 },
      { label: 'Nothing', payout: 0, combinations: 11_091_012_983_052 },
    ],
  }),
];

/**
 * Kings or Better Joker Poker with one wild joker in a 53-card deck.
 * Source: https://wizardofodds.com/games/video-poker/tables/joker-poker-kings-or-better/
 * Published optimal return: 98.44%.
 */
export const jokerPokerVariants: GameVariant[] = [
  buildVideoPokerVariant({
    id: 'joker-poker-kings',
    label: 'Kings or Better · Wild Joker',
    ruleSet:
      'Kings or Better · one joker wild · 53-card deck · optimal hold strategy',
    totalCombinations: 24_568_865_521_200,
    outcomes: [
      { label: 'Natural royal flush', payout: 940, combinations: 638_523_960 },
      { label: 'Five of a kind', payout: 200, combinations: 2_281_449_900 },
      { label: 'Wild royal flush', payout: 100, combinations: 2_633_285_568 },
      { label: 'Straight flush', payout: 50, combinations: 14_594_156_664 },
      { label: 'Four of a kind', payout: 17, combinations: 208_753_193_640 },
      { label: 'Full house', payout: 7, combinations: 383_560_080_840 },
      { label: 'Flush', payout: 5, combinations: 392_506_720_488 },
      { label: 'Straight', payout: 3, combinations: 414_601_317_756 },
      { label: 'Three of a kind', payout: 2, combinations: 3_270_621_882_900 },
      { label: 'Two pair', payout: 1, combinations: 2_716_016_848_740 },
      { label: 'Kings or better', payout: 1, combinations: 3_439_349_659_596 },
      { label: 'Nothing', payout: 0, combinations: 13_723_308_401_148 },
    ],
  }),
];

export const videoPokerVariants: GameVariant[] = [
  ...jacksOrBetterVariants,
  ...bonusPokerVariants,
  ...doubleBonusVariants,
  ...deucesWildVariants,
  ...jokerPokerVariants,
];
