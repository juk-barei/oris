import type { GameVariant, SimulationParams } from './types';

export interface TheoreticalPath {
  /** Expected bankroll at each round, before any player is ruined. */
  path: number[];
  /** Expected total staked per player, before any player is ruined. */
  expectedStaked: number;
}

interface OutcomeWeights {
  win: number;
  loss: number;
  push: number;
}

function outcomeWeights(variant: GameVariant): OutcomeWeights {
  let win = 0;
  let loss = 0;
  let push = 0;

  for (const outcome of variant.outcomes) {
    if (outcome.payout > 1) win += outcome.probability;
    else if (outcome.payout < 1) loss += outcome.probability;
    else push += outcome.probability;
  }

  return { win, loss, push };
}

/**
 * Highest progression step that can be staked under the table cap. With no
 * cap, the bound is the point where doubling would overflow a double; any
 * probability mass beyond it is already far below numeric precision.
 */
function maxProgressionStep(
  baseWager: number,
  rounds: number,
  tableMaxBet: number,
): number {
  let step = 0;
  let wager = baseWager;

  while (step < rounds) {
    const doubled = wager * 2;
    if (!Number.isFinite(doubled) || doubled > tableMaxBet) break;
    wager = doubled;
    step += 1;
  }

  return step;
}

/**
 * Deterministic mean trajectory of the configured progression.
 *
 * The expectation tracks the probability distribution of progression steps,
 * so it reflects Martingale / Paroli stake growth and stops advancing paths
 * whose next wager would breach the table maximum. It deliberately ignores
 * ruin: the line is the pre-ruin baseline that the simulated paths are
 * compared against.
 */
export function buildTheoreticalPath(
  variant: GameVariant,
  params: SimulationParams,
): TheoreticalPath {
  const { bankroll, baseWager, rounds, strategy, tableMaxBet } = params;
  const tableCap = tableMaxBet ?? Number.POSITIVE_INFINITY;
  const weights = outcomeWeights(variant);
  const netPerUnit =
    variant.outcomes.reduce(
      (sum, outcome) => sum + outcome.probability * outcome.payout,
      0,
    ) - 1;

  const lastStep =
    strategy === 'FLAT' ? 0 : maxProgressionStep(baseWager, rounds, tableCap);

  const wagers = new Float64Array(lastStep + 1);
  for (let step = 0; step <= lastStep; step += 1) {
    wagers[step] = baseWager * 2 ** step;
  }

  let distribution = new Float64Array(lastStep + 1);
  distribution[0] = 1;

  const path: number[] = [bankroll];
  let wealth = bankroll;
  let expectedStaked = 0;

  for (let round = 0; round < rounds; round += 1) {
    let expectedStake = 0;
    const next = new Float64Array(lastStep + 1);

    for (let step = 0; step <= lastStep; step += 1) {
      const mass = distribution[step];
      if (mass === 0) continue;

      const wager = wagers[step];
      if (wager > tableCap) continue;

      expectedStake += mass * wager;

      if (strategy === 'FLAT') {
        next[0] += mass;
        continue;
      }

      const resetsOnLoss = strategy === 'REVERSE_MARTINGALE';
      next[0] += mass * (resetsOnLoss ? weights.loss : weights.win);
      next[step] += mass * weights.push;

      if (step + 1 <= lastStep) {
        next[step + 1] += mass * (resetsOnLoss ? weights.win : weights.loss);
      }
    }

    wealth += expectedStake * netPerUnit;
    expectedStaked += expectedStake;
    path.push(wealth);
    distribution = next;
  }

  return { path, expectedStaked };
}
