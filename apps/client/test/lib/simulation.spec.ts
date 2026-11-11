import { describe, expect, it } from 'vitest';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { runSimulation } from '@/lib/simulation/engine';
import type { GameVariant, SimulationRequest } from '@/lib/simulation/types';

const baseRequest = (overrides: Partial<SimulationRequest['params']> = {}): SimulationRequest => ({
  variant: blackjackVariants[0],
  params: {
    variantId: blackjackVariants[0].id,
    bankroll: 1_000,
    baseWager: 10,
    rounds: 100,
    players: 200,
    strategy: 'flat',
    seed: 42,
    ...overrides,
  },
});

describe('blackjack outcome calibration', () => {
  it('produces normalized probability distributions that match published RTP', () => {
    for (const variant of blackjackVariants) {
      const total = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability,
        0,
      );
      const rtp = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability * outcome.payout,
        0,
      );

      expect(total).toBeCloseTo(1, 10);
      expect(rtp * 100).toBeCloseTo(variant.rtp, 8);
      expect((1 - rtp) * 100).toBeCloseTo(variant.houseEdge, 8);
    }
  });
});

describe('runSimulation', () => {
  it('is deterministic for the same seed and parameters', () => {
    const first = runSimulation(baseRequest());
    const second = runSimulation(baseRequest());

    expect(first.summary).toEqual(second.summary);
    expect(first.ruinCurve).toEqual(second.ruinCurve);
    expect(first.convergence).toEqual(second.convergence);
  });

  it('returns chart series with the expected shapes', () => {
    const result = runSimulation(baseRequest());
    const histogramCount = result.terminalHistogram.reduce(
      (sum, bin) => sum + bin.count,
      0,
    );

    expect(result.convergence).toHaveLength(100);
    expect(result.ruinCurve).toHaveLength(101);
    expect(result.percentiles.rounds).toHaveLength(101);
    expect(result.percentiles.p10).toHaveLength(101);
    expect(result.percentiles.p50).toHaveLength(101);
    expect(result.percentiles.p90).toHaveLength(101);
    expect(result.samplePaths.length).toBeLessThanOrEqual(8);
    expect(histogramCount).toBe(200);
    expect(result.summary.ruinProbability).toBeGreaterThanOrEqual(0);
    expect(result.summary.ruinProbability).toBeLessThanOrEqual(1);
    expect(result.summary.meanNetPerUnit).toBeLessThan(0);
  });

  it('stops a player when the next wager exceeds the bankroll', () => {
    const losingVariant: GameVariant = {
      id: 'always-loss',
      label: 'Always loss',
      ruleSet: 'Test only',
      rtp: 0,
      houseEdge: 100,
      hitFrequency: 0,
      outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
    };

    const result = runSimulation({
      variant: losingVariant,
      params: {
        variantId: losingVariant.id,
        bankroll: 100,
        baseWager: 30,
        rounds: 10,
        players: 10,
        strategy: 'flat',
        seed: 7,
      },
    });

    expect(result.summary.ruinProbability).toBe(1);
    expect(result.summary.meanRoundsPlayed).toBe(3);
    expect(result.summary.meanFinal).toBe(10);
  });
});
