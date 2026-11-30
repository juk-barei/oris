import {
  GAME_CATEGORIES,
  GAME_VOLATILITIES,
  getGameBySlug,
  type Game,
  type GameCategory,
  type GameVolatility,
  type SimulationEngineId,
} from './games';
import type { GameVariant } from './simulation/types';

const SIMULATION_ENGINE_IDS: readonly SimulationEngineId[] = [
  'blackjack',
  'roulette',
  'baccarat',
  'craps',
  'slots',
  'video-poker',
];

/**
 * Contract for the eventual game-analysis endpoint.
 *
 * - `ok` means a payload was returned. The payload still has to be validated.
 * - `not-found` means the slug does not exist.
 * - `unavailable` means the game exists but its analysis is missing, empty, or
 *   temporarily unavailable.
 */
export type GameAnalysisResponse =
  | { status: 'ok'; data: unknown }
  | { status: 'not-found' }
  | { status: 'unavailable' };

export interface GameAnalysisClient {
  get(slug: string): Promise<GameAnalysisResponse>;
  getVariants(slug: string): Promise<GameVariant[]>;
}

/**
 * Temporary async adapter over the static catalog. Replace this object with an
 * HTTP client when the analysis API exists; the hook and page states stay the
 * same.
 */
export const gameAnalysisClient: GameAnalysisClient = {
  async get(slug) {
    const game = getGameBySlug(slug);

    if (!game) {
      return { status: 'not-found' };
    }

    return { status: 'ok', data: game };
  },
  async getVariants(slug) {
    const response = await this.get(slug);
    if (response.status !== 'ok') {
      return [];
    }

    const validation = parseGameAnalysis(response.data, slug);
    if (!validation.ok) {
      return [];
    }

    return validation.game.variants ?? [];
  },
};

export interface GameAnalysisValidationSuccess {
  ok: true;
  game: Game;
}

export interface GameAnalysisValidationFailure {
  ok: false;
  issues: string[];
}

export type GameAnalysisValidation =
  GameAnalysisValidationSuccess | GameAnalysisValidationFailure;

const CATEGORIES = GAME_CATEGORIES;
const VOLATILITIES = GAME_VOLATILITIES;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isPercent(value: unknown): value is number {
  return isFiniteNumber(value) && value >= 0 && value <= 100;
}

function validateVariant(
  value: unknown,
  index: number,
  issues: string[],
): void {
  const prefix = `variants[${index}]`;

  if (!isRecord(value)) {
    issues.push(`${prefix} must be an object.`);
    return;
  }

  if (!isNonEmptyString(value.id)) {
    issues.push(`${prefix}.id must be a non-empty string.`);
  }
  if (!isNonEmptyString(value.label)) {
    issues.push(`${prefix}.label must be a non-empty string.`);
  }
  if (!isNonEmptyString(value.ruleSet)) {
    issues.push(`${prefix}.ruleSet must be a non-empty string.`);
  }
  if (!isPercent(value.rtpPercent)) {
    issues.push(`${prefix}.rtpPercent must be a percentage between 0 and 100.`);
  }
  if (!isPercent(value.houseEdgePercent)) {
    issues.push(
      `${prefix}.houseEdgePercent must be a percentage between 0 and 100.`,
    );
  }
  if (!isPercent(value.hitFrequencyPercent)) {
    issues.push(
      `${prefix}.hitFrequencyPercent must be a percentage between 0 and 100.`,
    );
  }

  if (!Array.isArray(value.outcomes) || value.outcomes.length === 0) {
    issues.push(`${prefix}.outcomes must be a non-empty array.`);
    return;
  }

  let probabilitySum = 0;
  let probabilitiesValid = true;

  value.outcomes.forEach((outcome, outcomeIndex) => {
    const outcomePrefix = `${prefix}.outcomes[${outcomeIndex}]`;

    if (!isRecord(outcome)) {
      issues.push(`${outcomePrefix} must be an object.`);
      probabilitiesValid = false;
      return;
    }
    if (!isNonEmptyString(outcome.label)) {
      issues.push(`${outcomePrefix}.label must be a non-empty string.`);
    }
    if (!isFiniteNumber(outcome.payout) || outcome.payout < 0) {
      issues.push(`${outcomePrefix}.payout must be a non-negative number.`);
    }
    if (
      !isFiniteNumber(outcome.probability) ||
      outcome.probability < 0 ||
      outcome.probability > 1
    ) {
      issues.push(
        `${outcomePrefix}.probability must be a number between 0 and 1.`,
      );
      probabilitiesValid = false;
      return;
    }

    probabilitySum += outcome.probability;
  });

  if (probabilitiesValid && Math.abs(probabilitySum - 1) > 0.001) {
    issues.push(`${prefix}.outcomes probabilities must sum to 1.`);
  }
}

/**
 * Runtime validation for analysis payloads. This is intentionally duplicated
 * from the TypeScript types: API data is untrusted until it has been checked.
 */
export function parseGameAnalysis(
  value: unknown,
  expectedSlug: string,
): GameAnalysisValidation {
  if (!isRecord(value)) {
    return { ok: false, issues: ['Game analysis must be an object.'] };
  }

  const issues: string[] = [];
  const slug = value.slug;

  if (!isNonEmptyString(slug)) {
    issues.push('slug must be a non-empty string.');
  } else if (slug !== expectedSlug) {
    issues.push(`slug must match "${expectedSlug}".`);
  }

  if (!isNonEmptyString(value.name)) {
    issues.push('name must be a non-empty string.');
  }
  if (!CATEGORIES.includes(value.category as GameCategory)) {
    issues.push('category must be Table, Video poker, or Slot.');
  }
  if (!VOLATILITIES.includes(value.volatility as GameVolatility)) {
    issues.push('volatility must be Low, Medium, or High.');
  }
  if (!isPercent(value.rtpPercent)) {
    issues.push('rtpPercent must be a percentage between 0 and 100.');
  }
  if (!isPercent(value.houseEdgePercent)) {
    issues.push('houseEdgePercent must be a percentage between 0 and 100.');
  }
  if (!isPercent(value.hitFrequencyPercent)) {
    issues.push('hitFrequencyPercent must be a percentage between 0 and 100.');
  }
  if (
    !isFiniteNumber(value.rounds) ||
    !Number.isInteger(value.rounds) ||
    value.rounds < 0
  ) {
    issues.push('rounds must be a non-negative integer.');
  }
  if (!isNonEmptyString(value.description)) {
    issues.push('description must be a non-empty string.');
  }
  if (!isNonEmptyString(value.ruleSet)) {
    issues.push('ruleSet must be a non-empty string.');
  }

  if (!Array.isArray(value.sources)) {
    issues.push('sources must be an array of strings.');
  } else {
    value.sources.forEach((source, index) => {
      if (!isNonEmptyString(source)) {
        issues.push(`sources[${index}] must be a non-empty string.`);
      }
    });
  }

  if (
    value.simulation !== undefined &&
    !SIMULATION_ENGINE_IDS.includes(value.simulation as SimulationEngineId)
  ) {
    issues.push(
      'simulation must be a supported simulation engine when provided.',
    );
  }

  if (value.variants !== undefined) {
    if (!Array.isArray(value.variants)) {
      issues.push('variants must be an array when provided.');
    } else {
      value.variants.forEach((variant, index) =>
        validateVariant(variant, index, issues),
      );
    }
  }

  if (issues.length > 0) {
    return { ok: false, issues };
  }

  // SAFETY: every required `Game` field above was checked at runtime. Optional
  // `variants` entries were checked as `GameVariant` shapes by validateVariant.
  return { ok: true, game: value as unknown as Game };
}
