import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useLanguage } from '@/i18n';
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
  const { dict } = useLanguage();
  const [state, setState] = useState<SimulationState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const workerRefs = useRef<Set<Worker>>(new Set());
  const requestProgress = useRef<number[]>([]);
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
    requestProgress.current = [];
    clearTimeoutRef();
  }, [clearTimeoutRef]);

  const cancel = useCallback(() => {
    stopAllWorkers();
    setState(initialState);
  }, [stopAllWorkers]);

  const setAggregateProgress = useCallback(() => {
    const values = requestProgress.current;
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
      setState({
        status: 'running',
        progress: 0,
        result: null,
        comparisons: [],
        error: null,
      });

      const allRequests = [
        { request, isPrimary: true, comparisonIndex: -1 },
        ...comparisonRequests.map((req, index) => ({
          request: req,
          isPrimary: false,
          comparisonIndex: index,
        })),
      ];
      requestProgress.current = new Array<number>(allRequests.length).fill(0);

      let completedCount = 0;
      let primaryResult: SimulationResult | null = null;
      const orderedComparisons = new Array<SimulationResult | undefined>(
        comparisonRequests.length,
      );

      timeoutRef.current = setTimeout(() => {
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

      const finish = (
        result: SimulationResult,
        isPrimary: boolean,
        comparisonIndex: number,
        requestIndex: number,
      ): void => {
        completedCount += 1;
        requestProgress.current[requestIndex] = 1;
        if (isPrimary) {
          primaryResult = result;
        } else if (comparisonIndex >= 0) {
          orderedComparisons[comparisonIndex] = result;
        }

        if (completedCount === allRequests.length) {
          clearTimeoutRef();
          const comparisons = orderedComparisons.filter(
            (entry): entry is SimulationResult => entry !== undefined,
          );
          setState({
            status: 'success',
            progress: 1,
            result: primaryResult,
            comparisons,
            error: null,
          });
          return;
        }

        setAggregateProgress();
      };

      const fail = (message: string): void => {
        stopAllWorkers();
        setState({
          status: 'error',
          progress: 0,
          result: null,
          comparisons: [],
          error: message,
        });
      };

      allRequests.forEach(
        (
          { request: currentRequest, isPrimary, comparisonIndex },
          requestIndex,
        ) => {
          if (typeof Worker === 'undefined') {
            try {
              const result = runSimulationComparison(currentRequest);
              finish(result, isPrimary, comparisonIndex, requestIndex);
            } catch (error) {
              fail(
                error instanceof Error
                  ? error.message
                  : 'The simulation failed.',
              );
            }
            return;
          }

          const worker = new Worker(
            new URL('../workers/simulation.worker.ts', import.meta.url),
            { type: 'module' },
          );
          workerRefs.current.add(worker);

          worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
            const message = event.data;
            if (message.type === 'progress') {
              requestProgress.current[requestIndex] =
                message.total > 0 ? message.completed / message.total : 0;
              setAggregateProgress();
              return;
            }
            if (message.type === 'result') {
              worker.terminate();
              workerRefs.current.delete(worker);
              finish(message.result, isPrimary, comparisonIndex, requestIndex);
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
        },
      );
    },
    [stopAllWorkers, setAggregateProgress, clearTimeoutRef],
  );

  useEffect(
    () => () => {
      stopAllWorkers();
      clearTimeoutRef();
    },
    [stopAllWorkers, clearTimeoutRef],
  );

  useEffect(() => {
    if (state.status === 'error') {
      toast.error(dict.simulation.failedToast);
    }
  }, [dict.simulation.failedToast, state.status]);

  return { ...state, run, cancel };
}
