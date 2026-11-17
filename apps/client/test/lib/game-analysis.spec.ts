import { describe, expect, it } from 'vitest';
import { gameAnalysisClient, parseGameAnalysis } from '@/lib/game-analysis';
import { getGameBySlug, type Game } from '@/lib/games';

function getValidGame(): Game {
  const game = getGameBySlug('european-roulette');

  if (!game) {
    throw new Error('Expected the European Roulette fixture to exist.');
  }

  return game;
}

const validGame = getValidGame();

function analyse(value: unknown, slug = validGame.slug) {
  return parseGameAnalysis(value, slug);
}

describe('parseGameAnalysis', () => {
  it('accepts a valid game analysis record', () => {
    const result = analyse(validGame);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.game.slug).toBe(validGame.slug);
    }
  });

  it('rejects a payload with no analysis fields', () => {
    const result = analyse({});

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBeGreaterThan(0);
    }
  });

  it('rejects non-finite metrics', () => {
    const result = analyse({ ...validGame, rtpPercent: Number.NaN });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/rtp/i);
    }
  });

  it('rejects unknown category and volatility values', () => {
    const result = analyse({
      ...validGame,
      category: 'Lottery',
      volatility: 'Extreme',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/category/i);
      expect(result.issues.join(' ')).toMatch(/volatility/i);
    }
  });

  it('rejects malformed sources', () => {
    const result = analyse({ ...validGame, sources: ['ok', 42] });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/sources\[1\]/i);
    }
  });

  it('rejects a slug that does not match the requested game', () => {
    const result = parseGameAnalysis(validGame, 'another-game');

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/slug must match/i);
    }
  });

  it('rejects malformed simulation variants', () => {
    const result = analyse({
      ...validGame,
      simulation: 'blackjack',
      variants: [{ id: 'broken' }],
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/variants\[0\]/i);
    }
  });

  it('accepts a game with valid oddsAnalysis', () => {
    const result = analyse(validGame);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.game.oddsAnalysis).toBeDefined();
      expect(result.game.oddsAnalysis?.betTypes.length).toBeGreaterThan(0);
    }
  });

  it('rejects malformed oddsAnalysis records', () => {
    const invalidVariance = analyse({
      ...validGame,
      oddsAnalysis: {
        ...validGame.oddsAnalysis,
        variance: -5,
      },
    });

    expect(invalidVariance.ok).toBe(false);
    if (!invalidVariance.ok) {
      expect(invalidVariance.issues.join(' ')).toMatch(/variance/i);
    }

    const invalidBets = analyse({
      ...validGame,
      oddsAnalysis: {
        ...validGame.oddsAnalysis,
        betTypes: [],
      },
    });

    expect(invalidBets.ok).toBe(false);
    if (!invalidBets.ok) {
      expect(invalidBets.issues.join(' ')).toMatch(/betTypes/i);
    }

    const invalidProbability = analyse({
      ...validGame,
      oddsAnalysis: {
        ...validGame.oddsAnalysis,
        betTypes: [
          {
            id: 'broken-bet',
            name: 'Broken Bet',
            betType: 'Broken Bet',
            payout: '1:1',
            probability: 2.5,
            expectedValue: -0.05,
            variance: 1,
            standardDeviation: 1,
          },
        ],
      },
    });

    expect(invalidProbability.ok).toBe(false);
    if (!invalidProbability.ok) {
      expect(invalidProbability.issues.join(' ')).toMatch(/probability/i);
    }
  });
});

describe('gameAnalysisClient', () => {
  it('returns the static analysis for a known slug', async () => {
    const response = await gameAnalysisClient.get(validGame.slug);

    expect(response).toMatchObject({
      status: 'ok',
      data: { slug: validGame.slug },
    });
  });

  it('returns not-found for an unknown slug', async () => {
    await expect(gameAnalysisClient.get('not-a-real-game')).resolves.toEqual({
      status: 'not-found',
    });
  });
});
