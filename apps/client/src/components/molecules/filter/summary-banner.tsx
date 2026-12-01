import * as React from 'react';
import { RotateCcw } from 'lucide-react';
import { cn } from 'cn';
import { useLanguage } from '@/i18n';
import { formatCount } from '@/lib/format';
import { Button } from '@/components/atom';

export interface FilterSummaryBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  filteredCount: number;
  totalCount: number;
  onClearAll?: () => void;
  hasActiveFilters?: boolean;
  entityName?: string;
  clearLabel?: string;
}

export const FilterSummaryBanner: React.FC<FilterSummaryBannerProps> = ({
  filteredCount,
  totalCount,
  onClearAll,
  hasActiveFilters,
  entityName,
  clearLabel,
  className,
  ...props
}) => {
  const { dict, language } = useLanguage();
  const isFiltered = hasActiveFilters ?? filteredCount !== totalCount;

  const defaultEntity = dict.list.countLabel;
  const resolvedEntity = entityName ?? defaultEntity;

  const defaultClearLabel = dict.list.clearAllFilters;
  const resolvedClearLabel = clearLabel ?? defaultClearLabel;

  return (
    <div
      data-slot="filter-summary-banner"
      className={cn(
        'flex items-center justify-between gap-3 rounded-sm border border-line bg-subtle px-3 py-2 text-xs text-ink-muted',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-1.5 font-normal">
        <span>
          {dict.list.showing}{' '}
          <strong className="font-mono font-semibold text-ink">
            {formatCount(filteredCount, language)}
          </strong>{' '}
          {dict.common.of}{' '}
          <strong className="font-mono font-semibold text-ink">
            {formatCount(totalCount, language)}
          </strong>{' '}
          {resolvedEntity}
        </span>
      </div>

      {isFiltered && onClearAll && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          data-slot="filter-summary-clear-button"
          className="inline-flex items-center gap-1 text-xs font-semibold text-action hover:text-action-strong select-none"
        >
          <RotateCcw className="w-3 h-3 shrink-0" />
          <span>{resolvedClearLabel}</span>
        </Button>
      )}
    </div>
  );
};

export default FilterSummaryBanner;
