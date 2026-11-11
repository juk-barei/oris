import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Badge, Stat, buttonVariants } from '@/components/atom';
import { SiteFooter, SiteHeader } from '@/components/molecules/common';
import { VolatilityBadge } from '@/components/molecules/game';
import { formatCount, formatPercent, type Game } from '@/lib/games';

export interface GameDetailPageProps {
  game: Game;
}

export function GameDetailPage({ game }: GameDetailPageProps) {
  const metrics = [
    { label: 'RTP', value: formatPercent(game.rtp) },
    { label: 'House edge', value: formatPercent(game.houseEdge) },
    { label: 'Hit frequency', value: formatPercent(game.hitFrequency) },
    { label: 'Rounds analyzed', value: formatCount(game.rounds) },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <SiteHeader active="games" />

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <Link
          to="/games"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Back to catalog
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge className="font-semibold uppercase tracking-wide">
            {game.category}
          </Badge>
          <VolatilityBadge volatility={game.volatility} />
          <Badge
            variant="dashed"
            className="font-semibold uppercase tracking-wide"
          >
            Mock data
          </Badge>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          {game.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
          {game.description}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="h-fit rounded-sm border border-gray-200 bg-white p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Configuration
            </h2>

            <section className="mt-4">
              <h2 className="text-sm font-bold tracking-tight">Rule set</h2>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                {game.ruleSet}
              </p>
            </section>

            <section className="mt-6 border-t border-gray-200 pt-4">
              <h2 className="text-sm font-bold tracking-tight">Sources</h2>
              <ul className="mt-2 space-y-2 text-xs text-gray-600">
                {game.sources.map((source) => (
                  <li key={source} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1 h-1.5 w-1.5 shrink-0 bg-primary"
                    />
                    {source}
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-6 rounded-sm border border-gray-300 bg-gray-50 px-3 py-2 text-[11px] leading-relaxed text-gray-500">
              Estimates are sample-size aware. This preview uses placeholder
              figures until the data pipeline is connected.
            </p>
          </aside>

          <section aria-label="Output summary">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Output summary
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-gray-200 bg-gray-200 md:grid-cols-4">
              {metrics.map((metric) => (
                <Stat
                  key={metric.label}
                  label={metric.label}
                  value={metric.value}
                  size="lg"
                  className="bg-white px-4 py-5"
                />
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/games"
                className={buttonVariants({
                  className: 'px-4 text-xs font-semibold',
                })}
              >
                Browse all games
              </Link>
              <Link
                to="/games"
                className={buttonVariants({
                  variant: 'outline',
                  className: 'px-4 text-xs font-semibold',
                })}
              >
                Back to catalog
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default GameDetailPage;
