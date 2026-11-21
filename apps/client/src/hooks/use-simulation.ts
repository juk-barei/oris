import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { runSimulation } from '@/lib/simulation/engine';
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
  error: string | null;
}

export const SIMULATION_TIMEOUT_MS = 60_000;

const initialState: SimulationState = {
  status: 'idle',
  progress: 0,
  result: null,
  error: null,
};

export function useSimulation() {
  const [state, setState] = useState<SimulationState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimeoutRef = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopWorker = useCallback(() => {
    workerRef.current?.terminate();
    workerRef.current = null;
    clearTimeoutRef();
  }, [clearTimeoutRef]);

  const cancel = useCallback(() => {
    stopWorker();
    setState(initialState);
  }, [stopWorker]);

  const run = useCallback(
    (request: SimulationRequest) => {
      stopWorker();
      setState({ status: 'running', progress: 0, result: null, error: null });

      if (typeof Worker === 'undefined') {
        try {
          const result = runSimulation(request, (completed, total) => {
            setState((previous) =>
              previous.status === 'running'
                ? {
                    ...previous,
                    progress: total > 0 ? completed / total : 0,
                  }
                : previous,
            );
          });
          setState({
            status: 'success',
            progress: 1,
            result,
            error: null,
          });
        } catch (error) {
          setState({
            status: 'error',
            progress: 0,
            result: null,
            error:
              error instanceof Error ? error.message : 'The simulation failed.',
          });
        }
        return;
      }

      const worker = new Worker(
        new URL('../workers/simulation.worker.ts', import.meta.url),
        { type: 'module' },
      );
      workerRef.current = worker;

      const handleTimeout = () => {
        if (stateRef.current.status === 'running') {
          setState({
            status: 'error',
            progress: 0,
            result: null,
            error:
              'The simulation timed out. Try fewer players or rounds.',
          });
          stopWorker();
        }
      };

      timeoutRef.current = setTimeout(
        handleTimeout,
        SIMULATION_TIMEOUT_MS,
      );

      worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
        const message = event.data;
        if (message.type === 'progress') {
          setState((previous) =>
            previous.status === 'running'
              ? {
                  ...previous,
                  progress:
                    message.total > 0 ? message.completed / message.total : 0,
                }
              : previous,
          );
          return;
        }
        if (message.type === 'result') {
          clearTimeoutRef();
          setState({
            status: 'success',
            progress: 1,
            result: message.result,
            error: null,
          });
          stopWorker();
          return;
        }
        clearTimeoutRef();
        setState({
          status: 'error',
          progress: 0,
          result: null,
          error: message.message,
        });
        stopWorker();
      };

      worker.onerror = (event) => {
        clearTimeoutRef();
        setState({
          status: 'error',
          progress: 0,
          result: null,
          error: event.message || 'The simulation worker crashed.',
        });
        stopWorker();
      };

      worker.postMessage({ type: 'run', request } satisfies WorkerRequest);
    },
    [stopWorker, clearTimeoutRef],
  );

  useEffect(
    () => () => {
      workerRef.current?.terminate();
      clearTimeoutRef();
    },
    [clearTimeoutRef],
  );

  useEffect(() => {
    if (state.status === 'error' && state.error) {
      toast.error(state.error);
    }
  }, [state.status, state.error]);

  return { ...state, run, cancel };
}
