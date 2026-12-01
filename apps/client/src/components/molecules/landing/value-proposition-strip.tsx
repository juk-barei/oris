import { cn, SECTION_LABEL_CLASS } from '@/lib/utils';
import { useLanguage } from '@/i18n';

export interface ValuePropItem {
  title: string;
  body: string;
}

export interface ValuePropositionStripProps {
  items?: readonly ValuePropItem[];
  className?: string;
}

export function ValuePropositionStrip({
  items,
  className,
}: ValuePropositionStripProps) {
  const { dict } = useLanguage();
  const defaultItems: readonly ValuePropItem[] = [
    {
      title: dict.landingValueProps.houseEdgeTitle,
      body: dict.landingValueProps.houseEdgeBody,
    },
    {
      title: dict.landingValueProps.strategiesTitle,
      body: dict.landingValueProps.strategiesBody,
    },
    {
      title: dict.landingValueProps.rulesTitle,
      body: dict.landingValueProps.rulesBody,
    },
  ];
  const resolvedItems = items ?? defaultItems;

  return (
    <div
      role="region"
      aria-label={dict.landingValueProps.sectionLabel}
      className={cn('mt-10 border-t border-line pt-8', className)}
    >
      <p className={SECTION_LABEL_CLASS}>
        {dict.landingValueProps.sectionLabel}
      </p>
      <ul className="mt-4 grid gap-6 md:grid-cols-3">
        {resolvedItems.map((item) => (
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
