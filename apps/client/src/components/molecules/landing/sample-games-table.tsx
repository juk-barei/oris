import { Link } from '@tanstack/react-router';
import { buttonVariants } from '@/components/atom';
import { VolatilityBadge } from '@/components/molecules/game';
import { useLanguage } from '@/i18n';
import { formatCount, formatPercentValue } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Game } from '@/types/game';

export interface SampleGamesTableProps {
  games: readonly Game[];
  className?: string;
}

export function SampleGamesTable({ games, className }: SampleGamesTableProps) {
  const { dict, language } = useLanguage();
  const text = dict.landingSampleGames;
  const { columns } = text;

  return (
    <section
      id="games"
      aria-labelledby="sample-games-heading"
      className={cn('mx-auto max-w-6xl px-5 py-14', className)}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="sample-games-heading"
            className="text-2xl font-bold tracking-tight"
          >
            {text.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-muted">
            {text.description}
          </p>
        </div>

        <Link
          to="/games"
          className={buttonVariants({
            variant: 'outline',
            size: 'sm',
            className: 'text-xs',
          })}
        >
          {text.exploreAll}
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-sm border border-line">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">{text.caption}</caption>
          <thead className="bg-subtle text-[11px] font-semibold text-ink-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                {columns.game}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {columns.category}
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                {columns.rtp}
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                {columns.houseEdge}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {columns.volatility}
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                {columns.roundsAnalyzed}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-xs">
            {games.map((game) => (
              <tr key={game.slug} className="hover:bg-subtle">
                <th scope="row" className="px-4 py-3 font-medium text-ink">
                  <Link
                    to="/games/$gameSlug"
                    params={{ gameSlug: game.slug }}
                    className="hover:text-action hover:underline"
                  >
                    {game.name}
                  </Link>
                </th>
                <td className="px-4 py-3 text-ink-muted">
                  {game.category === 'Table'
                    ? dict.category.table
                    : game.category === 'Slot'
                      ? dict.category.slots
                      : dict.category.videoPoker}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                  {formatPercentValue(game.rtpPercent, 2, language)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                  {formatPercentValue(game.houseEdgePercent, 2, language)}
                </td>
                <td className="px-4 py-3">
                  <VolatilityBadge
                    volatility={game.volatility}
                    showLabel={false}
                  />
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink-muted">
                  {formatCount(game.rounds, language)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default SampleGamesTable;
