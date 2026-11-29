import { createFileRoute } from '@tanstack/react-router';
import {
  GameDetailError,
  GameDetailInvalid,
  GameDetailLoading,
  GameDetailNotFound,
  GameDetailPage,
  GameDetailUnavailable,
} from '@/components/organisms/catalog';
import { useGameAnalysis } from '@/hooks/use-game-analysis';
import {
  normalizeSimulationSearch,
  replaceSimulationSearch,
} from '@/lib/simulation/search';
import type { SimulationParams } from '@/lib/simulation/types';

function GameDetailRoute() {
  const { gameSlug } = Route.useParams();
  const search = Route.useSearch();
  const analysis = useGameAnalysis(gameSlug);

  const handleSimulationConfigChange = (
    values: SimulationParams,
    comparing: boolean,
  ) => {
    replaceSimulationSearch(values, comparing);
  };

  switch (analysis.status) {
    case 'loading':
      return <GameDetailLoading />;
    case 'not-found':
      return <GameDetailNotFound slug={gameSlug} />;
    case 'unavailable':
      return (
        <GameDetailUnavailable
          message={analysis.message}
          onRetry={analysis.retry}
        />
      );
    case 'invalid':
      return <GameDetailInvalid onRetry={analysis.retry} />;
    case 'ready':
      return (
        <GameDetailPage
          game={analysis.game}
          simulationSearch={search}
          onSimulationConfigChange={handleSimulationConfigChange}
        />
      );
  }
}

export const Route = createFileRoute('/games/$gameSlug')({
  validateSearch: (search: Record<string, unknown>) =>
    normalizeSimulationSearch(search),
  component: GameDetailRoute,
  errorComponent: GameDetailError,
});
