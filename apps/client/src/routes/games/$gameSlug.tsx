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

function GameDetailRoute() {
  const { gameSlug } = Route.useParams();
  const analysis = useGameAnalysis(gameSlug);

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
      return <GameDetailPage game={analysis.game} />;
  }
}

export const Route = createFileRoute('/games/$gameSlug')({
  component: GameDetailRoute,
  errorComponent: GameDetailError,
});
