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
import { getGameBySlug } from '@/lib/games';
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
