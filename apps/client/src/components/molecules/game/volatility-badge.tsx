import { Badge } from '@/components/atom';
import type { GameVolatility } from '@/lib/games';

export interface VolatilityBadgeProps {
  volatility: GameVolatility;
  showLabel?: boolean;
  className?: string;
}

/**
 * Volatility is a neutral risk band, not a good/bad state. Keep it in the
 * ordinary border/ink palette; the word carries the meaning.
 */
export function VolatilityBadge({
  volatility,
  showLabel = true,
  className,
}: VolatilityBadgeProps) {
  return (
    <Badge variant="outline" className={className}>
      {volatility}
      {showLabel ? ' volatility' : null}
    </Badge>
  );
}

export default VolatilityBadge;
