import { Badge, type BadgeProps } from '@/components/atom';
import type { GameVolatility } from '@/lib/games';

const toneByVolatility: Record<
  GameVolatility,
  NonNullable<BadgeProps['variant']>
> = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger',
};

export interface VolatilityBadgeProps {
  volatility: GameVolatility;
  showLabel?: boolean;
  className?: string;
}

export function VolatilityBadge({
  volatility,
  showLabel = true,
  className,
}: VolatilityBadgeProps) {
  return (
    <Badge variant={toneByVolatility[volatility]} className={className}>
      {volatility}
      {showLabel ? ' volatility' : null}
    </Badge>
  );
}

export default VolatilityBadge;
