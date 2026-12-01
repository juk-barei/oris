import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { useLanguage } from '@/i18n';
import { formatCount } from '@/lib/format';

export type FilterPillActiveVariant = 'dark' | 'action';

const filterPillVariants = cva(
  'inline-flex items-center justify-center gap-1.5 rounded-sm border text-xs font-medium leading-normal cursor-pointer select-none transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      activeVariant: {
        dark: '',
        action: '',
      },
      isActive: {
        true: '',
        false:
          'bg-surface text-ink-muted border-line-strong hover:bg-subtle hover:text-ink',
      },
      size: {
        sm: 'min-h-6 px-2.5 text-[11px]',
        default: 'min-h-7 px-3 text-xs',
        lg: 'min-h-8 px-4 text-sm',
      },
    },
    compoundVariants: [
      {
        isActive: true,
        activeVariant: 'dark',
        className: 'bg-ink text-on-action border-ink hover:bg-ink/90',
      },
      {
        isActive: true,
        activeVariant: 'action',
        className:
          'bg-action text-on-action border-action hover:bg-action-strong',
      },
    ],
    defaultVariants: {
      activeVariant: 'dark',
      isActive: false,
      size: 'default',
    },
  },
);

export interface FilterPillProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>,
    VariantProps<typeof filterPillVariants> {
  label: string;
  isActive: boolean;
  onClick: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  activeVariant?: FilterPillActiveVariant;
  count?: number;
  icon?: React.ReactNode;
}

export const FilterPill: React.FC<FilterPillProps> = ({
  label,
  isActive,
  onClick,
  activeVariant = 'dark',
  count,
  icon,
  size = 'default',
  className,
  type = 'button',
  children,
  ...props
}) => {
  const { language } = useLanguage();

  return (
    <button
      type={type}
      data-slot="filter-pill"
      data-active={isActive ? 'true' : 'false'}
      aria-pressed={isActive}
      onClick={onClick}
      className={cn(
        filterPillVariants({
          activeVariant,
          isActive,
          size,
          className,
        }),
      )}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={cn(
            'ml-0.5 px-1.5 py-0.2 rounded-sm font-mono text-[10px] font-semibold',
            isActive
              ? 'bg-surface/20 text-on-action'
              : 'bg-subtle text-ink-muted',
          )}
        >
          {formatCount(count, language)}
        </span>
      )}
      {children}
    </button>
  );
};

export { filterPillVariants };
export default FilterPill;
