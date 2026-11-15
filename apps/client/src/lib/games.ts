import {
  blackjackVariants,
  getBlackjackVariant,
} from './simulation/blackjack';
import type {
  AssetPaths,
  Game,
  GameCategory,
  GameVolatility,
  HouseEdgeRange,
  RuleVariantBadge,
  VolatilityTier,
} from '@/types/game';

export type {
  AssetPaths,
  Game,
  GameCategory,
  GameVolatility,
  HouseEdgeRange,
  RuleVariantBadge,
  VolatilityTier,
};

export { mockGames, initialSupportedGames } from '@/data/mock-games';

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
    id: 'blackjack-6d-s17',
    slug: 'blackjack-6d-s17',
    title: 'Blackjack (6D, S17)',
    name: 'Blackjack (6D, S17)',
    category: 'Table',
    rtp: 99.54,
    houseEdge: 0.46,
    houseEdgeRange: {
      min: 0.46,
      max: 2.07,
      formatted: '0.46% - 2.07%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 3_240_118,
    hitFrequency: 43.31,
    description:
      'Six-deck blackjack with dealer standing on soft 17. The baseline game for comparing rule variants and basic-strategy deviations.',
    ruleSet: '6 decks · dealer stands on soft 17 · double after split · no surrender',
    sources: ['Hand history corpus', 'Rule-set audit', 'Monte Carlo replication'],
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
  },
  {
    id: 'blackjack-6d-h17',
    slug: 'blackjack-6d-h17',
    title: 'Blackjack (6D, H17)',
    name: 'Blackjack (6D, H17)',
    category: 'Table',
    rtp: 99.32,
    houseEdge: 0.68,
    houseEdgeRange: {
      min: 0.68,
      max: 2.07,
      formatted: '0.68% - 2.07%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 3_240_118,
    hitFrequency: 43.31,
    description:
      'Six-deck blackjack with the dealer hitting soft 17. The rule change raises the house edge compared with the S17 baseline.',
    ruleSet: '6 decks · dealer hits soft 17 · double after split · no surrender',
    sources: ['Rule-set audit', 'Monte Carlo replication'],
    simulation: 'blackjack',
    variants: h17Variants,
    ruleVariantBadges: [
      {
        id: 'payout-3to2',
        label: '3:2 Blackjack Payout',
        description: 'Natural 21 pays 3 to 2 on initial wager',
      },
      {
        id: 'dealer-h17',
        label: 'Dealer Hits Soft 17 (H17)',
        description: 'Dealer hits on soft 17 (A-6 totals), increasing house edge by ~0.22%',
      },
      {
        id: 'double-after-split',
        label: 'Double After Split (DAS)',
        description: 'Doubling allowed after splitting initial pair',
      },
    ],
    ruleVariants: [
      '3:2 Blackjack Payout',
      'Dealer Hits Soft 17 (H17)',
      'Double After Split (DAS)',
    ],
    assetPath: '/assets/games/blackjack/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/blackjack/icon.svg',
      thumbnail: '/assets/games/blackjack/thumbnail.webp',
      hero: '/assets/games/blackjack/hero.webp',
    },
  },
  {
    id: 'european-roulette',
    slug: 'european-roulette',
    title: 'European Roulette',
    name: 'European Roulette',
    category: 'Table',
    rtp: 97.3,
    houseEdge: 2.7,
    houseEdgeRange: {
      min: 2.7,
      max: 2.7,
      formatted: '2.70%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 1_984_502,
    hitFrequency: 48.65,
    description:
      'Single-zero wheel with the standard 37-pocket layout. Useful as the reference point for comparing wheel and payout variants.',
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
  },
  {
    id: 'jacks-or-better',
    slug: 'jacks-or-better',
    title: 'Jacks or Better',
    name: 'Jacks or Better',
    category: 'Video poker',
    rtp: 99.54,
    houseEdge: 0.46,
    houseEdgeRange: {
      min: 0.46,
      max: 0.46,
      formatted: '0.46%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 2_110_884,
    hitFrequency: 45.46,
    description:
      'Nine-six Jacks or Better with an optimal-play strategy overlay. Included as the video-poker baseline for hold-and-redraw decisions.',
    ruleSet: '9/6 pay table · five-card draw · optimal hold strategy',
    sources: ['Hand history corpus', 'Strategy audit'],
    ruleVariantBadges: [
      {
        id: 'full-pay-9-6',
        label: '9/6 Full Pay',
        description: 'Full pay table paying 9 for Full House and 6 for Flush',
      },
      {
        id: 'optimal-hold',
        label: 'Optimal Strategy',
        description: 'Evaluated against mathematical optimal draw strategy',
      },
    ],
    ruleVariants: ['9/6 Full Pay', 'Optimal Strategy'],
    assetPath: '/assets/games/jacks-or-better/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/jacks-or-better/icon.svg',
      thumbnail: '/assets/games/jacks-or-better/thumbnail.webp',
    },
  },
  {
    id: 'slots-sample-a',
    slug: 'slots-sample-a',
    title: 'Slots — sample A',
    name: 'Slots — sample A',
    category: 'Slot',
    rtp: 94.12,
    houseEdge: 5.88,
    houseEdgeRange: {
      min: 5.88,
      max: 5.88,
      formatted: '5.88%',
    },
    volatilityTier: 'High',
    volatility: 'High',
    rounds: 4_050_731,
    hitFrequency: 28.4,
    description:
      'A five-reel, 243-way sample title. RTP is reported from a long simulation run rather than a published par sheet.',
    ruleSet: '5 reels · 243 ways · base game and free-spin feature',
    sources: ['Simulation corpus', 'Par-sheet comparison'],
    ruleVariantBadges: [
      {
        id: 'ways-243',
        label: '5 Reels · 243 Ways',
        description: 'Ways-to-win evaluation across 5 reels',
      },
      {
        id: 'free-spins',
        label: 'Free-Spin Feature',
        description: 'Scatter-triggered bonus free spin feature',
      },
    ],
    ruleVariants: ['5 Reels · 243 Ways', 'Free-Spin Feature'],
    assetPath: '/assets/games/slots-sample-a/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/slots-sample-a/icon.svg',
      thumbnail: '/assets/games/slots-sample-a/thumbnail.webp',
    },
  },
  {
    id: 'baccarat-banker',
    slug: 'baccarat-banker',
    title: 'Baccarat (Banker)',
    name: 'Baccarat (Banker)',
    category: 'Table',
    rtp: 98.94,
    houseEdge: 1.06,
    houseEdgeRange: {
      min: 1.06,
      max: 14.36,
      formatted: '1.06% - 14.36%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 1_020_443,
    hitFrequency: 45.86,
    description:
      'Eight-deck baccarat with the Banker bet evaluated after commission. The Player-bet comparison lives in the source workbook.',
    ruleSet: '8 decks · Banker bet · 5% commission',
    sources: ['Hand history corpus', 'Commission audit'],
    ruleVariantBadges: [
      {
        id: 'banker-commission',
        label: '5% Banker Commission',
        description: 'Standard 5% commission deducted on winning Banker hands',
      },
      {
        id: 'tie-8to1',
        label: '8:1 Tie Bet',
        description: 'Tie wager pays 8 to 1 with 14.36% house advantage',
      },
    ],
    ruleVariants: ['5% Banker Commission', '8:1 Tie Bet'],
    assetPath: '/assets/games/baccarat/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/baccarat/icon.svg',
      thumbnail: '/assets/games/baccarat/thumbnail.webp',
      hero: '/assets/games/baccarat/hero.webp',
    },
  },
  {
    id: 'slots-sample-b',
    slug: 'slots-sample-b',
    title: 'Slots — sample B',
    name: 'Slots — sample B',
    category: 'Slot',
    rtp: 91.5,
    houseEdge: 8.5,
    houseEdgeRange: {
      min: 8.5,
      max: 8.5,
      formatted: '8.50%',
    },
    volatilityTier: 'High',
    volatility: 'High',
    rounds: 3_442_190,
    hitFrequency: 24.1,
    description:
      'A high-volatility sample title with a wide payout tail. Small samples are flagged until the simulation window reaches ten million spins.',
    ruleSet: '5 reels · 1024 ways · expanding wild feature',
    sources: ['Simulation corpus'],
    ruleVariantBadges: [
      {
        id: 'ways-1024',
        label: '5 Reels · 1024 Ways',
        description: 'High-variance 1024 ways-to-win mechanics',
      },
      {
        id: 'expanding-wilds',
        label: 'Expanding Wild Feature',
        description: 'Expanding wilds that cover entire reels during spins',
      },
    ],
    ruleVariants: ['5 Reels · 1024 Ways', 'Expanding Wild Feature'],
    assetPath: '/assets/games/slots-sample-b/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/slots-sample-b/icon.svg',
      thumbnail: '/assets/games/slots-sample-b/thumbnail.webp',
    },
  },
  {
    id: 'american-roulette',
    slug: 'american-roulette',
    title: 'American Roulette',
    name: 'American Roulette',
    category: 'Table',
    rtp: 94.74,
    houseEdge: 5.26,
    houseEdgeRange: {
      min: 5.26,
      max: 7.89,
      formatted: '5.26% - 7.89%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 1_320_884,
    hitFrequency: 47.37,
    description:
      'Double-zero wheel included to make the single-zero versus double-zero cost visible without leaving the catalog.',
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
        description: 'Covers 0, 00, 1, 2, and 3 with an elevated 7.89% house edge',
      },
    ],
    ruleVariants: ['Double-Zero Wheel', 'Five-Number Bet'],
    assetPath: '/assets/games/american-roulette/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/american-roulette/icon.svg',
      thumbnail: '/assets/games/american-roulette/thumbnail.webp',
      hero: '/assets/games/american-roulette/hero.webp',
    },
  },
  {
    id: 'deuces-wild',
    slug: 'deuces-wild',
    title: 'Deuces Wild',
    name: 'Deuces Wild',
    category: 'Video poker',
    rtp: 97.58,
    houseEdge: 2.42,
    houseEdgeRange: {
      min: 2.42,
      max: 2.42,
      formatted: '2.42%',
    },
    volatilityTier: 'High',
    volatility: 'High',
    rounds: 1_865_240,
    hitFrequency: 44.9,
    description:
      'A non-full-pay Deuces Wild variant. The lower RTP is intentional here so the effect of pay-table changes stays comparable.',
    ruleSet: 'Deuces wild · 25/15/9/4/4/3 pay table · optimal hold strategy',
    sources: ['Hand history corpus', 'Pay-table audit'],
    ruleVariantBadges: [
      {
        id: 'deuces-wild',
        label: 'Deuces Wild',
        description: 'All four 2s act as wild cards substituting for any rank or suit',
      },
      {
        id: 'paytable-25-15',
        label: '25/15/9 Pay Table',
        description: 'Non-full-pay schedule reflecting standard casino configurations',
      },
    ],
    ruleVariants: ['Deuces Wild', '25/15/9 Pay Table'],
    assetPath: '/assets/games/deuces-wild/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/deuces-wild/icon.svg',
      thumbnail: '/assets/games/deuces-wild/thumbnail.webp',
    },
  },
  {
    id: 'craps-pass-line',
    slug: 'craps-pass-line',
    title: 'Craps (Pass line)',
    name: 'Craps (Pass line)',
    category: 'Table',
    rtp: 98.59,
    houseEdge: 1.41,
    houseEdgeRange: {
      min: 1.36,
      max: 16.67,
      formatted: '1.36% - 16.67%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 980_214,
    hitFrequency: 49.29,
    description:
      'Standard pass-line bet with 1× odds. Odds multipliers are tracked separately so the base-game edge stays visible.',
    ruleSet: 'Pass line · 1× odds · standard 3-4-5 payout rules',
    sources: ['Simulation corpus', 'Wager audit'],
    ruleVariantBadges: [
      {
        id: 'pass-line-bet',
        label: 'Pass Line (1.41% Edge)',
        description: 'Standard come-out roll wager paying even money',
      },
      {
        id: 'free-odds',
        label: '1× Odds Backing',
        description: 'Free odds behind the line with 0% house edge',
      },
    ],
    ruleVariants: ['Pass Line (1.41% Edge)', '1× Odds Backing'],
    assetPath: '/assets/games/craps/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/craps/icon.svg',
      thumbnail: '/assets/games/craps/thumbnail.webp',
      hero: '/assets/games/craps/hero.webp',
    },
  },
  {
    id: 'baccarat-player',
    slug: 'baccarat-player',
    title: 'Baccarat (Player)',
    name: 'Baccarat (Player)',
    category: 'Table',
    rtp: 98.76,
    houseEdge: 1.24,
    houseEdgeRange: {
      min: 1.24,
      max: 14.36,
      formatted: '1.24% - 14.36%',
    },
    volatilityTier: 'Low',
    volatility: 'Low',
    rounds: 1_020_443,
    hitFrequency: 44.62,
    description:
      'The Player bet on an eight-deck baccarat table. Included to make the commission-adjusted Banker versus Player comparison explicit.',
    ruleSet: '8 decks · Player bet · no commission',
    sources: ['Hand history corpus', 'Commission audit'],
    ruleVariantBadges: [
      {
        id: 'player-bet-no-comm',
        label: '1:1 Player Bet',
        description: 'Standard Player hand bet without commission, carrying a 1.24% edge',
      },
      {
        id: 'eight-deck',
        label: '8-Deck Shoe',
        description: 'Standard 8-deck shoe dealing sequence',
      },
    ],
    ruleVariants: ['1:1 Player Bet', '8-Deck Shoe'],
    assetPath: '/assets/games/baccarat/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/baccarat/icon.svg',
      thumbnail: '/assets/games/baccarat/thumbnail.webp',
    },
  },
  {
    id: 'bonus-poker',
    slug: 'bonus-poker',
    title: 'Bonus Poker',
    name: 'Bonus Poker',
    category: 'Video poker',
    rtp: 99.17,
    houseEdge: 0.83,
    houseEdgeRange: {
      min: 0.83,
      max: 0.83,
      formatted: '0.83%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 1_870_220,
    hitFrequency: 45.0,
    description:
      'An eight-five Bonus Poker pay table with bonus payouts for four of a kind. Sits between Jacks or Better and Double Bonus on variance.',
    ruleSet: '8/5 pay table · five-card draw · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
    ruleVariantBadges: [
      {
        id: 'paytable-8-5',
        label: '8/5 Pay Table',
        description: '8:1 for Full House, 5:1 for Flush with enhanced 4-of-a-kind awards',
      },
      {
        id: 'quad-bonus',
        label: 'Quad Bonus Payouts',
        description: 'Higher payouts for four Aces and four 2s-4s',
      },
    ],
    ruleVariants: ['8/5 Pay Table', 'Quad Bonus Payouts'],
    assetPath: '/assets/games/bonus-poker/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/bonus-poker/icon.svg',
      thumbnail: '/assets/games/bonus-poker/thumbnail.webp',
    },
  },
  {
    id: 'double-bonus',
    slug: 'double-bonus',
    title: 'Double Bonus',
    name: 'Double Bonus',
    category: 'Video poker',
    rtp: 99.11,
    houseEdge: 0.89,
    houseEdgeRange: {
      min: 0.89,
      max: 0.89,
      formatted: '0.89%',
    },
    volatilityTier: 'High',
    volatility: 'High',
    rounds: 1_745_880,
    hitFrequency: 43.2,
    description:
      'A nine-seven-five Double Bonus pay table that shifts value into four-of-a-kind and straight-flush payouts, raising variance.',
    ruleSet: '9/7/5 pay table · five-card draw · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
    ruleVariantBadges: [
      {
        id: 'paytable-9-7-5',
        label: '9/7/5 Pay Table',
        description: 'High variance pay schedule concentrating returns in high hands',
      },
      {
        id: 'quad-aces-800',
        label: 'Quad Aces (800 Coins)',
        description: 'Substantial jackpot payout for four Aces',
      },
    ],
    ruleVariants: ['9/7/5 Pay Table', 'Quad Aces (800 Coins)'],
    assetPath: '/assets/games/double-bonus/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/double-bonus/icon.svg',
      thumbnail: '/assets/games/double-bonus/thumbnail.webp',
    },
  },
  {
    id: 'joker-poker',
    slug: 'joker-poker',
    title: 'Joker Poker',
    name: 'Joker Poker',
    category: 'Video poker',
    rtp: 98.44,
    houseEdge: 1.56,
    houseEdgeRange: {
      min: 1.56,
      max: 1.56,
      formatted: '1.56%',
    },
    volatilityTier: 'High',
    volatility: 'High',
    rounds: 1_612_450,
    hitFrequency: 42.8,
    description:
      'Kings-or-Better Joker Poker with a wild joker. A wider payout tail than Jacks or Better at a lower published return.',
    ruleSet: 'Kings or Better · one joker wild · optimal hold strategy',
    sources: ['Pay-table audit', 'Strategy corpus'],
    ruleVariantBadges: [
      {
        id: 'wild-joker-card',
        label: 'Wild Joker (53 Cards)',
        description: 'Single wild joker card included in standard deck',
      },
      {
        id: 'kings-or-better',
        label: 'Kings or Better',
        description: 'Minimum winning hand threshold is a pair of Kings',
      },
    ],
    ruleVariants: ['Wild Joker (53 Cards)', 'Kings or Better'],
    assetPath: '/assets/games/joker-poker/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/joker-poker/icon.svg',
      thumbnail: '/assets/games/joker-poker/thumbnail.webp',
    },
  },
  {
    id: 'slots-classic-3reel',
    slug: 'slots-classic-3reel',
    title: 'Slots — 3-reel classic',
    name: 'Slots — 3-reel classic',
    category: 'Slot',
    rtp: 95.0,
    houseEdge: 5.0,
    houseEdgeRange: {
      min: 5.0,
      max: 5.0,
      formatted: '5.00%',
    },
    volatilityTier: 'Medium',
    volatility: 'Medium',
    rounds: 2_400_000,
    hitFrequency: 30.0,
    description:
      'A three-reel, single-payline classic slot model. Lower hit frequency than the five-reel samples but a shorter payout tail.',
    ruleSet: '3 reels · 1 payline · classic symbol pay table',
    sources: ['Par-sheet audit', 'Simulation corpus'],
    ruleVariantBadges: [
      {
        id: 'reels-3-single-payline',
        label: '3 Reels · 1 Payline',
        description: 'Traditional mechanical slot reel configuration',
      },
      {
        id: 'bars-and-sevens',
        label: 'Bars & Sevens',
        description: 'Classic paytable with single, double, triple bars and 7s',
      },
    ],
    ruleVariants: ['3 Reels · 1 Payline', 'Bars & Sevens'],
    assetPath: '/assets/games/slots-classic-3reel/thumbnail.webp',
    assetPaths: {
      icon: '/assets/games/slots-classic-3reel/icon.svg',
      thumbnail: '/assets/games/slots-classic-3reel/thumbnail.webp',
    },
  },
];

