import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { runSimulationComparison } from '@/lib/simulation/comparison';
import type {
  SimulationRequest,
  SimulationResult,
  WorkerRequest,
  WorkerResponse,
} from '@/lib/simulation/types';

export type SimulationStatus = 'idle' | 'running' | 'success' | 'error';

export interface SimulationState {
  status: SimulationStatus;
  progress: number;
  result: SimulationResult | null;
  comparisons: SimulationResult[];
  error: string | null;
}

export const SIMULATION_TIMEOUT_MS = 60_000;

const initialState: SimulationState = {
  status: 'idle',
  progress: 0,
  result: null,
  comparisons: [],
  error: null,
};

export function useSimulation() {
  const [state, setState] = useState<SimulationState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const workerRefs = useRef<Set<Worker>>(new Set());
  const workerProgress = useRef<Map<Worker, number>>(new Map());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimeoutRef = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopAllWorkers = useCallback(() => {
    workerRefs.current.forEach((worker) => worker.terminate());
    workerRefs.current.clear();
    workerProgress.current.clear();
    clearTimeoutRef();
  }, [clearTimeoutRef]);

  const cancel = useCallback(() => {
    stopAllWorkers();
    setState(initialState);
  }, [stopAllWorkers]);

  const setAggregateProgress = useCallback(() => {
    const values = Array.from(workerProgress.current.values());
    const aggregate =
      values.length > 0
        ? values.reduce((sum, value) => sum + value, 0) / values.length
        : 0;
    setState((previous) =>
      previous.status === 'running'
        ? { ...previous, progress: aggregate }
        : previous,
    );
  }, []);

  const run = useCallback(
    (
      request: SimulationRequest,
      comparisonRequests: SimulationRequest[] = [],
    ) => {
      stopAllWorkers();
      workerProgress.current.clear();
      setState({
        status: 'running',
        progress: 0,
        result: null,
        comparisons: [],
        error: null,
      });

      const allRequests = [
        { request, isPrimary: true },
        ...comparisonRequests.map((req) => ({
          request: req,
          isPrimary: false,
        })),
      ];
      let completedCount = 0;
      const results: Array<{ result: SimulationResult; isPrimary: boolean }> =
        [];

      const batchTimeout = setTimeout(() => {
        if (stateRef.current.status === 'running') {
          stopAllWorkers();
          setState({
            status: 'error',
            progress: 0,
            result: null,
            comparisons: [],
            error: 'The simulation timed out. Try fewer players or rounds.',
          });
        }
      }, SIMULATION_TIMEOUT_MS);

      const finish = (result: SimulationResult, isPrimary: boolean): void => {
        completedCount += 1;
        results.push({ result, isPrimary });
        if (completedCount === allRequests.length) {
          clearTimeout(batchTimeout);
          const primary = results.find((entry) => entry.isPrimary);
          const comparisons = results
            .filter((entry) => !entry.isPrimary)
            .map((entry) => entry.result);
          setState({
            status: 'success',
            progress: 1,
            result: primary?.result ?? null,
            comparisons,
            error: null,
          });
        }
      };

      const fail = (message: string): void => {
        clearTimeout(batchTimeout);
        stopAllWorkers();
        setState({
          status: 'error',
          progress: 0,
          result: null,
          comparisons: [],
          error: message,
        });
      };

      allRequests.forEach(({ request: currentRequest, isPrimary }) => {
        if (typeof Worker === 'undefined') {
          try {
            const result = runSimulationComparison(currentRequest);
            finish(result, isPrimary);
          } catch (error) {
            fail(
              error instanceof Error ? error.message : 'The simulation failed.',
            );
          }
          return;
        }

        const worker = new Worker(
          new URL('../workers/simulation.worker.ts', import.meta.url),
          { type: 'module' },
        );
        workerRefs.current.add(worker);
        workerProgress.current.set(worker, 0);

        worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
          const message = event.data;
          if (message.type === 'progress') {
            workerProgress.current.set(
              worker,
              message.total > 0 ? message.completed / message.total : 0,
            );
            setAggregateProgress();
            return;
          }
          if (message.type === 'result') {
            worker.terminate();
            workerRefs.current.delete(worker);
            workerProgress.current.delete(worker);
            finish(message.result, isPrimary);
            return;
          }
          fail(message.message);
        };

        worker.onerror = () => {
          fail('The simulation worker crashed.');
        };

        worker.postMessage({
          type: 'run',
          request: currentRequest,
        } satisfies WorkerRequest);
      });
    },
    [stopAllWorkers, setAggregateProgress],
  );

  useEffect(
    () => () => {
      stopAllWorkers();
      clearTimeoutRef();
    },
    [stopAllWorkers, clearTimeoutRef],
  );

  useEffect(() => {
    if (state.status === 'error' && state.error) {
      toast.error(state.error);
    }
  }, [state.status, state.error]);

  return { ...state, run, cancel };
}
