import { createRng } from './rng';
import { buildHistogram, quantileFromSorted } from './stats';
import type {
  GameVariant,
  HistogramBin,
  Outcome,
  SimulationParams,
  SimulationRequest,
  SimulationResult,
  SimulationSummary,
  SimulationTheoretical,
  StrategyId,
} from './types';

const MAX_SAMPLE_PATHS = 500;
const DISPLAY_PATH_COUNT = 8;
const HISTOGRAM_BINS = 40;
const FIBONACCI_MAX_INDEX = 40;

function theoreticalFromOutcomes(variant: GameVariant): SimulationTheoretical {
  let rtp = 0;
  let secondMoment = 0;
  let hitFrequency = 0;

  for (const outcome of variant.outcomes) {
    rtp += outcome.probability * outcome.payout;
    secondMoment += outcome.probability * outcome.payout * outcome.payout;
    if (outcome.payout > 1) hitFrequency += outcome.probability;
  }

  return {
    rtp,
    houseEdge: 1 - rtp,
    hitFrequency,
    netPerUnit: rtp - 1,
    variance: secondMoment - rtp * rtp,
  };
}

function buildCumulativeProbabilities(outcomes: Outcome[]): number[] {
  let total = 0;
  const cumulative = outcomes.map((outcome) => {
    if (!Number.isFinite(outcome.probability) || outcome.probability < 0) {
      throw new Error('Outcome probabilities must be non-negative numbers.');
    }
    total += outcome.probability;
    return total;
  });

  if (Math.abs(total - 1) > 1e-6) {
    throw new Error('Outcome probabilities must sum to 1.');
  }

  return cumulative;
}

function samplePayout(
  random: () => number,
  cumulative: number[],
  outcomes: Outcome[],
): number {
  const value = random();
  let low = 0;
  let high = cumulative.length - 1;

  while (low < high) {
    const middle = (low + high) >>> 1;
    if (value <= cumulative[middle]) high = middle;
    else low = middle + 1;
  }

  return outcomes[low].payout;
}

function fibonacci(index: number): number {
  let previous = 1;
  let current = 1;
  for (let i = 0; i < index; i += 1) {
    const next = previous + current;
    previous = current;
    current = next;
  }
  return previous;
}

function nextWager(
  strategy: StrategyId,
  currentWager: number,
  baseWager: number,
  payout: number,
  fibonacciIndex: number,
): { wager: number; fibonacciIndex: number } {
  if (payout === 1) {
    return { wager: currentWager, fibonacciIndex };
  }

  const won = payout > 1;

  switch (strategy) {
    case 'martingale':
      return {
        wager: won ? baseWager : currentWager * 2,
        fibonacciIndex,
      };
    case 'dalembert':
      return {
        wager: won
          ? Math.max(baseWager, currentWager - baseWager)
          : currentWager + baseWager,
        fibonacciIndex,
      };
    case 'fibonacci': {
      const index = won
        ? Math.max(0, fibonacciIndex - 2)
        : Math.min(FIBONACCI_MAX_INDEX, fibonacciIndex + 1);
      return { wager: baseWager * fibonacci(index), fibonacciIndex: index };
    }
    case 'flat':
    default:
      return { wager: baseWager, fibonacciIndex };
  }
}

function validateParams(params: SimulationParams): void {
  if (!Number.isInteger(params.players) || params.players < 1) {
    throw new Error('Players must be a positive whole number.');
  }
  if (params.players > 50_000) {
    throw new Error('Players cannot exceed 50,000.');
  }
  if (!Number.isInteger(params.rounds) || params.rounds < 1) {
    throw new Error('Rounds must be a positive whole number.');
  }
  if (params.rounds > 5_000) {
    throw new Error('Rounds cannot exceed 5,000.');
  }
  if (!Number.isFinite(params.bankroll) || params.bankroll <= 0) {
    throw new Error('Starting bankroll must be greater than zero.');
  }
  if (!Number.isFinite(params.baseWager) || params.baseWager <= 0) {
    throw new Error('Base wager must be greater than zero.');
  }
}

function buildPercentiles(
  sampledWealths: number[][],
  rounds: number,
): SimulationResult['percentiles'] {
  const p10: number[] = [];
  const p50: number[] = [];
  const p90: number[] = [];
  const roundValues = Array.from({ length: rounds + 1 }, (_, index) => index);

  for (let step = 0; step <= rounds; step += 1) {
    const values = sampledWealths
      .map((wealth) => wealth[step] ?? wealth[wealth.length - 1] ?? 0)
      .sort((a, b) => a - b);
    p10.push(quantileFromSorted(values, 0.1));
    p50.push(quantileFromSorted(values, 0.5));
    p90.push(quantileFromSorted(values, 0.9));
  }

  return { rounds: roundValues, p10, p50, p90 };
}

function buildSummary(
  terminalWealth: number[],
  roundsPlayedTotal: number,
  ruinedPlayers: number,
  totalStaked: number,
  totalNet: number,
  players: number,
): SimulationSummary {
  const sorted = [...terminalWealth].sort((a, b) => a - b);
  const meanNetPerUnit = totalStaked > 0 ? totalNet / totalStaked : 0;

  return {
    meanFinal:
      terminalWealth.reduce((sum, value) => sum + value, 0) / terminalWealth.length,
    medianFinal: quantileFromSorted(sorted, 0.5),
    p10Final: quantileFromSorted(sorted, 0.1),
    p90Final: quantileFromSorted(sorted, 0.9),
    ruinProbability: ruinedPlayers / players,
    meanRoundsPlayed: roundsPlayedTotal / players,
    empiricalRtp: totalStaked > 0 ? 1 + meanNetPerUnit : 0,
    meanNetPerUnit,
    totalStaked,
  };
}

