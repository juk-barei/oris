import { Link } from '@tanstack/react-router';
import { cn } from 'cn';
import { Badge, Stat, buttonVariants } from '@/components/atom';
import { VolatilityBadge } from '@/components/molecules/game';

const metrics = [
  { label: 'Games tracked', value: '14', note: 'tables, slots, video poker' },
  { label: 'Rounds analyzed', value: '12.4M', note: 'sample corpus' },
  { label: 'Median RTP', value: '97.8%', note: 'across tracked titles' },
  { label: 'Data sources', value: '6', note: 'reports, sims, hand logs' },
] as const;

const games = [
  {
    name: 'Blackjack (6D, S17)',
    category: 'Table',
    rtp: '99.54%',
    edge: '0.46%',
    volatility: 'Low',
    rounds: '3,240,118',
  },
  {
    name: 'European Roulette',
    category: 'Table',
    rtp: '97.30%',
    edge: '2.70%',
    volatility: 'Medium',
    rounds: '1,984,502',
  },
  {
    name: 'Jacks or Better',
    category: 'Video poker',
    rtp: '99.54%',
    edge: '0.46%',
    volatility: 'Medium',
    rounds: '2,110,884',
  },
  {
    name: 'Slots — sample A',
    category: 'Slot',
    rtp: '94.12%',
    edge: '5.88%',
    volatility: 'High',
    rounds: '4,050,731',
  },
  {
    name: 'Baccarat (Banker)',
    category: 'Table',
    rtp: '98.94%',
    edge: '1.06%',
    volatility: 'Low',
    rounds: '1,020,443',
  },
] as const;

const houseEdge = [
  { label: 'Blackjack', value: 0.46 },
  { label: 'Baccarat', value: 1.06 },
  { label: 'Roulette', value: 2.7 },
  { label: 'Slots A', value: 5.88 },
  { label: 'Slots B', value: 8.5 },
] as const;

const maxEdge = Math.max(...houseEdge.map((row) => row.value));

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
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-sm font-bold text-white">
              O
            </span>
            <span className="text-sm font-bold tracking-tight">Oris</span>
            <Badge
              variant="outline"
              className="hidden uppercase tracking-wide sm:inline-flex"
            >
              Preview
            </Badge>
          </a>

          <nav aria-label="Landing sections" className="hidden items-center gap-6 md:flex">
            <a href="#overview" className="text-xs text-gray-600 hover:text-gray-900">
              Overview
            </a>
            <a href="#games" className="text-xs text-gray-600 hover:text-gray-900">
              Sample games
            </a>
            <a href="#methodology" className="text-xs text-gray-600 hover:text-gray-900">
              Methodology
            </a>
          </nav>

          <Link
            to="/games"
            className="rounded-sm bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            View sample data
          </Link>
        </div>
      </header>

      <main>
        <section id="overview" className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Badge
                variant="dashed"
                className="font-semibold uppercase tracking-wide"
              >
                Casino analytics · low-fidelity preview
              </Badge>
              <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                See what the math actually says.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-600">
                Oris turns hand histories, rule sets, and simulation output into
                comparable RTP, house-edge, and volatility figures for casino
                games. Same definitions, every title.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/games"
                  className={buttonVariants({ className: 'px-4 text-xs' })}
                >
                  Explore sample data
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

              <p className="mt-5 text-[11px] text-gray-500">
                Mock numbers. No live feed, accounts, or wagers are connected yet.
              </p>
            </div>

            <div className="rounded-sm border border-gray-300 bg-gray-50 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-600">
                  House edge by game
                </p>
                <Badge variant="outline">mock</Badge>
              </div>

              <div className="mt-6 space-y-4" aria-hidden="true">
                {houseEdge.map((row) => (
                  <div key={row.label} className="grid grid-cols-[76px_1fr_44px] items-center gap-3">
                    <span className="text-[11px] text-gray-600">{row.label}</span>
                    <span className="h-2.5 overflow-hidden bg-gray-200">
                      <span
                        className={cn('block h-full', row.value > 5 ? 'bg-red-500' : 'bg-primary')}
                        style={{ width: `${(row.value / maxEdge) * 100}%` }}
                      />
                    </span>
                    <span className="text-right font-mono text-[11px] tabular-nums text-gray-600">
                      {row.value.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-gray-300 pt-3">
                <p className="text-[11px] leading-relaxed text-gray-500">
                  Illustrative distribution. Lower is better for the player.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Coverage summary" className="border-y border-gray-200 bg-gray-50">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-gray-200 px-0 md:grid-cols-4">
            {metrics.map((metric) => (
              <Stat
                key={metric.label}
                label={metric.label}
                value={metric.value}
                hint={metric.note}
                size="lg"
                className="bg-white px-5 py-5"
              />
            ))}
          </dl>
        </section>

        <section id="games" className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Sample game report</h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-600">
                A placeholder slice of the report table. Real data will be
                filterable by operator, jurisdiction, and rule variant.
              </p>
            </div>
            <Badge
              variant="dashed"
              className="font-semibold uppercase tracking-wide"
            >
              Mock data
            </Badge>
          </div>

          <div className="mt-6 overflow-x-auto rounded-sm border border-gray-200">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Sample casino game statistics</caption>
              <thead className="bg-gray-50 text-[10px] uppercase tracking-wide text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Game</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">RTP</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">House edge</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Volatility</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Rounds analyzed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs">
                {games.map((game) => (
                  <tr key={game.name} className="hover:bg-gray-50">
                    <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                      {game.name}
                    </th>
                    <td className="px-4 py-3 text-gray-600">{game.category}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-gray-700">{game.rtp}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-gray-700">{game.edge}</td>
                    <td className="px-4 py-3">
                      <VolatilityBadge
                        volatility={game.volatility}
                        showLabel={false}
                      />
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-gray-600">
                      {game.rounds}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[11px] text-gray-500">
            Figures are placeholders for layout only. Volatility bands and
            confidence intervals will come from the data pipeline.
          </p>
        </section>

        <section id="methodology" className="border-t border-gray-200 bg-gray-50">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight">How the numbers are built</h2>
            <p className="mt-1 max-w-2xl text-sm text-gray-600">
              The reporting layer stays boring on purpose: fixed definitions,
              visible sample sizes, and a trail back to source data.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {approach.map((item) => (
                <article
                  key={item.step}
                  className="rounded-sm border border-gray-300 bg-white p-5"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-primary">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="rounded-sm bg-primary px-6 py-8 text-white md:flex md:items-center md:justify-between md:gap-8 md:px-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Start with the numbers.</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-blue-100">
                The dashboard, filters, and data import are next. For now this
                page is a static preview of the reporting surface.
              </p>
            </div>
            <a
              href="#overview"
              className="mt-5 inline-flex rounded-sm bg-white px-4 py-2 text-xs font-semibold text-primary hover:bg-blue-50 md:mt-0"
            >
              Back to top
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 font-mono text-[11px] text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Oris. Statistical analysis, not gambling advice.</p>
          <nav aria-label="Footer" className="flex gap-4">
            <Link to="/games" className="hover:text-gray-900">
              Sample data
            </Link>
            <a href="#methodology" className="hover:text-gray-900">Methodology</a>
            <a href="#overview" className="hover:text-gray-900">Overview</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
