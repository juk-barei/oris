import type {
  BettingStrategyConfig,
  StrategyId,
  TrialOutcome,
  WagerState,
} from './types';

/** Pure progression rules; affordability and table limits belong to the run. */
export function nextWager(
  strategy: StrategyId,
  state: WagerState,
  lastOutcome: TrialOutcome | null,
  config: BettingStrategyConfig,
): WagerState {
  const base = { currentWager: config.baseWager, progressionStep: 0 };
  if (lastOutcome === null || strategy === 'FLAT') return base;
  if (lastOutcome === 'push') return { ...state };

  const progresses =
    (strategy === 'MARTINGALE' && lastOutcome === 'loss') ||
    (strategy === 'REVERSE_MARTINGALE' && lastOutcome === 'win');

  return progresses
    ? {
        currentWager: state.currentWager * 2,
        progressionStep: state.progressionStep + 1,
      }
    : base;
}
