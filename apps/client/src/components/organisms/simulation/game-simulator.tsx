import { useState } from 'react';
import { Badge } from '@/components/atom';
import {
  getStrategyOptions,
  SimulationConfigPanel,
  type SimulationFormErrors,
  type SimulationFormValues,
  type SimulationNumberField,
} from '@/components/molecules/simulation';
import { useSimulation } from '@/hooks/use-simulation';
import { useLanguage } from '@/i18n';
import { DEFAULT_SIMULATION_VALUES } from '@/lib/simulation/defaults';
import type { Game } from '@/lib/games';
import type { SimulationSearch } from '@/lib/simulation/search';
import type {
  GameVariant,
  SimulationParams,
  SimulationRequest,
} from '@/lib/simulation/types';
import {
  validateSimulationFormValues,
  type SimulationValidationCode,
} from '@/lib/simulation/validation';
import { SimulationResults } from './simulation-results';

export interface GameSimulatorProps {
  game: Game;
  initialSearch?: SimulationSearch;
  onConfigChange?: (values: SimulationParams, comparing: boolean) => void;
}

function resolveInitialValues(
  variants: GameVariant[],
  search?: SimulationSearch,
): SimulationFormValues {
  const requestedVariant = search?.variantId;
  const variantId =
    requestedVariant &&
    variants.some((variant) => variant.id === requestedVariant)
      ? requestedVariant
      : (variants[0]?.id ?? '');

  return {
    variantId,
    bankroll: search?.bankroll ?? DEFAULT_SIMULATION_VALUES.bankroll,
    baseWager: search?.baseWager ?? DEFAULT_SIMULATION_VALUES.baseWager,
    rounds: search?.rounds ?? DEFAULT_SIMULATION_VALUES.rounds,
    players: search?.players ?? DEFAULT_SIMULATION_VALUES.players,
    strategy: search?.strategy ?? DEFAULT_SIMULATION_VALUES.strategy,
    seed: search?.seed ?? DEFAULT_SIMULATION_VALUES.seed,
    tableMaxBet: search?.tableMaxBet,
  };
}

export function GameSimulator({
  game,
  initialSearch,
  onConfigChange,
}: GameSimulatorProps) {
  const variants = game.variants ?? [];
  const [values, setValues] = useState<SimulationFormValues>(() =>
    resolveInitialValues(variants, initialSearch),
  );
  const [comparing, setComparing] = useState(
    () => initialSearch?.compare ?? false,
  );
  const [runComparing, setRunComparing] = useState(false);
  const simulation = useSimulation();
  const { dict } = useLanguage();
  const strategyOptions = getStrategyOptions(dict);

  const selectedVariant: GameVariant | undefined =
    variants.find((variant) => variant.id === values.variantId) ?? variants[0];
  const errors = validateSimulationFormValues(values);
  const validationMessages: Record<SimulationValidationCode, string> = {
    'strategy.unsupported': dict.simulation.invalidStrategy,
    'baseWager.invalid': dict.simulation.invalidBaseWager,
    'baseWager.exceedsBankroll': dict.simulation.baseWagerExceedsBankroll,
    'tableMaxBet.invalid': dict.simulation.invalidTableMaxBet,
    'bankroll.invalid': dict.simulation.invalidBankroll,
    'rounds.invalid': dict.simulation.invalidRounds,
    'players.invalid': dict.simulation.invalidPlayers,
    'players.preset': dict.simulation.invalidIteration,
    'seed.invalid': dict.simulation.invalidSeed,
  };
  const formErrors = Object.fromEntries(
    Object.entries(errors).map(([field, code]) => [
      field,
      validationMessages[code],
    ]),
  ) as SimulationFormErrors;
  const canRun = Object.keys(errors).length === 0 && Boolean(selectedVariant);
  const strategyLabel =
    strategyOptions.find((option) => option.value === values.strategy)?.label ??
    values.strategy;
  const variantLabel = selectedVariant?.label ?? dict.simulation.unknownVariant;
  const resultVariant: GameVariant | undefined = simulation.result
    ? variants.find(
        (variant) => variant.id === simulation.result?.params.variantId,
      )
    : undefined;
  const resultVariantLabel = resultVariant?.label ?? variantLabel;
  const resultStrategyLabel = simulation.result
    ? (strategyOptions.find(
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

  const updateValues = (next: SimulationFormValues) => {
    setValues(next);
    if (
      onConfigChange &&
      Object.keys(validateSimulationFormValues(next)).length === 0
    ) {
      onConfigChange(next, comparing);
    }
  };

  const updateComparing = (next: boolean) => {
    setComparing(next);
    if (
      onConfigChange &&
      Object.keys(validateSimulationFormValues(values)).length === 0
    ) {
      onConfigChange(values, next);
    }
  };

  const handleNumberChange = (
    field: SimulationNumberField,
    value: number | undefined,
  ) => {
    updateValues({
      ...values,
      [field]:
        field === 'tableMaxBet' && value === undefined
          ? undefined
          : Number.isFinite(value)
            ? value
            : Number.NaN,
    });
  };

  const runWithMode = (compareAll: boolean) => {
    if (!canRun || !selectedVariant) return;

    const params = { ...values, variantId: selectedVariant.id };
    const comparisonRequests: SimulationRequest[] = compareAll
      ? variants
          .filter((variant) => variant.id !== selectedVariant.id)
          .map((variant) => ({
            variant,
            params: { ...params, variantId: variant.id },
          }))
      : [];

    updateComparing(compareAll);
    setRunComparing(compareAll);
    simulation.run({ variant: selectedVariant, params }, comparisonRequests);
  };

  const handleRun = () => runWithMode(false);
  const handleCompareAllVariants = () => runWithMode(true);

  if (!selectedVariant) {
    return (
      <div className="mt-8">
        <Badge variant="warning">{dict.simulation.noVariants}</Badge>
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
        errors={formErrors}
        status={simulation.status}
        progress={simulation.progress}
        sources={game.sources}
        onVariantChange={(variantId) => updateValues({ ...values, variantId })}
        onNumberChange={handleNumberChange}
        onStrategyChange={(strategy) => updateValues({ ...values, strategy })}
        canRun={canRun}
        onRun={handleRun}
        onCompareAllVariants={handleCompareAllVariants}
        onCancel={simulation.cancel}
      />

      <SimulationResults
        status={simulation.status}
        progress={simulation.progress}
        result={simulation.result}
        comparisons={comparisons}
        variantLabel={resultVariantLabel}
        strategyLabel={resultStrategyLabel}
        stale={stale}
        resultVariant={resultVariant}
        gameName={game.name}
      />
    </div>
  );
}

export default GameSimulator;
