# Update: Maintainability cleanup

- **Status:** Implemented — needs review
- **Created:** 2026-11-17T03:44:56Z (2026-11-17 10:44 +07)
- **Related:** `update-game-page-states.md`, `manual-testing.md`

> Collaboration note: this was a cleanup pass, not a feature change. Keep the
> new shared seams when adding games, charts, simulation inputs, or page states.

## Scope

Removed duplicate data and logic, deleted unused scaffolding, and made units
explicit. No user-facing behavior was intended to change.

## Major changes

1. **Explicit RTP units.** Catalog and variant fields are now
   `rtpPercent` / `houseEdgePercent` / `hitFrequencyPercent`. Simulation theory
   uses `rtpFraction` / `houseEdgeFraction` / `hitFrequencyFraction`. Formatters
   are named `formatPercentValue`, `formatFractionPercent`, and
   `formatSignedFractionPercent`.
2. **Landing data comes from the catalog.** The landing page no longer keeps its
   own game rows or house-edge values. It selects catalog records by slug and
   formats them with the shared helpers.
3. **One simulation validator.** `src/lib/simulation/validation.ts` is the single
   source for bankroll, wager, rounds, players, and seed rules. The form and the
   engine both call it.
4. **Shared chart axes.** `chart-axes.tsx` owns grid lines, tick labels, axis
   lines, and the x-axis label. The four charts only draw their own data marks.
5. **Single category/volatility lists.** `GAME_CATEGORIES` and
   `GAME_VOLATILITIES` are exported from `lib/games.ts`. The filter order and
   runtime validator derive from them.
6. **Dead code removed.** Deleted the unused shadcn form/pagination chain, the
   unused form hook context, unused common components, the unused filter toggle
   bar, and unused stats helpers. Removed `@tanstack/react-form`, `redaxios`,
   and `@fontsource-variable/hanken-grotesk`.
7. **Shared fallback panel.** Game-page loading, unavailable, invalid, not-found,
   and unexpected-error states use `GameStatePanel`.
8. **Formatting and strictness.** Added `.prettierrc` / `.prettierignore`, ran
   Prettier once, and enabled `noImplicitAny` and `noUnusedLocals`.
9. **Docs refreshed.** README, docs README, and AGENTS now describe the catalog,
   detail route, analysis adapter, and shared validation.
10. **Split catalog data.** Game records live in `lib/game-data.ts`; helpers and
    types stay in `lib/games.ts`.
11. **Shared test renderer.** Route tests use `test/support/render-route.tsx`.
12. **Section label constant.** Repeated section-label classes use
    `SECTION_LABEL_CLASS` from `lib/utils.ts`.

## Verification

- `npm run format` — pass
- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (32 tests)
- `npm run build` — pass

## Follow-ups

- The simulation engine remains one large function. Split it only when the next
  simulation model is added.
- Add a backend analysis endpoint when the API contract is specified; then swap
  `gameAnalysisClient` only.
