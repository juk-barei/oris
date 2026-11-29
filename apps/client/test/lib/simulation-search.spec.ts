import { afterEach, describe, expect, it } from 'vitest';
import { DEFAULT_SIMULATION_VALUES } from '@/lib/simulation/defaults';
import {
  normalizeSimulationSearch,
  parseSimulationSearch,
  replaceSimulationSearch,
  toSimulationSearch,
} from '@/lib/simulation/search';
import type { SimulationParams } from '@/lib/simulation/types';

const validValues: SimulationParams = {
  ...DEFAULT_SIMULATION_VALUES,
  variantId: 'eu-straight-up',
  bankroll: 2_000,
  baseWager: 20,
  rounds: 100,
  players: 25_000,
  strategy: 'MARTINGALE',
  seed: 7,
  tableMaxBet: 200,
};

describe('parseSimulationSearch', () => {
  it('returns an empty config when no params are present', () => {
    expect(parseSimulationSearch({})).toEqual({});
  });

  it('parses a valid shared configuration', () => {
    expect(
      parseSimulationSearch({
        variantId: 'eu-straight-up',
        strategy: 'MARTINGALE',
        bankroll: '2000',
        baseWager: '20',
        rounds: '100',
        players: '25000',
        seed: '7',
        tableMaxBet: '200',
        compare: '1',
      }),
    ).toEqual({
      variantId: 'eu-straight-up',
      strategy: 'MARTINGALE',
      bankroll: 2_000,
      baseWager: 20,
      rounds: 100,
      players: 25_000,
      seed: 7,
      tableMaxBet: 200,
      compare: true,
    });
  });

  it('drops unsupported iteration counts and strategies', () => {
    expect(
      parseSimulationSearch({
        strategy: 'D_ALEMBERT',
        players: '3000',
        rounds: '100',
      }),
    ).toEqual({ rounds: 100 });
  });

  it('drops a base wager that exceeds the bankroll', () => {
    expect(
      parseSimulationSearch({
        bankroll: '100',
        baseWager: '500',
        rounds: '100',
      }),
    ).toEqual({ rounds: 100 });
  });

  it('drops non-integer horizons', () => {
    expect(parseSimulationSearch({ rounds: '10.5' })).toEqual({});
  });
});

describe('toSimulationSearch', () => {
  it('omits values that match the defaults', () => {
    expect(
      toSimulationSearch(
        { ...DEFAULT_SIMULATION_VALUES, variantId: 's17-3to2' },
        false,
      ),
    ).toEqual({ variantId: 's17-3to2' });
  });

  it('serializes non-default values and the compare flag', () => {
    expect(toSimulationSearch(validValues, true)).toEqual({
      variantId: 'eu-straight-up',
      strategy: 'MARTINGALE',
      bankroll: 2_000,
      baseWager: 20,
      rounds: 100,
      players: 25_000,
      seed: 7,
      tableMaxBet: 200,
      compare: true,
    });
  });

  it('does not serialize invalid configurations', () => {
    expect(
      toSimulationSearch(
        { ...validValues, players: 3_000, baseWager: 5_000 },
        false,
      ),
    ).toEqual({});
  });
});

describe('normalizeSimulationSearch', () => {
  it('overwrites invalid raw fields with their defaults', () => {
    expect(
      normalizeSimulationSearch({
        bankroll: 100,
        baseWager: 500,
        players: 3000,
      }),
    ).toEqual({
      bankroll: DEFAULT_SIMULATION_VALUES.bankroll,
      baseWager: DEFAULT_SIMULATION_VALUES.baseWager,
      players: DEFAULT_SIMULATION_VALUES.players,
    });
  });

  it('keeps valid fields and leaves absent fields absent', () => {
    expect(
      normalizeSimulationSearch({
        bankroll: 2000,
        rounds: 100,
        strategy: 'FLAT',
      }),
    ).toEqual({
      bankroll: 2000,
      rounds: 100,
      strategy: 'FLAT',
    });
  });
});

describe('replaceSimulationSearch', () => {
  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('mirrors the config and preserves unrelated query params', () => {
    window.history.replaceState(
      {},
      '',
      '/games/european-roulette?keep=1&bankroll=999',
    );

    replaceSimulationSearch(validValues, true);

    const params = new URLSearchParams(window.location.search);
    expect(window.location.pathname).toBe('/games/european-roulette');
    expect(params.get('keep')).toBe('1');
    expect(params.get('bankroll')).toBe('2000');
    expect(params.get('baseWager')).toBe('20');
    expect(params.get('players')).toBe('25000');
    expect(params.get('compare')).toBe('true');
  });

  it('removes simulation params when they return to defaults', () => {
    window.history.replaceState(
      {},
      '',
      '/games/european-roulette?bankroll=2000&keep=1',
    );

    replaceSimulationSearch(
      { ...DEFAULT_SIMULATION_VALUES, variantId: 'eu-even-money' },
      false,
    );

    const params = new URLSearchParams(window.location.search);
    expect(params.get('keep')).toBe('1');
    expect(params.get('bankroll')).toBeNull();
    expect(params.get('variantId')).toBe('eu-even-money');
  });
});
