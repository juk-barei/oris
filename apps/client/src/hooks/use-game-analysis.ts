import { useQuery } from '@tanstack/react-query';
import {
  gameAnalysisClient,
  parseGameAnalysis,
  type GameAnalysisResponse,
} from '@/lib/game-analysis';
import type { Game } from '@/lib/games';

export type GameAnalysisState =
  | { status: 'loading' }
  | { status: 'not-found' }
  | { status: 'unavailable'; message: string; retry: () => void }
  | { status: 'invalid'; issues: string[]; retry: () => void }
  | { status: 'ready'; game: Game };

const UNAVAILABLE_MESSAGE =
  'No analysis is available for this game yet. It may still be processing, or the data service may be temporarily unavailable.';

export type GameAnalysisPreviewStatus =
  'loading' | 'unavailable' | 'invalid' | 'not-found';

const PREVIEW_STATUSES: readonly GameAnalysisPreviewStatus[] = [
  'loading',
  'unavailable',
  'invalid',
  'not-found',
];

function isPreviewStatus(
  value: string | null,
): value is GameAnalysisPreviewStatus {
  return value !== null && PREVIEW_STATUSES.some((status) => status === value);
}

/**
 * Development-only state preview. Open a game page with `?state=loading`,
 * `?state=unavailable`, `?state=invalid`, or `?state=not-found` to inspect the
 * fallback UI without a backend. Production builds ignore the parameter.
 */
export function getGameAnalysisPreviewStatus(): GameAnalysisPreviewStatus | null {
  if (import.meta.env.MODE === 'production' || typeof window === 'undefined') {
    return null;
  }

  const state = new URLSearchParams(window.location.search).get('state');

  return isPreviewStatus(state) ? state : null;
}

export function useGameAnalysis(slug: string): GameAnalysisState {
  const previewStatus = getGameAnalysisPreviewStatus();
  const query = useQuery({
    queryKey: ['game-analysis', slug],
    queryFn: () => gameAnalysisClient.get(slug),
    enabled: previewStatus === null,
  });

  const retry = () => {
    void query.refetch();
  };

  if (previewStatus === 'loading') {
    return { status: 'loading' };
  }

  if (previewStatus === 'not-found') {
    return { status: 'not-found' };
  }

  if (previewStatus === 'unavailable') {
    return {
      status: 'unavailable',
      message: UNAVAILABLE_MESSAGE,
      retry,
    };
  }

  if (previewStatus === 'invalid') {
    return {
      status: 'invalid',
      issues: ['Preview mode: forced invalid analysis.'],
      retry,
    };
  }

  if (query.isPending) {
    return { status: 'loading' };
  }

  if (query.isError) {
    return {
      status: 'unavailable',
      message: UNAVAILABLE_MESSAGE,
      retry,
    };
  }

  const response: GameAnalysisResponse | undefined = query.data;

  if (!response || response.status === 'unavailable') {
    return {
      status: 'unavailable',
      message: UNAVAILABLE_MESSAGE,
      retry,
    };
  }

  if (response.status === 'not-found') {
    return { status: 'not-found' };
  }

  const validation = parseGameAnalysis(response.data, slug);

  if (!validation.ok) {
    return {
      status: 'invalid',
      issues: validation.issues,
      retry,
    };
  }

  return { status: 'ready', game: validation.game };
}
