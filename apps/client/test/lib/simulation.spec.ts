import { describe, expect, it } from 'vitest';
import { baccaratVariants } from '@/lib/simulation/baccarat';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { crapsVariants } from '@/lib/simulation/craps';
import { runSimulation } from '@/lib/simulation/engine';
import { buildTerminalWealthBins } from '@/lib/simulation/stats';
import {
  americanRouletteVariants,
  europeanRouletteVariants,
} from '@/lib/simulation/roulette';
import { slotsVariants } from '@/lib/simulation/slots';
import { videoPokerVariants } from '@/lib/simulation/video-poker';
import type { GameVariant, SimulationRequest } from '@/lib/simulation/types';
import { validateSimulationParams } from '@/lib/simulation/validation';
import { getGameBySlug } from '@/lib/games';

const tableGameVariants = [
  ...europeanRouletteVariants,
  ...americanRouletteVariants,
  ...baccaratVariants,
  ...crapsVariants,
];

const baseRequest = (
  overrides: Partial<SimulationRequest['params']> = {},
): SimulationRequest => ({
  variant: blackjackVariants[0],
  params: {
    variantId: blackjackVariants[0].id,
    bankroll: 1_000,
    baseWager: 10,
    rounds: 100,
    players: 200,
    strategy: 'FLAT',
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
      expect(rtp * 100).toBeCloseTo(variant.rtpPercent, 8);
      expect((1 - rtp) * 100).toBeCloseTo(variant.houseEdgePercent, 8);
    }
  });
});

describe('table game outcome calibration', () => {
  it('produces normalized probability distributions that match published RTP', () => {
    for (const variant of tableGameVariants) {
      const total = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability,
        0,
      );
      const rtp = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability * outcome.payout,
        0,
      );

      expect(total).toBeCloseTo(1, 10);
      expect(rtp * 100).toBeCloseTo(variant.rtpPercent, 8);
      expect((1 - rtp) * 100).toBeCloseTo(variant.houseEdgePercent, 8);
    }
  });

  it('matches the published house edges used in the catalog', () => {
    const expectedHouseEdge: Array<[string, number]> = [
      ['eu-straight-up', 2.7027],
      ['us-even-money', 5.2632],
      ['us-five-number', 7.8947],
      ['banker-19to20', 1.058],
      ['player-1to1', 1.235],
      ['tie-8to1', 14.3596],
      ['pass-line', 1.4141],
      ['dont-pass', 1.3636],
      ['any-7', 16.6667],
      ['any-craps', 11.1111],
    ];

    for (const [id, houseEdge] of expectedHouseEdge) {
      const variant = tableGameVariants.find((entry) => entry.id === id);

      expect(variant).toBeDefined();
      expect(variant?.houseEdgePercent).toBeCloseTo(houseEdge, 3);
    }
  });

  it('handles push outcomes and multi-outcome distributions', () => {
    const result = runSimulation({
      variant: baccaratVariants[0],
      params: {
        variantId: baccaratVariants[0].id,
        bankroll: 1_000,
        baseWager: 10,
        rounds: 100,
        players: 200,
        strategy: 'FLAT',
        seed: 42,
      },
    });

    expect(result.theoretical.hitFrequencyFraction).toBeCloseTo(0.4585974, 6);
    expect(result.summary.meanNetPerUnit).toBeLessThan(0);
  });
});

