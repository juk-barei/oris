import { createFileRoute, Link } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { buttonVariants } from '@/components/atom';
import { EmptyState } from '@/components/molecules/common';
import { GameDetailPage } from '@/components/organisms/catalog';
import { getGameBySlug } from '@/lib/games';

function GameNotFound({ slug }: { slug: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-5 text-gray-900">
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={<Search aria-hidden="true" className="h-5 w-5" />}
        title="Game not found"
        description={`No catalog entry exists for “${slug}”. It may have been renamed or removed from the mock data set.`}
        action={
          <Link
            to="/games"
            className={buttonVariants({
              className: 'px-4 text-xs font-semibold',
            })}
          >
            Back to catalog
          </Link>
        }
      />
    </div>
  );
}

function GameDetailRoute() {
  const { gameSlug } = Route.useParams();
  const game = getGameBySlug(gameSlug);

  if (!game) {
    return <GameNotFound slug={gameSlug} />;
  }

  return <GameDetailPage game={game} />;
}

export const Route = createFileRoute('/games/$gameSlug')({
  component: GameDetailRoute,
});
