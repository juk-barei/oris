import { createRng } from './rng';
import { buildTerminalWealthBins, quantileFromSorted } from './stats';
import { nextWager } from './strategies';
import { buildTheoreticalPath } from './theoretical';
import { validateSimulationParams } from './validation';
import type {
  GameVariant,
  HistogramBin,
  Outcome,
  SimulationParams,
  SimulationRequest,
  SimulationResult,
  SimulationRunResult,
  SimulationSummary,
  SimulationTheoretical,
  TerminationReason,
} from './types';

const MAX_SAMPLE_PATHS = 500;
const DISPLAY_PATH_COUNT = 8;
const HISTOGRAM_BINS = 40;

function theoreticalFromOutcomes(variant: GameVariant): SimulationTheoretical {
  let rtpFraction = 0;
  let secondMoment = 0;
  let hitFrequencyFraction = 0;

  for (const outcome of variant.outcomes) {
    rtpFraction += outcome.probability * outcome.payout;
    secondMoment += outcome.probability * outcome.payout * outcome.payout;
    if (outcome.payout > 1) {
      hitFrequencyFraction += outcome.probability;
    }
  }

  return {
    rtpFraction,
    houseEdgeFraction: 1 - rtpFraction,
    hitFrequencyFraction,
    netPerUnit: rtpFraction - 1,
    variance: secondMoment - rtpFraction * rtpFraction,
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

function validateParams(params: SimulationParams): void {
  const errors = validateSimulationParams(params);
  const firstError = Object.values(errors)[0];

  if (firstError) {
    throw new Error(firstError);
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
  profitablePlayers: number,
  totalStaked: number,
  totalNet: number,
  startingBankroll: number,
  players: number,
): SimulationSummary {
  const sorted = [...terminalWealth].sort((a, b) => a - b);
  const meanNetPerUnit = totalStaked > 0 ? totalNet / totalStaked : 0;
  const meanFinal =
    terminalWealth.reduce((sum, value) => sum + value, 0) /
    terminalWealth.length;

  return {
    meanFinal,
    medianFinal: quantileFromSorted(sorted, 0.5),
    p10Final: quantileFromSorted(sorted, 0.1),
    p90Final: quantileFromSorted(sorted, 0.9),
    ruinProbability: ruinedPlayers / players,
    profitableProbability: profitablePlayers / players,
    meanNetProfit: meanFinal - startingBankroll,
    meanRoundsPlayed: roundsPlayedTotal / players,
    empiricalRtpFraction: totalStaked > 0 ? 1 + meanNetPerUnit : 0,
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
  const { path: theoreticalPath, expectedStaked: theoreticalExpectedStaked } =
    buildTheoreticalPath(variant, params);

  const { players, rounds, bankroll, baseWager, strategy } = params;
  const terminalWealth = new Array<number>(players);
  const survivorWealth: number[] = [];
  const runResults: SimulationRunResult[] = [];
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
  let profitablePlayers = 0;
  let roundsPlayedTotal = 0;

  const startedAt =
    typeof performance !== 'undefined' ? performance.now() : Date.now();

  for (let player = 0; player < players; player += 1) {
    const sampled =
      sampleCursor < sampleIndices.length &&
      player === sampleIndices[sampleCursor];
    const path = sampled ? sampledWealths[sampleCursor] : null;

    let currentBankroll = bankroll;
    let wagerState = nextWager(
      strategy,
      { currentWager: baseWager, progressionStep: 0 },
      null,
      params,
    );
    let roundsPlayed = 0;
    let terminationReason: TerminationReason = 'completed';

    // Only scheduled trials are checked: no hypothetical wager after the horizon.
    for (let round = 1; round <= rounds; round += 1) {
      const currentWager = wagerState.currentWager;
      // Bankroll takes precedence when the required wager breaches both limits.
      if (currentBankroll < currentWager) {
        ruinByRound[round] += 1;
        terminationReason = 'bankrupt';
        break;
      }
      if (
        params.tableMaxBet !== undefined &&
        currentWager > params.tableMaxBet
      ) {
        terminationReason = 'capped';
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

      wagerState = nextWager(
        strategy,
        wagerState,
        payout > 1 ? 'win' : payout < 1 ? 'loss' : 'push',
        params,
      );

      if (path) path.push(currentBankroll);
    }

    if (path && path.length < rounds + 1) {
      while (path.length < rounds + 1) path.push(currentBankroll);
    }

    terminalWealth[player] = currentBankroll;
    roundsPlayedTotal += roundsPlayed;
    runResults.push({
      strategy,
      terminationReason,
      finalBankroll: currentBankroll,
      trialsPlayed: roundsPlayed,
    });
    if (terminationReason === 'bankrupt') {
      ruinedPlayers += 1;
    } else {
      survivorWealth.push(currentBankroll);
    }
    if (currentBankroll > bankroll) profitablePlayers += 1;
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
        : (convergence[round - 1] ?? 0);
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

  const terminalWealthBins: HistogramBin[] = buildTerminalWealthBins(
    survivorWealth,
    HISTOGRAM_BINS,
  );

  return {
    variantId: variant.id,
    params,
    theoretical,
    runResults,
    summary: buildSummary(
      terminalWealth,
      roundsPlayedTotal,
      ruinedPlayers,
      profitablePlayers,
      totalStaked,
      totalNet,
      bankroll,
      players,
    ),
    terminalRuinCount: ruinedPlayers,
    terminalWealthBins,
    theoreticalPath,
    theoreticalExpectedStaked,
    convergence,
    ruinCurve,
    percentiles: buildPercentiles(sampledWealths, rounds),
    samplePaths,
    durationMs: finishedAt - startedAt,
  };
}
