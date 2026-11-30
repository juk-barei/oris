import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SamplePathChart } from '@/components/molecules/simulation/sample-path-chart';
import { SimulationSummary } from '@/components/molecules/simulation/simulation-summary';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { runSimulation } from '@/lib/simulation/engine';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedCurrency,
} from '@/lib/simulation/format';
import { en } from '@/i18n';

afterEach(cleanup);

const variant = blackjackVariants[0];

const result = runSimulation({
  variant,
  params: {
    variantId: variant.id,
    bankroll: 1_000,
    baseWager: 10,
    rounds: 20,
    players: 100,
    strategy: 'FLAT',
    seed: 3,
  },
});

describe('simulation summary metrics', () => {
  it('shows ruin, profitable cohort, net profit, and turnover cards', () => {
    render(
      <SimulationSummary
        result={result}
        variantLabel={variant.label}
        strategyLabel="Flat Betting"
      />,
    );

    const region = screen.getByRole('region', { name: 'Simulation summary' });
    const text = within(region);

    expect(
      text.getAllByText(en.simulationSummary.ruinRate).length,
    ).toBeGreaterThan(0);
    expect(
      text.getAllByText(en.simulationSummary.profitableCohort).length,
    ).toBeGreaterThan(0);
    expect(
      text.getAllByText(en.simulationSummary.averageNetProfit).length,
    ).toBeGreaterThan(0);
    expect(
      text.getAllByText(en.simulationSummary.totalTurnover).length,
    ).toBeGreaterThan(0);

    expect(region.textContent).toContain(
      formatFractionPercent(result.summary.ruinProbability, 1),
    );
    expect(region.textContent).toContain(
      formatFractionPercent(result.summary.profitableProbability, 1),
    );
    expect(region.textContent).toContain(
      formatSignedCurrency(result.summary.meanNetProfit),
    );
    expect(region.textContent).toContain(
      formatCurrency(result.summary.totalStaked),
    );
    expect(region.textContent).toContain(
      formatSignedCurrency(
        (result.theoreticalPath[result.theoreticalPath.length - 1] ?? 0) -
          1_000,
      ),
    );
  });
});

describe('sample path chart', () => {
  it('overlays the theoretical mean trajectory', () => {
    render(<SamplePathChart result={result} />);

    expect(
      screen.getByRole('img', { name: 'Simulated bankroll paths over time' }),
    ).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.theoreticalMean)).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.percentileBand)).toBeTruthy();

    expect(screen.getByText(en.simulationSummary.bankrollAxis)).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.roundNumber)).toBeTruthy();
    expect(
      screen.getByText(en.simulationSummary.startingBankrollReference),
    ).toBeTruthy();
    expect(screen.getByText(en.simulationSummary.absoluteRuin)).toBeTruthy();
    const paths = document.querySelectorAll('path[stroke-width="0.8"]');
    expect(paths.length).toBe(5);
    expect(
      new Set(Array.from(paths, (path) => path.getAttribute('stroke'))).size,
    ).toBe(5);

    const slider = screen.getByRole('slider');
    fireEvent.focus(slider);
    expect(screen.getByRole('tooltip').textContent).toContain('0');
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider.getAttribute('aria-valuenow')).toBe('20');
    expect(
      screen.getByRole('tooltip').querySelectorAll('.font-mono').length,
    ).toBe(6);
    fireEvent.blur(slider);
    expect(screen.queryByRole('tooltip')).toBeNull();

    const dashed = document.querySelector('path[stroke-dasharray="5 4"]');
    expect(dashed).not.toBeNull();
    expect(dashed?.getAttribute('d')).toBeTruthy();
  });
});
