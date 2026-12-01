import {
  Button,
  FilterSelect,
  Label,
  NumericInput,
  ProgressBar,
  type NumericInputMode,
} from '@/components/atom';
import type { GameVariant } from '@/lib/simulation/types';
import {
  ITERATION_OPTIONS,
  SIMULATION_SLIDER_BOUNDS,
} from '@/lib/simulation/defaults';
import type { SimulationStatus } from '@/hooks/use-simulation';
import { interpolate, useLanguage } from '@/i18n';
import { formatCurrency, formatPercentValue } from '@/lib/format';
import { SECTION_LABEL_CLASS, FIELD_LABEL_CLASS } from '@/lib/utils';
import { DiscreteSliderField, SliderField } from './slider-field';
import {
  getStrategyOptions,
  type SimulationFormErrors,
  type SimulationFormValues,
  type SimulationNumberField,
} from './types';

export interface SimulationConfigPanelProps {
  variants: GameVariant[];
  selectedVariant: GameVariant;
  values: SimulationFormValues;
  errors: SimulationFormErrors;
  status: SimulationStatus;
  progress: number;
  sources: string[];
  onVariantChange: (variantId: string) => void;
  onNumberChange: (
    field: SimulationNumberField,
    value: number | undefined,
  ) => void;
  onStrategyChange: (strategy: SimulationFormValues['strategy']) => void;
  canRun: boolean;
  onRun: () => void;
  onCompareAllVariants: () => void;
  onCancel: () => void;
}

interface NumberFieldProps {
  id: string;
  label: string;
  value: number | undefined;
  optional?: boolean;
  mode?: NumericInputMode;
  hint?: string;
  error?: string;
  onChange: (value: number | undefined) => void;
}

