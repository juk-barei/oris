import { cn } from 'cn';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}

export function ProgressBar({
  value,
  max = 1,
  label,
  className,
}: ProgressBarProps) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;

  return (
    <div
      className={cn('space-y-1.5', className)}
      role="progressbar"
      aria-valuenow={Math.round(ratio * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || undefined}
    >
      <div className="h-2 w-full border border-line-strong bg-surface">
        <div
          aria-hidden="true"
          className="h-full bg-action"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      {label && <p className="font-mono text-[10px] text-ink-muted">{label}</p>}
    </div>
  );
}

export default ProgressBar;
