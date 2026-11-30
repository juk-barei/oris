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

  it('rejects an unsupported simulation engine', () => {
    const result = analyse({ ...validGame, simulation: 'lottery' });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.join(' ')).toMatch(/simulation/i);
    }
  });

  it('accepts the video-poker simulation engine', () => {
    const result = analyse({ ...validGame, simulation: 'video-poker' });

    expect(result.ok).toBe(true);
  });

  it('wires calibrated variants into every simulated game', () => {
    const simulatedSlugs = [
      'blackjack-6d-s17',
      'blackjack-6d-h17',
      'european-roulette',
      'american-roulette',
      'baccarat-banker',
      'baccarat-player',
      'craps-pass-line',
      'slots-sample-a',
      'slots-sample-b',
      'slots-classic-3reel',
      'jacks-or-better',
      'deuces-wild',
      'bonus-poker',
      'double-bonus',
      'joker-poker',
    ];

    for (const slug of simulatedSlugs) {
      const game = getGameBySlug(slug);

      expect(game?.simulation).toBeTruthy();
      expect(game?.variants?.length).toBeGreaterThan(0);
    }

    for (const slug of [
      'jacks-or-better',
      'deuces-wild',
      'bonus-poker',
      'double-bonus',
      'joker-poker',
    ]) {
      expect(getGameBySlug(slug)?.simulation).toBe('video-poker');
      expect(getGameBySlug(slug)?.variants).toHaveLength(1);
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

  it('fetches validated variants for a selected game', async () => {
    const rouletteVariants =
      await gameAnalysisClient.getVariants('european-roulette');
    expect(rouletteVariants.map((variant) => variant.id)).toEqual([
      'eu-even-money',
      'eu-straight-up',
      'eu-dozen',
      'eu-corner',
    ]);

    const baccaratPlayerVariants =
      await gameAnalysisClient.getVariants('baccarat-player');
    expect(baccaratPlayerVariants.map((variant) => variant.id)).toEqual([
      'player-1to1',
      'banker-19to20',
      'tie-8to1',
    ]);

    const jacksOrBetterVariants =
      await gameAnalysisClient.getVariants('jacks-or-better');
    expect(jacksOrBetterVariants.map((variant) => variant.id)).toEqual([
      'jacks-or-better-9-6',
    ]);
  });

  it('returns an empty variant list for an unknown game', async () => {
    await expect(
      gameAnalysisClient.getVariants('not-a-real-game'),
    ).resolves.toEqual([]);
  });
});
