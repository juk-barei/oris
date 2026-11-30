import type { GameVariant, SimulationResult } from './types';

export const CSV_COLUMNS = [
  'round',
  'median_bankroll',
  'p10_bankroll',
  'p90_bankroll',
  'ruin_percentage',
] as const;

export const EXPORT_MIME_TYPES = {
  csv: 'text/csv;charset=utf-8',
  json: 'application/json;charset=utf-8',
} as const;

export type ExportFormat = keyof typeof EXPORT_MIME_TYPES;

export interface SimulationExportContext {
  /** Rule variant the result was simulated with. */
  variant: GameVariant;
  /** Game title shown in the catalog, used for metadata and file names. */
  gameName?: string;
  /** Injected for deterministic tests; defaults to the current time. */
  exportedAt?: Date;
}

function formatCell(value: number): string {
  return Number.isFinite(value) ? String(value) : '';
}

/**
 * One row per round from round 0 to the horizon. `ruin_percentage` is the
 * cumulative share of players unable to fund the next wager, as 0-100.
 */
export function toSimulationCsv(result: SimulationResult): string {
  const { rounds, p10, p50, p90 } = result.percentiles;
  const lines: string[] = [CSV_COLUMNS.join(',')];

  for (let index = 0; index < rounds.length; index += 1) {
    const ruin = (result.ruinCurve[index] ?? Number.NaN) * 100;
    lines.push(
      [
        formatCell(rounds[index]),
        formatCell(p50[index]),
        formatCell(p10[index]),
        formatCell(p90[index]),
        formatCell(ruin),
      ].join(','),
    );
  }

  return `${lines.join('\n')}\n`;
}

/** Metadata plus aggregated distribution metrics; no per-player raw runs. */
export function toSimulationJson(
  result: SimulationResult,
  { variant, gameName, exportedAt = new Date() }: SimulationExportContext,
): string {
  const { rounds, p10, p50, p90 } = result.percentiles;

  const payload = {
    metadata: {
      exportedAt: exportedAt.toISOString(),
      game: gameName ?? null,
      ruleVariant: {
        id: variant.id,
        label: variant.label,
        ruleSet: variant.ruleSet,
        rtpPercent: variant.rtpPercent,
        houseEdgePercent: variant.houseEdgePercent,
        hitFrequencyPercent: variant.hitFrequencyPercent,
      },
      parameters: { ...result.params },
      note: 'Percentile series are computed from the sampled trajectories; ruin percentages are computed from all players. Terminal wealth bins exclude ruined players; terminalRuinCount plus the bin counts equals the player count.',
    },
    theoretical: result.theoretical,
    summary: result.summary,
    strategySummaries: result.strategySummaries ?? [],
    terminalRuinCount: result.terminalRuinCount,
    terminalWealthBins: result.terminalWealthBins,
    trajectory: rounds.map((round, index) => ({
      round,
      median_bankroll: p50[index],
      p10_bankroll: p10[index],
      p90_bankroll: p90[index],
      ruin_percentage: (result.ruinCurve[index] ?? Number.NaN) * 100,
    })),
  };

  return `${JSON.stringify(payload, null, 2)}\n`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildExportFilename(
  result: SimulationResult,
  format: ExportFormat,
  gameName?: string,
): string {
  const parts = [
    'oris',
    gameName ? slugify(gameName) : '',
    slugify(result.params.variantId),
    `seed-${result.params.seed}`,
  ].filter(Boolean);

  return `${parts.join('-')}.${format}`;
}
