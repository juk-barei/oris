export const BETTING_STRATEGIES = [
  'FLAT',
  'MARTINGALE',
  'REVERSE_MARTINGALE',
] as const;

export type StrategyId = (typeof BETTING_STRATEGIES)[number];

export interface BettingStrategyConfig {
  strategy: StrategyId;
  baseWager: number;
  tableMaxBet?: number;
}

export interface WagerState {
  currentWager: number;
  progressionStep: number;
}

export type TrialOutcome = 'win' | 'loss' | 'push';
export type TerminationReason = 'completed' | 'bankrupt' | 'capped';

export interface SimulationRunResult {
  strategy: StrategyId;
  terminationReason: TerminationReason;
  finalBankroll: number;
  trialsPlayed: number;
}

export interface StrategySummary {
  strategy: StrategyId;
  runs: number;
  bankruptCount: number;
  cappedCount: number;
  completedCount: number;
  /** Percentage of runs unable to fund the next wager; capped runs are separate. */
  ruinRate: number;
}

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

export interface SimulationParams extends BettingStrategyConfig {
  variantId: string;
  bankroll: number;
  rounds: number;
  players: number;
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
  /** True for the capped right-tail bin, which includes every value above it. */
  overflow: boolean;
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
  /** Fraction of players whose final bankroll exceeds the starting bankroll. */
  profitableProbability: number;
  /** Observed mean final bankroll minus the starting bankroll. */
  meanNetProfit: number;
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
  runResults: SimulationRunResult[];
  strategySummaries?: StrategySummary[];
  /** Players who could not fund the next scheduled wager. */
  terminalRuinCount: number;
  /** Final-bankroll bins for players who did not hit ruin. */
  terminalWealthBins: HistogramBin[];
  /** Expected bankroll at each round before any player is ruined. */
  theoreticalPath: number[];
  /** Expected total staked per player before any player is ruined. */
  theoreticalExpectedStaked: number;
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
