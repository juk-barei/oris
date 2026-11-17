import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { gameAnalysisClient } from '@/lib/game-analysis';
import type { GameAnalysisResponse } from '@/lib/game-analysis';
import { getGameBySlug } from '@/lib/games';
import { renderRoute } from '../support/render-route';

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

describe('catalog routes', () => {
  it('renders the catalog with a search bar, filters, and game grid', async () => {
    renderRoute('/games');

    expect(
      await screen.findByRole('heading', { level: 1, name: /game catalog/i }),
    ).toBeTruthy();
    expect(screen.getByText('15 tracked games')).toBeTruthy();
    expect(screen.getByPlaceholderText('Search games...')).toBeTruthy();
    expect(screen.getByRole('button', { name: /all games/i })).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /blackjack \(6d, s17\)/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /european roulette/i }),
    ).toBeTruthy();
  });

  it('filters the grid without leaving the catalog route', async () => {
    const user = userEvent.setup();
    const router = renderRoute('/games');

    await screen.findByRole('heading', { level: 1, name: /game catalog/i });

    await user.type(screen.getByPlaceholderText('Search games...'), 'jacks');

    expect(
      screen.getByRole('heading', { level: 3, name: /jacks or better/i }),
    ).toBeTruthy();
    expect(
      screen.queryByRole('heading', {
        level: 3,
        name: /blackjack \(6d, s17\)/i,
      }),
    ).toBeNull();
    expect(router.state.location.pathname).toBe('/games');

    await user.click(screen.getByRole('button', { name: /clear search/i }));
    await user.click(screen.getByRole('button', { name: /video poker/i }));

    expect(
      screen.getByRole('heading', { level: 3, name: /jacks or better/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: /deuces wild/i }),
    ).toBeTruthy();
    expect(
      screen.queryByRole('heading', {
        level: 3,
        name: /blackjack \(6d, s17\)/i,
      }),
    ).toBeNull();
  });

  it('shows an empty state and restores the grid when filters are cleared', async () => {
    const user = userEvent.setup();
    renderRoute('/games');

    await screen.findByRole('heading', { level: 1, name: /game catalog/i });

    await user.type(
      screen.getByPlaceholderText('Search games...'),
      'zzzz-no-match',
    );

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /no games match those filters/i,
      }),
    ).toBeTruthy();
    expect(
      screen.queryByRole('link', { name: /blackjack \(6d, s17\)/i }),
    ).toBeNull();

    await user.click(
      screen.getByRole('button', { name: /clear search and filters/i }),
    );

    expect(
      await screen.findByRole('link', { name: /blackjack \(6d, s17\)/i }),
    ).toBeTruthy();
  });

  it('opens a game deep dive from a catalog card', async () => {
    const user = userEvent.setup();
    const router = renderRoute('/games');

    await user.click(
      await screen.findByRole('link', { name: /european roulette/i }),
    );

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /european roulette/i,
      }),
    ).toBeTruthy();
    expect(router.state.location.pathname).toBe('/games/european-roulette');
    expect(screen.getAllByText(/single-zero wheel/i).length).toBeGreaterThan(0);
    // Verifies consistent odds analysis rendering:
    expect(
      screen.getByRole('heading', { name: /bet types & odds breakdown/i }),
    ).toBeTruthy();
    expect(screen.getByText('Straight Up (Single Number)')).toBeTruthy();
    expect(screen.getByText('35:1')).toBeTruthy();
    expect(screen.getAllByText('34.08').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("The Gambler's Fallacy")).toBeTruthy();
  });

  it('renders complete odds analysis details including EV, variance, and fallacy notes', async () => {
    renderRoute('/games/european-roulette');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /european roulette/i,
      }),
    ).toBeTruthy();

    // Baseline statistical metrics
    expect(screen.getByText('Theoretical EV')).toBeTruthy();
    expect(screen.getByText('Statistical variance (σ²)')).toBeTruthy();
    expect(screen.getByText('Standard deviation (σ)')).toBeTruthy();

    // Bet types and odds breakdown table
    expect(
      screen.getByRole('heading', { name: /bet types & odds breakdown/i }),
    ).toBeTruthy();
    expect(screen.getByText('Split (2 Numbers)')).toBeTruthy();
    expect(screen.getByText('17:1')).toBeTruthy();
    expect(screen.getByText('5.41% (2/37)')).toBeTruthy();

    // Pedagogical fallacy notes
    expect(
      screen.getByRole('heading', {
        name: /pedagogical notes & cognitive fallacies/i,
      }),
    ).toBeTruthy();
    expect(
      screen.getByText('The Fallacy of Compensation (Monte Carlo)'),
    ).toBeTruthy();
  });

  it('supports direct deep-dive URLs and an unknown-slug fallback', async () => {
    renderRoute('/games/blackjack-6d-s17');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /blackjack \(6d, s17\)/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText(/dealer stands on soft 17/i)).toBeTruthy();
    expect(screen.getByText('99.54%')).toBeTruthy();
  });

  it('runs the blackjack simulation from the detail page', async () => {
    const user = userEvent.setup();
    renderRoute('/games/blackjack-6d-s17');

    await screen.findByRole('heading', {
      level: 1,
      name: /blackjack \(6d, s17\)/i,
    });
    expect(
      screen.getByRole('heading', { name: /simulation configuration/i }),
    ).toBeTruthy();

    const players = screen.getByLabelText(/players/i);
    await user.clear(players);
    await user.type(players, '200');

    const rounds = screen.getByLabelText(/rounds/i);
    await user.clear(rounds);
    await user.type(rounds, '100');

    await user.click(screen.getByRole('button', { name: /run simulation/i }));

    expect(await screen.findByText(/simulation summary/i)).toBeTruthy();
    expect(screen.getByText(/sample bankroll paths/i)).toBeTruthy();
    expect(screen.getByText(/what this shows/i)).toBeTruthy();
  });

  it('renders a not-found state for an unknown game slug', async () => {
    renderRoute('/games/not-a-real-game');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /game not found/i,
      }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: /back to catalog/i })).toBeTruthy();
  });
});