export type CategoryFilter = GameCategory | 'All';
export type VolatilityFilter = VolatilityTier | 'All';

export interface GameFilters {
  query?: string;
  category?: CategoryFilter;
  volatility?: VolatilityFilter;
}

const categoryOrder: CategoryFilter[] = ['All', 'Table', 'Video poker', 'Slot'];
const volatilityOrder: VolatilityFilter[] = ['All', 'Low', 'Medium', 'High'];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug || game.id === slug);
}

export function filterGames(list: Game[], filters: GameFilters = {}): Game[] {
  const query = filters.query?.trim().toLowerCase() ?? '';
  const category = filters.category ?? 'All';
  const volatility = filters.volatility ?? 'All';

  return list.filter((game) => {
    const matchesQuery =
      query.length === 0 ||
      game.name.toLowerCase().includes(query) ||
      game.title.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query);
    const matchesCategory = category === 'All' || game.category === category;
    const matchesVolatility =
      volatility === 'All' || game.volatility === volatility;

    return matchesQuery && matchesCategory && matchesVolatility;
  });
}

export function getCategoryOptions(list: Game[] = games): Array<{
  value: CategoryFilter;
  label: string;
  count: number;
}> {
  return categoryOrder.map((category) => ({
    value: category,
    label: category === 'All' ? 'All games' : category,
    count:
      category === 'All'
        ? list.length
        : list.filter((game) => game.category === category).length,
  }));
}

export function getVolatilityOptions(): Array<{
  value: VolatilityFilter;
  label: string;
}> {
  return volatilityOrder.map((volatility) => ({
    value: volatility,
    label: volatility === 'All' ? 'All volatilities' : volatility,
  }));
}

export function formatPercent(value: number, digits = 2): string {
  return `${value.toFixed(digits)}%`;
}

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}
