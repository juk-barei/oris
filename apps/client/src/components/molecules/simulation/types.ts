import type { SimulationParams, StrategyId } from '@/lib/simulation/types';
import type { SimulationValidationErrors } from '@/lib/simulation/validation';
import { en } from '@/i18n';

export type SimulationFormValues = SimulationParams;

export type SimulationNumberField =
  'bankroll' | 'baseWager' | 'tableMaxBet' | 'rounds' | 'players' | 'seed';

export type SimulationFormErrors = SimulationValidationErrors;

export const STRATEGY_OPTIONS: Array<{ value: StrategyId; label: string }> = [
  { value: 'FLAT', label: en.simulation.flatBetting },
  { value: 'MARTINGALE', label: en.simulation.martingale },
  { value: 'REVERSE_MARTINGALE', label: en.simulation.reverseMartingale },
];

export const DEFAULT_SIMULATION_VALUES: Omit<
  SimulationFormValues,
  'variantId'
> = {
  bankroll: 1_000,
  baseWager: 10,
  rounds: 1_000,
  players: 10_000,
  strategy: 'FLAT',
  seed: 20_261_111,
};
