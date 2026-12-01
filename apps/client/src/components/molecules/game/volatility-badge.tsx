import { Badge } from '@/components/atom';
import type { GameVolatility } from '@/lib/games';
import { interpolate, useLanguage } from '@/i18n';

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
  const { dict } = useLanguage();
  const level =
    volatility === 'Low'
      ? dict.volatility.low
      : volatility === 'Medium'
        ? dict.volatility.medium
        : dict.volatility.high;

  return (
    <Badge variant="outline" className={className}>
      {showLabel ? interpolate(dict.volatility.label, { level }) : level}
    </Badge>
  );
}

export default VolatilityBadge;
