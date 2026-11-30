# Update: Video poker simulation

- **Status:** Implemented — needs review
- **Owner:** current implementation
- **Created:** 2026-11-30T06:30:00Z (2026-11-30 13:30 +07)
- **Last updated:** 2026-11-30T06:30:00Z (2026-11-30 13:30 +07)
- **Related spec:** `.scratch/video-poker-simulation/spec.md`
- **Related design:** `docs/DESIGN.md`
- **Related:** `docs/update/update-blackjack-simulation.md`,
  `docs/update/update-rule-engine-future.md`

> Collaboration note: if you change the video poker simulation definitions,
> update this file. Record any new pay-table source or calibration decision so
> the next contributor can trace the numbers without reading the diff.

## Scope

The five video poker catalog entries now render the shared simulation
workspace:

```text
/games/jacks-or-better
/games/deuces-wild
/games/bonus-poker
/games/double-bonus
/games/joker-poker
```

Each game exposes one calibrated rule variant. The generic engine, Web Worker,
betting progressions, charts, URL state, export path, and result shapes are
unchanged.

## Decision

Video poker uses **exact optimal-play outcome distributions**, not a
card-by-card deal/hold engine.

- Outcomes are the standard final-hand categories.
- Payouts use the existing `Outcome.payout` convention: total return per one
  unit staked. A returned stake is `1` (a push); a 9-for-1 full house is `9`.
- Probabilities are the published combination counts divided by the total
  deal-and-draw combinations. This avoids rounding drift in the derived RTP.
- The variant’s RTP, house edge, and hit frequency are derived from the
  distribution by the shared calibrated-variant helper.
- The catalog’s video-poker hit frequency uses a win-including-push convention;
  the variant hit frequency counts only payouts above the stake. The shared
  engine semantics are unchanged.

A future card-by-card engine can keep the same `GameVariant.outcomes` boundary
and replace these distributions without changing the UI or worker.

## Variants

| Game            | Variant ID             | Pay table                     | RTP     |
| --------------- | ---------------------- | ----------------------------- | ------- |
| Jacks or Better | `jacks-or-better-9-6`  | 9/6, optimal hold             | 99.5439 |
| Deuces Wild     | `deuces-wild-20-12-10` | 20/12/10/4/4/3                | 97.5791 |
| Bonus Poker     | `bonus-poker-8-5`      | 8/5, optimal hold             | 99.1660 |
| Double Bonus    | `double-bonus-9-7-5`   | 9/7/5, optimal hold           | 99.1065 |
| Joker Poker     | `joker-poker-kings`    | Kings or Better, 53-card deck | 98.4425 |

The Deuces Wild catalog copy was reconciled with the simulated table: the
rule set and badge now say 20/12/10/4/4/3 instead of 25/15/9/4/4/3.

Each game has a single variant, so the “Compare all variants” control is hidden.
The strategy comparison table still runs because the worker always evaluates
the three betting progressions for the primary variant.

## Sources

- 9/6 Jacks or Better:
  <https://wizardofodds.com/games/video-poker/tables/jacks-or-better/>
- 8/5 Bonus Poker:
  <https://wizardofodds.com/games/video-poker/strategy/bonus-poker/8-5/>
- 9/7/5 Double Bonus:
  <https://wizardofodds.com/games/video-poker/tables/double-bonus/>
- Deuces Wild 97.58% table:
  <https://wizardofodds.com/games/video-poker/tables/deuces-wild/>
- Joker Poker Kings or Better 98.44% table:
  <https://wizardofodds.com/games/video-poker/tables/joker-poker-kings-or-better/>

The exact combination counts are embedded in the video poker variant module so
the runtime does not need a hand evaluator or strategy table.

## Verification

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (219 tests)
- `npm run build` — pass
- Browser check: all five `/games/<video-poker-slug>` routes render the
  simulator with the expected variant and published RTP. Jacks or Better and
  Joker Poker complete a 1,000-player × 100-round run and render the summary,
  strategy comparison, and four charts.

## Follow-ups

- Replace the calibrated distributions with a card-by-card hold engine when the
  rule-by-rule engine in `update-rule-engine-future.md` is built.
- If the catalog’s video-poker hit-frequency figures are reviewed, align them
  with the win-including-push convention or document the difference explicitly.
