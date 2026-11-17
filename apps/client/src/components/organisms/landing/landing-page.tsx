import { Link } from '@tanstack/react-router';
import { cn } from 'cn';
import { Badge, Stat, buttonVariants } from '@/components/atom';
import { VolatilityBadge } from '@/components/molecules/game';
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

const metrics = [
  {
    label: 'Games tracked',
    value: String(games.length),
    note: 'tables, slots, video poker',
  },
  { label: 'Rounds analyzed', value: '12.4M', note: 'sample corpus' },
  { label: 'Median RTP', value: '97.8%', note: 'across tracked titles' },
  { label: 'Data sources', value: '6', note: 'reports, sims, hand logs' },
] as const;

const houseEdgeRows = landingGames.map(({ game, shortLabel }) => ({
  label: shortLabel,
  value: game.houseEdgePercent,
}));

const maxEdge = Math.max(...houseEdgeRows.map((row) => row.value));

const approach = [
  {
    step: '01',
    title: 'One metric vocabulary',
    body: 'RTP, house edge, hit frequency, and volatility share definitions across every game, so comparisons are honest.',
  },
  {
    step: '02',
    title: 'Sample-size aware',
    body: 'Every estimate carries its round count and confidence band. Small samples are labeled, not hidden.',
  },
  {
    step: '03',
    title: 'Reproducible by default',
    body: 'Each figure points back to its source, rule set, and calculation window — no black-box percentages.',
  },
] as const;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-action text-sm font-bold text-on-action">
              O
            </span>
            <span className="text-sm font-bold tracking-tight">Oris</span>
            <Badge
              variant="outline"
              className="hidden uppercase tracking-wide sm:inline-flex"
            >
              Dev
            </Badge>
          </a>

          <nav
            aria-label="Landing sections"
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#overview"
              className="text-xs text-ink-muted hover:text-ink"
            >
              Overview
            </a>
            <a href="#games" className="text-xs text-ink-muted hover:text-ink">
              Sample games
            </a>
            <a
              href="#methodology"
              className="text-xs text-ink-muted hover:text-ink"
            >
              Methodology
            </a>
          </nav>

          <Link
            to="/games"
            className="rounded-sm bg-action px-3 py-1.5 text-xs font-semibold text-on-action hover:bg-action-strong"
          >
            Explore Games
          </Link>
        </div>
      </header>

      <main>
        <section
          id="overview"
          className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-20"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Badge className="font-semibold uppercase tracking-wide">
                See numbers before you go bankrupt
              </Badge>
              <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                See what the math actually says.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
                Oris turns hand histories, rule sets, and simulation output into
                comparable RTP, house-edge, and volatility figures for casino
                games. Same definitions, every title.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/games"
                  className={buttonVariants({ className: 'px-4 text-xs' })}
                >
                  Explore Games
                </Link>
                <a
                  href="#methodology"
                  className={buttonVariants({
                    variant: 'outline',
                    className: 'px-4 text-xs',
                  })}
                >
                  Read the methodology
                </a>
              </div>
            </div>

            <div className="rounded-sm border border-line-strong bg-subtle p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  House edge by game
                </p>
              </div>

              <div className="mt-6 space-y-4" aria-hidden="true">
                {houseEdgeRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[76px_1fr_44px] items-center gap-3"
                  >
                    <span className="text-[11px] text-ink-muted">
                      {row.label}
                    </span>
                    <span className="h-2.5 overflow-hidden bg-line">
                      <span
                        className={cn(
                          'block h-full',
                          row.value > 5 ? 'bg-negative' : 'bg-action',
                        )}
                        style={{ width: `${(row.value / maxEdge) * 100}%` }}
                      />
                    </span>
                    <span className="text-right font-mono text-[11px] tabular-nums text-ink-muted">
                      {row.value.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-line-strong pt-3">
                <p className="text-[11px] leading-relaxed text-ink-muted font-bold">
                  Lower is better for the player
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Coverage summary"
          className="border-y border-line bg-subtle"
        >
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line px-0 md:grid-cols-4">
            {metrics.map((metric) => (
              <Stat
                key={metric.label}
                label={metric.label}
                value={metric.value}
                hint={metric.note}
                size="lg"
                className="bg-surface px-5 py-5"
              />
            ))}
          </dl>
        </section>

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
              <thead className="bg-subtle text-[10px] uppercase tracking-wide text-ink-muted">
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
                  key={item.step}
                  className="rounded-sm border border-line-strong bg-surface p-5"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-action">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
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
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 font-mono text-[11px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Oris. Statistical analysis, not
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
