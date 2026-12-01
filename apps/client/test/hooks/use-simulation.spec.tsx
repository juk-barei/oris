import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { blackjackVariants } from '@/lib/simulation/blackjack';
import { runSimulation } from '@/lib/simulation/engine';
import { SIMULATION_TIMEOUT_MS, useSimulation } from '@/hooks/use-simulation';
import { toast } from 'sonner';
import { en } from '@/i18n';
import type { SimulationRequest } from '@/lib/simulation/types';

vi.mock('sonner', () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}));

const baseRequest = (): SimulationRequest => ({
  variant: blackjackVariants[0],
  params: {
    variantId: blackjackVariants[0].id,
    bankroll: 1_000,
    baseWager: 10,
    rounds: 100,
    players: 200,
    strategy: 'FLAT',
    seed: 42,
  },
});

type MockWorker = {
  postMessage: ReturnType<typeof vi.fn>;
  terminate: ReturnType<typeof vi.fn>;
  onmessage: (event: any) => void;
  onerror: (event: any) => void;
};

let workerInstance: MockWorker | null = null;
let workerInstances: MockWorker[] = [];

class WorkerMock {
  constructor() {
    workerInstance = {
      postMessage: vi.fn(),
      terminate: vi.fn(),
      onmessage: () => {},
      onerror: () => {},
    };
    workerInstances.push(workerInstance);
    return workerInstance;
  }
}

beforeEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  workerInstance = null;
  workerInstances = [];
  vi.mocked(toast.error).mockClear();
});

describe('useSimulation', () => {
  it('runs successfully via the Web Worker', () => {
    vi.stubGlobal('Worker', WorkerMock);
    const realResult = runSimulation(baseRequest());
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });

    expect(result.current.status).toBe('running');
    expect(result.current.progress).toBe(0);

    act(() => {
      workerInstance!.onmessage({
        data: { type: 'progress', completed: 100, total: 200 },
      });
    });
    expect(result.current.progress).toBe(0.5);

    act(() => {
      workerInstance!.onmessage({
        data: { type: 'result', result: realResult },
      });
    });

    expect(result.current.status).toBe('success');
    expect(result.current.result).toBe(realResult);
    expect(result.current.progress).toBe(1);
    expect(result.current.error).toBeNull();
    expect(workerInstance!.terminate).toHaveBeenCalled();
    expect(vi.mocked(toast.error)).not.toHaveBeenCalled();
  });

  it('handles a worker error message', () => {
    vi.stubGlobal('Worker', WorkerMock);
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });

    act(() => {
      workerInstance!.onmessage({
        data: { type: 'error', message: 'worker-side failure' },
      });
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).toBe('worker-side failure');
    expect(vi.mocked(toast.error)).toHaveBeenCalledWith(
      en.simulation.failedToast,
    );
  });

  it('handles a worker crash', () => {
    vi.stubGlobal('Worker', WorkerMock);
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });

    act(() => {
      workerInstance!.onerror({});
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).toContain('crashed');
    expect(vi.mocked(toast.error)).toHaveBeenCalled();
  });

  it('clears progress and error on cancel', () => {
    vi.stubGlobal('Worker', WorkerMock);
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });
    expect(result.current.status).toBe('running');

    act(() => {
      result.current.cancel();
    });

    expect(result.current.status).toBe('idle');
    expect(result.current.progress).toBe(0);
    expect(result.current.result).toBeNull();
    expect(result.current.error).toBeNull();
    expect(workerInstance!.terminate).toHaveBeenCalled();
  });

  it('times out a long-running worker', () => {
    vi.stubGlobal('Worker', WorkerMock);
    vi.useFakeTimers();
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });
    expect(result.current.status).toBe('running');

    act(() => {
      vi.advanceTimersByTime(SIMULATION_TIMEOUT_MS);
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).toContain('timed out');
    expect(vi.mocked(toast.error)).toHaveBeenCalledWith(
      en.simulation.failedToast,
    );

    vi.useRealTimers();
  });

  it('does not time out when the worker completes first', () => {
    vi.stubGlobal('Worker', WorkerMock);
    vi.useFakeTimers();
    const realResult = runSimulation(baseRequest());
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });

    act(() => {
      workerInstance!.onmessage({
        data: { type: 'result', result: realResult },
      });
    });

    expect(result.current.status).toBe('success');

    act(() => {
      vi.advanceTimersByTime(SIMULATION_TIMEOUT_MS);
    });

    expect(result.current.status).toBe('success');

    vi.useRealTimers();
  });

  it('falls back to the main thread when Worker is unavailable', () => {
    vi.stubGlobal('Worker', undefined);
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(baseRequest());
    });

    expect(result.current.status).toBe('success');
    expect(result.current.result).toBeDefined();
    expect(result.current.error).toBeNull();
  });

  it('reports a main-thread simulation error', () => {
    vi.stubGlobal('Worker', undefined);
    const badRequest = baseRequest();
    badRequest.params.baseWager = 2000;
    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(badRequest);
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).not.toBeNull();
    expect(vi.mocked(toast.error)).toHaveBeenCalled();
  });

  it('preserves comparison variant order and monotonic progress across workers', () => {
    vi.stubGlobal('Worker', WorkerMock);
    const primaryReq = baseRequest();
    const secondReq: SimulationRequest = {
      variant: blackjackVariants[1],
      params: { ...primaryReq.params, variantId: blackjackVariants[1].id },
    };
    const thirdReq: SimulationRequest = {
      variant: blackjackVariants[2],
      params: { ...primaryReq.params, variantId: blackjackVariants[2].id },
    };

    const primaryRes = runSimulation(primaryReq);
    const secondRes = runSimulation(secondReq);
    const thirdRes = runSimulation(thirdReq);

    const { result } = renderHook(() => useSimulation());

    act(() => {
      result.current.run(primaryReq, [secondReq, thirdReq]);
    });

    expect(workerInstances).toHaveLength(3);

    // Finish third worker first — progress should advance to 1/3 and stay monotonic
    act(() => {
      workerInstances[2].onmessage({
        data: { type: 'result', result: thirdRes },
      });
    });
    expect(result.current.status).toBe('running');
    expect(result.current.progress).toBeCloseTo(1 / 3);

    // Partial progress on primary worker should add on top of completed worker
    act(() => {
      workerInstances[0].onmessage({
        data: { type: 'progress', completed: 100, total: 200 },
      });
    });
    expect(result.current.progress).toBeCloseTo(1.5 / 3);

    act(() => {
      workerInstances[0].onmessage({
        data: { type: 'result', result: primaryRes },
      });
    });
    expect(result.current.progress).toBeCloseTo(2 / 3);

    act(() => {
      workerInstances[1].onmessage({
        data: { type: 'result', result: secondRes },
      });
    });

    expect(result.current.status).toBe('success');
    expect(result.current.progress).toBe(1);
    expect(result.current.result?.params.variantId).toBe(primaryReq.variant.id);
    expect(
      result.current.comparisons.map((entry) => entry.params.variantId),
    ).toEqual([secondReq.variant.id, thirdReq.variant.id]);
  });
});
