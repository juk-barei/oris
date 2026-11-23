import {
  BETTING_STRATEGIES,
  type SimulationRunResult,
  type StrategySummary,
} from './types';

/** A table cap ends a run but does not count as bankroll ruin. */
export function summarizeStrategyRuns(
  runs: SimulationRunResult[],
): StrategySummary[] {
  return BETTING_STRATEGIES.map((strategy) => {
    const summary: StrategySummary = {
      strategy,
      runs: 0,
      bankruptCount: 0,
      cappedCount: 0,
      completedCount: 0,
      ruinRate: 0,
    };

    for (const run of runs) {
      if (run.strategy !== strategy) continue;
      summary.runs += 1;
      switch (run.terminationReason) {
        case 'bankrupt':
          summary.bankruptCount += 1;
          break;
        case 'capped':
          summary.cappedCount += 1;
          break;
        case 'completed':
          summary.completedCount += 1;
          break;
      }
    }

    summary.ruinRate =
      summary.runs > 0 ? (100 * summary.bankruptCount) / summary.runs : 0;
    return summary;
  });
}