describe('game detail analysis states', () => {
  it('shows a loading state while analysis is pending', async () => {
    vi.spyOn(gameAnalysisClient, 'get').mockReturnValue(
      new Promise<GameAnalysisResponse>(() => {}),
    );

    renderRoute('/games/blackjack-6d-s17');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /loading game analysis/i,
      }),
    ).toBeTruthy();
  });

  it('shows an unavailable state when the analysis request fails', async () => {
    vi.spyOn(gameAnalysisClient, 'get').mockRejectedValue(new Error('offline'));

    renderRoute('/games/european-roulette');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /game analysis unavailable/i,
      }),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: /try again/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /back to catalog/i })).toBeTruthy();
  });

  it('shows an unavailable state when the service has no analysis', async () => {
    vi.spyOn(gameAnalysisClient, 'get').mockResolvedValue({
      status: 'unavailable',
    });

    renderRoute('/games/european-roulette');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /game analysis unavailable/i,
      }),
    ).toBeTruthy();
  });

  it('shows an invalid state instead of rendering malformed analysis', async () => {
    vi.spyOn(gameAnalysisClient, 'get').mockResolvedValue({
      status: 'ok',
      data: { slug: 'european-roulette', name: 'Broken game' },
    });

    renderRoute('/games/european-roulette');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /game analysis data is invalid/i,
      }),
    ).toBeTruthy();
    expect(
      screen.queryByRole('heading', {
        level: 1,
        name: /european roulette/i,
      }),
    ).toBeNull();
  });

  it('retries an unavailable analysis and renders the page when it recovers', async () => {
    const game = getGameBySlug('european-roulette');

    if (!game) {
      throw new Error('Expected the European Roulette fixture to exist.');
    }

    const get = vi.spyOn(gameAnalysisClient, 'get');
    get.mockResolvedValueOnce({ status: 'unavailable' });
    get.mockResolvedValueOnce({ status: 'ok', data: game });

    const user = userEvent.setup();
    renderRoute('/games/european-roulette');

    await screen.findByRole('heading', {
      level: 1,
      name: /game analysis unavailable/i,
    });

    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /european roulette/i,
      }),
    ).toBeTruthy();
  });

  it('supports the dev-only state preview query parameter', async () => {
    window.history.replaceState(
      {},
      '',
      '/games/european-roulette?state=invalid',
    );

    renderRoute('/games/european-roulette?state=invalid');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /game analysis data is invalid/i,
      }),
    ).toBeTruthy();
  });
});
