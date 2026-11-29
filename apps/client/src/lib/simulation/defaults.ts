import type { SimulationParams } from './types';

/**
 * Iteration counts offered by the simulation controls. The engine still
 * accepts any positive whole number within its supported range, but the form
 * keeps the shareable configuration on these four values.
 */
export const ITERATION_OPTIONS = [1_000, 10_000, 25_000, 50_000] as const;

/**
 * Slider bounds are presentation hints taken from the simulation brief. They
 * are not validation limits; the numeric input and the shared validator decide
 * what the engine will accept.
 */
export const SIMULATION_SLIDER_BOUNDS = {
  bankroll: { min: 100, max: 100_000, step: 100 },
  baseWager: { min: 1, max: 1_000, step: 1 },
  rounds: { min: 10, max: 5_000, step: 10 },
} as const;

export const DEFAULT_SIMULATION_VALUES: Omit<
  SimulationParams,
  'variantId'
> = {
  bankroll: 1_000,
  baseWager: 10,
  rounds: 1_000,
  players: 10_000,
  strategy: 'FLAT',
  seed: 20_261_111,
};
