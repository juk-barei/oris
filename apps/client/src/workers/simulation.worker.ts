import { runSimulationComparison } from '../lib/simulation/comparison';
import type { WorkerRequest, WorkerResponse } from '../lib/simulation/types';

// SAFETY: this module is only loaded as a dedicated worker, so `self` exposes
// the worker message API rather than the DOM Window API typed by tsconfig.
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (message: WorkerResponse) => void;
};

scope.onmessage = (event) => {
  if (event.data?.type !== 'run') return;

  try {
    const result = runSimulationComparison(
      event.data.request,
      (completed, total) => {
        scope.postMessage({ type: 'progress', completed, total });
      },
    );
    scope.postMessage({ type: 'result', result });
  } catch (error) {
    scope.postMessage({
      type: 'error',
      message:
        error instanceof Error ? error.message : 'The simulation failed.',
    });
  }
};
