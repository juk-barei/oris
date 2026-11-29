import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { GameSimulator } from '@/components/organisms/simulation/game-simulator';
import { SimulationResults } from '@/components/organisms/simulation/simulation-results';
import { getVariantColor } from '@/components/molecules/simulation/chart-utils';
import { getGameBySlug } from '@/lib/games';
import { runSimulation } from '@/lib/simulation/engine';
import { BETTING_STRATEGIES, type GameVariant } from '@/lib/simulation/types';

afterEach(cleanup);

const variant: GameVariant = {
  id: 'always-loss',
  label: 'Always loss',
  ruleSet: 'Test',
  rtpPercent: 0,
  houseEdgePercent: 100,
  hitFrequencyPercent: 0,
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

describe('simulation form through comparison results', () => {
  for (const strategy of BETTING_STRATEGIES) {
    for (const tableMaxBet of [undefined, 20]) {
      it(`runs ${strategy} with table limit ${tableMaxBet ?? 'unset'}`, async () => {
        const game = getGameBySlug('blackjack-6d-s17');
        if (!game) throw new Error('Missing fixture');
        render(<GameSimulator game={{ ...game, variants: [variant] }} />);

        fireEvent.change(screen.getByLabelText('Starting bankroll'), {
          target: { value: '100' },
        });
        fireEvent.change(screen.getByLabelText('Rounds / horizon'), {
          target: { value: '12' },
        });
        fireEvent.change(screen.getByLabelText('Iteration count (M)'), {
          target: { value: '1000' },
        });
        const user = userEvent.setup();
        await user.selectOptions(
          screen.getByLabelText('Betting progression'),
          strategy,
        );
        if (tableMaxBet !== undefined) {
          fireEvent.change(
            screen.getByLabelText('Table Maximum Bet (optional)'),
            {
              target: { value: String(tableMaxBet) },
            },
          );
        }
        await user.click(
          screen.getByRole('button', { name: 'Run simulation' }),
        );

        const table = await screen.findByRole('table', {
          name: 'Strategy comparison',
        });
        const rows = within(table).getAllByRole('row').slice(1);
        expect(rows).toHaveLength(3);
        const counts = rows.map((row) =>
          within(row)
            .getAllByRole('cell')
            .map((cell) => cell.textContent),
        );
        expect(counts).toEqual([
          ['1,000', '1,000', '0', '0', '100.0%'],
          [
            '1,000',
            tableMaxBet ? '0' : '1,000',
            tableMaxBet ? '1,000' : '0',
            '0',
            tableMaxBet ? '0.0%' : '100.0%',
          ],
          ['1,000', '1,000', '0', '0', '100.0%'],
        ]);
        expect(
          screen.getByRole('region', { name: 'Simulation summary' }),
        ).toBeTruthy();
        expect(
          screen.getByRole('img', {
            name: 'Simulated bankroll paths over time',
          }),
        ).toBeTruthy();
      });
    }
  }
});

describe('multi-variant color visualization', () => {
  it('assigns distinct colors to each variant in the table, convergence chart, and survival curve', () => {
    const game = getGameBySlug('european-roulette');
    if (!game?.variants || game.variants.length < 3) {
      throw new Error('Expected European Roulette variants.');
    }

    const [primaryVariant, secondVariant, thirdVariant] = game.variants;
    const baseParams = {
      bankroll: 100,
      baseWager: 10,
      rounds: 10,
      players: 50,
      strategy: 'FLAT' as const,
      seed: 42,
    };

    const primaryResult = runSimulation({
      variant: primaryVariant,
      params: { ...baseParams, variantId: primaryVariant.id },
    });
    const secondResult = runSimulation({
      variant: secondVariant,
      params: { ...baseParams, variantId: secondVariant.id },
    });
    const thirdResult = runSimulation({
      variant: thirdVariant,
      params: { ...baseParams, variantId: thirdVariant.id },
    });

    render(
      <SimulationResults
        status="success"
        progress={1}
        result={primaryResult}
        comparisons={[
          { result: secondResult, label: secondVariant.label },
          { result: thirdResult, label: thirdVariant.label },
        ]}
        error={null}
        variantLabel={primaryVariant.label}
        strategyLabel="Flat Betting"
        stale={false}
      />,
    );

    // Variant comparison table lists all 3 variants with distinct color swatches
    const variantTable = screen.getByRole('table', {
      name: 'Variant comparison',
    });
    const rows = within(variantTable).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain(primaryVariant.label);
    expect(rows[1].textContent).toContain(secondVariant.label);
    expect(rows[2].textContent).toContain(thirdVariant.label);

    // Survival curve paths have 3 distinct variant colors
    const survivalSvg = screen.getByRole('img', {
      name: 'Share of players surviving over time',
    });
    const survivalPaths = Array.from(survivalSvg.querySelectorAll('g > path'));
    const survivalStrokes = survivalPaths.map((p) => p.getAttribute('stroke'));
    expect(survivalStrokes).toEqual([
      getVariantColor(0),
      getVariantColor(1),
      getVariantColor(2),
    ]);
    expect(new Set(survivalStrokes).size).toBe(3);

    // Convergence chart paths have the same 3 distinct variant colors
    const convergenceSvg = screen.getByRole('img', {
      name: 'Convergence of empirical return to the theoretical edge',
    });
    const convergencePaths = Array.from(
      convergenceSvg.querySelectorAll('g > path'),
    );
    const convergenceStrokes = convergencePaths.map((p) =>
      p.getAttribute('stroke'),
    );
    expect(convergenceStrokes).toEqual([
      getVariantColor(0),
      getVariantColor(1),
      getVariantColor(2),
    ]);
  });
});
