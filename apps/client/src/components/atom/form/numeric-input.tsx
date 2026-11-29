import * as React from 'react';
import { cn } from '@/lib/utils';
import { Input } from './input';

export type NumericInputMode = 'integer' | 'decimal';

export interface NumericInputProps extends Omit<
  React.ComponentProps<'input'>,
  'type' | 'value' | 'onChange' | 'inputMode'
> {
  value: number | undefined;
  mode?: NumericInputMode;
  onChange: (value: number | undefined) => void;
}

function sanitize(value: string, mode: NumericInputMode): string {
  if (mode === 'integer') {
    return value.replace(/\D+/g, '');
  }

  const withDigitsAndDots = value.replace(/[^\d.]/g, '');
  const firstDot = withDigitsAndDots.indexOf('.');

  if (firstDot === -1) return withDigitsAndDots;

  return (
    withDigitsAndDots.slice(0, firstDot + 1) +
    withDigitsAndDots.slice(firstDot + 1).replace(/\./g, '')
  );
}

function parseNumeric(value: string): number | undefined {
  if (value === '' || value === '.') return undefined;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function toDraft(value: number | undefined): string {
  return value !== undefined && Number.isFinite(value) ? String(value) : '';
}

export function NumericInput({
  value,
  mode = 'integer',
  onChange,
  onBlur,
  className,
  ...props
}: NumericInputProps) {
  const [draft, setDraft] = React.useState(() => toDraft(value));
  const lastValue = React.useRef(value);

  React.useEffect(() => {
    if (!Object.is(value, lastValue.current)) {
      lastValue.current = value;
      setDraft(toDraft(value));
    }
  }, [value]);

  return (
    <Input
      {...props}
      type="text"
      inputMode={mode === 'decimal' ? 'decimal' : 'numeric'}
      pattern={mode === 'decimal' ? '[0-9]*[.]?[0-9]*' : '[0-9]*'}
      autoComplete="off"
      spellCheck={false}
      value={draft}
      onChange={(event) => {
        const sanitized = sanitize(event.target.value, mode);
        const parsed = parseNumeric(sanitized);
        setDraft(sanitized);
        lastValue.current = parsed;
        onChange(parsed);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        const parsed = parseNumeric(draft);
        setDraft(parsed !== undefined ? String(parsed) : '');
        lastValue.current = parsed;
        if (!Object.is(parsed, value)) onChange(parsed);
      }}
      className={cn('font-mono', className)}
    />
  );
}

export default NumericInput;
