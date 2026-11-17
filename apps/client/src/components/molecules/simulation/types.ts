import type { SimulationParams, StrategyId } from '@/lib/simulation/types';
import type { SimulationValidationErrors } from '@/lib/simulation/validation';

export type SimulationFormValues = SimulationParams;

export type SimulationNumberField =
  'bankroll' | 'baseWager' | 'rounds' | 'players' | 'seed';

export type SimulationFormErrors = SimulationValidationErrors;

export const STRATEGY_OPTIONS: Array<{ value: StrategyId; label: string }> = [
  { value: 'flat', label: 'Flat betting' },
  { value: 'martingale', label: 'Martingale' },
  { value: 'dalembert', label: "D'Alembert" },
  { value: 'fibonacci', label: 'Fibonacci' },
];

export const DEFAULT_SIMULATION_VALUES: Omit<
  SimulationFormValues,
  'variantId'
> = {
  bankroll: 1_000,
  baseWager: 10,
  rounds: 1_000,
  players: 10_000,
  strategy: 'flat',
  seed: 20_261_111,
};
