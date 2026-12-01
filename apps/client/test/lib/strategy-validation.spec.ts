import { describe, expect, it } from 'vitest';
import {
  BETTING_STRATEGIES,
  type BettingStrategyConfig,
  type SimulationParams,
  type StrategyId,
} from '@/lib/simulation/types';
import {
  validateBettingStrategyConfig,
  validateSimulationFormValues,
  validateSimulationParams,
} from '@/lib/simulation/validation';

const config: BettingStrategyConfig = { strategy: 'FLAT', baseWager: 10 };

describe('validateBettingStrategyConfig', () => {
  it.each(BETTING_STRATEGIES)(
    'accepts %s with no table maximum',
    (strategy) => {
      expect(validateBettingStrategyConfig({ ...config, strategy })).toEqual(
        {},
      );
    },
  );

  it.each([0, -1, Number.NaN, Infinity, -Infinity])(
    'rejects invalid base wager %s',
    (baseWager) => {
      expect(
        validateBettingStrategyConfig({ ...config, baseWager }).baseWager,
      ).toBe('baseWager.invalid');
    },
  );

  it.each([0, -1, 9.99, Number.NaN, Infinity, -Infinity])(
    'rejects invalid table maximum %s',
    (tableMaxBet) => {
      expect(
        validateBettingStrategyConfig({ ...config, tableMaxBet }).tableMaxBet,
      ).toBe('tableMaxBet.invalid');
    },
  );

  it.each([10, 10.01, 1_000])('accepts table maximum %s', (tableMaxBet) => {
    expect(validateBettingStrategyConfig({ ...config, tableMaxBet })).toEqual(
      {},
    );
  });

  it('accepts positive fractional wagers and an explicitly omitted maximum', () => {
    expect(
      validateBettingStrategyConfig({
        ...config,
        baseWager: 0.01,
        tableMaxBet: undefined,
      }),
    ).toEqual({});
  });

  it.each(['flat', 'D_ALEMBERT', '', undefined, null])(
    'rejects unsupported runtime strategy %s',
    (strategy) => {
      expect(
        validateBettingStrategyConfig({
          ...config,
          strategy: strategy as StrategyId,
        }).strategy,
      ).toBe('strategy.unsupported');
    },
  );

  it('does not treat a runtime null maximum as omitted', () => {
    expect(
      validateBettingStrategyConfig({
        ...config,
        tableMaxBet: null as unknown as number,
      }).tableMaxBet,
    ).toBe('tableMaxBet.invalid');
  });
});

describe('shared simulation validation', () => {
  const params: SimulationParams = {
    ...config,
    variantId: 'test',
    bankroll: 100,
    rounds: 10,
    players: 2,
    seed: 1,
  };

  it('applies strategy rules in the simulation validator', () => {
    expect(
      validateSimulationParams({ ...params, tableMaxBet: 9 }).tableMaxBet,
    ).toBe('tableMaxBet.invalid');
    expect(
      validateSimulationParams({ ...params, strategy: 'unknown' as StrategyId })
        .strategy,
    ).toBe('strategy.unsupported');
  });

  it('retains the base wager versus bankroll rule', () => {
    expect(
      validateSimulationParams({ ...params, baseWager: 101 }).baseWager,
    ).toBe('baseWager.exceedsBankroll');
  });
});

describe('interactive form validation', () => {
  const formParams: SimulationParams = {
    ...config,
    variantId: 'test',
    bankroll: 1_000,
    rounds: 1_000,
    players: 10_000,
    seed: 1,
  };

  it('accepts the supported iteration presets', () => {
    for (const players of [1_000, 10_000, 25_000, 50_000]) {
      expect(validateSimulationFormValues({ ...formParams, players })).toEqual(
        {},
      );
    }
  });

  it('rejects an iteration count outside the presets', () => {
    expect(
      validateSimulationFormValues({ ...formParams, players: 3_000 }).players,
    ).toBe('players.preset');
  });

  it('keeps the engine validator permissive for direct runs', () => {
    expect(
      validateSimulationParams({ ...formParams, players: 3, rounds: 1 }),
    ).toEqual({});
  });
});
