import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

const countBadgeVariants = cva(
  'inline-flex items-center gap-1 rounded-sm border font-medium select-none',
  {
    variants: {
      variant: {
        default: 'border-gray-300 bg-gray-100 text-gray-700',
        primary: 'border-blue-200 bg-blue-50 text-blue-800',
        secondary: 'border-gray-200 bg-gray-50 text-gray-600',
        success: 'border-green-200 bg-green-50 text-green-800',
        warning: 'border-amber-200 bg-amber-50 text-amber-800',
        danger: 'border-red-200 bg-red-50 text-red-800',
        info: 'border-blue-200 bg-blue-50 text-blue-800',
        muted: 'border-gray-200 bg-transparent text-gray-500',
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
