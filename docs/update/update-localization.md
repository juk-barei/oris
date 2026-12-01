# Localization update

Oris now supports English (`en`) and Khmer (`km`) across the application shell,
catalog, game detail pages, simulation workspace, charts, export controls, and
pedagogical explanations.

## Decisions

- A single language provider wraps the root route. It reads the persisted
  `oris.language` preference, exposes the active dictionary through
  `useLanguage`, updates `document.documentElement.lang`, and persists explicit
  changes. English is the fallback when no valid preference exists.
- Both header variants render a native language selector. The options are
  language autonyms (`English`, `ខ្មែរ`) so the control remains recognizable
  from either language.
- Components read the active dictionary from the provider. Module-level
  translated constants were removed, so a language switch does not need a page
  reload.
- Simulation validation returns stable error codes. The form maps codes to
  localized messages; engine and worker diagnostics are not rendered as
  user-facing English copy.
- Shared formatters in `src/lib/format.ts` use `Intl.NumberFormat` with
  `en-US` and `km-KH`. Currency, percentages, signed values, counts, durations,
  and compact chart labels are localized; numeric and monetary values keep the
  monospace data style.
- Khmer typography uses the existing Hanuman face and Khmer-scoped line-height
  rules. Text controls use minimum heights instead of fixed heights so Khmer
  diacritics and stacked vowels are not clipped.
- Catalog game names, descriptions, categories, volatility tiers, rule-set
  text, and source citations remain catalog data in this change. UI labels and
  taxonomy display names are localized.

## Verification

- Route-level localization tests cover the header switcher, persistence,
  document language, form copy, simulation results, chart copy, and localized
  currency output.
- `npm run lint`, `npm run typecheck`, and `npm run test` pass.
- Desktop and mobile Khmer layouts were inspected with a completed simulation;
  the header switcher, long form labels, chart axes, and tables fit without
  clipping.
