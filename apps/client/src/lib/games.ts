import { games } from './game-data';
import type { Game, GameCategory, VolatilityTier } from '@/types/game';

export { games };
export { mockGames, initialSupportedGames } from '@/data/mock-games';
export {
  mockOddsAnalysis,
  getMockOddsAnalysis,
  europeanRouletteOddsAnalysis,
  americanRouletteOddsAnalysis,
  blackjackOddsAnalysis,
  baccaratOddsAnalysis,
  crapsOddsAnalysis,
} from '@/data/mock-odds-analysis';
export type {
  AssetPaths,
  BetOddsAnalysis,
  BetTypeAnalysis,
  FallacyNote,
  Game,
  GameCategory,
  GameOddsAnalysis,
  GameVolatility,
  HouseEdgeRange,
  RuleVariantBadge,
  VolatilityTier,
} from '@/types/game';

export const GAME_CATEGORIES = [
  'Table',
  'Video poker',
  'Slot',
] as const satisfies readonly GameCategory[];

export const GAME_VOLATILITIES = [
  'Low',
  'Medium',
  'High',
] as const satisfies readonly VolatilityTier[];

export type CategoryFilter = GameCategory | 'All';
export type VolatilityFilter = VolatilityTier | 'All';

export interface GameFilters {
  query?: string;
  category?: CategoryFilter;
  volatility?: VolatilityFilter;
}

const categoryOrder: CategoryFilter[] = ['All', ...GAME_CATEGORIES];
const volatilityOrder: VolatilityFilter[] = ['All', ...GAME_VOLATILITIES];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug || game.id === slug);
}

export function filterGames(list: Game[], filters: GameFilters = {}): Game[] {
  const query = filters.query?.trim().toLowerCase() ?? '';
  const category = filters.category ?? 'All';
  const volatility = filters.volatility ?? 'All';

  return list.filter((game) => {
    const matchesQuery =
      query.length === 0 ||
      game.name.toLowerCase().includes(query) ||
      game.title.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query);
    const matchesCategory = category === 'All' || game.category === category;
    const matchesVolatility =
      volatility === 'All' || game.volatility === volatility;

    return matchesQuery && matchesCategory && matchesVolatility;
  });
}

export function getCategoryOptions(list: Game[] = games): Array<{
  value: CategoryFilter;
  label: string;
  count: number;
}> {
  return categoryOrder.map((category) => ({
    value: category,
    label: category === 'All' ? 'All games' : category,
    count:
      category === 'All'
        ? list.length
        : list.filter((game) => game.category === category).length,
  }));
}

export function getVolatilityOptions(): Array<{
  value: VolatilityFilter;
  label: string;
}> {
  return volatilityOrder.map((volatility) => ({
    value: volatility,
    label: volatility === 'All' ? 'All volatilities' : volatility,
  }));
}

export function formatPercentValue(value: number, digits = 2): string {
  return `${value.toFixed(digits)}%`;
}

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}
