import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PedagogicalNote } from '@/components/molecules/simulation/pedagogical-note';
import { runSimulation } from '@/lib/simulation/engine';
import { blackjackVariants } from '@/lib/simulation/blackjack';

afterEach(cleanup);

describe('simulation interpretation', () => {
  it.each(['FLAT', 'MARTINGALE', 'REVERSE_MARTINGALE'] as const)(
    'explains context and dollar returns for %s',
    (strategy) => {
      const variant = blackjackVariants[0];
      const result = runSimulation({
        variant,
        params: {
          variantId: variant.id,
          bankroll: 1000,
          baseWager: 10,
          rounds: 10,
          players: 20,
          strategy,
          seed: 42,
        },
      });
      result.summary.meanNetPerUnit = -0.0106;
      result.summary.ruinProbability = 0;
      render(<PedagogicalNote result={result} variantLabel="Test rules" />);
      expect(
        screen.getByText(/Across 20 simulated players/).textContent,
      ).toContain('$1,000 bankroll');
      expect(
        screen.getByText(/Across 20 simulated players/).textContent,
      ).toContain('0.0% of simulated players');
      expect(
        screen.getByText(/Across 20 simulated players/).textContent,
      ).toContain('-$0.0106 per $1');
      expect(
        screen.getByText(/Across 20 simulated players/).textContent,
      ).toContain('Test rules using');
      expect(
        screen.getByText(/Across 20 simulated players/).textContent,
      ).toContain('10th–90th percentile');
    },
  );
});
