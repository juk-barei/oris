# Update: Blackjack simulation

- **Status:** Implemented — needs review
- **Owner:** current implementation
- **Created:** 2026-11-11T05:58:16Z (2026-11-11 12:58 +07)
- **Last updated:** 2026-11-11T06:00:16Z (2026-11-11 13:00 +07)
- **Related spec:** `Features_specification.md`
- **Related design:** `DESIGN.md`

> Collaboration note: if you change this feature, update this file. Mark the
> status as `Done` when reviewed, and record any new major decision here so the
> next contributor sees it without reading the diff.

## Scope

Implemented the Monte Carlo simulation workspace for the table games, embedded
in the existing game detail route:

```text
/games/blackjack-6d-s17
/games/blackjack-6d-h17
/games/european-roulette
/games/american-roulette
/games/baccarat-banker
/games/baccarat-player
/games/craps-pass-line
/games/joker-poker
```

Slots and the remaining video poker titles keep their static detail view and
show a note that simulation is not implemented yet.

The catalog roster was expanded from 9 to **15 games**.

## Major decisions

1. **Embedded simulator.** Simulation lives in `/games/$gameSlug`, inside the
   existing two-column detail layout. No separate simulation route.
2. **Calibrated outcome distributions for now.** Blackjack uses per-round
   outcome distributions fitted to published 6-deck house edges. It is not a
   card-by-card rules engine. See `docs/update-rule-engine-future.md`.
3. **Supported strategies:** Flat, Martingale, D'Alembert, Fibonacci.
4. **Ruin rule:** a player is ruined when `bankroll < next wager`. Ruin stops
   that player's path and is counted in the ruin probability.
5. **Limits:** default `10,000` players and `1,000` rounds. Caps are `50,000`
   players and `5,000` rounds. Up to 500 paths are sampled for percentile
   bands; up to 8 paths are returned for display.
6. **Execution:** Monte Carlo runs in a module Web Worker. A main-thread fallback
   exists for environments without `Worker` (tests, SSR-like environments).
7. **Charts:** custom flat SVG charts. No chart library added.
8. **Units:** USD.
9. **Data source:** published/known RTP and house edges, with a calibrated
   blackjack outcome composition (blackjack / win / push / loss).
10. **Reproducibility:** every run has an editable integer seed. The same seed
    and inputs reproduce the same result.
11. **Table games reuse the calibrated-distribution blueprint.** Roulette,
    baccarat, and craps define bet/rule variants as outcome distributions; the
    shared engine, strategies, worker, and charts are unchanged.

## Blackjack variants implemented

| Variant ID | Label          |    RTP | House edge | Blackjack payout |
| ---------- | -------------- | -----: | ---------: | ---------------: |
| `s17-3to2` | 6D · S17 · 3:2 | 99.54% |      0.46% |              3:2 |
| `s17-6to5` | 6D · S17 · 6:5 | 98.15% |      1.85% |              6:5 |
| `h17-3to2` | 6D · H17 · 3:2 | 99.32% |      0.68% |              3:2 |
| `h17-6to5` | 6D · H17 · 6:5 | 97.93% |      2.07% |              6:5 |

Calibration constants: blackjack probability `0.0475`, push probability
`0.0848`. Win and loss probabilities are solved from the target RTP and the
blackjack payout.

