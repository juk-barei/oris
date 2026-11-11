import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge, Button } from '@/components/atom';
import { EmptyState, SiteFooter, SiteHeader } from '@/components/molecules/common';
import {
  FilterPillGroup,
  FilterSelectField,
  FilterSummaryBanner,
  SearchBarWithClear,
} from '@/components/molecules/filter';
import { GameCard } from '@/components/molecules/game';
import {
  filterGames,
  games,
  getCategoryOptions,
  getVolatilityOptions,
  type CategoryFilter,
  type VolatilityFilter,
} from '@/lib/games';

export function CatalogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [volatility, setVolatility] = useState<VolatilityFilter>('All');

  const filteredGames = useMemo(
    () => filterGames(games, { query, category, volatility }),
    [query, category, volatility],
  );

  const categoryOptions = useMemo(() => getCategoryOptions(games), []);
  const volatilityOptions = useMemo(() => getVolatilityOptions(), []);
  const hasActiveFilters =
    query.trim().length > 0 || category !== 'All' || volatility !== 'All';

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setVolatility('All');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <SiteHeader active="games" />

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge
              variant="dashed"
              className="font-semibold uppercase tracking-wide"
            >
              Catalog · mock data
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Game catalog
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
              Search the tracked titles and narrow the grid by category or
              volatility. Every card opens a deep dive with the underlying
              figures and rule set.
            </p>
          </div>
          <Badge
            variant="outline"
            className="font-semibold uppercase tracking-wide"
          >
            {games.length} tracked games
          </Badge>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside
            aria-label="Catalog filters"
            className="h-fit rounded-sm border border-gray-200 bg-white p-4 lg:sticky lg:top-20"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Configuration
            </h2>

            <div className="mt-4 space-y-5">
              <div>
                <label
                  htmlFor="catalog-search"
                  className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gray-500"
                >
                  Search
                </label>
                <SearchBarWithClear
                  id="catalog-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="Search games..."
                  wrapperClassName="max-w-none"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  Category
                </span>
                <FilterPillGroup
                  options={categoryOptions}
                  value={category}
                  onChange={(value) => setCategory(value as CategoryFilter)}
                  activeVariant="teal"
                  wrap
                  scrollable={false}
                />
              </div>

              <FilterSelectField
                label="Volatility"
                value={volatility}
                onChange={(value) => setVolatility(value as VolatilityFilter)}
                options={volatilityOptions}
                orientation="vertical"
                wrapperClassName="w-full"
                selectClassName="w-full"
              />

              <FilterSummaryBanner
                filteredCount={filteredGames.length}
                totalCount={games.length}
                hasActiveFilters={hasActiveFilters}
                onClearAll={clearAll}
                entityName="games"
              />
            </div>
          </aside>

          <section aria-label="Game results">
            {filteredGames.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredGames.map((game) => (
                  <GameCard key={game.slug} game={game} />
                ))}
              </div>
            ) : (
              <EmptyState
                role="status"
                icon={<Search aria-hidden="true" className="h-5 w-5" />}
                title="No games match those filters"
                description="Try a different game name, category, or volatility band. Every game in the catalog is still available once the filters are cleared."
                action={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={clearAll}
                    className="text-xs font-semibold"
                  >
                    Clear search and filters
                  </Button>
                }
              />
            )}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default CatalogPage;
