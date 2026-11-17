import { blackjackVariants, getBlackjackVariant } from './simulation/blackjack';
import type { Game } from './games';

const s17Variants = blackjackVariants.filter((variant) =>
  variant.id.startsWith('s17'),
);
const h17Variants = blackjackVariants.filter((variant) =>
  variant.id.startsWith('h17'),
);

const defaultS17Variant = getBlackjackVariant('s17-3to2');
const defaultH17Variant = getBlackjackVariant('h17-3to2');

if (!defaultS17Variant || !defaultH17Variant) {
  throw new Error('Blackjack variant definitions are incomplete.');
}

export const games: Game[] = [
  {
    slug: 'blackjack-6d-s17',
    name: 'Blackjack (6D, S17)',
    category: 'Table',
    rtpPercent: 99.54,
    houseEdgePercent: 0.46,
    volatility: 'Low',
    rounds: 3_240_118,
    hitFrequencyPercent: 43.31,
    description:
      'Six-deck blackjack with dealer standing on soft 17. The baseline game for comparing rule variants and basic-strategy deviations.',
    ruleSet:
      '6 decks · dealer stands on soft 17 · double after split · no surrender',
    sources: [
      'Hand history corpus',
      'Rule-set audit',
      'Monte Carlo replication',
    ],
    simulation: 'blackjack',
    variants: s17Variants,
  },
  {
    slug: 'blackjack-6d-h17',
    name: 'Blackjack (6D, H17)',
    category: 'Table',
    rtpPercent: 99.32,
    houseEdgePercent: 0.68,
    volatility: 'Low',
    rounds: 3_240_118,
    hitFrequencyPercent: 43.31,
    description:
      'Six-deck blackjack with the dealer hitting soft 17. The rule change raises the house edge compared with the S17 baseline.',
    ruleSet:
      '6 decks · dealer hits soft 17 · double after split · no surrender',
    sources: ['Rule-set audit', 'Monte Carlo replication'],
    simulation: 'blackjack',
    variants: h17Variants,
  },
  {
    slug: 'european-roulette',
    name: 'European Roulette',
    category: 'Table',
    rtpPercent: 97.3,
    houseEdgePercent: 2.7,
    volatility: 'Medium',
    rounds: 1_984_502,
    hitFrequencyPercent: 48.65,
    description:
      'Single-zero wheel with the standard 37-pocket layout. Useful as the reference point for comparing wheel and payout variants.',
    ruleSet: 'Single-zero wheel · standard straight and outside payouts',
    sources: ['Wheel audit', 'Simulation corpus'],
  },
  {
    slug: 'jacks-or-better',
    name: 'Jacks or Better',
    category: 'Video poker',
    rtpPercent: 99.54,
    houseEdgePercent: 0.46,
    volatility: 'Medium',
    rounds: 2_110_884,
    hitFrequencyPercent: 45.46,
    description:
      'Nine-six Jacks or Better with an optimal-play strategy overlay. Included as the video-poker baseline for hold-and-redraw decisions.',
    ruleSet: '9/6 pay table · five-card draw · optimal hold strategy',
    sources: ['Hand history corpus', 'Strategy audit'],
  },
  {
    slug: 'slots-sample-a',
    name: 'Slots — sample A',
    category: 'Slot',
    rtpPercent: 94.12,
    houseEdgePercent: 5.88,
    volatility: 'High',
    rounds: 4_050_731,
    hitFrequencyPercent: 28.4,
    description:
      'A five-reel, 243-way sample title. RTP is reported from a long simulation run rather than a published par sheet.',
    ruleSet: '5 reels · 243 ways · base game and free-spin feature',
    sources: ['Simulation corpus', 'Par-sheet comparison'],
  },
  {
    slug: 'baccarat-banker',
    name: 'Baccarat (Banker)',
    category: 'Table',
    rtpPercent: 98.94,
    houseEdgePercent: 1.06,
    volatility: 'Low',
    rounds: 1_020_443,
    hitFrequencyPercent: 45.86,
    description:
      'Eight-deck baccarat with the Banker bet evaluated after commission. The Player-bet comparison lives in the source workbook.',
    ruleSet: '8 decks · Banker bet · 5% commission',
    sources: ['Hand history corpus', 'Commission audit'],
  },
  {
    slug: 'slots-sample-b',
    name: 'Slots — sample B',
    category: 'Slot',
    rtpPercent: 91.5,
    houseEdgePercent: 8.5,
    volatility: 'High',
    rounds: 3_442_190,
    hitFrequencyPercent: 24.1,
    description:
      'A high-volatility sample title with a wide payout tail. Small samples are flagged until the simulation window reaches ten million spins.',
    ruleSet: '5 reels · 1024 ways · expanding wild feature',
    sources: ['Simulation corpus'],
  },
  {
    slug: 'american-roulette',
    name: 'American Roulette',
    category: 'Table',
    rtpPercent: 94.74,
    houseEdgePercent: 5.26,
    volatility: 'Medium',
    rounds: 1_320_884,
    hitFrequencyPercent: 47.37,
    description:
      'Double-zero wheel included to make the single-zero versus double-zero cost visible without leaving the catalog.',
    ruleSet: 'Double-zero wheel · standard payouts',
    sources: ['Wheel audit', 'Simulation corpus'],
  },
  {
    slug: 'deuces-wild',
    name: 'Deuces Wild',
    category: 'Video poker',
    rtpPercent: 97.58,
    houseEdgePercent: 2.42,
    volatility: 'High',
    rounds: 1_865_240,
    hitFrequencyPercent: 44.9,
    description:
      'A non-full-pay Deuces Wild variant. The lower RTP is intentional here so the effect of pay-table changes stays comparable.',
    ruleSet: 'Deuces wild · 25/15/9/4/4/3 pay table · optimal hold strategy',
    sources: ['Hand history corpus', 'Pay-table audit'],
  },
  {
    slug: 'craps-pass-line',
    name: 'Craps (Pass line)',
    category: 'Table',
    rtpPercent: 98.59,
    houseEdgePercent: 1.41,
    volatility: 'Low',
    rounds: 980_214,
    hitFrequencyPercent: 49.29,
    description:
      'Standard pass-line bet with 1× odds. Odds multipliers are tracked separately so the base-game edge stays visible.',
    ruleSet: 'Pass line · 1× odds · standard 3-4-5 payout rules',
    sources: ['Simulation corpus', 'Wager audit'],
  },
  {
    slug: 'baccarat-player',
    name: 'Baccarat (Player)',
    category: 'Table',
    rtpPercent: 98.76,
    houseEdgePercent: 1.24,
    volatility: 'Low',
    rounds: 1_020_443,
    hitFrequencyPercent: 44.62,
    description:
      'The Player bet on an eight-deck baccarat table. Included to make the commission-adjusted Banker versus Player comparison explicit.',
    ruleSet: '8 decks · Player bet · no commission',
    sources: ['Hand history corpus', 'Commission audit'],
  },
  {
    slug: 'bonus-poker',
    name: 'Bonus Poker',
    category: 'Video poker',
    rtpPercent: 99.17,
    houseEdgePercent: 0.83,
    volatility: 'Medium',
    rounds: 1_870_220,
    hitFrequencyPercent: 45.0,
    description:
      'An eight-five Bonus Poker pay table with bonus payouts for four of a kind. Sits between Jacks or Better and Double Bonus on variance.',
    ruleSet: '8/5 pay table · five-card draw · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
  },
  {
    slug: 'double-bonus',
    name: 'Double Bonus',
    category: 'Video poker',
    rtpPercent: 99.11,
    houseEdgePercent: 0.89,
    volatility: 'High',
    rounds: 1_745_880,
    hitFrequencyPercent: 43.2,
    description:
      'A nine-seven-five Double Bonus pay table that shifts value into four-of-a-kind and straight-flush payouts, raising variance.',
    ruleSet: '9/7/5 pay table · five-card draw · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
  },
  {
    slug: 'joker-poker',
    name: 'Joker Poker',
    category: 'Video poker',
    rtpPercent: 98.44,
    houseEdgePercent: 1.56,
    volatility: 'High',
    rounds: 1_612_450,
    hitFrequencyPercent: 42.8,
    description:
      'Kings-or-Better Joker Poker with a wild joker. A wider payout tail than Jacks or Better at a lower published return.',
    ruleSet: 'Kings or Better · one joker wild · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
  },
  {
    slug: 'slots-classic-3reel',
    name: 'Slots — 3-reel classic',
    category: 'Slot',
    rtpPercent: 95.0,
    houseEdgePercent: 5.0,
    volatility: 'Medium',
    rounds: 2_400_000,
    hitFrequencyPercent: 30.0,
    description:
      'A three-reel, single-payline classic slot model. Lower hit frequency than the five-reel samples but a shorter payout tail.',
    ruleSet: '3 reels · 1 payline · classic symbol pay table',
    sources: ['Par-sheet audit', 'Simulation corpus'],
  },
];
