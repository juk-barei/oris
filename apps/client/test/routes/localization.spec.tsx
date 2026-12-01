import { cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { en, km } from '@/i18n';
import { formatCurrency, formatFractionPercent } from '@/lib/format';
import { getGameBySlug } from '@/lib/games';
import { DEFAULT_SIMULATION_VALUES } from '@/lib/simulation/defaults';
import { runSimulation } from '@/lib/simulation/engine';
import type { SimulationResult } from '@/lib/simulation/types';
import { renderRoute } from '../support/render-route';

const LANGUAGE_KEY = 'oris.language';

const simulation = vi.hoisted(() => ({
  status: 'success' as const,
  progress: 1,
  result: null as SimulationResult | null,
  comparisons: [],
  error: null,
  run: vi.fn(),
  cancel: vi.fn(),
}));

vi.mock('@/hooks/use-simulation', () => ({
  useSimulation: () => simulation,
}));

const game = getGameBySlug('blackjack-6d-s17');
const variant = game?.variants?.[0];

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = 'en';
  if (!variant) throw new Error('Blackjack fixture is missing.');
  simulation.result = runSimulation({
    variant,
    params: {
      ...DEFAULT_SIMULATION_VALUES,
      variantId: variant.id,
      players: 1_000,
      rounds: 20,
    },
  });
  simulation.run.mockClear();
  simulation.cancel.mockClear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('application language', () => {
  it('switches the game detail page to Khmer and persists the choice', async () => {
    localStorage.setItem(LANGUAGE_KEY, 'km');
    const user = userEvent.setup();

    renderRoute('/games/blackjack-6d-s17?players=1000&rounds=20');

    await screen.findByRole('heading', {
      level: 1,
      name: /blackjack \(6d, s17\)/i,
    });

    expect(document.documentElement.lang).toBe('km');
    const switcher = screen.getByRole('switch', {
      name: new RegExp(km.language.label),
    }) as HTMLButtonElement;
    expect(switcher.getAttribute('aria-checked')).toBe('true');
    expect(
      screen.getByRole('heading', { name: km.simulation.configuration }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: km.header.games })).toBeTruthy();
    expect(screen.getByText(km.simulationSummary.title)).toBeTruthy();
    expect(screen.getByText(km.simulationSummary.chartTitle)).toBeTruthy();
    expect(
      screen.getByText(km.simulationSummary.pedagogicalTitle),
    ).toBeTruthy();

    const result = simulation.result;
    if (!result) throw new Error('Simulation result fixture is missing.');
    expect(
      screen.getAllByText(
        formatFractionPercent(result.summary.ruinProbability, 1, 'km'),
      ).length,
    ).toBeGreaterThan(0);
    expect(formatCurrency(1_000, 0, 'km')).not.toBe(
      formatCurrency(1_000, 0, 'en'),
    );
    const median = formatCurrency(result.summary.medianFinal, 0, 'km');
    expect(
      screen
        .getAllByText(median)
        .some((element) =>
          element.closest('dd')?.className.includes('font-mono'),
        ),
    ).toBe(true);

    const bankroll = screen.getByLabelText(
      km.simulation.startingBankroll,
    ) as HTMLInputElement;
    await user.clear(bankroll);
    await user.type(bankroll, '2500');

    await user.click(switcher);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
    });
    expect(localStorage.getItem(LANGUAGE_KEY)).toBe('en');
    expect(switcher.getAttribute('aria-checked')).toBe('false');
    expect(
      screen.getByRole('heading', { name: en.simulation.configuration }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: en.header.games })).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.title)).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.chartTitle)).toBeTruthy();
    expect(
      screen.getByText(en.simulationSummary.pedagogicalTitle),
    ).toBeTruthy();
    expect(
      (
        screen.getByLabelText(
          en.simulation.startingBankroll,
        ) as HTMLInputElement
      ).value,
    ).toBe('2500');
    expect(simulation.run).not.toHaveBeenCalled();
  });

  it('renders simulation results and chart copy in Khmer', async () => {
    localStorage.setItem(LANGUAGE_KEY, 'km');
    renderRoute('/games/blackjack-6d-s17?players=1000&rounds=20');

    await screen.findByText(km.simulationSummary.title);

    expect(screen.getByText(km.simulationComparison.title)).toBeTruthy();
    expect(screen.getByText(km.simulationSummary.chartTitle)).toBeTruthy();
    expect(screen.getByText(km.terminalWealthChart.title)).toBeTruthy();
    expect(
      screen.getByText(km.simulationSummary.convergenceTitle),
    ).toBeTruthy();
    expect(screen.getByText(km.ruinCurveChart.title)).toBeTruthy();
    expect(
      screen.getByText(km.simulationSummary.pedagogicalTitle),
    ).toBeTruthy();
    expect(
      screen.getAllByText(formatCurrency(1_000, 0, 'km')).length,
    ).toBeGreaterThan(0);
  });

  it('defaults to English when no preference is stored', async () => {
    renderRoute('/games/blackjack-6d-s17?players=1000&rounds=20');

    await screen.findByText(en.simulationSummary.title);

    expect(document.documentElement.lang).toBe('en');
    expect(
      (
        screen.getByRole('switch', {
          name: new RegExp(en.language.label),
        }) as HTMLButtonElement
      ).getAttribute('aria-checked'),
    ).toBe('false');
  });
});
