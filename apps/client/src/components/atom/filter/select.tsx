import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from 'cn';

export interface FilterSelectOption {
  label: string;
  value: string;
}

export interface FilterSelectProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'value' | 'onChange'
> {
  value: string;
  onChange: (val: string) => void;
  options: FilterSelectOption[];
  placeholder?: string;
  wrapperClassName?: string;
}

export const FilterSelect: React.FC<FilterSelectProps> = ({
  value,
  onChange,
  options,
  placeholder,
  className,
  wrapperClassName,
  disabled,
  ...props
}) => {
  return (
    <div className={cn('relative inline-flex items-center', wrapperClassName)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        data-slot="filter-select"
        className={cn(
          'appearance-none rounded-sm bg-surface pl-3 pr-8 py-1.5 text-xs font-medium leading-normal text-ink border border-line-strong hover:border-line-strong focus:border-action focus:outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 h-3.5 w-3.5 shrink-0 pointer-events-none text-ink-subtle" />
    </div>
  );
};

export default FilterSelect;
