import { describe, expect, it } from 'vitest';
import { runSimulationComparison } from '@/lib/simulation/comparison';
import { runSimulation } from '@/lib/simulation/engine';
import {
  BETTING_STRATEGIES,
  type GameVariant,
  type SimulationRequest,
} from '@/lib/simulation/types';

const loss: GameVariant = {
  id: 'loss',
  label: 'Loss',
  ruleSet: 'Test',
  rtpPercent: 0,
  houseEdgePercent: 100,
  hitFrequencyPercent: 0,
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

const request = (
  params: Partial<SimulationRequest['params']> = {},
): SimulationRequest => ({
  variant: loss,
  params: {
    variantId: loss.id,
    bankroll: 100,
    baseWager: 10,
    rounds: 12,
    players: 4,
    seed: 42,
    strategy: 'FLAT',
    ...params,
  },
});

describe('strategy comparison integration', () => {
  for (const strategy of BETTING_STRATEGIES) {
    for (const tableMaxBet of [undefined, 20]) {
      it(`compares all strategies with ${strategy} selected and table max ${tableMaxBet ?? 'unset'}`, () => {
        const input = request({ strategy, tableMaxBet });
        const progress: number[] = [];
        const result = runSimulationComparison(input, (completed, total) => {
          progress.push(completed / total);
        });
        const selectedOnly = runSimulation(input);

        expect(result.params).toEqual(input.params);
        expect(result.summary).toEqual(selectedOnly.summary);
        expect(result.samplePaths).toEqual(selectedOnly.samplePaths);
        expect(result.runResults).toHaveLength(12);
        expect(result.strategySummaries).toEqual([
          {
            strategy: 'FLAT',
            runs: 4,
            bankruptCount: 4,
            cappedCount: 0,
            completedCount: 0,
            ruinRate: 100,
          },
          {
            strategy: 'MARTINGALE',
            runs: 4,
            bankruptCount: tableMaxBet ? 0 : 4,
            cappedCount: tableMaxBet ? 4 : 0,
            completedCount: 0,
            ruinRate: tableMaxBet ? 0 : 100,
          },
          {
            strategy: 'REVERSE_MARTINGALE',
            runs: 4,
            bankruptCount: 4,
            cappedCount: 0,
            completedCount: 0,
            ruinRate: 100,
          },
        ]);
        for (const run of result.runResults) {
          if (run.strategy === 'MARTINGALE') {
            expect(run).toMatchObject(
              tableMaxBet
                ? {
                    terminationReason: 'capped',
                    trialsPlayed: 2,
                    finalBankroll: 70,
                  }
                : {
                    terminationReason: 'bankrupt',
                    trialsPlayed: 3,
                    finalBankroll: 30,
                  },
            );
          }
        }
        expect(progress.at(-1)).toBe(1);
        expect(progress).toEqual([...progress].sort((a, b) => a - b));
      });
    }
  }

  it('reproduces comparison summaries and logs for a fixed seed', () => {
    const first = runSimulationComparison(request());
    const second = runSimulationComparison(request());
    expect(first.runResults).toEqual(second.runResults);
    expect(first.strategySummaries).toEqual(second.strategySummaries);
  });

  it('rejects invalid inputs before running any comparison', () => {
    expect(() => runSimulationComparison(request({ tableMaxBet: 9 }))).toThrow(
      'tableMaxBet.invalid',
    );
    expect(() =>
      runSimulationComparison(request({ strategy: 'unknown' as never })),
    ).toThrow('strategy.unsupported');
  });
});
