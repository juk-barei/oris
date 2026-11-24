import { useState } from 'react';
import { Badge } from '@/components/atom';
import {
  DEFAULT_SIMULATION_VALUES,
  STRATEGY_OPTIONS,
  SimulationConfigPanel,
  type SimulationFormValues,
  type SimulationNumberField,
} from '@/components/molecules/simulation';
import { useSimulation } from '@/hooks/use-simulation';
import type { Game } from '@/lib/games';
import type { GameVariant, SimulationRequest } from '@/lib/simulation/types';
import { validateSimulationParams } from '@/lib/simulation/validation';
import { SimulationResults } from './simulation-results';

export interface GameSimulatorProps {
  game: Game;
}

export function GameSimulator({ game }: GameSimulatorProps) {
  const variants = game.variants ?? [];
  const [values, setValues] = useState<SimulationFormValues>(() => ({
    ...DEFAULT_SIMULATION_VALUES,
    variantId: variants[0]?.id ?? '',
  }));
  const [comparing, setComparing] = useState(false);
  const [runComparing, setRunComparing] = useState(false);
  const simulation = useSimulation();

  const selectedVariant: GameVariant | undefined =
    variants.find((variant) => variant.id === values.variantId) ?? variants[0];
  const errors = validateSimulationParams(values);
  const canRun = Object.keys(errors).length === 0 && Boolean(selectedVariant);
  const strategyLabel =
    STRATEGY_OPTIONS.find((option) => option.value === values.strategy)
      ?.label ?? values.strategy;
  const variantLabel = selectedVariant?.label ?? 'Unknown variant';
  const resultVariantLabel = simulation.result
    ? (variants.find(
        (variant) => variant.id === simulation.result?.params.variantId,
      )?.label ?? variantLabel)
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
      simulation.result.params.tableMaxBet !== values.tableMaxBet ||
      simulation.result.params.rounds !== values.rounds ||
      simulation.result.params.players !== values.players ||
      simulation.result.params.strategy !== values.strategy ||
      simulation.result.params.seed !== values.seed ||
      comparing !== runComparing),
  );

  const handleNumberChange = (
    field: SimulationNumberField,
    value: number | undefined,
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]:
        field === 'tableMaxBet' && value === undefined
          ? undefined
          : Number.isFinite(value)
            ? value
            : Number.NaN,
    }));
  };

  const handleRun = () => {
    if (!canRun || !selectedVariant) return;

    const params = { ...values, variantId: selectedVariant.id };
    const comparisonRequests: SimulationRequest[] = comparing
      ? variants
          .filter((variant) => variant.id !== selectedVariant.id)
          .map((variant) => ({
            variant,
            params: { ...params, variantId: variant.id },
          }))
      : [];

    setRunComparing(comparing);
    simulation.run({ variant: selectedVariant, params }, comparisonRequests);
  };

  if (!selectedVariant) {
    return (
      <div className="mt-8">
        <Badge variant="warning">No simulation variants are configured.</Badge>
      </div>
    );
  }

  const comparisons = simulation.comparisons.map((result) => ({
    result,
    label:
      variants.find((variant) => variant.id === result.params.variantId)
        ?.label ?? variantLabel,
  }));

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
        comparing={comparing}
        onComparingChange={setComparing}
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
        comparisons={comparisons}
        error={simulation.error}
        variantLabel={resultVariantLabel}
        strategyLabel={resultStrategyLabel}
        stale={stale}
      />
    </div>
  );
}

export default GameSimulator;
