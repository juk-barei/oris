import type { ReactNode } from 'react';
import { cn } from 'cn';

export interface ChartLegendItem {
  label: string;
  color: string;
}

export interface ChartFrameProps {
  title: string;
  description?: string;
  legend?: ChartLegendItem[];
  children: ReactNode;
  className?: string;
}

export function ChartFrame({
  title,
  description,
  legend,
  children,
  className,
}: ChartFrameProps) {
  return (
    <figure
      data-slot="chart-frame"
      className={cn(
        'rounded-sm border border-line bg-surface p-4 md:p-5',
        className,
      )}
    >
      <figcaption>
        <h3 className="text-sm font-bold tracking-tight text-ink">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {description}
          </p>
        )}
      </figcaption>

      <div className="mt-4">{children}</div>

      {legend && legend.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-ink-muted">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

export default ChartFrame;
