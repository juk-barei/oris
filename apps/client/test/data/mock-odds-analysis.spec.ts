import { describe, expect, it } from 'vitest';
import {
  americanRouletteOddsAnalysis,
  baccaratOddsAnalysis,
  blackjackOddsAnalysis,
  crapsOddsAnalysis,
  europeanRouletteOddsAnalysis,
  getMockOddsAnalysis,
  mockOddsAnalysis,
} from '@/data/mock-odds-analysis';
import { mockGames } from '@/data/mock-games';
import type { GameOddsAnalysis } from '@/types/game';

describe('Game Odds Analysis TypeScript Data Model & Mock Data', () => {
  it('exports structured mock data for all baseline games', () => {
    expect(mockOddsAnalysis).toBeDefined();
    expect(getMockOddsAnalysis('european-roulette')).toBe(
      europeanRouletteOddsAnalysis,
    );
    expect(getMockOddsAnalysis('american-roulette')).toBe(
      americanRouletteOddsAnalysis,
    );
    expect(getMockOddsAnalysis('blackjack')).toBe(blackjackOddsAnalysis);
    expect(getMockOddsAnalysis('baccarat')).toBe(baccaratOddsAnalysis);
    expect(getMockOddsAnalysis('craps')).toBe(crapsOddsAnalysis);
  });

  it('attaches oddsAnalysis to mockGames baseline entries', () => {
    for (const game of mockGames) {
      expect(game.oddsAnalysis).toBeDefined();
      expect(game.oddsAnalysis?.betTypes.length).toBeGreaterThan(0);
      expect(game.oddsAnalysis?.fallacyNotes.length).toBeGreaterThan(0);
    }
  });

  describe('Mathematical completeness across all mock analysis datasets', () => {
    const datasets: Array<{ name: string; analysis: GameOddsAnalysis }> = [
      { name: 'European Roulette', analysis: europeanRouletteOddsAnalysis },
      { name: 'American Roulette', analysis: americanRouletteOddsAnalysis },
      { name: 'Blackjack', analysis: blackjackOddsAnalysis },
      { name: 'Baccarat', analysis: baccaratOddsAnalysis },
      { name: 'Craps', analysis: crapsOddsAnalysis },
    ];

    datasets.forEach(({ name, analysis }) => {
      it(`${name} satisfies the GameOddsAnalysis contract`, () => {
        // Expected value, variance, and standard deviation
        expect(typeof analysis.expectedValue).toBe('number');
        expect(Number.isFinite(analysis.expectedValue)).toBe(true);

        expect(typeof analysis.variance).toBe('number');
        expect(analysis.variance).toBeGreaterThanOrEqual(0);

        expect(typeof analysis.standardDeviation).toBe('number');
        expect(analysis.standardDeviation).toBeGreaterThanOrEqual(0);

        // Bet types, payouts, and probabilities
        expect(Array.isArray(analysis.betTypes)).toBe(true);
        expect(analysis.betTypes.length).toBeGreaterThan(0);

        for (const bet of analysis.betTypes) {
          expect(typeof bet.id).toBe('string');
          expect(bet.id.length).toBeGreaterThan(0);

          expect(typeof bet.name).toBe('string');
          expect(bet.name.length).toBeGreaterThan(0);

          expect(typeof bet.betType).toBe('string');
          expect(bet.betType.length).toBeGreaterThan(0);

          // Payout string
          expect(typeof bet.payout).toBe('string');
          expect(bet.payout.length).toBeGreaterThan(0);

          // Win probability between 0 and 1
          expect(typeof bet.probability).toBe('number');
          expect(bet.probability).toBeGreaterThan(0);
          expect(bet.probability).toBeLessThanOrEqual(1);

          // Expected value
          expect(typeof bet.expectedValue).toBe('number');
          expect(Number.isFinite(bet.expectedValue)).toBe(true);

          // Variance and standard deviation
          expect(typeof bet.variance).toBe('number');
          expect(bet.variance).toBeGreaterThanOrEqual(0);

          expect(typeof bet.standardDeviation).toBe('number');
          expect(bet.standardDeviation).toBeGreaterThanOrEqual(0);
        }

        // Fallacy notes
        expect(Array.isArray(analysis.fallacyNotes)).toBe(true);
        expect(analysis.fallacyNotes.length).toBeGreaterThan(0);

        for (const note of analysis.fallacyNotes) {
          expect(typeof note.id).toBe('string');
          expect(note.id.length).toBeGreaterThan(0);

          expect(typeof note.title).toBe('string');
          expect(note.title.length).toBeGreaterThan(0);

          expect(typeof note.description).toBe('string');
          expect(note.description.length).toBeGreaterThan(10);
        }
      });
    });
  });

  describe('Game-specific mathematical proofs', () => {
    it('European Roulette: accurate baseline EV of -2.70% and standard bets', () => {
      expect(europeanRouletteOddsAnalysis.expectedValue).toBeCloseTo(-0.027, 3);
      expect(europeanRouletteOddsAnalysis.formattedExpectedValue).toBe('-2.70%');

      const straightUp = europeanRouletteOddsAnalysis.betTypes.find(
        (b) => b.id === 'straight-up',
      );
      expect(straightUp).toBeDefined();
      expect(straightUp?.payout).toBe('35:1');
      expect(straightUp?.probability).toBeCloseTo(1 / 37, 4);
      expect(straightUp?.expectedValue).toBeCloseTo(-1 / 37, 4);
      expect(straightUp?.variance).toBeCloseTo(34.08, 1);
      expect(straightUp?.standardDeviation).toBeCloseTo(5.84, 1);

      const evenMoney = europeanRouletteOddsAnalysis.betTypes.find(
        (b) => b.id === 'even-money',
      );
      expect(evenMoney).toBeDefined();
      expect(evenMoney?.payout).toBe('1:1');
      expect(evenMoney?.probability).toBeCloseTo(18 / 37, 4);

      const gamblersFallacy = europeanRouletteOddsAnalysis.fallacyNotes.find(
        (f) => f.id === 'gamblers-fallacy-roulette',
      );
      expect(gamblersFallacy?.title).toBe("The Gambler's Fallacy");
    });

    it('American Roulette: 5.26% edge and Five-Number Basket penalty (7.89%)', () => {
      expect(americanRouletteOddsAnalysis.expectedValue).toBeCloseTo(-0.0526, 3);

      const basket = americanRouletteOddsAnalysis.betTypes.find(
        (b) => b.id === 'five-number-basket',
      );
      expect(basket).toBeDefined();
      expect(basket?.payout).toBe('6:1');
      expect(basket?.probability).toBeCloseTo(5 / 38, 4);
      expect(basket?.expectedValue).toBeCloseTo(-0.0789, 4);
      expect(basket?.houseEdgePercent).toBe(7.89);
    });

    it('Blackjack: S17 baseline EV and Insurance house edge', () => {
      expect(blackjackOddsAnalysis.expectedValue).toBeCloseTo(-0.0046, 4);

      const insurance = blackjackOddsAnalysis.betTypes.find(
        (b) => b.id === 'insurance',
      );
      expect(insurance).toBeDefined();
      expect(insurance?.payout).toBe('2:1');
      expect(insurance?.expectedValue).toBeCloseTo(-0.0735, 3);
      expect(insurance?.houseEdgePercent).toBe(7.35);

      const thirdBase = blackjackOddsAnalysis.fallacyNotes.find(
        (f) => f.id === 'third-base-myth',
      );
      expect(thirdBase).toBeDefined();
    });

    it('Baccarat: Banker edge vs Player edge vs Tie edge', () => {
      const banker = baccaratOddsAnalysis.betTypes.find((b) => b.id === 'banker');
      const player = baccaratOddsAnalysis.betTypes.find((b) => b.id === 'player');
      const tie = baccaratOddsAnalysis.betTypes.find((b) => b.id === 'tie');

      expect(banker?.expectedValue).toBeCloseTo(-0.0106, 4);
      expect(player?.expectedValue).toBeCloseTo(-0.0124, 4);
      expect(tie?.expectedValue).toBeCloseTo(-0.1436, 4);
      expect(tie?.payout).toBe('8:1');
    });

    it('Craps: Pass line and True Free Odds diluting house edge', () => {
      const passLine = crapsOddsAnalysis.betTypes.find(
        (b) => b.id === 'pass-line',
      );
      const freeOdds = crapsOddsAnalysis.betTypes.find(
        (b) => b.id === 'pass-line-free-odds',
      );
      const anySeven = crapsOddsAnalysis.betTypes.find(
        (b) => b.id === 'any-seven',
      );

      expect(passLine?.expectedValue).toBeCloseTo(-0.0141, 4);
      expect(freeOdds?.expectedValue).toBeCloseTo(-0.0037, 4);
      expect(anySeven?.expectedValue).toBeCloseTo(-0.1667, 4);
      expect(anySeven?.payout).toBe('4:1');
    });
  });
});
