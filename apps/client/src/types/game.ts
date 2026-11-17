import type { GameVariant } from '@/lib/simulation/types';

/**
 * Volatility tiers representing the variance and risk profile of casino games.
 */
export type VolatilityTier = 'Low' | 'Medium' | 'High';

/**
 * Backwards compatibility alias for VolatilityTier.
 */
export type GameVolatility = VolatilityTier;

/**
 * High-level category classification for casino games.
 */
export type GameCategory = 'Table' | 'Video poker' | 'Slot';

/**
 * House edge range representing minimum and maximum house advantages across
 * different betting options, strategies, or rule variations.
 */
export interface HouseEdgeRange {
  /** Minimum house edge percentage (e.g. 0.46 for 0.46%) */
  min: number;
  /** Maximum house edge percentage (e.g. 2.07 for 2.07%) */
  max: number;
  /** Human-readable representation of the range (e.g. "0.46% - 2.07%") */
  formatted?: string;
}

/**
 * Metadata for a badge highlighting specific rules, paytables, or mechanics.
 */
export interface RuleVariantBadge {
  /** Unique badge identifier */
  id: string;
  /** Display label for the badge */
  label: string;
  /** Explanatory description of the rule or payout */
  description?: string;
}

/**
 * Structured asset paths for icons, thumbnails, and preview media.
 */
export interface AssetPaths {
  /** SVG or small raster icon path */
  icon: string;
  /** Primary card / catalog thumbnail path */
  thumbnail: string;
  /** Hero or detail header background path */
  hero?: string;
  /** Wide banner asset path */
  banner?: string;
  /** Table / felt layout diagram path */
  table?: string;
}

/**
 * Mathematical and statistical properties of an individual bet type in a casino game.
 */
export interface BetOddsAnalysis {
  /** Unique bet type identifier */
  id: string;
  /** Display name/label of the wager (e.g., "Straight Up", "Pass Line") */
  name: string;
  /** Standard alias for name */
  betType: string;
  /** Table/betting grouping (e.g. "Inside", "Outside", "Line", "Proposition") */
  category?: string;
  /** Payout description string (e.g., "35:1", "1:1", "3:2", "8:1") */
  payout: string;
  /** Numeric multiplier / net return per 1 unit wagered (e.g. 35 for 35:1) */
  payoutMultiplier?: number;
  /** True mathematical probability of winning this bet (value between 0 and 1) */
  probability: number;
  /** Formatted percentage or fractional probability (e.g. "2.70%") */
  formattedProbability?: string;
  /** Mathematical Expected Value (EV) per 1 unit wagered (e.g. -0.0270 for -2.70%) */
  expectedValue: number;
  /** Formatted expected value string (e.g. "-2.70%") */
  formattedExpectedValue?: string;
  /** Statistical variance of the bet payout per round (sigma^2) */
  variance: number;
  /** Standard deviation of the bet payout per round (sigma = sqrt(variance)) */
  standardDeviation: number;
  /** House edge percentage for this bet type */
  houseEdgePercent?: number;
  /** Optional pedagogical context or description for this bet type */
  description?: string;
}

/**
 * Convenience alias for BetOddsAnalysis.
 */
export type BetTypeAnalysis = BetOddsAnalysis;

/**
 * Plain-language educational explanation of a cognitive fallacy or betting myth.
 */
export interface FallacyNote {
  /** Unique note identifier */
  id: string;
  /** Name of the cognitive bias or fallacy (e.g. "Gambler's Fallacy") */
  title: string;
  /** Clear mathematical refutation and empirical explanation */
  description: string;
  /** Alternative alias for description */
  note?: string;
  /** Optional classification of the fallacy */
  fallacy?: string;
}

/**
 * Comprehensive odds, statistical metrics, and pedagogical analysis model for a game.
 */
export interface GameOddsAnalysis {
  /** Baseline mathematical expected value per unit wagered */
  expectedValue: number;
  /** Formatted expected value string (e.g. "-2.70%") */
  formattedExpectedValue?: string;
  /** Baseline statistical variance per round (sigma^2) */
  variance: number;
  /** Formatted variance string */
  formattedVariance?: string;
  /** Baseline standard deviation per round (sigma) */
  standardDeviation: number;
  /** Formatted standard deviation string */
  formattedStandardDeviation?: string;
  /** Structured breakdown of bet types, payouts, probabilities, and risk metrics */
  betTypes: BetOddsAnalysis[];
  /** Convenience alias for betTypes */
  bets?: BetOddsAnalysis[];
  /** Educational notes addressing common cognitive biases for this game */
  fallacyNotes: FallacyNote[];
}

/**
 * Foundational data contract for the casino game catalog.
 */
export interface Game {
  /** Unique stable game identifier */
  id: string;
  /** URL slug for routing */
  slug: string;
  /** Display title of the game */
  title: string;
  /** Backwards compatibility alias for title */
  name: string;
  /** Game category classification */
  category: GameCategory;
  /** Return to player percentage (0-100) */
  rtpPercent: number;
  /** Baseline house edge percentage (100 - rtp) */
  houseEdgePercent: number;
  /** House edge range across rule options and wager types */
  houseEdgeRange: HouseEdgeRange;
  /** Volatility tier classification */
  volatilityTier: VolatilityTier;
  /** Backwards compatibility alias for volatilityTier */
  volatility: VolatilityTier;
  /** Number of simulated / audited rounds in the reference dataset */
  rounds: number;
  /** Expected hit frequency percentage */
  hitFrequencyPercent: number;
  /** Detailed educational description of the game */
  description: string;
  /** Human-readable rule set summary */
  ruleSet: string;
  /** Audited source references */
  sources: string[];
  /** Structured rule variant badges */
  ruleVariantBadges: RuleVariantBadge[];
  /** String array of rule variants for quick display */
  ruleVariants: string[];
  /** Structured asset paths */
  assetPaths: AssetPaths;
  /** Primary asset path shorthand */
  assetPath: string;
  /** Optional interactive simulation engine identifier */
  simulation?: 'blackjack';
  /** Available simulation rule variants */
  variants?: GameVariant[];
  /** Structured odds, probability, and risk analysis data */
  oddsAnalysis?: GameOddsAnalysis;
}
