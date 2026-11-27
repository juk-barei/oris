import { DEFAULT_SIMULATION_VALUES } from './defaults';
import { BETTING_STRATEGIES } from './types';
import type { SimulationParams, StrategyId } from './types';
import { validateSimulationFormValues } from './validation';

export interface SimulationSearch {
  variantId?: string;
  strategy?: StrategyId;
  bankroll?: number;
  baseWager?: number;
  rounds?: number;
  players?: number;
  seed?: number;
  tableMaxBet?: number;
  compare?: boolean;
}

function toFiniteNumber(value: unknown): number | undefined {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
}

function toInteger(value: unknown): number | undefined {
  const parsed = toFiniteNumber(value);
  return parsed !== undefined && Number.isInteger(parsed) ? parsed : undefined;
}

function toBoolean(value: unknown): boolean | undefined {
  if (typeof value === 'boolean') return value;
  if (value === 'true' || value === '1') return true;
  if (value === 'false' || value === '0') return false;
  return undefined;
}

function candidateFrom(search: SimulationSearch): SimulationParams {
  return {
    ...DEFAULT_SIMULATION_VALUES,
    ...search,
    variantId: search.variantId ?? '',
  };
}

/**
 * Normalizes untrusted URL search params. Invalid fields are dropped so the
 * form falls back to the default configuration instead of rendering a broken
 * state. Valid fields survive so a shared link reproduces the run.
 */
export function parseSimulationSearch(
  raw: Record<string, unknown>,
): SimulationSearch {
  const parsed: SimulationSearch = {};

  if (typeof raw.variantId === 'string' && raw.variantId.trim().length > 0) {
    parsed.variantId = raw.variantId.trim();
  }

  if (
    typeof raw.strategy === 'string' &&
    BETTING_STRATEGIES.includes(raw.strategy as StrategyId)
  ) {
    parsed.strategy = raw.strategy as StrategyId;
  }

  const bankroll = toFiniteNumber(raw.bankroll);
  if (bankroll !== undefined) parsed.bankroll = bankroll;

  const baseWager = toFiniteNumber(raw.baseWager);
  if (baseWager !== undefined) parsed.baseWager = baseWager;

  const rounds = toInteger(raw.rounds);
  if (rounds !== undefined) parsed.rounds = rounds;

  const players = toInteger(raw.players);
  if (players !== undefined) parsed.players = players;

  const seed = toInteger(raw.seed);
  if (seed !== undefined) parsed.seed = seed;

  const tableMaxBet = toFiniteNumber(raw.tableMaxBet);
  if (tableMaxBet !== undefined) parsed.tableMaxBet = tableMaxBet;

  const compare = toBoolean(raw.compare);
  if (compare !== undefined) parsed.compare = compare;

  const errors = validateSimulationFormValues(candidateFrom(parsed));

  if (errors.strategy) delete parsed.strategy;
  if (errors.bankroll) delete parsed.bankroll;
  if (errors.baseWager) {
    delete parsed.baseWager;
    delete parsed.bankroll;
  }
  if (errors.rounds) delete parsed.rounds;
  if (errors.players) delete parsed.players;
  if (errors.seed) delete parsed.seed;
  if (errors.tableMaxBet) delete parsed.tableMaxBet;

  const remaining = validateSimulationFormValues(candidateFrom(parsed));
  if (Object.keys(remaining).length > 0) {
    return {};
  }

  return parsed;
}

/**
 * Route validator wrapper. TanStack Router merges the validator result over the
 * raw search object, so an invalid parameter must be overwritten with its
 * default rather than simply omitted. That keeps the rendered form valid even
 * when someone opens a stale or hand-edited link.
 */
export function normalizeSimulationSearch(
  raw: Record<string, unknown>,
): SimulationSearch {
  const parsed = parseSimulationSearch(raw);
  const normalized: SimulationSearch = {};

  for (const key of Object.keys(raw)) {
    switch (key) {
      case 'variantId':
        if (!parsed.variantId) normalized.variantId = '';
        break;
      case 'strategy':
        normalized.strategy = parsed.strategy ?? DEFAULT_SIMULATION_VALUES.strategy;
        break;
      case 'bankroll':
        normalized.bankroll = parsed.bankroll ?? DEFAULT_SIMULATION_VALUES.bankroll;
        break;
      case 'baseWager':
        normalized.baseWager =
          parsed.baseWager ?? DEFAULT_SIMULATION_VALUES.baseWager;
        break;
      case 'rounds':
        normalized.rounds = parsed.rounds ?? DEFAULT_SIMULATION_VALUES.rounds;
        break;
      case 'players':
        normalized.players = parsed.players ?? DEFAULT_SIMULATION_VALUES.players;
        break;
      case 'seed':
        normalized.seed = parsed.seed ?? DEFAULT_SIMULATION_VALUES.seed;
        break;
      case 'tableMaxBet':
        normalized.tableMaxBet = parsed.tableMaxBet;
        break;
      case 'compare':
        normalized.compare = parsed.compare ?? false;
        break;
    }
  }

  return { ...normalized, ...parsed };
}

const SIMULATION_SEARCH_KEYS = [
  'variantId',
  'strategy',
  'bankroll',
  'baseWager',
  'rounds',
  'players',
  'seed',
  'tableMaxBet',
  'compare',
] as const;

/**
 * Mirrors the local form state into the address bar without involving the
 * router. `replaceState` does not dispatch a navigation or scroll reset, so
 * typing and dragging sliders cannot trigger a page reload. Unrelated query
 * parameters are preserved.
 */
export function replaceSimulationSearch(
  values: SimulationParams,
  comparing: boolean,
): void {
  if (typeof window === 'undefined') return;

  const search = toSimulationSearch(values, comparing);
  const params = new URLSearchParams(window.location.search);

  for (const key of SIMULATION_SEARCH_KEYS) {
    params.delete(key);
  }

  for (const [key, value] of Object.entries(search)) {
    if (value !== undefined) {
      params.set(key, String(value));
    }
  }

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;

  window.history.replaceState(window.history.state, '', nextUrl);
}

/**
 * Serializes a valid form configuration. Defaults are omitted so URLs stay
 * short; the parser restores them on load.
 */
export function toSimulationSearch(
  values: SimulationParams,
  comparing: boolean,
): SimulationSearch {
  if (Object.keys(validateSimulationFormValues(values)).length > 0) {
    return {};
  }

  const search: SimulationSearch = {};

  if (values.variantId) search.variantId = values.variantId;
  if (values.strategy !== DEFAULT_SIMULATION_VALUES.strategy) {
    search.strategy = values.strategy;
  }
  if (values.bankroll !== DEFAULT_SIMULATION_VALUES.bankroll) {
    search.bankroll = values.bankroll;
  }
  if (values.baseWager !== DEFAULT_SIMULATION_VALUES.baseWager) {
    search.baseWager = values.baseWager;
  }
  if (values.rounds !== DEFAULT_SIMULATION_VALUES.rounds) {
    search.rounds = values.rounds;
  }
  if (values.players !== DEFAULT_SIMULATION_VALUES.players) {
    search.players = values.players;
  }
  if (values.seed !== DEFAULT_SIMULATION_VALUES.seed) {
    search.seed = values.seed;
  }
  if (values.tableMaxBet !== undefined) {
    search.tableMaxBet = values.tableMaxBet;
  }
  if (comparing) {
    search.compare = true;
  }

  return search;
}
