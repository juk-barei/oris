import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

const countBadgeVariants = cva(
  'inline-flex items-center gap-1 rounded-sm border font-medium select-none',
  {
    variants: {
      variant: {
        default: 'border-line-strong bg-subtle text-ink',
        primary: 'border-action-line bg-action-soft text-action-strong',
        secondary: 'border-line bg-subtle text-ink-muted',
        success: 'border-positive-line bg-positive-soft text-positive',
        warning: 'border-warning-line bg-warning-soft text-warning',
        danger: 'border-negative-line bg-negative-soft text-negative',
        info: 'border-action-line bg-action-soft text-action-strong',
        muted: 'border-line bg-transparent text-ink-muted',
      },
      size: {
        default: 'px-2 py-0.5 text-xs',
        sm: 'px-1.5 py-0.5 text-[10px]',
        lg: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface CountBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof countBadgeVariants> {
  count: number;
  label?: string;
  formatNumber?: boolean;
}

export const CountBadge: React.FC<CountBadgeProps> = ({
  count,
  label,
  formatNumber = true,
  variant,
  size,
  className,
  children,
  ...props
}) => {
  const formattedCount = formatNumber ? count.toLocaleString() : count;

  return (
    <span
      data-slot="count-badge"
      className={cn(countBadgeVariants({ variant, size, className }))}
      {...props}
    >
      <span className="font-mono font-semibold">{formattedCount}</span>
      {label && <span className="text-[0.9em] opacity-80">{label}</span>}
      {children}
    </span>
  );
};

export { countBadgeVariants };
export default CountBadge;
