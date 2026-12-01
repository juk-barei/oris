import { cn } from 'cn';
import { useLanguage } from '@/i18n';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className,
  width,
  height,
  ...props
}: SkeletonProps) {
  const { dict } = useLanguage();

  return (
    <div
      data-slot="skeleton"
      role="status"
      aria-label={dict.common.loading}
      className={cn(
        'border border-line bg-subtle rounded-sm',
        width !== undefined ? `w-[${width}]` : 'w-full',
        height !== undefined ? `h-[${height}]` : 'h-8',
        className,
      )}
      {...props}
    />
  );
}

export default Skeleton;