describe('slots outcome calibration', () => {
  it('produces normalized probability distributions that match published RTP', () => {
    for (const variant of slotsVariants) {
      const total = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability,
        0,
      );
      const rtp = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability * outcome.payout,
        0,
      );

      expect(total).toBeCloseTo(1, 10);
      expect(rtp * 100).toBeCloseTo(variant.rtpPercent, 4);
      expect((1 - rtp) * 100).toBeCloseTo(variant.houseEdgePercent, 4);
    }
  });

  it('runs Monte Carlo simulation for slots variants with non-negative outcomes', () => {
    for (const variant of slotsVariants) {
      const result = runSimulation({
        variant,
        params: {
          variantId: variant.id,
          bankroll: 1_000,
          baseWager: 10,
          rounds: 50,
          players: 100,
          strategy: 'FLAT',
          seed: 42,
        },
      });

      expect(result.theoretical.rtpFraction * 100).toBeCloseTo(
        variant.rtpPercent,
        4,
      );
      expect(result.summary.empiricalRtpFraction).toBeGreaterThan(0);
      expect(result.summary.medianFinal).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('video poker outcome calibration', () => {
  it('produces normalized probability distributions that match published RTP', () => {
    for (const variant of videoPokerVariants) {
      const total = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability,
        0,
      );
      const rtp = variant.outcomes.reduce(
        (sum, outcome) => sum + outcome.probability * outcome.payout,
        0,
      );

      expect(total).toBeCloseTo(1, 10);
      expect(rtp * 100).toBeCloseTo(variant.rtpPercent, 8);
      expect((1 - rtp) * 100).toBeCloseTo(variant.houseEdgePercent, 8);
      expect(variant.outcomes.length).toBeGreaterThan(0);

      for (const outcome of variant.outcomes) {
        expect(outcome.label.trim().length).toBeGreaterThan(0);
        expect(outcome.payout).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('matches the catalog RTP for every video poker game', () => {
    const expectedVariants: Array<[slug: string, variantId: string]> = [
      ['jacks-or-better', 'jacks-or-better-9-6'],
      ['deuces-wild', 'deuces-wild-20-12-10'],
      ['bonus-poker', 'bonus-poker-8-5'],
      ['double-bonus', 'double-bonus-9-7-5'],
      ['joker-poker', 'joker-poker-kings'],
    ];

    for (const [slug, variantId] of expectedVariants) {
      const game = getGameBySlug(slug);
      const variant = videoPokerVariants.find(
        (entry) => entry.id === variantId,
      );

      expect(game).toBeDefined();
      expect(variant).toBeDefined();
      expect(Number(variant?.rtpPercent.toFixed(2))).toBe(game?.rtpPercent);
    }
  });

  it('runs a seeded simulation for every video poker variant', () => {
    for (const variant of videoPokerVariants) {
      const result = runSimulation({
        variant,
        params: {
          variantId: variant.id,
          bankroll: 1_000,
          baseWager: 10,
          rounds: 50,
          players: 100,
          strategy: 'FLAT',
          seed: 42,
        },
      });

      expect(result.theoretical.rtpFraction * 100).toBeCloseTo(
        variant.rtpPercent,
        8,
      );
      expect(result.summary.empiricalRtpFraction).toBeGreaterThan(0);
      expect(result.summary.medianFinal).toBeGreaterThanOrEqual(0);
      expect(result.terminalRuinCount).toBeGreaterThanOrEqual(0);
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
    expect(first.terminalWealthBins).toEqual(second.terminalWealthBins);
    expect(first.terminalRuinCount).toBe(second.terminalRuinCount);
  });

  it('returns chart series with the expected shapes', () => {
    const result = runSimulation(baseRequest());
    const wealthCount = result.terminalWealthBins.reduce(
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
    expect(wealthCount + result.terminalRuinCount).toBe(200);
    expect(result.summary.ruinProbability).toBeGreaterThanOrEqual(0);
    expect(result.summary.ruinProbability).toBeLessThanOrEqual(1);
    expect(result.summary.meanNetPerUnit).toBeLessThan(0);
  });

  it('separates ruined players from survivor terminal wealth', () => {
    const result = runSimulation(baseRequest());
    const bankruptCount = result.runResults.filter(
      (run) => run.terminationReason === 'bankrupt',
    ).length;
    const wealthCount = result.terminalWealthBins.reduce(
      (sum, bin) => sum + bin.count,
      0,
    );

    expect(result.terminalRuinCount).toBe(bankruptCount);
    expect(result.terminalRuinCount).toBe(
      Math.round(result.summary.ruinProbability * 200),
    );
    expect(wealthCount + result.terminalRuinCount).toBe(200);
    expect(result.terminalWealthBins.at(-1)?.overflow).toBe(true);

    for (const [index, bin] of result.terminalWealthBins.entries()) {
      if (index > 0) {
        expect(bin.start).toBeGreaterThanOrEqual(
          result.terminalWealthBins[index - 1].end,
        );
      }
      expect(bin.end).toBeGreaterThanOrEqual(bin.start);
      expect(bin.count).toBeGreaterThanOrEqual(0);
    }
  });

  it('returns a theoretical mean path and cohort metrics', () => {
    const result = runSimulation(baseRequest());

    expect(result.theoreticalPath).toHaveLength(101);
    expect(result.theoreticalPath[0]).toBe(1_000);
    expect(result.theoreticalPath[100]).toBeCloseTo(
      1_000 + 100 * 10 * result.theoretical.netPerUnit,
      8,
    );
    expect(result.theoreticalExpectedStaked).toBeCloseTo(1_000, 8);
    expect(result.summary.profitableProbability).toBeGreaterThanOrEqual(0);
    expect(result.summary.profitableProbability).toBeLessThanOrEqual(1);
    expect(result.summary.meanNetProfit).toBeCloseTo(
      result.summary.meanFinal - 1_000,
      10,
    );
  });

  it('counts players who finish above the starting bankroll as profitable', () => {
    const alwaysWin: GameVariant = {
      id: 'always-win',
      label: 'Always win',
      ruleSet: 'Test only',
      rtpPercent: 200,
      houseEdgePercent: -100,
      hitFrequencyPercent: 100,
      outcomes: [{ payout: 2, probability: 1, label: 'Win' }],
    };

    const result = runSimulation({
      variant: alwaysWin,
      params: {
        ...baseRequest().params,
        variantId: alwaysWin.id,
        rounds: 5,
        players: 10,
      },
    });

    expect(result.summary.profitableProbability).toBe(1);
    expect(result.summary.meanNetProfit).toBe(50);
    expect(result.terminalRuinCount).toBe(0);
    expect(
      result.terminalWealthBins.reduce((sum, bin) => sum + bin.count, 0),
    ).toBe(10);
  });

  it('stops a player when the next wager exceeds the bankroll', () => {
    const losingVariant: GameVariant = {
      id: 'always-loss',
      label: 'Always loss',
      ruleSet: 'Test only',
      rtpPercent: 0,
      houseEdgePercent: 100,
      hitFrequencyPercent: 0,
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
        strategy: 'FLAT',
        seed: 7,
      },
    });

    expect(result.summary.ruinProbability).toBe(1);
    expect(result.summary.meanRoundsPlayed).toBe(3);
    expect(result.summary.meanFinal).toBe(10);
    expect(result.terminalRuinCount).toBe(10);
    expect(result.terminalWealthBins).toEqual([]);
  });

  it('bins survivors who finish at zero without a fake overflow range', () => {
    const losingVariant: GameVariant = {
      id: 'always-loss',
      label: 'Always loss',
      ruleSet: 'Test only',
      rtpPercent: 0,
      houseEdgePercent: 100,
      hitFrequencyPercent: 0,
      outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
    };

    const result = runSimulation({
      variant: losingVariant,
      params: {
        variantId: losingVariant.id,
        bankroll: 100,
        baseWager: 10,
        rounds: 10,
        players: 10,
        strategy: 'FLAT',
        seed: 7,
      },
    });

    expect(result.terminalRuinCount).toBe(0);
    expect(result.terminalWealthBins).toEqual([
      { start: 0, end: 0, count: 10, overflow: false },
    ]);
  });

  it('rejects a base wager larger than the bankroll', () => {
    expect(() =>
      runSimulation(baseRequest({ bankroll: 10, baseWager: 20 })),
    ).toThrow('baseWager.exceedsBankroll');
  });
});

describe('buildTerminalWealthBins', () => {
  it('keeps positive survivors out of the zero bin when p99 is zero', () => {
    const bins = buildTerminalWealthBins([...Array(100).fill(0), 1_000], 40);

    expect(bins.reduce((sum, bin) => sum + bin.count, 0)).toBe(101);
    expect(bins[0].count).toBe(100);
    expect(bins.at(-1)?.overflow).toBe(true);
    expect(bins.at(-1)?.count).toBe(1);
  });
});

describe('validateSimulationParams', () => {
  it('rejects a base wager larger than the bankroll', () => {
    const errors = validateSimulationParams({
      ...baseRequest().params,
      bankroll: 10,
      baseWager: 20,
    });

    expect(errors.baseWager).toBe('baseWager.exceedsBankroll');
  });

  it('rejects a negative seed', () => {
    const errors = validateSimulationParams({
      ...baseRequest().params,
      seed: -1,
    });

    expect(errors.seed).toBe('seed.invalid');
  });
});
