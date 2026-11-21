import { cn } from 'cn';

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className,
  width,
  height,
  ...props
}: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      role="status"
      aria-label="Loading"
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
