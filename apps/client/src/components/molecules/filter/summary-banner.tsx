import * as React from 'react';
import { RotateCcw } from 'lucide-react';
import { cn } from 'cn';
import { getTranslation } from '@/i18n';
import { Button } from '@/components/atom';

export interface FilterSummaryBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  filteredCount: number;
  totalCount: number;
  onClearAll?: () => void;
  hasActiveFilters?: boolean;
  entityName?: string;
  clearLabel?: string;
  language?: 'km' | 'en';
}

export const FilterSummaryBanner: React.FC<FilterSummaryBannerProps> = ({
  filteredCount,
  totalCount,
  onClearAll,
  hasActiveFilters,
  entityName,
  clearLabel,
  language = 'en',
  className,
  ...props
}) => {
  const dict = getTranslation(language);
  const isFiltered = hasActiveFilters ?? filteredCount !== totalCount;

  const defaultEntity = dict.list.countLabel;
  const resolvedEntity = entityName ?? defaultEntity;

  const defaultClearLabel = dict.list.clearAllFilters;
  const resolvedClearLabel = clearLabel ?? defaultClearLabel;

  return (
    <div
      data-slot="filter-summary-banner"
      className={cn(
        'flex items-center justify-between gap-3 rounded-sm border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-1.5 font-normal">
        <span>
          {dict.list.showing}{' '}
          <strong className="font-mono font-semibold text-gray-900">
            {filteredCount.toLocaleString()}
          </strong>{' '}
          {dict.common.of}{' '}
          <strong className="font-mono font-semibold text-gray-900">
            {totalCount.toLocaleString()}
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
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-blue-800 select-none"
        >
          <RotateCcw className="w-3 h-3 shrink-0" />
          <span>{resolvedClearLabel}</span>
        </Button>
      )}
    </div>
  );
};

export default FilterSummaryBanner;
