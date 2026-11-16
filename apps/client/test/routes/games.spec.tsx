import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { routeTree } from '@/routeTree.gen';

function renderRoute(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  render(<RouterProvider router={router} />);

  return router;
}

describe('catalog routes', () => {
  it('renders the catalog with a search bar, filters, and game grid', async () => {
    renderRoute('/games');

    expect(
      await screen.findByRole('heading', { level: 1, name: /game catalog/i }),
    ).toBeTruthy();
    expect(screen.getByText('15 tracked games')).toBeTruthy();
    expect(screen.getByPlaceholderText('Search games...')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /all games/i }),
    ).toBeTruthy();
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

    await user.click(
      screen.getByRole('button', { name: /clear search/i }),
    );
    await user.click(
      screen.getByRole('button', { name: /video poker/i }),
    );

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
    expect(
      screen.getByRole('link', { name: /back to catalog/i }),
    ).toBeTruthy();
  });
});
