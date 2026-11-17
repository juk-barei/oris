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

export function useGameAnalysis(slug: string): GameAnalysisState {
  const query = useQuery({
    queryKey: ['game-analysis', slug],
    queryFn: () => gameAnalysisClient.get(slug),
  });

  const retry = () => {
    void query.refetch();
  };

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
