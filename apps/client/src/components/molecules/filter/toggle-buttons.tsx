import * as React from 'react';
import { Route as RouteIcon, SlidersHorizontal } from 'lucide-react';
import { cn } from 'cn';
import { IndicatorDot, Button } from '@/components/atom';
import { getTranslation } from '@/i18n';

export interface FilterToggleButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  isRouteActive?: boolean;
  hasRouteFilter?: boolean;
  onToggleRoute?: () => void;
  routeLabel?: string;

  isFilterActive?: boolean;
  hasActiveFilters?: boolean;
  activeFilterCount?: number;
  onToggleFilter?: () => void;
  filterLabel?: string;

  language?: 'km' | 'en';
}

export const FilterToggleButtons: React.FC<FilterToggleButtonsProps> = ({
  isRouteActive = false,
  hasRouteFilter = false,
  onToggleRoute,
  routeLabel,

  isFilterActive = false,
  hasActiveFilters = false,
  activeFilterCount,
  onToggleFilter,
  filterLabel,

  language = 'en',
  className,
  ...props
}) => {
  const dict = getTranslation(language);
  const defaultRouteLabel = dict.list.route;
  const defaultFilterLabel = dict.list.filters;

  const resolvedRouteLabel = routeLabel ?? defaultRouteLabel;
  const resolvedFilterLabel = filterLabel ?? defaultFilterLabel;

  const showFilterDot = hasActiveFilters || (activeFilterCount !== undefined && activeFilterCount > 0);

  return (
    <div
      data-slot="filter-toggle-buttons"
      className={cn('inline-flex items-center gap-2', className)}
      {...props}
    >
      {/* Route Toggle Button */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onToggleRoute}
        aria-pressed={isRouteActive}
        data-slot="route-toggle-button"
        className={cn(
          'relative inline-flex items-center justify-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold select-none',
          isRouteActive
            ? 'border-primary bg-blue-50 text-primary'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
        )}
      >
        <RouteIcon className="w-3.5 h-3.5 shrink-0" />
        <span>{resolvedRouteLabel}</span>
        {hasRouteFilter && (
          <IndicatorDot
            size="sm"
            colorClass="bg-primary"
            className="ml-0.5"
          />
        )}
      </Button>

      {/* Advanced Filters Toggle Button */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onToggleFilter}
        aria-pressed={isFilterActive}
        data-slot="filter-toggle-button"
        className={cn(
          'relative inline-flex items-center justify-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold select-none',
          isFilterActive
            ? 'border-primary bg-blue-50 text-primary'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
        )}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
        <span>{resolvedFilterLabel}</span>
        {showFilterDot && (
          <IndicatorDot
            size="sm"
            colorClass="bg-primary"
            className="ml-0.5"
          />
        )}
        {activeFilterCount !== undefined && activeFilterCount > 0 && (
          <span className="ml-0.5 rounded-sm bg-primary px-1.5 py-0.2 font-mono text-[10px] font-semibold text-white">
            {activeFilterCount}
          </span>
        )}
      </Button>
    </div>
  );
};

export default FilterToggleButtons;
