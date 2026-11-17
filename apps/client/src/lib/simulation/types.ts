export type StrategyId = 'flat' | 'martingale' | 'dalembert' | 'fibonacci';

export interface Outcome {
  /** Total return per 1 unit staked: 0 = loss, 1 = push, 2 = even-money win. */
  payout: number;
  probability: number;
  label: string;
}

export interface GameVariant {
  id: string;
  label: string;
  ruleSet: string;
  /** Percentage, e.g. 99.54. */
  rtpPercent: number;
  /** Percentage, e.g. 0.46. */
  houseEdgePercent: number;
  /** Percentage of rounds that return more than the stake. */
  hitFrequencyPercent: number;
  outcomes: Outcome[];
}

export interface SimulationParams {
  variantId: string;
  bankroll: number;
  baseWager: number;
  rounds: number;
  players: number;
  strategy: StrategyId;
  seed: number;
}

export interface SimulationRequest {
  variant: GameVariant;
  params: SimulationParams;
}

export interface HistogramBin {
  start: number;
  end: number;
  count: number;
}

export interface SimulationTheoretical {
  /** Fraction, e.g. 0.9954. */
  rtpFraction: number;
  houseEdgeFraction: number;
  hitFrequencyFraction: number;
  /** Expected net return per 1 unit staked, e.g. -0.0046. */
  netPerUnit: number;
  variance: number;
}

export interface SimulationSummary {
  meanFinal: number;
  medianFinal: number;
  p10Final: number;
  p90Final: number;
  ruinProbability: number;
  meanRoundsPlayed: number;
  /** Fraction, e.g. 0.994. */
  empiricalRtpFraction: number;
  /** Net return per 1 unit staked, e.g. -0.006. */
  meanNetPerUnit: number;
  totalStaked: number;
}

export interface SimulationResult {
  variantId: string;
  params: SimulationParams;
  theoretical: SimulationTheoretical;
  summary: SimulationSummary;
  terminalHistogram: HistogramBin[];
  convergence: number[];
  ruinCurve: number[];
  percentiles: {
    rounds: number[];
    p10: number[];
    p50: number[];
    p90: number[];
  };
  samplePaths: Array<{ index: number; wealth: number[] }>;
  durationMs: number;
}

export type WorkerRequest = {
  type: 'run';
  request: SimulationRequest;
};

export type WorkerResponse =
  | { type: 'progress'; completed: number; total: number }
  | { type: 'result'; result: SimulationResult }
  | { type: 'error'; message: string };
