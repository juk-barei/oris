import * as React from 'react';
import { cn } from 'cn';
import { IndicatorDot } from './indicator-dot';
import { getTranslation } from '@/i18n';

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: 'active' | 'suspended' | 'pending' | 'inactive' | string;
  label?: string;
  showDot?: boolean;
  size?: 'sm' | 'default' | 'lg';
  language?: 'km' | 'en';
}

const statusVariants: Record<
  string,
  {
    bg: string;
    text: string;
    border: string;
    dot: string;
    defaultEn: string;
    defaultKm: string;
  }
> = {
  active: {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
    dot: 'bg-green-600',
    defaultEn: 'Active',
    defaultKm: 'សកម្ម',
  },
  suspended: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    dot: 'bg-red-600',
    defaultEn: 'Suspended',
    defaultKm: 'ផ្អាក',
  },
  pending: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-600',
    defaultEn: 'Pending',
    defaultKm: 'រង់ចាំ',
  },
  inactive: {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    border: 'border-gray-300',
    dot: 'bg-gray-400',
    defaultEn: 'Inactive',
    defaultKm: 'អសកម្ម',
  },
};

const sizeStyles = {
  sm: 'px-1.5 py-0.2 text-[9px] gap-1',
  default: 'px-2 py-0.5 text-[10px] gap-1.5',
  lg: 'px-2.5 py-1 text-xs gap-1.5',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  showDot = true,
  size = 'default',
  language = 'en',
  className,
  ...props
}) => {
  const dict = getTranslation(language);
  const normalizedKey = status.toLowerCase();
  const config =
    statusVariants[normalizedKey] ?? {
      bg: 'bg-gray-100',
      text: 'text-gray-600',
      border: 'border-gray-300',
      dot: 'bg-gray-400',
      defaultEn: status,
      defaultKm: status,
    };

  const translatedStatus = (dict.status as Record<string, string>)[normalizedKey];
  const resolvedLabel = label ?? translatedStatus ?? (language === 'km' ? config.defaultKm : config.defaultEn);

  return (
    <span
      data-slot="status-badge"
      className={cn(
        'inline-flex items-center rounded-sm border font-semibold select-none',
        config.bg,
        config.text,
        config.border,
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {showDot && <IndicatorDot size="xs" colorClass={config.dot} />}
      <span>{resolvedLabel}</span>
    </span>
  );
};

export default StatusBadge;
