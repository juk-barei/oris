import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Badge, Stat } from '@/components/atom';
import { VolatilityBadge } from '@/components/molecules/game/volatility-badge';
import { formatCount, formatPercent, type Game } from '@/lib/games';

export interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link
      to="/games/$gameSlug"
      params={{ gameSlug: game.slug }}
      data-slot="game-card"
      className="group flex h-full flex-col rounded-sm border border-gray-200 bg-white p-5 text-gray-900 hover:border-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge className="font-semibold uppercase tracking-wide">
          {game.category}
        </Badge>
        <VolatilityBadge volatility={game.volatility} />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-bold tracking-tight text-gray-900">
          {game.name}
        </h3>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-gray-400"
        />
      </div>

      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-600">
        {game.description}
      </p>

      <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-gray-200 pt-4">
        <Stat label="RTP" value={formatPercent(game.rtp)} />
        <Stat label="House edge" value={formatPercent(game.houseEdge)} />
        <Stat label="Rounds" value={formatCount(game.rounds)} />
      </dl>
    </Link>
  );
}

export default GameCard;
