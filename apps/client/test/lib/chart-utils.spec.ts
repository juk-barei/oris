import { describe, expect, it } from 'vitest';
import { nearestIndexAtX } from '@/components/molecules/simulation/chart-utils';

describe('nearestIndexAtX', () => {
  const start = 64;
  const end = 700;

  it('maps the plot edges to the first and last index', () => {
    expect(nearestIndexAtX(start, start, end, 20)).toBe(0);
    expect(nearestIndexAtX(end, start, end, 20)).toBe(19);
  });

  it('maps the midpoint to the nearest series index', () => {
    expect(nearestIndexAtX((start + end) / 2, start, end, 20)).toBe(10);
  });

  it('clamps positions outside the plot area', () => {
    expect(nearestIndexAtX(start - 50, start, end, 20)).toBe(0);
    expect(nearestIndexAtX(end + 50, start, end, 20)).toBe(19);
  });

  it('handles empty and single-point series', () => {
    expect(nearestIndexAtX(200, start, end, 0)).toBe(0);
    expect(nearestIndexAtX(200, start, end, 1)).toBe(0);
  });

  it('handles a collapsed range', () => {
    expect(nearestIndexAtX(200, start, start, 10)).toBe(0);
  });
});
