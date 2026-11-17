# Update: Game page states

- **Status:** Implemented — needs review
- **Owner:** current implementation
- **Created:** 2026-11-17T02:51:22Z (2026-11-17 09:51 +07)
- **Last updated:** 2026-11-17T03:27:49Z (2026-11-17 10:27 +07)
- **Related spec:** `Features_specification.md`
- **Related design:** `DESIGN.md`
- **Related:** `update-blackjack-simulation.md`
- **Manual checks:** `manual-testing.md`

> Collaboration note: if you change the game detail data flow or add a real
> analysis endpoint, update this file. Mark the status as `Done` when reviewed,
> and record any new major decision here so the next contributor sees it without
> reading the diff.

## Scope

Handle the states of a specific game page (`/games/$gameSlug`) when its analysis
data is:

- still loading,
- unavailable, or
- invalid.

The catalog page (`/games`) and the Monte Carlo simulation workspace keep their
current behaviour. The simulation already has its own `idle`, `running`,
`success`, and `error` states.

This is a **frontend-only** change. There is no backend or HTTP endpoint yet.

## State model

```text
/games/$gameSlug
  └─ useGameAnalysis(slug)
       ├─ loading      → GameDetailLoading
       ├─ not-found    → GameDetailNotFound    (existing behaviour preserved)
       ├─ unavailable  → GameDetailUnavailable (empty state + retry + back)
       ├─ invalid      → GameDetailInvalid     (empty state + retry + back)
       └─ ready        → GameDetailPage
```

`GameAnalysisResponse` is an explicit contract:

```ts
type GameAnalysisResponse =
  | { status: 'ok'; data: unknown }
  | { status: 'not-found' }
  | { status: 'unavailable' };
```

`not-found` means the slug does not exist. `unavailable` means the game exists
but its analysis could not be loaded (empty payload, service unavailable, or a
failed request). Invalid data is detected by `parseGameAnalysis()` before it
reaches the page.

## Development preview

To inspect the fallback UI without a backend, run `npm run dev` and add a
`state` query parameter:

```text
/games/european-roulette?state=loading
/games/european-roulette?state=unavailable
/games/european-roulette?state=invalid
/games/european-roulette?state=not-found
```

This override is handled by `getGameAnalysisPreviewStatus()` in
`src/hooks/use-game-analysis.ts`. It is ignored when the build mode is
`production`, and normal query behaviour resumes when the parameter is removed.

## Major decisions

1. **No backend added.** The current static catalog is wrapped in an async
   client adapter (`gameAnalysisClient`) so the page exercises a real query
   lifecycle. When an API exists, only that adapter changes.
2. **Data access stays out of components.** Request/response code lives in
   `src/lib/game-analysis.ts`; the route consumes it through
   `useGameAnalysis()` (TanStack Query). This follows `AGENTS.md`.
3. **Validate at the boundary.** `GameDetailPage` only receives data that passed
   `parseGameAnalysis()`. It is not made tolerant of bad values, because silently
   rendering invalid RTP or payout data would be misleading.
4. **Keep not-found separate from unavailable.** An unknown slug still shows the
   existing “Game not found” state; a known game whose analysis cannot load shows
   “Game analysis unavailable”.
5. **Retry is explicit.** Unavailable and invalid states offer a retry action
   backed by TanStack Query `refetch`, plus a link back to the catalog.
6. **No artificial delay.** The loading state is real query pending state. Tests
   use a pending promise to assert it; production does not wait on a fake timer.
7. **No i18n expansion.** Game pages currently use English literals directly,
   so the new state copy follows that existing convention.

## Validation

`parseGameAnalysis(value, expectedSlug)` rejects:

- non-object payloads, missing or empty required strings,
- unknown `category` / `volatility` values,
- non-finite percentages or a non-integer round count,
- a `sources` value that is not an array of strings,
- an unsupported `simulation` value,
- malformed `variants` or `outcomes`,
- a `slug` that does not match the route parameter.

The page-level invalid state shows a generic explanation. Internal validation
issues are returned by the parser for tests and future diagnostics; they are not
rendered as raw user-facing text.

## Files

### Added

- `apps/client/src/lib/game-analysis.ts` — response contract, client adapter,
  runtime validator.
- `apps/client/src/hooks/use-game-analysis.ts` — TanStack Query hook and state
  mapping.
- `apps/client/src/components/molecules/common/loading-state.tsx` — accessible
  loading panel.
- `apps/client/src/components/organisms/catalog/game-detail-state.tsx` —
  loading, unavailable, invalid, not-found, and unexpected-error page states.
- `apps/client/test/lib/game-analysis.spec.ts` — validator and client tests.

### Changed

- `apps/client/src/components/molecules/common/index.ts` — export
  `LoadingState`.
- `apps/client/src/components/organisms/catalog/index.ts` — export the new
  state components.
- `apps/client/src/routes/games/$gameSlug.tsx` — consume `useGameAnalysis()`
  and render the matching state. The old synchronous `getGameBySlug()` lookup is
  removed from the route.
- `apps/client/test/routes/games.spec.tsx` — provide a `QueryClientProvider`,
  keep existing route coverage, and add loading/unavailable/invalid/retry tests.

### Not changed

- `apps/client/src/lib/games.ts` — still the static data source.
- `apps/client/src/lib/query-client.ts`, `apps/client/src/main.tsx` — the app
  already provides a query client.
- `apps/client/src/components/organisms/catalog/game-detail-page.tsx` — receives
  validated data only.
- Simulation hook/components — their own state handling is unchanged.

## Test plan

- Unit: valid game passes validation; missing fields, `NaN`, unknown enums,
  malformed sources/variants, and slug mismatch fail; unknown slug returns
  `not-found`.
- Route: loading (pending promise), unavailable (service response and failed
  request), invalid payload, retry recovery, existing deep links, existing
  simulation flow, and existing not-found state.
- Existing catalog/landing tests must keep passing.

## Verification

Completed on 2026-11-17:

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (29 tests, 4 files)
- `npm run build` — pass

State coverage was added to `test/routes/games.spec.tsx`: pending/loading,
request failure, service `unavailable` response, invalid payload, retry
recovery, and the dev-only preview parameter. Validator coverage was added to
`test/lib/game-analysis.spec.ts`.

## Follow-ups

- Replace `gameAnalysisClient` with a real HTTP client when the API contract is
  specified.
- Decide whether the catalog list should also move behind a query hook.
- Consider persisting analysis freshness / cache metadata once the backend
  exposes it.