Table-game calibration: roulette uses exact pocket counts (37 single-zero, 38
double-zero); baccarat uses eight-deck frequencies (banker `0.4585974`, player
`0.4462466`, tie `0.095156`); craps uses dice frequencies (pass-line win
`244/495`, don't-pass win `949/1980` with a `1/36` come-out push).

Joker Poker uses the published 53-card combination counts for each final hand,
converted to probabilities by dividing by the table total.

| Variant ID   | Label                    |    RTP | House edge | Pay table                      |
| ------------ | ------------------------ | -----: | ---------: | ------------------------------ |
| `kings-17`   | Kings or Better · 98.44% | 98.44% |      1.56% | 940/200/100/50/17/7/5/3/2/1/1  |
| `kings-18`   | Kings or Better · 99.29% | 99.29% |      0.71% | 940/200/100/50/18/7/5/3/2/1/1  |
| `kings-1000` | Kings or Better · 98.60% | 98.60% |      1.40% | 1000/200/100/50/17/7/5/3/2/1/1 |

The 100.65% full-pay table is intentionally excluded because the analysis
validator caps RTP at 100%.

## Roster update

Existing 9 games retained. Added:

- Blackjack (6D, H17)
- Baccarat (Player)
- Bonus Poker
- Double Bonus
- Joker Poker
- Slots — 3-reel classic

The catalog now contains 15 entries. The landing page’s “Games tracked” metric
was updated from 14 to 15.

## Flow

````text
/games
  └─ game card
       └─ /games/$gameSlug
            ├─ reference figures (RTP, house edge, hit frequency, rounds)
            ├─ LEFT: simulation configuration
            │    ├─ rule variant
            │    ├─ betting progression
            │    ├─ bankroll / base wager / rounds / players
            │    ├─ random seed
            │    ├─ Run simulation / Cancel
            │    └─ rule set, sources, calibration note
            └─ RIGHT: output
                 ├─ running progress
                 ├─ summary metrics
                 ├─ sample bankroll paths (p10/p50/p90 + individual paths)
                 ├─ terminal wealth histogram
                 ├─ convergence to theoretical EV
                 ├─ survival curve
                  └─ dynamic interpretation
```

Changing any parameter marks the last result as stale until the next run.

## Files added or changed

### Simulation core

- `apps/client/src/lib/simulation/types.ts`
- `apps/client/src/lib/simulation/rng.ts`
- `apps/client/src/lib/simulation/stats.ts`
- `apps/client/src/lib/simulation/format.ts`
- `apps/client/src/lib/simulation/engine.ts`
- `apps/client/src/lib/simulation/blackjack.ts`
- `apps/client/src/lib/simulation/roulette.ts`
- `apps/client/src/lib/simulation/baccarat.ts`
- `apps/client/src/lib/simulation/craps.ts`
- `apps/client/src/lib/simulation/joker-poker.ts`
- `apps/client/src/lib/simulation/variant.ts`
- `apps/client/src/workers/simulation.worker.ts`
- `apps/client/src/hooks/use-simulation.ts`

### UI

- `apps/client/src/components/atom/common/progress-bar.tsx`
- `apps/client/src/components/molecules/simulation/*`
- `apps/client/src/components/organisms/simulation/game-simulator.tsx`
- `apps/client/src/components/organisms/catalog/game-detail-page.tsx`
- `apps/client/src/lib/games.ts`
- `apps/client/src/components/organisms/landing/landing-page.tsx`

### Tests

- `apps/client/test/lib/simulation.spec.ts`
- `apps/client/test/routes/games.spec.tsx`

## Data produced per run

- Summary: mean/median final bankroll, 10th/90th percentile final bankroll,
  ruin probability, mean rounds played, empirical RTP, net return per $1.
- Aggregates: terminal wealth histogram, convergence series, ruin/survival curve,
  percentile bands for sampled paths.
- Display: up to 8 individual sample paths.
- Metadata: seed, parameters, theoretical RTP/house edge/variance, duration.

## Verification

At the time of this update:

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (55 tests)
- `npm run build` — pass
- Browser check: worker-backed runs on `/games/blackjack-6d-s17` and
  `/games/european-roulette` render summary, four charts, and interpretation.

## Follow-ups

- Review the calibrated distribution assumptions against a trusted blackjack
  source.
- Add simulation definitions for the remaining 7 games (video poker and slots).
- Replace the calibrated blackjack model with the rule-by-rule engine described
  in `docs/update-rule-engine-future.md` when the backend/data layer exists.
- Consider persisting runs or sharing them via URL seed.
````
