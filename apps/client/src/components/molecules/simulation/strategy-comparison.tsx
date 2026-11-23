import { en } from '@/i18n';
import type { StrategySummary } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';
import { STRATEGY_OPTIONS } from './types';

export interface StrategyComparisonProps {
  summaries: StrategySummary[];
}

export function StrategyComparison({ summaries }: StrategyComparisonProps) {
  const text = en.simulationComparison;

  return (
    <div className="mt-5 border-t border-line pt-4">
      <h3 className={SECTION_LABEL_CLASS}>{text.title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {text.explanation}
      </p>
      <div className="mt-3 overflow-x-auto">
        <table aria-label={text.title} className="w-full text-left text-xs">
          <thead className="border-b border-line text-ink-muted">
            <tr>
              <th scope="col" className="px-2 py-2 font-medium">
                {text.strategy}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.runs}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.bankrupt}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.capped}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.completed}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.ruinRate}
              </th>
            </tr>
          </thead>
          <tbody>
            {summaries.map((summary) => (
              <tr
                key={summary.strategy}
                className="border-b border-line last:border-0"
              >
                <th scope="row" className="px-2 py-2 font-normal">
                  {
                    STRATEGY_OPTIONS.find(
                      (option) => option.value === summary.strategy,
                    )?.label
                  }
                </th>
                <td className="px-2 py-2 text-right font-mono">
                  {summary.runs.toLocaleString('en-US')}
                </td>
                <td className="px-2 py-2 text-right font-mono">
                  {summary.bankruptCount.toLocaleString('en-US')}
                </td>
                <td className="px-2 py-2 text-right font-mono">
                  {summary.cappedCount.toLocaleString('en-US')}
                </td>
                <td className="px-2 py-2 text-right font-mono">
                  {summary.completedCount.toLocaleString('en-US')}
                </td>
                <td className="px-2 py-2 text-right font-mono">
                  {summary.ruinRate.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {text.ruinDefinition}
      </p>
    </div>
  );
}
