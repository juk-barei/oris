import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Badge, Stat } from '@/components/atom';
import { VolatilityBadge } from '@/components/molecules/game/volatility-badge';
import { formatCount, formatPercentValue } from '@/lib/format';
import type { Game } from '@/lib/games';
import { useLanguage } from '@/i18n';

export interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const { dict, language } = useLanguage();
  const category =
    game.category === 'Table'
      ? dict.category.table
      : game.category === 'Slot'
        ? dict.category.slots
        : dict.category.videoPoker;

  return (
    <Link
      to="/games/$gameSlug"
      params={{ gameSlug: game.slug }}
      data-slot="game-card"
      className="group flex h-full flex-col rounded-sm border border-line bg-surface p-5 text-ink hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge className="font-semibold">{category}</Badge>
        <VolatilityBadge volatility={game.volatility} />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-bold tracking-tight text-ink">
          {game.name}
        </h3>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle"
        />
      </div>

      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-muted">
        {game.description}
      </p>

      <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-4">
        <Stat
          label={dict.metrics.rtp}
          value={formatPercentValue(game.rtpPercent, 2, language)}
        />
        <Stat
          label={dict.metrics.houseEdge}
          value={formatPercentValue(game.houseEdgePercent, 2, language)}
        />
        <Stat
          label={dict.metrics.rounds}
          value={formatCount(game.rounds, language)}
        />
      </dl>
    </Link>
  );
}

export default GameCard;
