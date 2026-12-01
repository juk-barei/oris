import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Badge, Stat, buttonVariants } from '@/components/atom';
import { SiteFooter, SiteHeader } from '@/components/molecules/common';
import { VolatilityBadge } from '@/components/molecules/game';
import { GameSimulator } from '@/components/organisms/simulation';
import { formatCount, formatPercentValue } from '@/lib/format';
import type { Game } from '@/lib/games';
import type { SimulationSearch } from '@/lib/simulation/search';
import type { SimulationParams } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import { useLanguage } from '@/i18n';

export interface GameDetailPageProps {
  game: Game;
  simulationSearch?: SimulationSearch;
  onSimulationConfigChange?: (
    values: SimulationParams,
    comparing: boolean,
  ) => void;
}

export function GameDetailPage({
  game,
  simulationSearch,
  onSimulationConfigChange,
}: GameDetailPageProps) {
  const { dict, language } = useLanguage();
  const category =
    game.category === 'Table'
      ? dict.category.table
      : game.category === 'Slot'
        ? dict.category.slots
        : dict.category.videoPoker;
  const metrics = [
    {
      label: dict.metrics.rtp,
      value: formatPercentValue(game.rtpPercent, 2, language),
    },
    {
      label: dict.metrics.houseEdge,
      value: formatPercentValue(game.houseEdgePercent, 2, language),
    },
    {
      label: dict.metrics.hitFrequency,
      value: formatPercentValue(game.hitFrequencyPercent, 2, language),
    },
    {
      label: dict.metrics.roundsAnalyzed,
      value: formatCount(game.rounds, language),
    },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader active="games" />

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <Link
          to="/games"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          {dict.gameDetail.backToCatalog}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge className="font-semibold">{category}</Badge>
          <VolatilityBadge volatility={game.volatility} />
          <Badge variant="dashed">{dict.gameDetail.mockData}</Badge>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          {game.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          {game.description}
        </p>

        <section aria-label={dict.gameDetail.referenceFigures} className="mt-8">
          <h2 className={SECTION_LABEL_CLASS}>
            {dict.gameDetail.referenceFigures}
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
            {metrics.map((metric) => (
              <Stat
                key={metric.label}
                label={metric.label}
                value={metric.value}
                size="lg"
                className="bg-surface px-4 py-5"
              />
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="mathematical-analysis-heading"
          className="mt-10"
        >
          <div className="max-w-2xl">
            <h2
              id="mathematical-analysis-heading"
              className="text-xl font-bold tracking-tight"
            >
              {dict.gameDetail.mathematicalAnalysis}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {dict.gameDetail.mathematicalAnalysisDescription}
            </p>
          </div>

          {game.simulation ? (
            <GameSimulator
              key={game.slug}
              game={game}
              initialSearch={simulationSearch}
              onConfigChange={onSimulationConfigChange}
            />
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
              <aside className="h-fit rounded-sm border border-line bg-surface p-5">
                <h2 className={SECTION_LABEL_CLASS}>
                  {dict.gameDetail.configuration}
                </h2>

                <section className="mt-4">
                  <h2 className="text-base font-bold tracking-tight">
                    {dict.gameDetail.ruleSet}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {game.ruleSet}
                  </p>
                </section>

                <section className="mt-6 border-t border-line pt-4">
                  <h2 className="text-base font-bold tracking-tight">
                    {dict.gameDetail.sources}
                  </h2>
                  <ul className="mt-2 space-y-2 text-xs text-ink-muted">
                    {game.sources.map((source) => (
                      <li key={source} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1 h-1.5 w-1.5 shrink-0 bg-action"
                        />
                        {source}
                      </li>
                    ))}
                  </ul>
                </section>

                <p className="mt-6 rounded-sm border border-line-strong bg-subtle px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
                  {dict.gameDetail.simulationNotImplemented}
                </p>
              </aside>

              <section aria-label={dict.gameDetail.catalogActions}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/games"
                    className={buttonVariants({
                      className: 'px-4 text-xs font-semibold',
                    })}
                  >
                    {dict.gameDetail.browseAllGames}
                  </Link>
                  <Link
                    to="/games"
                    className={buttonVariants({
                      variant: 'outline',
                      className: 'px-4 text-xs font-semibold',
                    })}
                  >
                    {dict.gameDetail.backToCatalog}
                  </Link>
                </div>
              </section>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default GameDetailPage;
