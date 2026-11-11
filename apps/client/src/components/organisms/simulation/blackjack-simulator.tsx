import { useState } from 'react';
import { Badge } from '@/components/atom';
import {
  DEFAULT_SIMULATION_VALUES,
  STRATEGY_OPTIONS,
  SimulationConfigPanel,
  type SimulationFormErrors,
  type SimulationFormValues,
  type SimulationNumberField,
} from '@/components/molecules/simulation';
import { useSimulation } from '@/hooks/use-simulation';
import type { Game } from '@/lib/games';
import type { GameVariant } from '@/lib/simulation/types';
import { SimulationResults } from './simulation-results';

export interface BlackjackSimulatorProps {
  game: Game;
}

function validate(values: SimulationFormValues): SimulationFormErrors {
  const errors: SimulationFormErrors = {};

  if (!Number.isFinite(values.bankroll) || values.bankroll <= 0) {
    errors.bankroll = 'Enter a bankroll above $0.';
  }
  if (!Number.isFinite(values.baseWager) || values.baseWager <= 0) {
    errors.baseWager = 'Enter a wager above $0.';
  } else if (values.baseWager > values.bankroll) {
    errors.baseWager = 'The base wager cannot exceed the bankroll.';
  }
  if (
    !Number.isInteger(values.rounds) ||
    values.rounds < 1 ||
    values.rounds > 5_000
  ) {
    errors.rounds = 'Use 1–5,000 whole rounds.';
  }
  if (
    !Number.isInteger(values.players) ||
    values.players < 1 ||
    values.players > 50_000
  ) {
    errors.players = 'Use 1–50,000 whole players.';
  }
  if (!Number.isInteger(values.seed) || values.seed < 0) {
    errors.seed = 'Use a non-negative whole-number seed.';
  }

  return errors;
}

export function BlackjackSimulator({ game }: BlackjackSimulatorProps) {
  const variants = game.variants ?? [];
  const [values, setValues] = useState<SimulationFormValues>(() => ({
    ...DEFAULT_SIMULATION_VALUES,
    variantId: variants[0]?.id ?? '',
  }));
  const simulation = useSimulation();

  const selectedVariant: GameVariant | undefined =
    variants.find((variant) => variant.id === values.variantId) ?? variants[0];
  const errors = validate(values);
  const canRun = Object.keys(errors).length === 0 && Boolean(selectedVariant);
  const strategyLabel =
    STRATEGY_OPTIONS.find((option) => option.value === values.strategy)?.label ??
    values.strategy;
  const variantLabel = selectedVariant?.label ?? 'Unknown variant';
  const resultVariantLabel = simulation.result
    ? (variants.find((variant) => variant.id === simulation.result?.params.variantId)
        ?.label ?? variantLabel)
    : variantLabel;
  const resultStrategyLabel = simulation.result
    ? (STRATEGY_OPTIONS.find(
        (option) => option.value === simulation.result?.params.strategy,
      )?.label ?? simulation.result.params.strategy)
    : strategyLabel;

  const stale = Boolean(
    simulation.result &&
      (simulation.result.params.variantId !== values.variantId ||
        simulation.result.params.bankroll !== values.bankroll ||
        simulation.result.params.baseWager !== values.baseWager ||
        simulation.result.params.rounds !== values.rounds ||
        simulation.result.params.players !== values.players ||
        simulation.result.params.strategy !== values.strategy ||
        simulation.result.params.seed !== values.seed),
  );

  const handleNumberChange = (field: SimulationNumberField, value: number) => {
    setValues((previous) => ({
      ...previous,
      [field]: Number.isFinite(value) ? value : Number.NaN,
    }));
  };

  const handleRun = () => {
    if (!canRun || !selectedVariant) return;
    simulation.run({
      variant: selectedVariant,
      params: { ...values, variantId: selectedVariant.id },
    });
  };

  if (!selectedVariant) {
    return (
      <div className="mt-8">
        <Badge variant="warning">No simulation variants are configured.</Badge>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <SimulationConfigPanel
        variants={variants}
        selectedVariant={selectedVariant}
        values={values}
        errors={errors}
        status={simulation.status}
        progress={simulation.progress}
        sources={game.sources}
        onVariantChange={(variantId) =>
          setValues((previous) => ({ ...previous, variantId }))
        }
        onNumberChange={handleNumberChange}
        onStrategyChange={(strategy) =>
          setValues((previous) => ({ ...previous, strategy }))
        }
        onRun={handleRun}
        onCancel={simulation.cancel}
      />

      <SimulationResults
        status={simulation.status}
        progress={simulation.progress}
        result={simulation.result}
        error={simulation.error}
        variantLabel={resultVariantLabel}
        strategyLabel={resultStrategyLabel}
        stale={stale}
      />
    </div>
  );
}

export default BlackjackSimulator;
