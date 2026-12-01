import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from 'cn';
import { useLanguage } from '@/i18n';

export interface LoadingStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title?: ReactNode;
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3;
}

export function LoadingState({
  title,
  description,
  headingLevel = 2,
  className,
  ...props
}: LoadingStateProps) {
  const { dict } = useLanguage();
  const resolvedTitle = title ?? dict.common.loading;
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';

  return (
    <div
      data-slot="loading-state"
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        'rounded-sm border border-line-strong bg-subtle px-6 py-12 text-center',
        className,
      )}
      {...props}
    >
      <Heading
        className={cn(
          'font-bold tracking-tight text-ink',
          headingLevel === 1 ? 'text-lg' : 'text-base',
        )}
      >
        {resolvedTitle}
      </Heading>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
      <div
        aria-hidden="true"
        className="mx-auto mt-5 w-full max-w-xs space-y-2"
      >
        <div className="mx-auto h-2 w-2/3 bg-line" />
        <div className="h-2 w-full bg-line" />
        <div className="mx-auto h-2 w-4/5 bg-line" />
      </div>
    </div>
  );
}

export default LoadingState;
