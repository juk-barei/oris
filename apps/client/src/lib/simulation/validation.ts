import { en } from '@/i18n';
import { ITERATION_OPTIONS } from './defaults';
import { BETTING_STRATEGIES } from './types';
import type { BettingStrategyConfig, SimulationParams } from './types';

export type BettingStrategyValidationErrors = Partial<
  Record<keyof BettingStrategyConfig, string>
>;

export function validateBettingStrategyConfig(
  config: BettingStrategyConfig,
): BettingStrategyValidationErrors {
  const errors: BettingStrategyValidationErrors = {};

  if (!BETTING_STRATEGIES.includes(config.strategy)) {
    errors.strategy = en.simulation.invalidStrategy;
  }

  if (!Number.isFinite(config.baseWager) || config.baseWager <= 0) {
    errors.baseWager = 'Enter a wager above $0.';
  }

  if (
    config.tableMaxBet !== undefined &&
    (!Number.isFinite(config.tableMaxBet) ||
      config.tableMaxBet <= 0 ||
      config.tableMaxBet < config.baseWager)
  ) {
    errors.tableMaxBet = en.simulation.invalidTableMaxBet;
  }

  return errors;
}

export type SimulationValidationErrors = Partial<
  Record<keyof SimulationParams, string>
>;

/**
 * Single source of truth for simulation input rules. Both the form and the
 * engine call this, so a direct worker/API call cannot accept inputs the UI
 * would reject.
 */
export function validateSimulationParams(
  params: SimulationParams,
): SimulationValidationErrors {
  const errors: SimulationValidationErrors =
    validateBettingStrategyConfig(params);

  if (!Number.isFinite(params.bankroll) || params.bankroll <= 0) {
    errors.bankroll = 'Enter a bankroll above $0.';
  }

  if (!errors.baseWager && params.baseWager > params.bankroll) {
    errors.baseWager = 'The base wager cannot exceed the bankroll.';
  }

  if (
    !Number.isInteger(params.rounds) ||
    params.rounds < 1 ||
    params.rounds > 5_000
  ) {
    errors.rounds = 'Use 1–5,000 whole rounds.';
  }

  if (
    !Number.isInteger(params.players) ||
    params.players < 1 ||
    params.players > 50_000
  ) {
    errors.players = 'Use 1–50,000 whole players.';
  }

  if (!Number.isInteger(params.seed) || params.seed < 0) {
    errors.seed = 'Use a non-negative whole-number seed.';
  }

  return errors;
}

/**
 * Rules for the interactive form. These sit on top of the engine validator:
 * the engine still accepts any positive whole-number iteration count, while the
 * UI constrains the shared configuration to the supported presets.
 */
export function validateSimulationFormValues(
  params: SimulationParams,
): SimulationValidationErrors {
  const errors = validateSimulationParams(params);

  if (
    !errors.players &&
    !(ITERATION_OPTIONS as readonly number[]).includes(params.players)
  ) {
    errors.players = en.simulation.invalidIteration;
  }

  return errors;
}