export function runSimulation(
  request: SimulationRequest,
  onProgress?: (completed: number, total: number) => void,
): SimulationResult {
  const { variant, params } = request;
  validateParams(params);

  const outcomes = variant.outcomes;
  if (outcomes.length === 0) {
    throw new Error('The selected variant has no outcomes.');
  }

  const cumulative = buildCumulativeProbabilities(outcomes);
  const random = createRng(params.seed);
  const theoretical = theoreticalFromOutcomes(variant);

  const { players, rounds, bankroll, baseWager, strategy } = params;
  const terminalWealth = new Array<number>(players);
  const ruinByRound = new Int32Array(rounds + 1);
  const roundNet = new Float64Array(rounds);
  const roundStake = new Float64Array(rounds);
  const progressEvery = Math.max(1, Math.floor(players / 100));

  const sampleCount = Math.min(MAX_SAMPLE_PATHS, players);
  const sampleIndices: number[] = [];
  for (let index = 0; index < sampleCount; index += 1) {
    sampleIndices.push(Math.floor((index * players) / sampleCount));
  }
  const sampledWealths: number[][] = sampleIndices.map(() => [bankroll]);

  let sampleCursor = 0;
  let totalNet = 0;
  let totalStaked = 0;
  let ruinedPlayers = 0;
  let roundsPlayedTotal = 0;

  const startedAt =
    typeof performance !== 'undefined' ? performance.now() : Date.now();

  for (let player = 0; player < players; player += 1) {
    const sampled = sampleCursor < sampleIndices.length && player === sampleIndices[sampleCursor];
    const path = sampled ? sampledWealths[sampleCursor] : null;

    let currentBankroll = bankroll;
    let currentWager = baseWager;
    let fibonacciIndex = 0;
    let roundsPlayed = 0;
    let ruined = false;

    for (let round = 1; round <= rounds; round += 1) {
      if (currentBankroll < currentWager) {
        ruinByRound[round] += 1;
        ruined = true;
        break;
      }

      const payout = samplePayout(random, cumulative, outcomes);
      const net = currentWager * (payout - 1);
      currentBankroll += net;
      roundsPlayed += 1;
      totalNet += net;
      totalStaked += currentWager;
      roundNet[round - 1] += net;
      roundStake[round - 1] += currentWager;

      const next = nextWager(
        strategy,
        currentWager,
        baseWager,
        payout,
        fibonacciIndex,
      );
      currentWager = next.wager;
      fibonacciIndex = next.fibonacciIndex;

      if (path) path.push(currentBankroll);
    }

    if (path && path.length < rounds + 1) {
      while (path.length < rounds + 1) path.push(currentBankroll);
    }

    terminalWealth[player] = currentBankroll;
    roundsPlayedTotal += roundsPlayed;
    if (ruined) ruinedPlayers += 1;
    if (sampled) sampleCursor += 1;

    if ((player + 1) % progressEvery === 0 || player === players - 1) {
      onProgress?.(player + 1, players);
    }
  }

  const ruinCurve = new Array<number>(rounds + 1).fill(0);
  let cumulativeRuin = 0;
  for (let round = 1; round <= rounds; round += 1) {
    cumulativeRuin += ruinByRound[round];
    ruinCurve[round] = cumulativeRuin / players;
  }

  const convergence = new Array<number>(rounds).fill(0);
  let cumulativeNet = 0;
  let cumulativeStake = 0;
  for (let round = 0; round < rounds; round += 1) {
    cumulativeNet += roundNet[round];
    cumulativeStake += roundStake[round];
    convergence[round] =
      cumulativeStake > 0
        ? cumulativeNet / cumulativeStake
        : convergence[round - 1] ?? 0;
  }

  const displayStep = Math.max(
    1,
    Math.ceil(sampledWealths.length / DISPLAY_PATH_COUNT),
  );
  const samplePaths: SimulationResult['samplePaths'] = [];
  for (
    let index = 0;
    index < sampledWealths.length && samplePaths.length < DISPLAY_PATH_COUNT;
    index += displayStep
  ) {
    samplePaths.push({
      index: sampleIndices[index],
      wealth: sampledWealths[index],
    });
  }

  const finishedAt =
    typeof performance !== 'undefined' ? performance.now() : Date.now();

  const terminalHistogram: HistogramBin[] = buildHistogram(
    terminalWealth,
    HISTOGRAM_BINS,
  );

  return {
    variantId: variant.id,
    params,
    theoretical,
    summary: buildSummary(
      terminalWealth,
      roundsPlayedTotal,
      ruinedPlayers,
      totalStaked,
      totalNet,
      players,
    ),
    terminalHistogram,
    convergence,
    ruinCurve,
    percentiles: buildPercentiles(sampledWealths, rounds),
    samplePaths,
    durationMs: finishedAt - startedAt,
  };
}
