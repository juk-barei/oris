import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

    const valuePropsRegion = within(overviewSection).getByRole('region', {
      name: /why it matters/i,
    });
    expect(valuePropsRegion).toBeTruthy();
    expect(
      within(valuePropsRegion).getByText(/house edge compounds every round/i),
    ).toBeTruthy();
    expect(
      within(valuePropsRegion).getByText(
        /betting systems do not beat the math/i,
      ),
    ).toBeTruthy();
    expect(
      within(valuePropsRegion).getByText(/rule variants quietly shift the odds/i),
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

  it('renders the sample game table with semantic columns and game links', async () => {
    renderRoute('/');

    const table = await screen.findByRole('table', {
      name: /sample casino game statistics/i,
    });
    expect(table).toBeTruthy();

    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual([
      'Game',
      'Category',
      'RTP',
      'House edge',
      'Volatility',
      'Rounds analyzed',
    ]);

    const rouletteLink = within(table).getByRole('link', {
      name: 'European Roulette',
    });
    expect(rouletteLink.getAttribute('href')).toBe('/games/european-roulette');
    expect(within(table).getByText('3,240,118')).toBeTruthy();
  });

  it('renders the educational methodology section with all three principles', async () => {
    renderRoute('/');

    const methodologySection = await screen.findByRole('region', {
      name: /how the numbers are built/i,
    });
    expect(methodologySection.getAttribute('id')).toBe('methodology');

    const articles = within(methodologySection).getAllByRole('article');
    expect(articles).toHaveLength(3);

    expect(
      within(methodologySection).getByRole('heading', {
        level: 3,
        name: 'One metric vocabulary',
      }),
    ).toBeTruthy();
    expect(
      within(methodologySection).getByRole('heading', {
        level: 3,
        name: 'Sample-size aware',
      }),
    ).toBeTruthy();
    expect(
      within(methodologySection).getByRole('heading', {
        level: 3,
        name: 'Reproducible by default',
      }),
    ).toBeTruthy();
  });

  it('renders the bottom CTA banner and educational disclaimer footer', async () => {
    renderRoute('/');

    const ctaRegion = await screen.findByRole('region', {
      name: /start with the numbers/i,
    });
    expect(ctaRegion).toBeTruthy();
    expect(
      within(ctaRegion).getByText(/see a glimpse of how rigged the system is/i),
    ).toBeTruthy();

    const backToTop = within(ctaRegion).getByRole('link', {
      name: /back to top/i,
    });
    expect(backToTop.getAttribute('href')).toBe('#overview');

    const footer = screen.getByRole('contentinfo');
    expect(
      within(footer).getByText(
        new RegExp(
          `Copyright ${new Date().getFullYear()} Oris\\. Statistical analysis, not gambling advice\\.`,
        ),
      ),
    ).toBeTruthy();

    const footerNav = within(footer).getByRole('navigation', {
      name: /footer/i,
    });
    expect(
      within(footerNav)
        .getByRole('link', { name: /sample data/i })
        .getAttribute('href'),
    ).toBe('#games');
    expect(
      within(footerNav)
        .getByRole('link', { name: /overview/i })
        .getAttribute('href'),
    ).toBe('#overview');
    expect(
      within(footerNav)
        .getByRole('link', { name: /methodology/i })
        .getAttribute('href'),
    ).toBe('#methodology');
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

  it('maintains accessible landmarks, heading hierarchy, and progressbar attributes', async () => {
    renderRoute('/');

    expect(await screen.findAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);

    const progressbars = screen.getAllByRole('progressbar');
    expect(progressbars).toHaveLength(5);
    for (const bar of progressbars) {
      expect(bar.getAttribute('aria-valuemin')).toBe('0');
      expect(Number(bar.getAttribute('aria-valuemax'))).toBeGreaterThan(0);
      expect(Number(bar.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
    }
  });

  it('navigates from the landing page to the catalog and game detail routes', async () => {
    const user = userEvent.setup();
    renderRoute('/');

    const rouletteLink = await screen.findByRole('link', {
      name: 'European Roulette',
    });
    await user.click(rouletteLink);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /european roulette/i,
      }),
    ).toBeTruthy();
  });
});