function NumberField({
  id,
  label,
  value,
  optional = false,
  mode = 'integer',
  hint,
  error,
  onChange,
}: NumberFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className={`mb-1.5 block ${FIELD_LABEL_CLASS}`}>
        {label}
      </Label>
      <NumericInput
        id={id}
        mode={mode}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        onChange={(next) => onChange(optional ? next : (next ?? Number.NaN))}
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

export function SimulationConfigPanel({
  variants,
  selectedVariant,
  values,
  errors,
  status,
  progress,
  sources,
  onVariantChange,
  onNumberChange,
  onStrategyChange,
  canRun,
  onRun,
  onCompareAllVariants,
  onCancel,
}: SimulationConfigPanelProps) {
  const running = status === 'running';
  const { dict, language } = useLanguage();
  const strategyOptions = getStrategyOptions(dict);

  return (
    <aside
      aria-label={dict.simulation.configuration}
      className="h-fit rounded-sm border border-line bg-surface p-5 lg:sticky lg:top-20"
    >
      <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
        <div>
          <h2 className={SECTION_LABEL_CLASS}>
            {dict.simulation.configuration}
          </h2>
          <p className="mt-1 font-mono text-[10px] text-ink-muted">
            {formatPercentValue(selectedVariant.rtpPercent, 2, language)}{' '}
            {dict.simulation.publishedRtp} ·{' '}
            {formatPercentValue(selectedVariant.houseEdgePercent, 2, language)}{' '}
            {dict.simulation.houseEdge}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <Label
            htmlFor="simulation-variant"
            className={`mb-1.5 block ${FIELD_LABEL_CLASS}`}
          >
            {dict.simulation.ruleVariant}
          </Label>
          <FilterSelect
            id="simulation-variant"
            value={values.variantId}
            onChange={onVariantChange}
            options={variants.map((variant) => ({
              value: variant.id,
              label: variant.label,
            }))}
            wrapperClassName="w-full"
            className="w-full"
          />
        </div>

        <div>
          <Label
            htmlFor="simulation-strategy"
            className={`mb-1.5 block ${FIELD_LABEL_CLASS}`}
          >
            {dict.simulation.bettingProgression}
          </Label>
          <FilterSelect
            id="simulation-strategy"
            value={values.strategy}
            onChange={(value) =>
              onStrategyChange(value as SimulationFormValues['strategy'])
            }
            options={strategyOptions}
            wrapperClassName="w-full"
            className="w-full"
          />
        </div>

        <div className="space-y-5">
          <SliderField
            id="simulation-bankroll"
            label={dict.simulation.startingBankroll}
            value={values.bankroll}
            mode="decimal"
            min={SIMULATION_SLIDER_BOUNDS.bankroll.min}
            max={SIMULATION_SLIDER_BOUNDS.bankroll.max}
            step={SIMULATION_SLIDER_BOUNDS.bankroll.step}
            hint={dict.simulation.bankrollHint}
            error={errors.bankroll}
            formatValue={(value) => formatCurrency(value, 0, language)}
            onChange={(value) => onNumberChange('bankroll', value)}
          />
          <SliderField
            id="simulation-wager"
            label={dict.simulation.baseWagerSize}
            value={values.baseWager}
            mode="decimal"
            min={SIMULATION_SLIDER_BOUNDS.baseWager.min}
            max={SIMULATION_SLIDER_BOUNDS.baseWager.max}
            step={SIMULATION_SLIDER_BOUNDS.baseWager.step}
            hint={dict.simulation.baseWagerHint}
            error={errors.baseWager}
            formatValue={(value) => formatCurrency(value, 0, language)}
            onChange={(value) => onNumberChange('baseWager', value)}
          />
          <SliderField
            id="simulation-rounds"
            label={dict.simulation.roundsHorizon}
            value={values.rounds}
            min={SIMULATION_SLIDER_BOUNDS.rounds.min}
            max={SIMULATION_SLIDER_BOUNDS.rounds.max}
            step={SIMULATION_SLIDER_BOUNDS.rounds.step}
            hint={dict.simulation.roundsHint}
            error={errors.rounds}
            onChange={(value) => onNumberChange('rounds', value)}
          />
          <DiscreteSliderField
            id="simulation-players"
            label={dict.simulation.iterationCount}
            value={values.players}
            options={ITERATION_OPTIONS}
            hint={dict.simulation.iterationHint}
            error={errors.players}
            onChange={(value) => onNumberChange('players', value)}
          />
        </div>

        <NumberField
          id="simulation-table-max-bet"
          label={dict.simulation.tableMaxBet}
          value={values.tableMaxBet}
          mode="decimal"
          optional
          hint={dict.simulation.tableMaxBetHint}
          error={errors.tableMaxBet}
          onChange={(value) => onNumberChange('tableMaxBet', value)}
        />

        <NumberField
          id="simulation-seed"
          label={dict.simulation.randomSeed}
          value={values.seed}
          hint={dict.simulation.randomSeedHint}
          error={errors.seed}
          onChange={(value) => onNumberChange('seed', value)}
        />

        {running ? (
          <div className="space-y-3">
            <ProgressBar
              value={progress}
              label={interpolate(dict.simulation.simulatingProgress, {
                percent: Math.round(progress * 100),
              })}
            />
            <Button
              type="button"
              variant="outline"
              className="w-full text-xs font-semibold"
              onClick={onCancel}
            >
              {dict.simulation.cancelRun}
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            <Button
              type="button"
              className="w-full text-xs font-semibold"
              disabled={!canRun}
              onClick={onRun}
            >
              {dict.simulation.runSimulation}
            </Button>
            {variants.length > 1 && (
              <Button
                type="button"
                variant="outline"
                className="w-full text-xs font-semibold"
                disabled={!canRun}
                onClick={onCompareAllVariants}
              >
                {dict.simulation.compareAllVariants} ({variants.length})
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <h3 className={SECTION_LABEL_CLASS}>{dict.simulation.ruleSet}</h3>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          {selectedVariant.ruleSet}
        </p>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <h3 className={SECTION_LABEL_CLASS}>{dict.simulation.sources}</h3>
        <ul className="mt-2 space-y-2 text-xs text-ink-muted">
          {sources.map((source) => (
            <li key={source} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1 h-1.5 w-1.5 shrink-0 bg-action"
              />
              {source}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 rounded-sm border border-line-strong bg-subtle px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
        {dict.simulation.previewNote}
      </p>
    </aside>
  );
}

export default SimulationConfigPanel;
