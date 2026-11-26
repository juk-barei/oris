import { describe, expect, it } from 'vitest';
import { buildTheoreticalPath } from '@/lib/simulation/theoretical';
import type { GameVariant, SimulationParams } from '@/lib/simulation/types';

const edgeVariant: GameVariant = {
  id: 'edge-test',
  label: 'Edge test',
  ruleSet: 'Test only',
  rtpPercent: 98,
  houseEdgePercent: 2,
  hitFrequencyPercent: 49,
  outcomes: [
    { payout: 0, probability: 0.51, label: 'Loss' },
    { payout: 2, probability: 0.49, label: 'Win' },
  ],
};

const alwaysLossVariant: GameVariant = {
  ...edgeVariant,
  id: 'always-loss',
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

const alwaysPushVariant: GameVariant = {
  ...edgeVariant,
  id: 'always-push',
  outcomes: [{ payout: 1, probability: 1, label: 'Push' }],
};

function params(overrides: Partial<SimulationParams> = {}): SimulationParams {
  return {
    variantId: edgeVariant.id,
    bankroll: 1_000,
    baseWager: 10,
    rounds: 100,
    players: 100,
    strategy: 'FLAT',
    seed: 7,
    ...overrides,
  };
}

describe('buildTheoreticalPath', () => {
  it('matches the closed-form expectation for flat betting', () => {
    const { path, expectedStaked } = buildTheoreticalPath(
      edgeVariant,
      params(),
    );

    expect(path).toHaveLength(101);
    expect(path[0]).toBe(1_000);
    expect(path[100]).toBeCloseTo(1_000 + 100 * 10 * -0.02, 10);
    expect(expectedStaked).toBeCloseTo(1_000, 10);
  });

  it('tracks the expected wager growth of Martingale', () => {
    const { path, expectedStaked } = buildTheoreticalPath(
      edgeVariant,
      params({ strategy: 'MARTINGALE', rounds: 3 }),
    );

    // Expected stakes: 10, 15.1, 20.302 under a 51% loss rate.
    expect(expectedStaked).toBeCloseTo(45.402, 10);
    expect(path[1]).toBeCloseTo(1_000 - 0.2, 10);
    expect(path[2]).toBeCloseTo(1_000 - 0.2 - 0.302, 10);
    expect(path[3]).toBeCloseTo(1_000 - 0.2 - 0.302 - 0.40604, 10);
  });

  it('tracks the expected wager growth of Paroli', () => {
    const { path, expectedStaked } = buildTheoreticalPath(
      edgeVariant,
      params({ strategy: 'REVERSE_MARTINGALE', rounds: 2 }),
    );

    // Expected stakes: 10, then 0.49 * 20 + 0.51 * 10 = 14.9.
    expect(expectedStaked).toBeCloseTo(24.9, 10);
    expect(path[2]).toBeCloseTo(1_000 - 24.9 * 0.02, 10);
  });

  it('freezes paths whose next wager exceeds the table maximum', () => {
    const { path, expectedStaked } = buildTheoreticalPath(
      alwaysLossVariant,
      params({
        strategy: 'MARTINGALE',
        bankroll: 100,
        baseWager: 10,
        tableMaxBet: 20,
        rounds: 5,
      }),
    );

    expect(path).toEqual([100, 90, 70, 70, 70, 70]);
    expect(expectedStaked).toBe(30);
  });

  it('holds the progression step across pushes', () => {
    const { path, expectedStaked } = buildTheoreticalPath(
      alwaysPushVariant,
      params({ strategy: 'MARTINGALE', rounds: 3 }),
    );

    expect(path).toEqual([1_000, 1_000, 1_000, 1_000]);
    expect(expectedStaked).toBe(30);
  });
});
