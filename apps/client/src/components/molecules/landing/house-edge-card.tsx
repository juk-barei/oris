import { cn, SECTION_LABEL_CLASS } from '@/lib/utils';
import { interpolate, useLanguage } from '@/i18n';
import { formatPercentValue } from '@/lib/format';

export interface HouseEdgeRow {
  label: string;
  value: number;
}

export interface HouseEdgeCardProps {
  rows: HouseEdgeRow[];
  className?: string;
}

export function HouseEdgeCard({ rows, className }: HouseEdgeCardProps) {
  const { dict, language } = useLanguage();
  const maxEdge = Math.max(...rows.map((row) => row.value), 1);

  return (
    <div
      className={cn(
        'rounded-sm border border-line-strong bg-subtle p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className={SECTION_LABEL_CLASS}>{dict.landingHero.houseEdgeTitle}</p>
      </div>

      <div
        className="mt-6 space-y-4"
        role="region"
        aria-label={dict.landingHero.houseEdgeTitle}
      >
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[76px_1fr_44px] items-center gap-3"
          >
            <span className="text-[11px] text-ink-muted">{row.label}</span>
            <div
              role="progressbar"
              aria-valuenow={row.value}
              aria-valuemin={0}
              aria-valuemax={maxEdge}
              aria-label={interpolate(dict.landingHero.houseEdgeRowAria, {
                game: row.label,
              })}
              className="h-2.5 overflow-hidden bg-line"
            >
              <span
                className={cn(
                  'block h-full',
                  row.value > 5 ? 'bg-negative' : 'bg-action',
                )}
                style={{ width: `${(row.value / maxEdge) * 100}%` }}
              />
            </div>
            <span className="text-right font-mono text-[11px] tabular-nums text-ink-muted">
              {formatPercentValue(row.value, 2, language)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-line-strong pt-3">
        <p className="text-[11px] leading-relaxed font-bold text-ink-muted">
          {dict.landingHero.houseEdgeNote}
        </p>
      </div>
    </div>
  );
}

export default HouseEdgeCard;
