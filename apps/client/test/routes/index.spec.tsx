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

  it('renders the hero section with house edge comparison card and pedagogical note', async () => {
    renderRoute('/');

    const overviewSection = await screen.findByRole('region', {
      name: /overview/i,
    });
    expect(overviewSection).toBeTruthy();

    const heroCtas = within(overviewSection).getAllByRole('link');
    expect(heroCtas[0].getAttribute('href')).toBe('/games');
    expect(heroCtas[1].getAttribute('href')).toBe('#methodology');

    const chartRegion = within(overviewSection).getByRole('region', {
      name: /house edge by game/i,
    });
    expect(chartRegion).toBeTruthy();

    for (const label of [
      'Blackjack',
      'Roulette',
      'Jacks or Better',
      'Slots A',
      'Baccarat',
    ]) {
      expect(within(chartRegion).getByText(label)).toBeTruthy();
    }

    expect(
      within(overviewSection).getByText(/lower is better for the player/i),
    ).toBeTruthy();
  });

  it('renders the coverage summary metrics strip', async () => {
    renderRoute('/');

    const coverageSection = await screen.findByRole('region', {
      name: /coverage summary/i,
    });
    expect(coverageSection).toBeTruthy();

    expect(within(coverageSection).getByText('Games tracked')).toBeTruthy();
    expect(within(coverageSection).getByText('15')).toBeTruthy();
    expect(
      within(coverageSection).getByText(/tables, slots, video poker/i),
    ).toBeTruthy();

    expect(within(coverageSection).getByText('Rounds analyzed')).toBeTruthy();
    expect(within(coverageSection).getByText('12.4M')).toBeTruthy();
    expect(within(coverageSection).getByText(/sample corpus/i)).toBeTruthy();

    expect(within(coverageSection).getByText('Median RTP')).toBeTruthy();
    expect(within(coverageSection).getByText('97.8%')).toBeTruthy();
    expect(
      within(coverageSection).getByText(/across tracked titles/i),
    ).toBeTruthy();

    expect(within(coverageSection).getByText('Data sources')).toBeTruthy();
    expect(within(coverageSection).getByText('6')).toBeTruthy();
    expect(
      within(coverageSection).getByText(/reports, sims, hand logs/i),
    ).toBeTruthy();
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
