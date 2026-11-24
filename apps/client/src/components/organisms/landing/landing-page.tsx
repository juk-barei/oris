import { Link } from '@tanstack/react-router';
import { buttonVariants } from '@/components/atom';
import { SiteHeader } from '@/components/molecules/common';
import { CoverageSummary, HouseEdgeCard } from '@/components/molecules/landing';
import { VolatilityBadge } from '@/components/molecules/game';
import { en } from '@/i18n';
import {
  formatCount,
  formatPercentValue,
  games,
  getGameBySlug,
} from '@/lib/games';

const landingGames = [
  { slug: 'blackjack-6d-s17', shortLabel: 'Blackjack' },
  { slug: 'european-roulette', shortLabel: 'Roulette' },
  { slug: 'jacks-or-better', shortLabel: 'Jacks or Better' },
  { slug: 'slots-sample-a', shortLabel: 'Slots A' },
  { slug: 'baccarat-banker', shortLabel: 'Baccarat' },
].flatMap(({ slug, shortLabel }) => {
  const game = getGameBySlug(slug);

  return game ? [{ game, shortLabel }] : [];
});

const houseEdgeRows = landingGames.map(({ game, shortLabel }) => ({
  label: shortLabel,
  value: game.houseEdgePercent,
}));

const approach = [
  {
    title: 'One metric vocabulary',
    body: 'RTP, house edge, hit frequency, and volatility share definitions across every game, so comparisons are honest.',
  },
  {
    title: 'Sample-size aware',
    body: 'Every estimate carries its round count and confidence band. Small samples are labeled, not hidden.',
  },
  {
    title: 'Reproducible by default',
    body: 'Each figure points back to its source, rule set, and calculation window — no black-box percentages.',
  },
] as const;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <SiteHeader variant="landing" />

      <main>
        <section
          id="overview"
          aria-label="Overview"
          className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-20"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                {en.landingHero.title}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
                {en.landingHero.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/games"
                  className={buttonVariants({ className: 'px-4 text-xs' })}
                >
                  {en.landingHero.exploreGames}
                </Link>
                <a
                  href="#methodology"
                  className={buttonVariants({
                    variant: 'outline',
                    className: 'px-4 text-xs',
                  })}
                >
                  {en.landingHero.readMethodology}
                </a>
              </div>
            </div>

            <HouseEdgeCard rows={houseEdgeRows} />
          </div>
        </section>

        <CoverageSummary gamesCount={games.length} />

        <section id="games" className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Sample game report
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-ink-muted">
                We let you run the simulation with real statistics-based
                results. You can see if you win or lose. No bluff cuz it is
                math.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-sm border border-line">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">
                Sample casino game statistics
              </caption>
              <thead className="bg-subtle text-[10px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Game
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-semibold"
                  >
                    RTP
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-semibold"
                  >
                    House edge
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Volatility
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-semibold"
                  >
                    Rounds analyzed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs">
                {landingGames.map(({ game }) => (
                  <tr key={game.slug} className="hover:bg-subtle">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">
                      {game.name}
                    </th>
                    <td className="px-4 py-3 text-ink-muted">
                      {game.category}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                      {formatPercentValue(game.rtpPercent)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                      {formatPercentValue(game.houseEdgePercent)}
                    </td>
                    <td className="px-4 py-3">
                      <VolatilityBadge
                        volatility={game.volatility}
                        showLabel={false}
                      />
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-ink-muted">
                      {formatCount(game.rounds)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="methodology" className="border-t border-line bg-subtle">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight">
              How the numbers are built
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-ink-muted">
              The reporting layer stays boring on purpose: fixed definitions,
              visible sample sizes, and a trail back to source data.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {approach.map((item) => (
                <article
                  key={item.title}
                  className="rounded-sm border border-line-strong bg-surface p-5"
                >
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="rounded-sm bg-action px-6 py-8 text-on-action md:flex md:items-center md:justify-between md:gap-8 md:px-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                Start with the numbers.
              </h2>
              <h3 className="mt-1 max-w-xl text-xs leading-relaxed text-on-action-muted">
                Before you bet all your savings or sell your family's
                properties, see a glimpse of how rigged the system is.
              </h3>
            </div>
            <a
              href="#overview"
              className="mt-5 inline-flex rounded-sm bg-surface px-4 py-2 text-xs font-semibold text-action hover:bg-action-soft md:mt-0"
            >
              Back to top
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-[11px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            Copyright {new Date().getFullYear()} Oris. Statistical analysis, not
            gambling advice.
          </p>
          <nav aria-label="Footer" className="flex gap-4">
            <a href="#games" className="hover:text-ink">
              Sample data
            </a>
            <a href="#overview" className="hover:text-ink">
              Overview
            </a>
            <a href="#methodology" className="hover:text-ink">
              Methodology
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
