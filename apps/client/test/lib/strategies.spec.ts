import { describe, expect, it } from 'vitest';
import { nextWager } from '@/lib/simulation/strategies';
import {
  BETTING_STRATEGIES,
  type BettingStrategyConfig,
  type StrategyId,
  type TrialOutcome,
  type WagerState,
} from '@/lib/simulation/types';

function config(strategy: StrategyId): BettingStrategyConfig {
  return { strategy, baseWager: 10 };
}

function progress(
  strategy: StrategyId,
  outcomes: TrialOutcome[],
): WagerState[] {
  const options = config(strategy);
  let state = nextWager(
    strategy,
    { currentWager: 999, progressionStep: 9 },
    null,
    options,
  );
  const states = [state];
  for (const outcome of outcomes) {
    state = nextWager(strategy, state, outcome, options);
    states.push(state);
  }
  return states;
}

describe('nextWager', () => {
  it.each(BETTING_STRATEGIES)('starts %s with the base wager', (strategy) => {
    expect(progress(strategy, [])).toEqual([
      { currentWager: 10, progressionStep: 0 },
    ]);
  });

  it('keeps Flat Betting constant for losses, wins, and pushes', () => {
    expect(progress('FLAT', ['loss', 'win', 'push', 'loss'])).toEqual(
      Array.from({ length: 5 }, () => ({
        currentWager: 10,
        progressionStep: 0,
      })),
    );
  });

  it('doubles Martingale after L,L,L and resets after W', () => {
    expect(progress('MARTINGALE', ['loss', 'loss', 'loss', 'win'])).toEqual([
      { currentWager: 10, progressionStep: 0 },
      { currentWager: 20, progressionStep: 1 },
      { currentWager: 40, progressionStep: 2 },
      { currentWager: 80, progressionStep: 3 },
      { currentWager: 10, progressionStep: 0 },
    ]);
  });

  it('doubles Reverse Martingale after W,W,W and resets after L', () => {
    expect(
      progress('REVERSE_MARTINGALE', ['win', 'win', 'win', 'loss']),
    ).toEqual([
      { currentWager: 10, progressionStep: 0 },
      { currentWager: 20, progressionStep: 1 },
      { currentWager: 40, progressionStep: 2 },
      { currentWager: 80, progressionStep: 3 },
      { currentWager: 10, progressionStep: 0 },
    ]);
  });

  it.each(['MARTINGALE', 'REVERSE_MARTINGALE'] as const)(
    'preserves the %s progression across a push',
    (strategy) => {
      const state = { currentWager: 80, progressionStep: 3 };
      expect(nextWager(strategy, state, 'push', config(strategy))).toEqual(
        state,
      );
    },
  );

  it('resumes progression after a push and resets after the opposite outcome', () => {
    expect(progress('MARTINGALE', ['loss', 'push', 'loss', 'win'])).toEqual([
      { currentWager: 10, progressionStep: 0 },
      { currentWager: 20, progressionStep: 1 },
      { currentWager: 20, progressionStep: 1 },
      { currentWager: 40, progressionStep: 2 },
      { currentWager: 10, progressionStep: 0 },
    ]);
  });

  it('uses only the given state and outcome and never mutates inputs', () => {
    const options = Object.freeze(config('MARTINGALE'));
    const state = Object.freeze({ currentWager: 25, progressionStep: 4 });
    const expected = { currentWager: 50, progressionStep: 5 };

    expect(nextWager('MARTINGALE', state, 'loss', options)).toEqual(expected);
    expect(nextWager('MARTINGALE', state, 'loss', options)).toEqual(expected);
    expect(state).toEqual({ currentWager: 25, progressionStep: 4 });
    expect(options).toEqual({ strategy: 'MARTINGALE', baseWager: 10 });
  });

  it('leaves table-limit enforcement to the simulation loop', () => {
    expect(
      nextWager(
        'MARTINGALE',
        { currentWager: 20, progressionStep: 1 },
        'loss',
        { ...config('MARTINGALE'), tableMaxBet: 20 },
      ),
    ).toEqual({ currentWager: 40, progressionStep: 2 });
  });

  it('does not clamp numerical overflow into an affordable wager', () => {
    const states = progress(
      'MARTINGALE',
      Array<TrialOutcome>(1_024).fill('loss'),
    );
    expect(states.at(-1)).toEqual({
      currentWager: Number.POSITIVE_INFINITY,
      progressionStep: 1_024,
    });
  });
});
