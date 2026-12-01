import {
  BETTING_STRATEGIES,
  type SimulationParams,
  type StrategyId,
} from '@/lib/simulation/types';
import { DEFAULT_SIMULATION_VALUES } from '@/lib/simulation/defaults';
import type { TranslationSchema } from '@/i18n';

export { DEFAULT_SIMULATION_VALUES };

export type SimulationFormValues = SimulationParams;

export type SimulationNumberField =
  'bankroll' | 'baseWager' | 'tableMaxBet' | 'rounds' | 'players' | 'seed';

export type SimulationFormErrors = Partial<
  Record<keyof SimulationParams, string>
>;

export function getStrategyOptions(dict: TranslationSchema): Array<{
  value: StrategyId;
  label: string;
}> {
  const labels: Record<StrategyId, string> = {
    FLAT: dict.simulation.flatBetting,
    MARTINGALE: dict.simulation.martingale,
    REVERSE_MARTINGALE: dict.simulation.reverseMartingale,
  };

  return BETTING_STRATEGIES.map((value) => ({ value, label: labels[value] }));
}
