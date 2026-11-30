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
 * Simulation engines with calibrated outcome distributions.
 */
export type SimulationEngineId =
  'blackjack' | 'roulette' | 'baccarat' | 'craps' | 'slots' | 'video-poker';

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
  simulation?: SimulationEngineId;
  /** Available simulation rule variants */
  variants?: GameVariant[];
}
