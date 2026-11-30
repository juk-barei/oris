import { describe, expect, it } from 'vitest';
import { runSimulation } from '@/lib/simulation/engine';
import {
  buildExportFilename,
  CSV_COLUMNS,
  EXPORT_MIME_TYPES,
  toSimulationCsv,
  toSimulationJson,
} from '@/lib/simulation/export';
import type { GameVariant } from '@/lib/simulation/types';

const variant: GameVariant = {
  id: 'always-loss',
  label: 'Always loss',
  ruleSet: 'Test rules',
  rtpPercent: 0,
  houseEdgePercent: 100,
  hitFrequencyPercent: 0,
  outcomes: [{ payout: 0, probability: 1, label: 'Loss' }],
};

const result = runSimulation({
  variant,
  params: {
    variantId: variant.id,
    bankroll: 100,
    baseWager: 50,
    rounds: 4,
    players: 1000,
    strategy: 'FLAT',
    seed: 7,
  },
});

describe('toSimulationCsv', () => {
  it('writes the required columns with one row per round from 0 to the horizon', () => {
    const lines = toSimulationCsv(result).trimEnd().split('\n');

    expect(lines[0]).toBe(
      'round,median_bankroll,p10_bankroll,p90_bankroll,ruin_percentage',
    );
    expect(lines[0].split(',')).toEqual([...CSV_COLUMNS]);
    expect(lines).toHaveLength(1 + 4 + 1);
    expect(lines[1].split(',')[0]).toBe('0');
    expect(lines[5].split(',')[0]).toBe('4');
  });

  it('reports ruin as a 0-100 percentage and bankroll percentiles per round', () => {
    const rows = toSimulationCsv(result)
      .trimEnd()
      .split('\n')
      .slice(1)
      .map((line) => line.split(',').map(Number));

    // Two losing 50-unit wagers exhaust a 100 bankroll: ruin at round 2 onward.
    expect(rows[0]).toEqual([0, 100, 100, 100, 0]);
    expect(rows[1]).toEqual([1, 50, 50, 50, 0]);
    expect(rows[4][4]).toBe(100);
    for (const row of rows) {
      expect(row[2]).toBeLessThanOrEqual(row[1]);
      expect(row[1]).toBeLessThanOrEqual(row[3]);
    }
  });
});

describe('toSimulationJson', () => {
  const exportedAt = new Date('2026-11-29T04:00:00.000Z');
  const parsed = JSON.parse(
    toSimulationJson(result, {
      variant,
      gameName: 'Test Game',
      exportedAt,
    }),
  );

  it('includes input parameters, rule variant, and timestamp metadata', () => {
    expect(parsed.metadata.exportedAt).toBe('2026-11-29T04:00:00.000Z');
    expect(parsed.metadata.game).toBe('Test Game');
    expect(parsed.metadata.parameters).toMatchObject({
      variantId: 'always-loss',
      bankroll: 100,
      baseWager: 50,
      rounds: 4,
      players: 1000,
      strategy: 'FLAT',
      seed: 7,
    });
    expect(parsed.metadata.ruleVariant).toMatchObject({
      id: 'always-loss',
      label: 'Always loss',
      ruleSet: 'Test rules',
      houseEdgePercent: 100,
    });
  });

  it('includes aggregated distribution metrics and the trajectory table', () => {
    expect(parsed.summary.ruinProbability).toBe(1);
    expect(parsed.theoretical.rtpFraction).toBe(0);
    expect(parsed.terminalRuinCount).toBe(1000);
    expect(parsed.terminalWealthBins).toEqual([]);
    expect(parsed.terminalHistogram).toBeUndefined();
    expect(parsed.trajectory).toHaveLength(5);
    expect(Object.keys(parsed.trajectory[0])).toEqual([
      'round',
      'median_bankroll',
      'p10_bankroll',
      'p90_bankroll',
      'ruin_percentage',
    ]);
    expect(parsed.trajectory[4].ruin_percentage).toBe(100);
  });
});

describe('buildExportFilename', () => {
  it('builds a safe, descriptive file name per format', () => {
    expect(buildExportFilename(result, 'csv', 'Blackjack (6D, S17)')).toBe(
      'oris-blackjack-6d-s17-always-loss-seed-7.csv',
    );
    expect(buildExportFilename(result, 'json')).toBe(
      'oris-always-loss-seed-7.json',
    );
  });

  it('exposes the MIME type for each format', () => {
    expect(EXPORT_MIME_TYPES.csv).toContain('text/csv');
    expect(EXPORT_MIME_TYPES.json).toContain('application/json');
  });
});
