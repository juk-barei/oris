import { cn } from 'cn';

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
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-700 text-sm font-bold text-white">
              O
            </span>
            <span className="text-sm font-bold tracking-tight">Oris</span>
            <span className="hidden rounded-full border border-slate-300 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:inline">
              Preview
            </span>
          </a>

          <nav aria-label="Landing sections" className="hidden items-center gap-6 md:flex">
            <a href="#overview" className="text-xs text-slate-600 hover:text-slate-950">
              Overview
            </a>
            <a href="#games" className="text-xs text-slate-600 hover:text-slate-950">
              Sample games
            </a>
            <a href="#methodology" className="text-xs text-slate-600 hover:text-slate-950">
              Methodology
            </a>
          </nav>

          <a
            href="#games"
            className="rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            View sample data
          </a>
        </div>
      </header>

      <main>
        <section id="overview" className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Casino analytics · low-fidelity preview
              </p>
              <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                See what the math actually says.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                Oris turns hand histories, rule sets, and simulation output into
                comparable RTP, house-edge, and volatility figures for casino
                games. Same definitions, every title.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#games"
                  className="rounded-lg bg-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-accent-600"
                >
                  Explore sample data
                </a>
                <a
                  href="#methodology"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Read the methodology
                </a>
              </div>

              <p className="mt-5 text-[11px] text-slate-500">
                Mock numbers. No live feed, accounts, or wagers are connected yet.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  House edge by game
                </p>
                <span className="rounded-full border border-slate-300 bg-white px-2 py-0.5 text-[10px] text-slate-500">
                  mock
                </span>
              </div>

              <div className="mt-6 space-y-4" aria-hidden="true">
                {houseEdge.map((row) => (
                  <div key={row.label} className="grid grid-cols-[76px_1fr_44px] items-center gap-3">
                    <span className="text-[11px] text-slate-600">{row.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                      <span
                        className={cn('block h-full rounded-full', row.value > 5 ? 'bg-rose-400' : 'bg-accent-500')}
                        style={{ width: `${(row.value / maxEdge) * 100}%` }}
                      />
                    </span>
                    <span className="text-right text-[11px] tabular-nums text-slate-600">
                      {row.value.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-dashed border-slate-300 pt-3">
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Illustrative distribution. Lower is better for the player.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Coverage summary" className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-slate-200 px-0 md:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-slate-50 px-5 py-5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight">{metric.value}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{metric.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="games" className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Sample game report</h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                A placeholder slice of the report table. Real data will be
                filterable by operator, jurisdiction, and rule variant.
              </p>
            </div>
            <span className="rounded-full border border-dashed border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Mock data
            </span>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Sample casino game statistics</caption>
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Game</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">RTP</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">House edge</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Volatility</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Rounds analyzed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {games.map((game) => (
                  <tr key={game.name} className="hover:bg-slate-50">
                    <th scope="row" className="px-4 py-3 font-medium text-slate-900">
                      {game.name}
                    </th>
                    <td className="px-4 py-3 text-slate-600">{game.category}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700">{game.rtp}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700">{game.edge}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'rounded-full border px-2 py-0.5 text-[10px] font-medium',
                          game.volatility === 'High'
                            ? 'border-rose-200 bg-rose-50 text-rose-700'
                            : game.volatility === 'Medium'
                              ? 'border-amber-200 bg-amber-50 text-amber-700'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-700',
                        )}
                      >
                        {game.volatility}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-600">
                      {game.rounds}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[11px] text-slate-500">
            Figures are placeholders for layout only. Volatility bands and
            confidence intervals will come from the data pipeline.
          </p>
        </section>

        <section id="methodology" className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight">How the numbers are built</h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              The reporting layer stays boring on purpose: fixed definitions,
              visible sample sizes, and a trail back to source data.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {approach.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-dashed border-slate-300 bg-white p-5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-accent-700">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="rounded-2xl bg-accent-700 px-6 py-8 text-white md:flex md:items-center md:justify-between md:gap-8 md:px-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Start with the numbers.</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-accent-100">
                The dashboard, filters, and data import are next. For now this
                page is a static preview of the reporting surface.
              </p>
            </div>
            <a
              href="#overview"
              className="mt-5 inline-flex rounded-lg bg-white px-4 py-2 text-xs font-semibold text-accent-700 hover:bg-accent-50 md:mt-0"
            >
              Back to top
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-[11px] text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Oris. Statistical analysis, not gambling advice.</p>
          <nav aria-label="Footer" className="flex gap-4">
            <a href="#games" className="hover:text-slate-900">Sample data</a>
            <a href="#methodology" className="hover:text-slate-900">Methodology</a>
            <a href="#overview" className="hover:text-slate-900">Overview</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
