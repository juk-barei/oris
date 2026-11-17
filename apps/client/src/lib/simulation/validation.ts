import type { SimulationParams } from './types';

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
  const errors: SimulationValidationErrors = {};

  if (!Number.isFinite(params.bankroll) || params.bankroll <= 0) {
    errors.bankroll = 'Enter a bankroll above $0.';
  }

  if (!Number.isFinite(params.baseWager) || params.baseWager <= 0) {
    errors.baseWager = 'Enter a wager above $0.';
  } else if (params.baseWager > params.bankroll) {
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
