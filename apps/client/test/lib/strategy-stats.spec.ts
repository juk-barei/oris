import { describe, expect, it } from 'vitest';
import { summarizeStrategyRuns } from '@/lib/simulation/strategy-stats';
import {
  BETTING_STRATEGIES,
  type SimulationRunResult,
  type StrategyId,
  type TerminationReason,
} from '@/lib/simulation/types';

const run = (
  strategy: StrategyId,
  terminationReason: TerminationReason,
): SimulationRunResult => ({
  strategy,
  terminationReason,
  finalBankroll: 10,
  trialsPlayed: 3,
});

describe('summarizeStrategyRuns', () => {
  it('returns ordered zero rows without dividing by zero', () => {
    expect(summarizeStrategyRuns([])).toEqual(
      BETTING_STRATEGIES.map((strategy) => ({
        strategy,
        runs: 0,
        bankruptCount: 0,
        cappedCount: 0,
        completedCount: 0,
        ruinRate: 0,
      })),
    );
  });

  it('separates bankrupt, capped and completed runs by strategy', () => {
    const summaries = summarizeStrategyRuns([
      run('FLAT', 'completed'),
      run('FLAT', 'bankrupt'),
      run('MARTINGALE', 'bankrupt'),
      run('MARTINGALE', 'capped'),
      run('MARTINGALE', 'completed'),
      run('REVERSE_MARTINGALE', 'capped'),
      run('REVERSE_MARTINGALE', 'capped'),
    ]);
    expect(summaries[0]).toEqual({
      strategy: 'FLAT',
      runs: 2,
      bankruptCount: 1,
      cappedCount: 0,
      completedCount: 1,
      ruinRate: 50,
    });
    expect(summaries[1]).toEqual({
      strategy: 'MARTINGALE',
      runs: 3,
      bankruptCount: 1,
      cappedCount: 1,
      completedCount: 1,
      ruinRate: 100 / 3,
    });
    expect(summaries[2]).toEqual({
      strategy: 'REVERSE_MARTINGALE',
      runs: 2,
      bankruptCount: 0,
      cappedCount: 2,
      completedCount: 0,
      ruinRate: 0,
    });
    for (const summary of summaries) {
      expect(
        summary.bankruptCount + summary.cappedCount + summary.completedCount,
      ).toBe(summary.runs);
    }
  });

  it.each(['bankrupt', 'capped', 'completed'] as const)(
    'handles identical %s results',
    (reason) => {
      const runs = Array.from({ length: 4 }, () => run('MARTINGALE', reason));
      const snapshot = structuredClone(runs);
      const summary = summarizeStrategyRuns(runs)[1];
      expect(summary.runs).toBe(4);
      expect(summary.ruinRate).toBe(reason === 'bankrupt' ? 100 : 0);
      expect(summary.bankruptCount).toBe(reason === 'bankrupt' ? 4 : 0);
      expect(summary.cappedCount).toBe(reason === 'capped' ? 4 : 0);
      expect(summary.completedCount).toBe(reason === 'completed' ? 4 : 0);
      expect(runs).toEqual(snapshot);
    },
  );
});
