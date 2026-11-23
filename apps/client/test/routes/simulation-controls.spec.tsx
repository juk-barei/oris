import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameSimulator } from '@/components/organisms/simulation/game-simulator';
import { getGameBySlug } from '@/lib/games';
import { runSimulation } from '@/lib/simulation/engine';
import type { SimulationResult } from '@/lib/simulation/types';
import { DEFAULT_SIMULATION_VALUES } from '@/components/molecules/simulation/types';

const simulation = vi.hoisted(() => ({
  status: 'idle',
  progress: 0,
  result: null as SimulationResult | null,
  comparisons: [],
  error: null,
  run: vi.fn(),
  cancel: vi.fn(),
}));

vi.mock('@/hooks/use-simulation', () => ({
  useSimulation: () => simulation,
}));

function renderSimulator() {
  const game = getGameBySlug('blackjack-6d-s17');
  if (!game) throw new Error('Blackjack fixture is missing.');
  render(<GameSimulator game={game} />);
}

beforeEach(() => {
  simulation.status = 'idle';
  simulation.result = null;
  simulation.run.mockClear();
});

afterEach(cleanup);

describe('betting progression controls', () => {
  it('defaults to flat betting and no table limit with exactly three native options', () => {
    renderSimulator();

    const strategy = screen.getByRole('combobox', {
      name: 'Betting progression',
    }) as HTMLSelectElement;
    expect(strategy.tagName).toBe('SELECT');
    expect(strategy.value).toBe('FLAT');
    expect(
      within(strategy)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['Flat Betting', 'Martingale', 'Reverse Martingale / Paroli']);

    const tableMax = screen.getByRole('spinbutton', {
      name: 'Table Maximum Bet (optional)',
    }) as HTMLInputElement;
    expect(tableMax.value).toBe('');
    expect(tableMax.getAttribute('aria-invalid')).toBe('false');
    expect(tableMax.getAttribute('aria-describedby')).toBe(
      'simulation-table-max-bet-hint',
    );
  });

  it('submits the selected progression and table maximum in the simulation config', async () => {
    const user = userEvent.setup();
    renderSimulator();

    await user.selectOptions(
      screen.getByLabelText('Betting progression'),
      'MARTINGALE',
    );
    await user.type(
      screen.getByLabelText('Table Maximum Bet (optional)'),
      '80',
    );
    await user.click(screen.getByRole('button', { name: 'Run simulation' }));

    expect(simulation.run).toHaveBeenCalledWith(
      expect.objectContaining({
        params: expect.objectContaining({
          strategy: 'MARTINGALE',
          baseWager: 10,
          tableMaxBet: 80,
        }),
      }),
      [],
    );
  });

  it('shows shared inline validation, blocks invalid runs, and restores no limit on clearing', async () => {
    const user = userEvent.setup();
    renderSimulator();
    const tableMax = screen.getByLabelText('Table Maximum Bet (optional)');

    await user.type(tableMax, '5');
    expect(tableMax.getAttribute('aria-invalid')).toBe('true');
    const errorId = tableMax.getAttribute('aria-describedby');
    expect(errorId).toBe('simulation-table-max-bet-error');
    expect(screen.getByRole('alert').id).toBe(errorId);
    expect(screen.getByRole('alert').textContent).toMatch(/base wager/i);
    await user.click(screen.getByRole('button', { name: 'Run simulation' }));
    expect(simulation.run).not.toHaveBeenCalled();

    await user.clear(tableMax);
    expect(tableMax.getAttribute('aria-invalid')).toBe('false');
    expect(screen.queryByRole('alert')).toBeNull();
    await user.selectOptions(
      screen.getByLabelText('Betting progression'),
      'REVERSE_MARTINGALE',
    );
    await user.click(screen.getByRole('button', { name: 'Run simulation' }));
    expect(simulation.run).toHaveBeenCalledWith(
      expect.objectContaining({
        params: expect.objectContaining({
          strategy: 'REVERSE_MARTINGALE',
          tableMaxBet: undefined,
        }),
      }),
      [],
    );
  });

  it('marks existing results stale when only the optional table limit changes', async () => {
    const game = getGameBySlug('blackjack-6d-s17');
    const variant = game?.variants?.[0];
    if (!variant) throw new Error('Blackjack variant fixture is missing.');
    // Small real result, with submitted params matching the form defaults.
    const result = runSimulation({
      variant,
      params: {
        ...DEFAULT_SIMULATION_VALUES,
        variantId: variant.id,
        rounds: 1,
        players: 1,
      },
    });
    simulation.result = {
      ...result,
      params: { ...DEFAULT_SIMULATION_VALUES, variantId: variant.id },
    };
    simulation.status = 'success';
    const user = userEvent.setup();
    renderSimulator();

    expect(screen.queryByText(/Parameters changed/)).toBeNull();
    await user.type(
      screen.getByLabelText('Table Maximum Bet (optional)'),
      '80',
    );
    expect(screen.getByText(/Parameters changed/)).toBeTruthy();
    await user.clear(screen.getByLabelText('Table Maximum Bet (optional)'));
    expect(screen.queryByText(/Parameters changed/)).toBeNull();
  });
});
