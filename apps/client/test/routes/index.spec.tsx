import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderRoute } from '../support/render-route';

describe('LandingPage', () => {
  it('renders the header navigation and brand identity', async () => {
    renderRoute('/');

    const header = await screen.findByRole('banner');
    expect(header).toBeTruthy();

    const brandLink = within(header).getByRole('link', { name: /oris.*dev/i });
    expect(brandLink.getAttribute('href')).toBe('/');

    const nav = within(header).getByRole('navigation', {
      name: /landing sections/i,
    });
    expect(nav).toBeTruthy();

    const overviewLink = within(nav).getByRole('link', { name: /overview/i });
    expect(overviewLink.getAttribute('href')).toBe('#overview');

    const gamesLink = within(nav).getByRole('link', { name: /sample games/i });
    expect(gamesLink.getAttribute('href')).toBe('#games');

    const methodologyLink = within(nav).getByRole('link', {
      name: /methodology/i,
    });
    expect(methodologyLink.getAttribute('href')).toBe('#methodology');

    const headerCta = within(header).getByRole('link', {
      name: /explore games/i,
    });
    expect(headerCta.getAttribute('href')).toBe('/games');
  });

  it('renders the headline and introduction', async () => {
    renderRoute('/');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /see what the math actually says/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText(/Oris turns hand histories/i)).toBeTruthy();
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
