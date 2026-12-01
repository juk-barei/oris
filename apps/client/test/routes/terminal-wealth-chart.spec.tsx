import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TerminalWealthChart } from '@/components/molecules/simulation/terminal-wealth-chart';
import { en, km, LanguageProvider } from '@/i18n';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { runSimulation } from '@/lib/simulation/engine';
import type { GameVariant, SimulationResult } from '@/lib/simulation/types';

afterEach(cleanup);

const alwaysWin: GameVariant = {
  id: 'always-win',
  label: 'Always win',
  ruleSet: 'Test only',
  rtpPercent: 200,
  houseEdgePercent: -100,
  hitFrequencyPercent: 100,
  outcomes: [{ payout: 2, probability: 1, label: 'Win' }],
};

const alwaysLoss: GameVariant = {
  id: 'always-loss',
  label: 'Always loss',
  ruleSet: 'Test only',
  rtpPercent: 0,
  houseEdgePercent: 100,
  hitFrequencyPercent: 0,
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

function simulate(variant: GameVariant, players = 400): SimulationResult {
  return runSimulation({
    variant,
    params: {
      variantId: variant.id,
      bankroll: 1_000,
      baseWager: 10,
      rounds: 100,
      players,
      strategy: 'FLAT',
      seed: 42,
    },
  });
}

function barTitles(): string[] {
  const svg = screen.getByRole('img', {
    name: new RegExp(en.terminalWealthChart.ariaLabel, 'i'),
  });
  return Array.from(svg.querySelectorAll('title'))
    .map((title) => title.textContent ?? '')
    .filter(Boolean);
}

describe('terminal wealth chart', () => {
  it('shows wealth and ruin as shares of the simulated cohort', () => {
    render(<TerminalWealthChart result={simulate(blackjackVariants[0])} />);

    expect(screen.getByText(en.terminalWealthChart.title)).toBeTruthy();
    expect(screen.getByText(en.terminalWealthChart.wealthLegend)).toBeTruthy();
    expect(
      screen.getAllByText(en.terminalWealthChart.ruinLegend).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(en.terminalWealthChart.axisBankroll)).toBeTruthy();

    const titles = barTitles();
    expect(
      titles.some((title) =>
        title.startsWith(`${en.terminalWealthChart.ruinLegend}:`),
      ),
    ).toBe(true);
    expect(
      titles.some((title) => title.includes('$') && title.includes('%')),
    ).toBe(true);
  });

  it('reports a fully ruined cohort without rendering survivor bars', () => {
    const result = runSimulation({
      variant: alwaysLoss,
      params: {
        variantId: alwaysLoss.id,
        bankroll: 1_000,
        baseWager: 300,
        rounds: 10,
        players: 100,
        strategy: 'FLAT',
        seed: 42,
      },
    });

    render(<TerminalWealthChart result={result} />);

    expect(screen.getByText(en.terminalWealthChart.noSurvivors)).toBeTruthy();
    const ruinTitle = barTitles().find((title) =>
      title.startsWith(`${en.terminalWealthChart.ruinLegend}:`),
    );

    expect(ruinTitle).toContain('100.0%');
    expect(barTitles().some((title) => title.includes('–'))).toBe(false);
  });

  it('renders Khmer chart copy when asked', () => {
    render(
      <LanguageProvider initialLanguage="km">
        <TerminalWealthChart result={simulate(blackjackVariants[0])} />
      </LanguageProvider>,
    );

    expect(screen.getByText(km.terminalWealthChart.title)).toBeTruthy();
    expect(
      screen.getAllByText(km.terminalWealthChart.ruinLegend).length,
    ).toBeGreaterThan(0);
  });

  it('shows a zero-height ruin bar when no player was ruined', () => {
    render(<TerminalWealthChart result={simulate(alwaysWin, 100)} />);

    expect(screen.queryByText(en.terminalWealthChart.noSurvivors)).toBeNull();
    const ruinTitle = barTitles().find((title) =>
      title.startsWith(`${en.terminalWealthChart.ruinLegend}:`),
    );

    expect(ruinTitle).toContain('0.0%');
    expect(barTitles().some((title) => title.includes('–'))).toBe(true);
  });
});
