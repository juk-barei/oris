import { runSimulation } from './engine';
import { summarizeStrategyRuns } from './strategy-stats';
import { validateSimulationParams } from './validation';
import {
  BETTING_STRATEGIES,
  type SimulationRequest,
  type SimulationResult,
} from './types';

/** Compare identical inputs and seeds; detailed charts follow the selection. */
export function runSimulationComparison(
  request: SimulationRequest,
  onProgress?: (completed: number, total: number) => void,
): SimulationResult {
  const firstError = Object.values(validateSimulationParams(request.params))[0];
  if (firstError) throw new Error(firstError);

  const total = request.params.players * BETTING_STRATEGIES.length;
  const runResults: SimulationResult['runResults'] = [];
  let selected: SimulationResult | undefined;
  let durationMs = 0;

  for (const [index, strategy] of BETTING_STRATEGIES.entries()) {
    const result = runSimulation(
      { ...request, params: { ...request.params, strategy } },
      (completed) => {
        onProgress?.(index * request.params.players + completed, total);
      },
    );
    runResults.push(...result.runResults);
    durationMs += result.durationMs;
    if (strategy === request.params.strategy) selected = result;
  }

  if (!selected) throw new Error('Choose a supported betting strategy.');

  return {
    ...selected,
    runResults,
    strategySummaries: summarizeStrategyRuns(runResults),
    durationMs,
  };
}
