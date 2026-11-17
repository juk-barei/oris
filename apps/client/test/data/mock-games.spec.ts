import { describe, expect, it } from 'vitest';
import defaultMockGames, {
  getMockGame,
  initialSupportedGames,
  mockGames,
  type VolatilityTier,
} from '@/data/mock-games';
import {
  initialSupportedGames as libSupportedGames,
  mockGames as libMockGames,
} from '@/lib/games';
import mockGamesFromLibMock from '@/lib/mock-games';

describe('Foundational Game Catalog Data Contract & Mock Data', () => {
  it('exports mock data from multiple sanctioned entry points without type errors', () => {
    expect(mockGames).toBeDefined();
    expect(defaultMockGames).toBe(mockGames);
    expect(initialSupportedGames).toBe(mockGames);
    expect(libMockGames).toBe(mockGames);
    expect(libSupportedGames).toBe(mockGames);
    expect(mockGamesFromLibMock).toBe(mockGames);
  });

  it('contains exactly the 5 required baseline casino games', () => {
    expect(mockGames).toHaveLength(5);

    const titles = mockGames.map((g) => g.title);
    expect(titles).toContain('European Roulette');
    expect(titles).toContain('American Roulette');
    expect(titles).toContain('Blackjack');
    expect(titles).toContain('Baccarat');
    expect(titles).toContain('Craps');
  });

  it('strictly satisfies the Game interface contract for all entries', () => {
    const validVolatilities: VolatilityTier[] = ['Low', 'Medium', 'High'];

    for (const game of mockGames) {
      // Game identifier
      expect(typeof game.id).toBe('string');
      expect(game.id.length).toBeGreaterThan(0);

      // Slug
      expect(typeof game.slug).toBe('string');
      expect(game.slug.length).toBeGreaterThan(0);

      // Title & backward-compatible name
      expect(typeof game.title).toBe('string');
      expect(game.title.length).toBeGreaterThan(0);
      expect(typeof game.name).toBe('string');

      // Description
      expect(typeof game.description).toBe('string');
      expect(game.description.length).toBeGreaterThan(10);

      // House edge & range
      expect(typeof game.houseEdgePercent).toBe('number');
      expect(game.houseEdgePercent).toBeGreaterThan(0);
      expect(typeof game.houseEdgeRange).toBe('object');
      expect(typeof game.houseEdgeRange.min).toBe('number');
      expect(typeof game.houseEdgeRange.max).toBe('number');
      expect(game.houseEdgeRange.min).toBeLessThanOrEqual(
        game.houseEdgeRange.max,
      );
      expect(game.houseEdgeRange.formatted).toBeDefined();

      // Volatility tier
      expect(validVolatilities).toContain(game.volatilityTier);
      expect(game.volatility).toBe(game.volatilityTier);

      // Rule variant badges
      expect(Array.isArray(game.ruleVariantBadges)).toBe(true);
      expect(game.ruleVariantBadges.length).toBeGreaterThan(0);
      for (const badge of game.ruleVariantBadges) {
        expect(typeof badge.id).toBe('string');
        expect(typeof badge.label).toBe('string');
        expect(badge.label.length).toBeGreaterThan(0);
      }

      // Rule variants string list
      expect(Array.isArray(game.ruleVariants)).toBe(true);
      expect(game.ruleVariants.length).toBeGreaterThan(0);

      // Asset paths
      expect(typeof game.assetPath).toBe('string');
      expect(game.assetPath).toMatch(/^\/assets\/games\//);
      expect(typeof game.assetPaths).toBe('object');
      expect(typeof game.assetPaths.icon).toBe('string');
      expect(game.assetPaths.icon).toMatch(/^\/assets\/games\//);
      expect(typeof game.assetPaths.thumbnail).toBe('string');
      expect(game.assetPaths.thumbnail).toMatch(/^\/assets\/games\//);

      // Baseline statistical properties
      expect(typeof game.rtpPercent).toBe('number');
      expect(game.rtpPercent).toBeGreaterThan(0);
      expect(game.rtpPercent).toBeLessThanOrEqual(100);
      expect(typeof game.rounds).toBe('number');
      expect(game.rounds).toBeGreaterThan(0);
      expect(typeof game.hitFrequencyPercent).toBe('number');
      expect(game.hitFrequencyPercent).toBeGreaterThan(0);
    }
  });

  describe('Accurate baseline metrics per game', () => {
    it('European Roulette: accurate baseline metrics and single-zero rules', () => {
      const game = getMockGame('european-roulette');
      expect(game).toBeDefined();
      expect(game?.title).toBe('European Roulette');
      expect(game?.houseEdgePercent).toBeCloseTo(2.7, 1);
      expect(game?.houseEdgeRange.min).toBe(2.7);
      expect(game?.houseEdgeRange.max).toBe(2.7);
      expect(game?.volatilityTier).toBe('Medium');
      expect(game?.rtpPercent).toBeCloseTo(97.3, 1);

      const variantLabels = game?.ruleVariantBadges.map((b) => b.label);
      expect(variantLabels).toEqual(
        expect.arrayContaining([expect.stringMatching(/Single-Zero/i)]),
      );
    });

    it('American Roulette: accurate baseline metrics and double-zero rules', () => {
      const game = getMockGame('american-roulette');
      expect(game).toBeDefined();
      expect(game?.title).toBe('American Roulette');
      expect(game?.houseEdgePercent).toBeCloseTo(5.26, 2);
      expect(game?.houseEdgeRange.min).toBe(5.26);
      expect(game?.houseEdgeRange.max).toBe(7.89);
      expect(game?.volatilityTier).toBe('Medium');
      expect(game?.rtpPercent).toBeCloseTo(94.74, 2);

      const variantLabels = game?.ruleVariantBadges.map((b) => b.label);
      expect(variantLabels).toEqual(
        expect.arrayContaining([
          expect.stringMatching(/Double-Zero/i),
          expect.stringMatching(/Five-Number/i),
        ]),
      );
    });

    it('Blackjack: accurate baseline metrics, 3:2 payout, and S17 rules', () => {
      const game = getMockGame('blackjack');
      expect(game).toBeDefined();
      expect(game?.title).toBe('Blackjack');
      expect(game?.houseEdgePercent).toBeCloseTo(0.46, 2);
      expect(game?.houseEdgeRange.min).toBe(0.46);
      expect(game?.houseEdgeRange.max).toBe(2.07);
      expect(game?.volatilityTier).toBe('Low');
      expect(game?.rtpPercent).toBeCloseTo(99.54, 2);
      expect(game?.simulation).toBe('blackjack');

      const variantLabels = game?.ruleVariantBadges.map((b) => b.label);
      expect(variantLabels).toEqual(
        expect.arrayContaining([
          expect.stringMatching(/3:2/i),
          expect.stringMatching(/S17|Soft 17/i),
        ]),
      );
    });

    it('Baccarat: accurate baseline metrics, 5% Banker commission, and 1.06% edge', () => {
      const game = getMockGame('baccarat');
      expect(game).toBeDefined();
      expect(game?.title).toBe('Baccarat');
      expect(game?.houseEdgePercent).toBeCloseTo(1.06, 2);
      expect(game?.houseEdgeRange.min).toBe(1.06);
      expect(game?.houseEdgeRange.max).toBe(14.36);
      expect(game?.volatilityTier).toBe('Low');
      expect(game?.rtpPercent).toBeCloseTo(98.94, 2);

      const variantLabels = game?.ruleVariantBadges.map((b) => b.label);
      expect(variantLabels).toEqual(
        expect.arrayContaining([
          expect.stringMatching(/5% Banker Commission/i),
          expect.stringMatching(/Tie/i),
        ]),
      );
    });

    it('Craps: accurate baseline metrics, Pass line, and odds range', () => {
      const game = getMockGame('craps');
      expect(game).toBeDefined();
      expect(game?.title).toBe('Craps');
      expect(game?.houseEdgePercent).toBeCloseTo(1.41, 2);
      expect(game?.houseEdgeRange.min).toBe(1.36);
      expect(game?.houseEdgeRange.max).toBe(16.67);
      expect(game?.volatilityTier).toBe('Low');
      expect(game?.rtpPercent).toBeCloseTo(98.59, 2);

      const variantLabels = game?.ruleVariantBadges.map((b) => b.label);
      expect(variantLabels).toEqual(
        expect.arrayContaining([
          expect.stringMatching(/Pass Line/i),
          expect.stringMatching(/Odds/i),
        ]),
      );
    });
  });

  it('provides getMockGame lookup by both id and slug', () => {
    expect(getMockGame('european-roulette')?.title).toBe('European Roulette');
    expect(getMockGame('blackjack')?.title).toBe('Blackjack');
    expect(getMockGame('blackjack-6d-s17')?.title).toBe('Blackjack');
    expect(getMockGame('non-existent-game')).toBeUndefined();
  });
});
