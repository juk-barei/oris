import { cn, SECTION_LABEL_CLASS } from '@/lib/utils';
import { en } from '@/i18n';

export interface ValuePropItem {
  title: string;
  body: string;
}

export interface ValuePropositionStripProps {
  items?: readonly ValuePropItem[];
  className?: string;
}

const defaultItems: readonly ValuePropItem[] = [
  {
    title: en.landingValueProps.houseEdgeTitle,
    body: en.landingValueProps.houseEdgeBody,
  },
  {
    title: en.landingValueProps.strategiesTitle,
    body: en.landingValueProps.strategiesBody,
  },
  {
    title: en.landingValueProps.rulesTitle,
    body: en.landingValueProps.rulesBody,
  },
];

export function ValuePropositionStrip({
  items = defaultItems,
  className,
}: ValuePropositionStripProps) {
  return (
    <div
      role="region"
      aria-label={en.landingValueProps.sectionLabel}
      className={cn('mt-10 border-t border-line pt-8', className)}
    >
      <p className={SECTION_LABEL_CLASS}>{en.landingValueProps.sectionLabel}</p>
      <ul className="mt-4 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.title}>
            <h2 className="text-sm font-semibold text-ink">{item.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ValuePropositionStrip;
