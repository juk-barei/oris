import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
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

const downloadFile = vi.hoisted(() => vi.fn());

vi.mock('@/lib/download', () => ({ downloadFile }));

function renderSimulator() {
  const game = getGameBySlug('blackjack-6d-s17');
  if (!game) throw new Error('Blackjack fixture is missing.');
  render(<GameSimulator game={game} />);
}

beforeEach(() => {
  simulation.status = 'idle';
  simulation.result = null;
  simulation.run.mockClear();
  downloadFile.mockClear();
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

    const tableMax = screen.getByRole('textbox', {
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

describe('initial condition controls', () => {
  it('keeps the bankroll slider and numeric input in sync', () => {
    renderSimulator();

    const bankroll = screen.getByLabelText(
      'Starting bankroll',
    ) as HTMLInputElement;
    const slider = screen.getByLabelText(
      'Starting bankroll slider',
    ) as HTMLInputElement;

    expect(bankroll.value).toBe('1000');

    fireEvent.change(slider, { target: { value: '2500' } });
    expect(bankroll.value).toBe('2500');

    fireEvent.change(bankroll, { target: { value: '3000' } });
    expect(slider.value).toBe('3000');
  });

  it('disables the run button when the wager exceeds the bankroll', () => {
    renderSimulator();

    fireEvent.change(screen.getByLabelText('Base wager size'), {
      target: { value: '2000' },
    });

    expect(screen.getByRole('alert').textContent).toMatch(/cannot exceed/i);
    expect(
      (
        screen.getByRole('button', {
          name: 'Run simulation',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });

  it('rejects iteration counts outside the supported presets', () => {
    renderSimulator();

    const iterations = screen.getByLabelText('Iteration count (M)');
    fireEvent.change(iterations, { target: { value: '3000' } });

    expect(screen.getByRole('alert').textContent).toMatch(
      /1,000, 10,000, 25,000, or 50,000/i,
    );
    expect(
      (
        screen.getByRole('button', {
          name: 'Run simulation',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);

    fireEvent.change(iterations, { target: { value: '25000' } });

    expect(screen.queryByRole('alert')).toBeNull();
    expect(
      (
        screen.getByRole('button', {
          name: 'Run simulation',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(false);
  });
});

describe('numeric-only inputs', () => {
  it('strips letters and symbols from money fields', async () => {
    const user = userEvent.setup();
    renderSimulator();

    const bankroll = screen.getByLabelText('Starting bankroll');
    await user.clear(bankroll);
    await user.type(bankroll, '12abc.3e4');

    expect((bankroll as HTMLInputElement).value).toBe('12.34');
  });

  it('allows only one decimal point', async () => {
    const user = userEvent.setup();
    renderSimulator();

    const wager = screen.getByLabelText('Base wager size');
    await user.clear(wager);
    await user.type(wager, '1.2.3');

    expect((wager as HTMLInputElement).value).toBe('1.23');
  });

  it('strips non-digits from whole-number fields', async () => {
    const user = userEvent.setup();
    renderSimulator();

    const rounds = screen.getByLabelText('Rounds / horizon');
    await user.clear(rounds);
    await user.type(rounds, '12abc.5e3');

    expect((rounds as HTMLInputElement).value).toBe('1253');
  });

  it('sanitizes pasted currency text', () => {
    renderSimulator();

    const bankroll = screen.getByLabelText('Starting bankroll');
    fireEvent.change(bankroll, { target: { value: '$1,000' } });

    expect((bankroll as HTMLInputElement).value).toBe('1000');
  });
});

describe('one-click compare all variants button', () => {
  it('runs all variants of the chosen game in one click with the current strategy and settings', async () => {
    const game = getGameBySlug('european-roulette');
    if (!game?.variants) throw new Error('European Roulette fixture missing.');
    const user = userEvent.setup();
    render(<GameSimulator game={game} />);

    await user.selectOptions(
      screen.getByLabelText('Betting progression'),
      'MARTINGALE',
    );
    await user.click(
      screen.getByRole('button', {
        name: `Compare all variants (${game.variants.length})`,
      }),
    );

    expect(simulation.run).toHaveBeenCalledTimes(1);
    const [primaryRequest, comparisonRequests] = simulation.run.mock.calls[0];
    expect(primaryRequest.variant.id).toBe(game.variants[0].id);
    expect(primaryRequest.params.strategy).toBe('MARTINGALE');
    expect(
      comparisonRequests.map(
        (req: { variant: { id: string } }) => req.variant.id,
      ),
    ).toEqual(game.variants.slice(1).map((variant) => variant.id));
    expect(
      comparisonRequests.every(
        (req: { params: { strategy: string } }) =>
          req.params.strategy === 'MARTINGALE',
      ),
    ).toBe(true);
  });

  it('hides the compare all variants button when a game has only one variant', () => {
    const game = getGameBySlug('blackjack-6d-s17');
    if (!game?.variants) throw new Error('Blackjack fixture missing.');
    render(<GameSimulator game={{ ...game, variants: [game.variants[0]] }} />);

    expect(
      screen.queryByRole('button', { name: /Compare all variants/i }),
    ).toBeNull();
  });

  it('disables the compare all variants button when inputs are invalid', () => {
    renderSimulator();

    fireEvent.change(screen.getByLabelText('Base wager size'), {
      target: { value: '2000' },
    });

    expect(
      (
        screen.getByRole('button', {
          name: /Compare all variants/i,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });
});

describe('export data menu', () => {
  function seedSuccessfulResult() {
    const game = getGameBySlug('blackjack-6d-s17');
    const variant = game?.variants?.[0];
    if (!variant) throw new Error('Blackjack variant fixture is missing.');
    simulation.result = runSimulation({
      variant,
      params: {
        ...DEFAULT_SIMULATION_VALUES,
        variantId: variant.id,
        rounds: 5,
        players: 20,
      },
    });
    simulation.status = 'success';
  }

  it('is hidden until a simulation has completed', () => {
    renderSimulator();

    expect(screen.queryByText('Export Data')).toBeNull();
  });

  it('downloads CSV with the expected name, MIME type, and columns', async () => {
    seedSuccessfulResult();
    const user = userEvent.setup();
    renderSimulator();

    await user.click(screen.getByText('Export Data'));
    await user.click(screen.getByRole('button', { name: 'Download CSV' }));

    expect(downloadFile).toHaveBeenCalledTimes(1);
    const [filename, mime, content] = downloadFile.mock.calls[0];
    expect(filename).toMatch(/^oris-.*seed-\d+\.csv$/);
    expect(mime).toContain('text/csv');
    expect(content.split('\n')[0]).toBe(
      'round,median_bankroll,p10_bankroll,p90_bankroll,ruin_percentage',
    );
  });

  it('downloads JSON with parameters, rule variant, and timestamp metadata', async () => {
    seedSuccessfulResult();
    const user = userEvent.setup();
    renderSimulator();

    await user.click(screen.getByText('Export Data'));
    await user.click(screen.getByRole('button', { name: 'Download JSON' }));

    const [filename, mime, content] = downloadFile.mock.calls[0];
    expect(filename).toMatch(/\.json$/);
    expect(mime).toContain('application/json');
    const parsed = JSON.parse(content);
    expect(parsed.metadata.parameters.rounds).toBe(5);
    expect(parsed.metadata.ruleVariant.id).toBe('s17-3to2');
    expect(Number.isNaN(Date.parse(parsed.metadata.exportedAt))).toBe(false);
    expect(parsed.summary).toBeTruthy();
  });
});
