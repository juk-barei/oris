import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from 'cn';

export interface EmptyStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  headingLevel?: 1 | 2 | 3;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  headingLevel = 2,
  className,
  ...props
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';

  return (
    <div
      data-slot="empty-state"
      className={cn(
        'rounded-sm border border-line-strong bg-subtle px-6 py-14 text-center',
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-sm border border-line-strong bg-surface text-ink-subtle">
          {icon}
        </span>
      )}
      <Heading
        className={cn(
          'mt-4 font-bold tracking-tight text-ink',
          headingLevel === 1 ? 'text-lg' : 'text-base',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export default EmptyState;
