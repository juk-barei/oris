import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ConvergenceChart } from '@/components/molecules/simulation/convergence-chart';
import { en } from '@/i18n';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { runSimulation } from '@/lib/simulation/engine';
import { formatSignedFractionPercent } from '@/lib/simulation/format';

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

const chartName = en.simulationSummary.convergenceAriaLabel;

function getChart(): SVGSVGElement {
  return screen.getByRole('img', {
    name: chartName,
  }) as unknown as SVGSVGElement;
}

function stubChartRect(chart: SVGSVGElement) {
  vi.spyOn(chart, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: 720,
    bottom: 260,
    width: 720,
    height: 260,
    toJSON: () => ({}),
  } as DOMRect);
}

function pointerMoveToRound(chart: SVGSVGElement, roundIndex: number) {
  stubChartRect(chart);
  const plotLeft = 64;
  const plotRight = 700;
  const ratio = roundIndex / (result.convergence.length - 1);
  const clientX = plotLeft + ratio * (plotRight - plotLeft);
  fireEvent.pointerMove(chart, { clientX, clientY: 100 });
}

describe('convergence chart', () => {
  it('renders the empirical curve, dashed theoretical edge, and caption', () => {
    const { container } = render(<ConvergenceChart result={result} />);

    const dashed = container.querySelector('line[stroke-dasharray="5 4"]');
    expect(dashed).not.toBeNull();
    expect(dashed?.getAttribute('y1')).toBe(dashed?.getAttribute('y2'));

    const curve = container.querySelector('path[fill="none"]');
    expect(curve).not.toBeNull();
    expect(curve?.getAttribute('d')).toBeTruthy();

    expect(
      screen.getByText(en.simulationSummary.convergenceCaption),
    ).toBeTruthy();
    expect(
      screen.getByText(en.simulationSummary.convergenceLegendEmpirical),
    ).toBeTruthy();
    expect(
      screen.getByText(en.simulationSummary.convergenceLegendTheoretical),
    ).toBeTruthy();
  });

  it('shows the nearest round, theoretical, and empirical returns on hover', () => {
    render(<ConvergenceChart result={result} />);
    const chart = getChart();

    pointerMoveToRound(chart, 10);

    expect(chart.querySelector('line[stroke-dasharray="2 3"]')).not.toBeNull();
    expect(chart.querySelectorAll('circle')).toHaveLength(2);

    const tooltip = screen.getByRole('status');
    expect(within(tooltip).getByText('11')).toBeTruthy();

    const theoretical = within(tooltip).getByText(
      formatSignedFractionPercent(result.theoretical.netPerUnit),
    );
    const empirical = within(tooltip).getByText(
      formatSignedFractionPercent(result.convergence[10]),
    );

    expect(theoretical.className).toContain('font-mono');
    expect(empirical.className).toContain('font-mono');
    expect(theoretical.className).toContain('tabular-nums');
    expect(empirical.className).toContain('tabular-nums');
  });

  it('steps through rounds with the keyboard and clears on Escape', () => {
    render(<ConvergenceChart result={result} />);
    const chart = getChart();

    fireEvent.keyDown(chart, { key: 'ArrowLeft' });
    let tooltip = screen.getByRole('status');
    expect(
      within(tooltip).getByText(String(result.convergence.length - 1)),
    ).toBeTruthy();
    expect(
      within(tooltip).getByText(
        formatSignedFractionPercent(
          result.convergence[result.convergence.length - 2],
        ),
      ),
    ).toBeTruthy();

    fireEvent.keyDown(chart, { key: 'ArrowRight' });
    tooltip = screen.getByRole('status');
    expect(
      within(tooltip).getByText(String(result.convergence.length)),
    ).toBeTruthy();

    fireEvent.keyDown(chart, { key: 'Escape' });
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('clears the readout when the pointer leaves', () => {
    render(<ConvergenceChart result={result} />);
    const chart = getChart();

    pointerMoveToRound(chart, 4);
    expect(screen.getByRole('status')).toBeTruthy();

    fireEvent.pointerLeave(chart);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('renders an empty series without invalid coordinates', () => {
    const { container } = render(
      <ConvergenceChart result={{ ...result, convergence: [] }} />,
    );

    expect(container.innerHTML).not.toContain('NaN');
    expect(container.querySelector('path[fill="none"]')).toBeNull();
  });
});
