import { useLanguage } from '@/i18n';
import {
  formatCurrency,
  formatFractionPercent,
  formatSignedCurrency,
} from '@/lib/format';
import type { SimulationResult } from '@/lib/simulation/types';
import { SECTION_LABEL_CLASS } from '@/lib/utils';

export interface VariantComparisonEntry {
  result: SimulationResult;
  label: string;
  color: string;
}

export interface VariantComparisonProps {
  entries: VariantComparisonEntry[];
}

export function VariantComparison({ entries }: VariantComparisonProps) {
  const { dict, language } = useLanguage();

  if (entries.length < 2) {
    return null;
  }

  const text = dict.variantComparison;

  return (
    <section
      aria-label={text.title}
      className="rounded-sm border border-line bg-surface p-5"
    >
      <h2 className={SECTION_LABEL_CLASS}>{text.title}</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {text.explanation}
      </p>
      <div className="mt-3 overflow-x-auto">
        <table aria-label={text.title} className="w-full text-left text-xs">
          <thead className="border-b border-line text-ink-muted">
            <tr>
              <th scope="col" className="px-2 py-2 font-medium">
                {text.variant}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.theoreticalRtp}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.houseEdge}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.ruinRate}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.medianFinal}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                {text.averageNet}
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => {
              const houseEdge = 1 - entry.result.theoretical.rtpFraction;
              return (
                <tr
                  key={entry.result.params.variantId}
                  className="border-b border-line last:border-0"
                >
                  <th scope="row" className="px-2 py-2 font-normal">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: entry.color }}
                      />
                      {entry.label}
                    </span>
                  </th>
                  <td className="px-2 py-2 text-right font-mono">
                    {formatFractionPercent(
                      entry.result.theoretical.rtpFraction,
                      2,
                      language,
                    )}
                  </td>
                  <td className="px-2 py-2 text-right font-mono">
                    {formatFractionPercent(houseEdge, 2, language)}
                  </td>
                  <td className="px-2 py-2 text-right font-mono">
                    {formatFractionPercent(
                      entry.result.summary.ruinProbability,
                      1,
                      language,
                    )}
                  </td>
                  <td className="px-2 py-2 text-right font-mono">
                    {formatCurrency(
                      entry.result.summary.medianFinal,
                      0,
                      language,
                    )}
                  </td>
                  <td className="px-2 py-2 text-right font-mono">
                    {formatSignedCurrency(
                      entry.result.summary.meanNetProfit,
                      0,
                      language,
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default VariantComparison;
