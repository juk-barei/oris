import * as React from 'react';
import { cn } from 'cn';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  size?: 'sm' | 'lg';
}

export function Stat({
  label,
  value,
  hint,
  size = 'sm',
  className,
  ...props
}: StatProps) {
  return (
    <div data-slot="stat" className={className} {...props}>
      <dt
        className={cn(
          'text-[10px] font-semibold uppercase tracking-wide',
          size === 'lg' ? 'text-gray-600' : 'text-gray-500',
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          'mt-1 font-mono font-bold tabular-nums text-gray-900',
          size === 'lg' ? 'text-2xl tracking-tight' : 'text-sm',
        )}
      >
        {value}
      </dd>
      {hint && <p className="mt-1 text-[11px] text-gray-500">{hint}</p>}
    </div>
  );
}

export default Stat;
