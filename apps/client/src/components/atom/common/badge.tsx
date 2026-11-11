import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-sm border font-medium select-none',
  {
    variants: {
      variant: {
        neutral: 'border-line-strong bg-subtle text-ink',
        outline: 'border-line-strong bg-surface text-ink',
        dashed: 'border-dashed border-line-strong bg-transparent text-ink-muted',
        success: 'border-positive-line bg-positive-soft text-positive',
        warning: 'border-warning-line bg-warning-soft text-warning',
        danger: 'border-negative-line bg-negative-soft text-negative',
        accent: 'border-action-line bg-action-soft text-action-strong',
      },
      size: {
        sm: 'px-2 py-0.5 text-[10px]',
        default: 'px-2.5 py-0.5 text-[10px]',
        lg: 'px-3 py-1 text-xs',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { badgeVariants };
export default Badge;
