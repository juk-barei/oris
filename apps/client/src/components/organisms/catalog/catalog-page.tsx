import { useMemo, useState } from 'react';
import { interpolate, plural, useLanguage } from '@/i18n';
import { formatCount } from '@/lib/format';
import { Search } from 'lucide-react';
import { SECTION_LABEL_CLASS, FIELD_LABEL_CLASS } from '@/lib/utils';
import { Badge, Button } from '@/components/atom';
import {
  EmptyState,
  SiteFooter,
  SiteHeader,
} from '@/components/molecules/common';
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
  const { dict, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [volatility, setVolatility] = useState<VolatilityFilter>('All');

  const filteredGames = useMemo(
    () => filterGames(games, { query, category, volatility }),
    [query, category, volatility],
  );

  const categoryLabels = {
    Table: dict.category.table,
    Slot: dict.category.slots,
    'Video poker': dict.category.videoPoker,
  };
  const volatilityLabels = {
    Low: dict.volatility.low,
    Medium: dict.volatility.medium,
    High: dict.volatility.high,
  };
  const categoryOptions = getCategoryOptions(games).map((option) => ({
    ...option,
    label:
      option.value === 'All'
        ? dict.catalog.allGames
        : categoryLabels[option.value],
  }));
  const volatilityOptions = getVolatilityOptions().map((option) => ({
    ...option,
    label:
      option.value === 'All'
        ? dict.catalog.allVolatilities
        : volatilityLabels[option.value],
  }));
  const hasActiveFilters =
    query.trim().length > 0 || category !== 'All' || volatility !== 'All';

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setVolatility('All');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader active="games" />

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              {dict.catalog.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {dict.catalog.description}
            </p>
          </div>
          <Badge variant="outline" className="font-semibold">
            {interpolate(plural(games.length, dict.catalog.trackedGames), {
              count: formatCount(games.length, language),
            })}
          </Badge>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside
            aria-label={dict.catalog.configuration}
            className="h-fit rounded-sm border border-line bg-surface p-4 lg:sticky lg:top-20"
          >
            <h2 className={SECTION_LABEL_CLASS}>
              {dict.catalog.configuration}
            </h2>

            <div className="mt-4 space-y-5">
              <div>
                <label
                  htmlFor="catalog-search"
                  className={`mb-1.5 block ${FIELD_LABEL_CLASS}`}
                >
                  {dict.catalog.search}
                </label>
                <SearchBarWithClear
                  id="catalog-search"
                  value={query}
                  onChange={setQuery}
                  placeholder={dict.catalog.searchPlaceholder}
                  wrapperClassName="max-w-none"
                />
              </div>

              <div>
                <span className={`mb-1.5 block ${FIELD_LABEL_CLASS}`}>
                  {dict.catalog.category}
                </span>
                <FilterPillGroup
                  options={categoryOptions}
                  value={category}
                  onChange={(value) => setCategory(value as CategoryFilter)}
                  activeVariant="action"
                  wrap
                  scrollable={false}
                />
              </div>

              <FilterSelectField
                label={dict.catalog.volatility}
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
                entityName={dict.catalog.entityName}
              />
            </div>
          </aside>

          <section aria-label={dict.catalog.results}>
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
                title={dict.catalog.emptyTitle}
                description={dict.catalog.emptyDescription}
                action={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={clearAll}
                    className="text-xs font-semibold"
                  >
                    {dict.catalog.clearFilters}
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
