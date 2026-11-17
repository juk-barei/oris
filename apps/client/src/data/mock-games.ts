import type {
  Game,
  VolatilityTier,
  HouseEdgeRange,
  RuleVariantBadge,
  AssetPaths,
  GameOddsAnalysis,
  BetOddsAnalysis,
  FallacyNote,
} from '../types/game';
import { blackjackVariants } from '../lib/simulation/blackjack';
import {
  europeanRouletteOddsAnalysis,
  americanRouletteOddsAnalysis,
  blackjackOddsAnalysis,
  baccaratOddsAnalysis,
  crapsOddsAnalysis,
} from './mock-odds-analysis';

export type {
  Game,
  VolatilityTier,
  HouseEdgeRange,
  RuleVariantBadge,
  AssetPaths,
  GameOddsAnalysis,
  BetOddsAnalysis,
  FallacyNote,
};

const s17Variants = blackjackVariants.filter((variant) =>
  variant.id.startsWith('s17'),
);

/**
 * Mock dataset of initial supported casino games defining the foundational
 * data contract: European Roulette, American Roulette, Blackjack, Baccarat, and Craps.
 */
export const mockGames: Game[] = [
  {
    id: 'european-roulette',
    slug: 'european-roulette',
    title: 'European Roulette',
    name: 'European Roulette',
    category: 'Table',
    rtpPercent: 97.3,
    houseEdgePercent: 2.7,
    houseEdgeRange: {
      min: 2.7,
      max: 2.7,
      formatted: '2.70%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 1_984_502,
    hitFrequencyPercent: 48.65,
    description:
      'Single-zero wheel featuring 37 pockets (1 to 36 and one green 0). The baseline reference for comparing roulette wheel designs and table layouts.',
    ruleSet: 'Single-zero wheel · standard straight and outside payouts',
    sources: ['Wheel audit', 'Simulation corpus'],
    ruleVariantBadges: [
      {
        id: 'single-zero',
        label: 'Single-Zero Wheel',
        description: '37 numbered pockets with a single green 0',
      },
      {
        id: 'straight-35to1',
        label: '35:1 Straight-Up',
        description: 'Standard 35-to-1 payout for single-number wagers',
      },
      {
        id: 'even-outside-1to1',
        label: '1:1 Outside Bets',
        description: 'Red/Black, Odd/Even, and High/Low even-money payouts',
      },
    ],
    ruleVariants: ['Single-Zero Wheel', '35:1 Straight-Up', '1:1 Outside Bets'],
    assetPath: '/assets/games/european-roulette/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/european-roulette/icon.svg',
      thumbnail: '/assets/games/european-roulette/thumbnail.webp',
      hero: '/assets/games/european-roulette/hero.webp',
    },
    oddsAnalysis: europeanRouletteOddsAnalysis,
  },
  {
    id: 'american-roulette',
    slug: 'american-roulette',
    title: 'American Roulette',
    name: 'American Roulette',
    category: 'Table',
    rtpPercent: 94.74,
    houseEdgePercent: 5.26,
    houseEdgeRange: {
      min: 5.26,
      max: 7.89,
      formatted: '5.26% - 7.89%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 1_320_884,
    hitFrequencyPercent: 47.37,
    description:
      'Double-zero wheel featuring 38 pockets including both 0 and 00. The additional zero nearly doubles the casino edge on all standard bets compared to European roulette.',
    ruleSet: 'Double-zero wheel · standard payouts',
    sources: ['Wheel audit', 'Simulation corpus'],
    ruleVariantBadges: [
      {
        id: 'double-zero',
        label: 'Double-Zero Wheel',
        description: '38 numbered pockets including 0 and 00 green slots',
      },
      {
        id: 'five-number-basket',
        label: 'Five-Number Bet',
        description:
          'Covers 0, 00, 1, 2, and 3 with an elevated 7.89% house edge',
      },
      {
        id: 'straight-35to1',
        label: '35:1 Straight-Up',
        description: 'Standard 35-to-1 payout for single-number wagers',
      },
    ],
    ruleVariants: ['Double-Zero Wheel', 'Five-Number Bet', '35:1 Straight-Up'],
    assetPath: '/assets/games/american-roulette/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/american-roulette/icon.svg',
      thumbnail: '/assets/games/american-roulette/thumbnail.webp',
      hero: '/assets/games/american-roulette/hero.webp',
    },
    oddsAnalysis: americanRouletteOddsAnalysis,
  },
  {
    id: 'blackjack',
    slug: 'blackjack-6d-s17',
    title: 'Blackjack',
    name: 'Blackjack (6D, S17)',
    category: 'Table',
    rtpPercent: 99.54,
    houseEdgePercent: 0.46,
    houseEdgeRange: {
      min: 0.46,
      max: 2.07,
      formatted: '0.46% - 2.07%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 3_240_118,
    hitFrequencyPercent: 43.31,
    description:
      'Six-deck blackjack where the dealer stands on soft 17. The industry reference for basic strategy comparisons, spanning house edges from 0.46% (3:2 S17) to 2.07% (6:5 H17).',
    ruleSet:
      '6 decks · dealer stands on soft 17 · double after split · no surrender',
    sources: [
      'Hand history corpus',
      'Rule-set audit',
      'Monte Carlo replication',
    ],
    simulation: 'blackjack',
    variants: s17Variants,
    ruleVariantBadges: [
      {
        id: 'payout-3to2',
        label: '3:2 Blackjack Payout',
        description: 'Natural 21 pays 3 to 2 on initial wager',
      },
      {
        id: 'dealer-s17',
        label: 'Dealer Stands on S17',
        description: 'Dealer stands on all 17s including soft 17',
      },
      {
        id: 'double-after-split',
        label: 'Double After Split (DAS)',
        description: 'Doubling allowed after splitting initial pair',
      },
      {
        id: 'six-deck-shoe',
        label: '6 Decks',
        description: 'Six-deck shoe with standard basic strategy rules',
      },
    ],
    ruleVariants: [
      '3:2 Blackjack Payout',
      'Dealer Stands on S17',
      'Double After Split (DAS)',
      '6 Decks',
    ],
    assetPath: '/assets/games/blackjack/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/blackjack/icon.svg',
      thumbnail: '/assets/games/blackjack/thumbnail.webp',
      hero: '/assets/games/blackjack/hero.webp',
    },
    oddsAnalysis: blackjackOddsAnalysis,
  },
  {
    id: 'baccarat',
    slug: 'baccarat-banker',
    title: 'Baccarat',
    name: 'Baccarat (Banker)',
    category: 'Table',
    rtpPercent: 98.94,
    houseEdgePercent: 1.06,
    houseEdgeRange: {
      min: 1.06,
      max: 14.36,
      formatted: '1.06% - 14.36%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 1_020_443,
    hitFrequencyPercent: 45.86,
    description:
      'Eight-deck baccarat evaluating Player and Banker hands. Banker bets carry a low 1.06% edge after 5% commission, while Player bets carry 1.24% and Tie wagers face a steep 14.36% edge.',
    ruleSet: '8 decks · Banker bet · 5% commission',
    sources: ['Hand history corpus', 'Commission audit'],
    ruleVariantBadges: [
      {
        id: 'banker-5pct-commission',
        label: '5% Banker Commission',
        description: 'Winning Banker wagers pay 19:20 (5% house commission)',
      },
      {
        id: 'player-1to1',
        label: '1:1 Player Bet',
        description: 'Player hand wins pay even money with a 1.24% house edge',
      },
      {
        id: 'tie-8to1',
        label: '8:1 Tie Payout',
        description:
          'Tie wager pays 8 to 1 with an elevated 14.36% house advantage',
      },
      {
        id: 'eight-deck-shoe',
        label: '8-Deck Shoe',
        description:
          'Standard eight-deck dealing shoe with tableau drawing rules',
      },
    ],
    ruleVariants: [
      '5% Banker Commission',
      '1:1 Player Bet',
      '8:1 Tie Payout',
      '8-Deck Shoe',
    ],
    assetPath: '/assets/games/baccarat/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/baccarat/icon.svg',
      thumbnail: '/assets/games/baccarat/thumbnail.webp',
      hero: '/assets/games/baccarat/hero.webp',
    },
    oddsAnalysis: baccaratOddsAnalysis,
  },
  {
    id: 'craps',
    slug: 'craps-pass-line',
    title: 'Craps',
    name: 'Craps (Pass line)',
    category: 'Table',
    rtpPercent: 98.59,
    houseEdgePercent: 1.41,
    houseEdgeRange: {
      min: 1.36,
      max: 16.67,
      formatted: '1.36% - 16.67%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 980_214,
    hitFrequencyPercent: 49.29,
    description:
      'Multi-roll dice game centered on the come-out roll and point numbers. Line bets provide a 1.36%-1.41% edge with zero-edge free odds backing, while proposition bets reach a 16.67% edge.',
    ruleSet: 'Pass line · 3-4-5x odds · standard payouts',
    sources: ['Simulation corpus', 'Wager audit'],
    ruleVariantBadges: [
      {
        id: 'pass-line-bet',
        label: 'Pass Line (1.41% Edge)',
        description: 'Fundamental come-out line wager paying even money',
      },
      {
        id: 'dont-pass-bet',
        label: "Don't Pass (1.36% Edge)",
        description: 'Fundamental line wager against the shooter',
      },
      {
        id: 'free-odds-345',
        label: '3-4-5x Free Odds',
        description:
          'True odds multipliers with 0% house edge behind line bets',
      },
      {
        id: 'proposition-bets',
        label: 'Proposition Wagers',
        description: 'One-roll center bets carrying house edges up to 16.67%',
      },
    ],
    ruleVariants: [
      'Pass Line (1.41% Edge)',
      "Don't Pass (1.36% Edge)",
      '3-4-5x Free Odds',
      'Proposition Wagers',
    ],
    assetPath: '/assets/games/craps/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/craps/icon.svg',
      thumbnail: '/assets/games/craps/thumbnail.webp',
      hero: '/assets/games/craps/hero.webp',
    },
    oddsAnalysis: crapsOddsAnalysis,
  },
];

/** Alias pointing to the mock games dataset */
export const initialSupportedGames: Game[] = mockGames;

/** Default export for the mock games dataset */
export default mockGames;

/**
 * Retrieve a mock game by ID or slug.
 */
export function getMockGame(identifier: string): Game | undefined {
  return mockGames.find(
    (game) => game.id === identifier || game.slug === identifier,
  );
}
