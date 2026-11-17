import { Stat } from '@/components/atom';
import type { GameOddsAnalysis } from '@/types/game';
import { SECTION_LABEL_CLASS } from '@/lib/utils';

export interface OddsAnalysisViewProps {
  analysis: GameOddsAnalysis;
  gameTitle?: string;
}

export function OddsAnalysisView({
  analysis,
  gameTitle,
}: OddsAnalysisViewProps) {
  const bets = analysis.betTypes ?? analysis.bets ?? [];
  const fallacies = analysis.fallacyNotes ?? [];

  const evDisplay =
    analysis.formattedExpectedValue ??
    `${(analysis.expectedValue * 100).toFixed(2)}%`;
  const varianceDisplay =
    analysis.formattedVariance ?? analysis.variance.toFixed(2);
  const stdDevDisplay =
    analysis.formattedStandardDeviation ?? analysis.standardDeviation.toFixed(2);

  return (
    <section
      aria-label={
        gameTitle
          ? `Odds and probability analysis for ${gameTitle}`
          : 'Odds and probability analysis'
      }
      className="space-y-6"
    >
      <div>
        <h2 className={SECTION_LABEL_CLASS}>Baseline statistical metrics</h2>
        <dl className="mt-2 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
          <Stat
            label="Theoretical EV"
            value={evDisplay}
            hint="Expected return per $1.00 wagered"
            size="lg"
            className="bg-surface px-4 py-4"
          />
          <Stat
            label="Statistical variance (σ²)"
            value={varianceDisplay}
            hint="Dispersion of round payouts"
            size="lg"
            className="bg-surface px-4 py-4"
          />
          <Stat
            label="Standard deviation (σ)"
            value={stdDevDisplay}
            hint="Volatility per single round"
            size="lg"
            className="bg-surface px-4 py-4"
          />
        </dl>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <h2 className={SECTION_LABEL_CLASS}>Bet types & odds breakdown</h2>
          <span className="font-mono text-[11px] text-ink-muted">
            {bets.length} wagers analyzed
          </span>
        </div>

        <div className="mt-2 overflow-x-auto rounded-sm border border-line bg-surface">
          <table className="w-full min-w-[580px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-subtle text-[11px] font-semibold text-ink-muted">
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Bet type
                </th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">
                  Payout
                </th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">
                  Win prob
                </th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">
                  Expected value
                </th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">
                  Variance (σ²)
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Std dev (σ)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {bets.map((bet) => {
                const betName = bet.name || bet.betType;
                const probText =
                  bet.formattedProbability ??
                  `${(bet.probability * 100).toFixed(2)}%`;
                const evText =
                  bet.formattedExpectedValue ??
                  `${(bet.expectedValue * 100).toFixed(2)}%`;
                const isNegative = bet.expectedValue < 0;

                return (
                  <tr
                    key={bet.id}
                    className="transition-colors duration-75 hover:bg-subtle/50"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-ink">{betName}</div>
                      {bet.description && (
                        <div className="mt-0.5 max-w-xs text-[11px] text-ink-muted">
                          {bet.description}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-ink">
                      {bet.payout}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-ink">
                      {probText}
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-mono tabular-nums ${
                        isNegative ? 'text-negative' : 'text-ink'
                      }`}
                    >
                      {evText}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-ink">
                      {bet.variance.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                      {bet.standardDeviation.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {fallacies.length > 0 && (
        <section aria-label="Fallacy notes and pedagogical warnings">
          <h2 className={SECTION_LABEL_CLASS}>
            Pedagogical notes & cognitive fallacies
          </h2>
          <div className="mt-2 grid gap-3 md:grid-cols-2">
            {fallacies.map((note) => {
              const title = note.title || note.fallacy || 'Cognitive fallacy';
              const text = note.description || note.note || '';

              return (
                <div
                  key={note.id}
                  className="rounded-sm border border-line bg-surface p-4"
                >
                  <h3 className="text-xs font-bold tracking-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}

export default OddsAnalysisView;
