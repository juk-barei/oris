import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { StrategyComparison } from '@/components/molecules/simulation/strategy-comparison';
import { summarizeStrategyRuns } from '@/lib/simulation/strategy-stats';

afterEach(cleanup);

describe('strategy comparison table', () => {
  it('renders named strategy rows with separate termination counts and ruin percentages', () => {
    render(
      <StrategyComparison
        summaries={summarizeStrategyRuns([
          {
            strategy: 'FLAT',
            terminationReason: 'completed',
            finalBankroll: 20,
            trialsPlayed: 5,
          },
          {
            strategy: 'MARTINGALE',
            terminationReason: 'bankrupt',
            finalBankroll: 5,
            trialsPlayed: 2,
          },
          {
            strategy: 'MARTINGALE',
            terminationReason: 'capped',
            finalBankroll: 10,
            trialsPlayed: 1,
          },
          {
            strategy: 'REVERSE_MARTINGALE',
            terminationReason: 'capped',
            finalBankroll: 30,
            trialsPlayed: 2,
          },
        ])}
      />,
    );
    const table = screen.getByRole('table', { name: 'Strategy comparison' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual([
      'Strategy',
      'Total runs',
      'Bankrupt',
      'Capped',
      'Completed',
      'Ruin rate',
    ]);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(
      rows.map((row) => within(row).getByRole('rowheader').textContent),
    ).toEqual(['Flat Betting', 'Martingale', 'Reverse Martingale / Paroli']);
    expect(
      rows.map((row) =>
        within(row)
          .getAllByRole('cell')
          .map((cell) => cell.textContent),
      ),
    ).toEqual([
      ['1', '0', '0', '1', '0.0%'],
      ['2', '1', '1', '0', '50.0%'],
      ['1', '0', '1', '0', '0.0%'],
    ]);
    expect(screen.getByText(/Bankroll is checked first/)).toBeTruthy();
  });

  it('shows finite zero percentages for unrun strategies', () => {
    render(<StrategyComparison summaries={summarizeStrategyRuns([])} />);
    const table = screen.getByRole('table', { name: 'Strategy comparison' });
    expect(within(table).getAllByRole('rowheader')).toHaveLength(3);
    expect(within(table).getAllByText('0.0%')).toHaveLength(3);
    expect(table.textContent).not.toMatch(/NaN|Infinity/);
  });
});
