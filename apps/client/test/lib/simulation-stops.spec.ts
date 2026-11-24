import { beforeEach, describe, expect, it, vi } from 'vitest';
import { runSimulation } from '@/lib/simulation/engine';
import { createRng } from '@/lib/simulation/rng';
import type { GameVariant, SimulationRequest } from '@/lib/simulation/types';

vi.mock('@/lib/simulation/rng', () => ({ createRng: vi.fn() }));

const losingVariant: GameVariant = {
  id: 'test-loss',
  label: 'Always loss',
  ruleSet: 'Test only',
  rtpPercent: 0,
  houseEdgePercent: 100,
  hitFrequencyPercent: 0,
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

function request(
  overrides: Partial<SimulationRequest['params']> = {},
  variant = losingVariant,
): SimulationRequest {
  return {
    variant,
    params: {
      variantId: variant.id,
      strategy: 'MARTINGALE',
      bankroll: 100,
      baseWager: 10,
      rounds: 10,
      players: 1,
      seed: 42,
      ...overrides,
    },
  };
}

beforeEach(() => {
  vi.mocked(createRng).mockReturnValue(() => 0.5);
});

describe('simulation stop conditions', () => {
  it('records bankruptcy with the remaining funds and the actual trials played', () => {
    const result = runSimulation(request());

    expect(result.runResults).toEqual([
      {
        strategy: 'MARTINGALE',
        terminationReason: 'bankrupt',
        finalBankroll: 30,
        trialsPlayed: 3,
      },
    ]);
    expect(result.summary.ruinProbability).toBe(1);
    expect(result.ruinCurve.slice(0, 4)).toEqual([0, 0, 0, 0]);
    expect(result.ruinCurve.slice(4)).toEqual(new Array(7).fill(1));
    expect(result.samplePaths[0].wealth).toEqual([
      100, 90, 70, 30, 30, 30, 30, 30, 30, 30, 30,
    ]);
  });

  it('records capped runs separately without adding them to ruin statistics', () => {
    const result = runSimulation(request({ tableMaxBet: 20 }));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'capped',
      finalBankroll: 70,
      trialsPlayed: 2,
    });
    expect(result.summary.ruinProbability).toBe(0);
    expect(result.ruinCurve.every((value) => value === 0)).toBe(true);
    expect(result.summary.totalStaked).toBe(30);
  });

  it('gives bankruptcy precedence when bankroll and table maximum are exceeded together', () => {
    const result = runSimulation(request({ bankroll: 20, tableMaxBet: 10 }));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'bankrupt',
      finalBankroll: 10,
      trialsPlayed: 1,
    });
  });

  it('has no implicit table maximum when the optional limit is absent', () => {
    const result = runSimulation(request({ bankroll: 1_000, rounds: 5 }));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'completed',
      finalBankroll: 690,
      trialsPlayed: 5,
    });
    expect(result.summary.totalStaked).toBe(310);
  });

  it('allows a wager exactly equal to the bankroll', () => {
    const result = runSimulation(request({ bankroll: 30, rounds: 3 }));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'bankrupt',
      finalBankroll: 0,
      trialsPlayed: 2,
    });
    expect(result.summary.totalStaked).toBe(30);
  });

  it('allows the base wager to equal both bankroll and table maximum', () => {
    const result = runSimulation(
      request({ bankroll: 10, tableMaxBet: 10, rounds: 2 }),
    );

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'bankrupt',
      finalBankroll: 0,
      trialsPlayed: 1,
    });
  });

  it('allows a progressed wager exactly equal to the table maximum', () => {
    const result = runSimulation(request({ tableMaxBet: 20, rounds: 2 }));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'completed',
      finalBankroll: 70,
      trialsPlayed: 2,
    });
  });

  it('completes at the finite horizon without testing a hypothetical next wager', () => {
    const result = runSimulation(
      request({ bankroll: 10, tableMaxBet: 10, rounds: 1 }),
    );

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'completed',
      finalBankroll: 0,
      trialsPlayed: 1,
    });
    expect(result.summary.ruinProbability).toBe(0);
  });

  it('stops Reverse Martingale after wins breach the table maximum', () => {
    const winningVariant: GameVariant = {
      ...losingVariant,
      outcomes: [{ payout: 2, probability: 1, label: 'Win' }],
    };
    const result = runSimulation(
      request(
        { strategy: 'REVERSE_MARTINGALE', tableMaxBet: 20 },
        winningVariant,
      ),
    );

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'capped',
      finalBankroll: 130,
      trialsPlayed: 2,
    });
  });

  it('retains the current progressed wager across a push', () => {
    const outcomesVariant: GameVariant = {
      ...losingVariant,
      outcomes: [
        { payout: 0, probability: 0.33, label: 'Loss' },
        { payout: 1, probability: 0.34, label: 'Push' },
        { payout: 2, probability: 0.33, label: 'Win' },
      ],
    };
    vi.mocked(createRng).mockReturnValue(
      vi
        .fn()
        .mockReturnValueOnce(0.1)
        .mockReturnValueOnce(0.5)
        .mockReturnValue(0.1),
    );
    const result = runSimulation(request({ tableMaxBet: 20 }, outcomesVariant));

    expect(result.runResults[0]).toMatchObject({
      terminationReason: 'capped',
      finalBankroll: 70,
      trialsPlayed: 3,
    });
    expect(result.summary.totalStaked).toBe(50);
  });

  it('continues other players after an individual bankruptcy', () => {
    const outcomesVariant: GameVariant = {
      ...losingVariant,
      outcomes: [
        { payout: 0, probability: 0.5, label: 'Loss' },
        { payout: 2, probability: 0.5, label: 'Win' },
      ],
    };
    vi.mocked(createRng).mockReturnValue(
      vi.fn().mockReturnValueOnce(0.1).mockReturnValue(0.9),
    );
    const progress = vi.fn();
    const result = runSimulation(
      request(
        { strategy: 'FLAT', bankroll: 10, players: 2, rounds: 2 },
        outcomesVariant,
      ),
      progress,
    );

    expect(result.runResults).toEqual([
      {
        strategy: 'FLAT',
        terminationReason: 'bankrupt',
        finalBankroll: 0,
        trialsPlayed: 1,
      },
      {
        strategy: 'FLAT',
        terminationReason: 'completed',
        finalBankroll: 30,
        trialsPlayed: 2,
      },
    ]);
    expect(result.summary.ruinProbability).toBe(0.5);
    expect(progress).toHaveBeenLastCalledWith(2, 2);
  });

  it('continues every player after an individual table cap', () => {
    const result = runSimulation(request({ tableMaxBet: 10, players: 3 }));

    expect(result.runResults).toHaveLength(3);
    expect(
      result.runResults.every(
        (run) => run.terminationReason === 'capped' && run.trialsPlayed === 1,
      ),
    ).toBe(true);
    expect(result.summary.ruinProbability).toBe(0);
  });
});
