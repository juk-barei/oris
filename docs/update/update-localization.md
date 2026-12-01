# Localization update

Oris now supports English (`en`) and Khmer (`km`) across the application shell,
catalog, game detail pages, simulation workspace, charts, export controls, and
pedagogical explanations.

## Decisions

- A single language provider wraps the root route. It reads the persisted
  `oris.language` preference, exposes the active dictionary through
  `useLanguage`, updates `document.documentElement.lang`, and persists explicit
  changes. English is the fallback when no valid preference exists.
- Both header variants render a two-state language toggle. The visible labels
  are `EN` and `ខ្មែរ`, and the switch exposes the current language through an
  accessible name and `aria-checked`.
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
  rules. Khmer-scoped CSS gives text controls automatic heights and minimum
  heights so diacritics and stacked vowels are not clipped without changing the
  English control sizing.
- Catalog game names, descriptions, categories, volatility tiers, rule-set
  text, and source citations remain catalog data in this change. UI labels are
  localized; taxonomy values stay in the catalog data.

## Verification

- Route-level localization tests cover the header switcher, persistence,
  document language, form copy, simulation results, chart copy, pedagogical
  copy, localized currency/percentage output, and monospace data styling.
- `npm run lint`, `npm run typecheck`, and `npm run test` pass.
- Desktop and mobile Khmer layouts were inspected with a completed simulation;
  the header switcher, long form labels, chart axes, and tables fit without
  clipping.
