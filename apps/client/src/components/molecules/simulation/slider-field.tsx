import { Label, NumericInput, type NumericInputMode } from '@/components/atom';
import { FIELD_LABEL_CLASS } from '@/lib/utils';
import { interpolate, useLanguage } from '@/i18n';
import { formatCount } from '@/lib/format';

export interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  mode?: NumericInputMode;
  hint?: string;
  error?: string;
  formatValue?: (value: number) => string;
  onChange: (value: number) => void;
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function SliderField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  mode = 'integer',
  hint,
  error,
  formatValue = (next) => String(next),
  onChange,
}: SliderFieldProps) {
  const { dict } = useLanguage();
  const valid = Number.isFinite(value);
  const sliderValue = valid ? Math.min(max, Math.max(min, value)) : min;
  const description = describedBy(id, error, hint);

  return (
    <div data-slot="slider-field">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id} className={FIELD_LABEL_CLASS}>
          {label}
        </Label>
        <NumericInput
          id={id}
          mode={mode}
          value={valid ? value : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={description}
          onChange={(next) => onChange(next ?? Number.NaN)}
          className="h-8 w-24 text-right text-xs"
        />
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        aria-label={interpolate(dict.simulation.sliderAria, { label })}
        aria-invalid={Boolean(error)}
        aria-describedby={description}
        aria-valuetext={formatValue(sliderValue)}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="mt-2 w-full cursor-pointer accent-action"
      />

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-[11px] text-negative"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1 text-[11px] text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export interface DiscreteSliderFieldProps {
  id: string;
  label: string;
  value: number;
  options: readonly number[];
  hint?: string;
  error?: string;
  onChange: (value: number) => void;
}

export function DiscreteSliderField({
  id,
  label,
  value,
  options,
  hint,
  error,
  onChange,
}: DiscreteSliderFieldProps) {
  const { dict, language } = useLanguage();
  const listId = `${id}-options`;
  const valid = Number.isFinite(value);
  const selectedIndex = options.indexOf(value);
  const sliderIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const description = describedBy(id, error, hint);
  const format = (next: number) => formatCount(next, language);

  return (
    <div data-slot="discrete-slider-field">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id} className={FIELD_LABEL_CLASS}>
          {label}
        </Label>
        <NumericInput
          id={id}
          mode="integer"
          list={listId}
          value={valid ? value : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={description}
          onChange={(next) => onChange(next ?? Number.NaN)}
          className="h-8 w-24 text-right text-xs"
        />
        <datalist id={listId}>
          {options.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      </div>

      <input
        type="range"
        min={0}
        max={Math.max(0, options.length - 1)}
        step={1}
        value={sliderIndex}
        aria-label={interpolate(dict.simulation.sliderAria, { label })}
        aria-describedby={description}
        aria-valuetext={format(options[sliderIndex])}
        onChange={(event) => {
          const option = options[event.target.valueAsNumber];
          if (option !== undefined) onChange(option);
        }}
        className="mt-2 w-full cursor-pointer accent-action"
      />

      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-ink-subtle">
        <span>{format(options[0])}</span>
        <span>{format(options[options.length - 1])}</span>
      </div>

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-[11px] text-negative"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1 text-[11px] text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
