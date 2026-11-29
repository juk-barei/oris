import type { SimulationParams, StrategyId } from '@/lib/simulation/types';
import type { SimulationValidationErrors } from '@/lib/simulation/validation';
import { DEFAULT_SIMULATION_VALUES } from '@/lib/simulation/defaults';
import { en } from '@/i18n';

export { DEFAULT_SIMULATION_VALUES };

export type SimulationFormValues = SimulationParams;

export type SimulationNumberField =
  'bankroll' | 'baseWager' | 'tableMaxBet' | 'rounds' | 'players' | 'seed';

export type SimulationFormErrors = SimulationValidationErrors;

export const STRATEGY_OPTIONS: Array<{ value: StrategyId; label: string }> = [
  { value: 'FLAT', label: en.simulation.flatBetting },
  { value: 'MARTINGALE', label: en.simulation.martingale },
  { value: 'REVERSE_MARTINGALE', label: en.simulation.reverseMartingale },
];
