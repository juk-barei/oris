import { useLanguage } from '@/i18n';
import { cn } from '@/lib/utils';

export interface MethodologyCardItem {
  title: string;
  body: string;
}

export interface MethodologySectionProps {
  items?: readonly MethodologyCardItem[];
  className?: string;
}

export function MethodologySection({
  items,
  className,
}: MethodologySectionProps) {
  const { dict } = useLanguage();
  const defaultItems: readonly MethodologyCardItem[] = [
    {
      title: dict.landingMethodology.oneVocabularyTitle,
      body: dict.landingMethodology.oneVocabularyBody,
    },
    {
      title: dict.landingMethodology.sampleSizeTitle,
      body: dict.landingMethodology.sampleSizeBody,
    },
    {
      title: dict.landingMethodology.reproducibleTitle,
      body: dict.landingMethodology.reproducibleBody,
    },
  ];
  const resolvedItems = items ?? defaultItems;

  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className={cn('border-t border-line bg-subtle', className)}
    >
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2
          id="methodology-heading"
          className="text-2xl font-bold tracking-tight"
        >
          {dict.landingMethodology.title}
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-ink-muted">
          {dict.landingMethodology.description}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {resolvedItems.map((item) => (
            <article
              key={item.title}
              className="rounded-sm border border-line-strong bg-surface p-5"
            >
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MethodologySection;
