import { useCallback, useEffect, useRef, useState } from 'react';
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

const initialState: SimulationState = {
  status: 'idle',
  progress: 0,
  result: null,
  error: null,
};

export function useSimulation() {
  const [state, setState] = useState<SimulationState>(initialState);
  const workerRef = useRef<Worker | null>(null);

  const stopWorker = useCallback(() => {
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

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
              error instanceof Error
                ? error.message
                : 'The simulation failed.',
          });
        }
        return;
      }

      const worker = new Worker(
        new URL('../workers/simulation.worker.ts', import.meta.url),
        { type: 'module' },
      );
      workerRef.current = worker;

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
          setState({
            status: 'success',
            progress: 1,
            result: message.result,
            error: null,
          });
          stopWorker();
          return;
        }
        setState({
          status: 'error',
          progress: 0,
          result: null,
          error: message.message,
        });
        stopWorker();
      };

      worker.onerror = (event) => {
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
    [stopWorker],
  );

  useEffect(
    () => () => {
      workerRef.current?.terminate();
    },
    [],
  );

  return { ...state, run, cancel };
}
