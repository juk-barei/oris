import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderRoute } from '../support/render-route';

describe('LandingPage', () => {
  it('renders the headline and the preview badge', async () => {
    renderRoute('/');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /see what the math actually says/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText('See numbers before you go bankrupt')).toBeTruthy();
  });

  it('renders the sample game table and methodology', async () => {
    renderRoute('/');

    expect(await screen.findByText('European Roulette')).toBeTruthy();
    expect(screen.getByText('3,240,118')).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: /how the numbers are built/i }),
    ).toBeTruthy();
  });

  it('links to the game catalog from the landing CTAs', async () => {
    renderRoute('/');

    const links = await screen.findAllByRole('link', {
      name: /explore games/i,
    });

    expect(links.length).toBeGreaterThanOrEqual(2);
    for (const link of links) {
      expect(link.getAttribute('href')).toBe('/games');
    }
  });
});
