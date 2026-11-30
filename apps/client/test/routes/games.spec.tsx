import { fireEvent, screen, waitFor } from '@testing-library/react';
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
    expect(screen.getByRole('banner')).toBeTruthy();
    expect(
      screen
        .getByRole('link', { name: /back to catalog/i })
        .getAttribute('href'),
    ).toBe('/games');
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /mathematical analysis/i,
      }),
    ).toBeTruthy();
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

    const players = screen.getByLabelText('Iteration count (M)');
    await user.clear(players);
    await user.type(players, '1000');

    const rounds = screen.getByLabelText('Rounds / horizon');
    await user.clear(rounds);
    await user.type(rounds, '100');

    await user.click(screen.getByRole('button', { name: /run simulation/i }));

    expect(await screen.findByText(/simulation summary/i)).toBeTruthy();
    expect(screen.getByText(/sample bankroll paths/i)).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: /terminal wealth distribution/i }),
    ).toBeTruthy();
    expect(screen.getAllByText(/^Ruin$/).length).toBeGreaterThan(0);
    expect(screen.getByText(/what this shows/i)).toBeTruthy();
  });

  it('runs the roulette simulation from the detail page', async () => {
    const user = userEvent.setup();
    renderRoute('/games/european-roulette');

    await screen.findByRole('heading', {
      level: 1,
      name: /european roulette/i,
    });
    expect(
      screen.getByRole('heading', { name: /simulation configuration/i }),
    ).toBeTruthy();
    expect(
      screen.queryByText(/simulation for this game is not implemented yet/i),
    ).toBeNull();

    const players = screen.getByLabelText('Iteration count (M)');
    await user.clear(players);
    await user.type(players, '1000');

    const rounds = screen.getByLabelText('Rounds / horizon');
    await user.clear(rounds);
    await user.type(rounds, '100');

    await user.click(screen.getByRole('button', { name: /run simulation/i }));

    expect(await screen.findByText(/simulation summary/i)).toBeTruthy();
    expect(screen.getByText(/sample bankroll paths/i)).toBeTruthy();
  });

  it.each([
    [
      'jacks-or-better',
      /jacks or better/i,
      'jacks-or-better-9-6',
      '9/6 Full Pay · Optimal Hold',
      '99.54',
    ],
    [
      'deuces-wild',
      /deuces wild/i,
      'deuces-wild-20-12-10',
      '20/12/10 Deuces Wild · Optimal Hold',
      '97.58',
    ],
    [
      'bonus-poker',
      /bonus poker/i,
      'bonus-poker-8-5',
      '8/5 Bonus · Optimal Hold',
      '99.17',
    ],
    [
      'double-bonus',
      /double bonus/i,
      'double-bonus-9-7-5',
      '9/7/5 Double Bonus · Optimal Hold',
      '99.11',
    ],
    [
      'joker-poker',
      /joker poker/i,
      'joker-poker-kings',
      'Kings or Better · Wild Joker',
      '98.44',
    ],
  ] as const)(
    'runs the %s video poker simulation from the detail page',
    async (slug, name, variantId, variantLabel, rtp) => {
      const user = userEvent.setup();
      renderRoute(`/games/${slug}`);

      await screen.findByRole('heading', { level: 1, name });
      expect(
        screen.getByRole('heading', { name: /simulation configuration/i }),
      ).toBeTruthy();
      expect(
        screen.queryByText(/simulation for this game is not implemented yet/i),
      ).toBeNull();
      expect(
        (screen.getByLabelText('Rule variant') as HTMLSelectElement).value,
      ).toBe(variantId);
      expect(screen.getByText(variantLabel)).toBeTruthy();
      expect(
        screen.getByText(new RegExp(`${rtp}% published RTP`)),
      ).toBeTruthy();
      expect(
        screen.queryByRole('button', { name: /compare all variants/i }),
      ).toBeNull();

      const players = screen.getByLabelText('Iteration count (M)');
      await user.clear(players);
      await user.type(players, '1000');

      const rounds = screen.getByLabelText('Rounds / horizon');
      await user.clear(rounds);
      await user.type(rounds, '100');

      await user.click(screen.getByRole('button', { name: /run simulation/i }));

      expect(await screen.findByText(/simulation summary/i)).toBeTruthy();
      expect(screen.getByText(/sample bankroll paths/i)).toBeTruthy();
      expect(
        screen.getByRole('heading', {
          name: /terminal wealth distribution/i,
        }),
      ).toBeTruthy();
      expect(
        screen.getByRole('heading', {
          name: /convergence to expected value/i,
        }),
      ).toBeTruthy();
      expect(
        screen.getByRole('heading', { name: /survival curve/i }),
      ).toBeTruthy();
      expect(
        screen.getByRole('table', { name: /strategy comparison/i }),
      ).toBeTruthy();
      expect(screen.getByText(/what this shows/i)).toBeTruthy();
    },
  );

  it('restores a shared simulation configuration from the URL', async () => {
    renderRoute(
      '/games/european-roulette?bankroll=2000&baseWager=20&rounds=100&players=25000&strategy=MARTINGALE&seed=7&variantId=eu-straight-up',
    );

    await screen.findByRole('heading', {
      level: 1,
      name: /european roulette/i,
    });

    expect(
      (screen.getByLabelText('Starting bankroll') as HTMLInputElement).value,
    ).toBe('2000');
    expect(
      (screen.getByLabelText('Base wager size') as HTMLInputElement).value,
    ).toBe('20');
    expect(
      (screen.getByLabelText('Rounds / horizon') as HTMLInputElement).value,
    ).toBe('100');
    expect(
      (screen.getByLabelText('Iteration count (M)') as HTMLInputElement).value,
    ).toBe('25000');
    expect(
      (screen.getByLabelText('Betting progression') as HTMLSelectElement).value,
    ).toBe('MARTINGALE');
  });

  it('persists valid simulation changes in the URL and ignores invalid ones', async () => {
    const user = userEvent.setup();
    const router = renderRoute('/games/european-roulette');

    await screen.findByRole('heading', {
      level: 1,
      name: /european roulette/i,
    });

    const mirror = () => new URLSearchParams(window.location.search);

    const bankroll = screen.getByLabelText('Starting bankroll');
    await user.clear(bankroll);
    await user.type(bankroll, '2000');

    await waitFor(() => {
      expect(mirror().get('bankroll')).toBe('2000');
    });

    await user.selectOptions(
      screen.getByLabelText('Betting progression'),
      'MARTINGALE',
    );
    fireEvent.change(screen.getByLabelText('Rounds / horizon'), {
      target: { value: '10' },
    });
    fireEvent.change(screen.getByLabelText('Iteration count (M)'), {
      target: { value: '1000' },
    });
    await user.click(
      screen.getByRole('button', { name: /compare all variants/i }),
    );

    await waitFor(() => {
      expect(mirror().get('strategy')).toBe('MARTINGALE');
      expect(mirror().get('compare')).toBe('true');
    });

    const wager = screen.getByLabelText('Base wager size');
    await user.clear(wager);
    await user.type(wager, '5000');

    expect(screen.getByRole('alert').textContent).toMatch(/cannot exceed/i);
    expect(mirror().get('bankroll')).toBe('2000');
    expect(mirror().get('baseWager')).not.toBe('5000');

    await user.clear(wager);
    await user.type(wager, '20');
    await waitFor(() => {
      expect(mirror().get('baseWager')).toBe('20');
    });

    const iterations = screen.getByLabelText('Iteration count (M)');
    await user.clear(iterations);
    await user.type(iterations, '3000');

    expect(screen.getByRole('alert').textContent).toMatch(
      /1,000, 10,000, 25,000, or 50,000/i,
    );
    expect(mirror().get('players')).not.toBe('3000');
    expect(router.state.location.search).toEqual({});
  });

  it('ignores invalid simulation values in the URL', async () => {
    renderRoute(
      '/games/european-roulette?bankroll=100&baseWager=500&players=3000',
    );

    await screen.findByRole('heading', {
      level: 1,
      name: /european roulette/i,
    });

    expect(
      (screen.getByLabelText('Starting bankroll') as HTMLInputElement).value,
    ).toBe('1000');
    expect(
      (screen.getByLabelText('Base wager size') as HTMLInputElement).value,
    ).toBe('10');
    expect(
      (screen.getByLabelText('Iteration count (M)') as HTMLInputElement).value,
    ).toBe('10000');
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

  it('renders simulation configuration for slot games with their rule variants', async () => {
    renderRoute('/games/slots-sample-a');

    await screen.findByRole('heading', {
      level: 1,
      name: /slots — sample a/i,
    });

    expect(
      screen.getByRole('heading', { name: /simulation configuration/i }),
    ).toBeTruthy();
    expect(screen.getByLabelText('Rule variant')).toBeTruthy();
    expect(screen.getByText('5 Reels · 243 Ways')).toBeTruthy();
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
