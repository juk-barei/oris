# Update: Data-contract alignment

- **Status:** Implemented — needs review
- **Created:** 2026-11-17T11:05:00Z (2026-11-17 18:05 +07)
- **Related design:** `DESIGN.md`
- **Related:** `update-maintainability-cleanup.md`, `update-ai-slop-cleanup.md`

> Collaboration note: keep `src/types/game.ts` as the single catalog shape.
> Add or change a game in `src/lib/game-data.ts`; keep the smaller
> `src/data/mock-games.ts` baseline contract stable.

## Scope

Reconciled the dead-code/slop cleanup on `feat/states_handling` with the
`feat/game-catalog-data-contract` work already merged into `main`. The cleanup
kept its structure and UI rules; the data contract kept its types, baseline
mock dataset, and tests.

## Resolution

1. **One catalog shape.** `src/types/game.ts` is the canonical `Game` contract
   (`id`, `title`, `houseEdgeRange`, `ruleVariantBadges`, `ruleVariants`,
   `assetPath(s)`, `simulation`, `variants`). `src/lib/games.ts` re-exports it
   instead of declaring a second interface.
2. **One catalog dataset.** The full 15-game catalog lives in
   `src/lib/game-data.ts`. The duplicate 700-line array that the data-contract
   branch had placed in `src/lib/games.ts` was removed; `src/lib/games.ts` is
   now helpers and re-exports only.
3. **Explicit units kept.** Catalog metric fields use `rtpPercent`,
   `houseEdgePercent`, and `hitFrequencyPercent`, matching `GameVariant` in
   `src/lib/simulation/types.ts`. The data-contract fields and its tests were
   renamed to match; `houseEdgeRange` remains a percentage range.
4. **Baseline contract kept.** `src/data/mock-games.ts` still exports the five
   baseline games, `getMockGame()`, and the `initialSupportedGames` alias.
   `src/lib/mock-games.ts` and `src/lib/games.ts` re-export them so the
   data-contract entry points and tests keep working.
5. **Search spans both labels.** `filterGames()` matches `name` and `title`, so
   the contract's display title and the backward-compatible name stay in sync.

## Verification

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (41 tests)
- `npm run build` — pass

## Follow-ups

- The five baseline mock games overlap the catalog records but are not the same
  objects (the contract deliberately exposes a stable baseline). If the
  baseline should be a projection of the catalog, do that in a dedicated change
  with the contract tests updated first.
- Drop the `name` / `volatility` compatibility aliases once consumers only use
  `title` / `volatilityTier`.
