# Future work: rule-by-rule simulation engine

- **Status:** Not started — future/backend follow-up
- **Created:** 2026-11-11T05:58:16Z (2026-11-11 12:58 +07)
- **Related:** `docs/update-blackjack-simulation.md`
- **Related spec:** `Features_specification.md`

> Collaboration note: this document records a deferred implementation decision.
> If a full rules engine is built, replace this note with an implementation
> update and link the new files/tests here.

## Current decision

The first blackjack implementation uses **calibrated per-round outcome
distributions**, not a card-by-card rules engine.

Reasons:

- It is fast enough for 10,000–50,000 simulated players in a Web Worker.
- It gives exact published RTP / house-edge targets and realistic
  blackjack/win/push/loss composition.
- It keeps the first iteration focused on the simulation flow, charts, and
  pedagogical interpretation.

The UI labels this explicitly: “This preview uses a calibrated outcome
distribution for each rule variant, not a card-by-card rules engine.”

## What a rule-by-rule engine would add

- Actual shoe composition and card removal effects.
- Dealer/player hand resolution (hit, stand, double, split, surrender, insurance).
- Rule variants that emerge from the rules rather than being calibrated:
  S17/H17, 6:5/3:2, deck count, double-after-split, surrender, penetration.
- Exact variance and rare-event behavior driven by hand outcomes.
- Ability to model strategy deviations, not just basic-strategy averages.

## When to implement it

Prefer implementing this after a backend or shared simulation package exists,
because:

- A rules engine is substantially more code and test surface than the current
  UI can absorb.
- It benefits from a shared, testable environment outside the browser bundle.
- It may be reused by API jobs, reproducible reports, and content pages.

## Proposed shape when it happens

```text
lib/simulation/blackjack/
  shoe.ts          deck composition, shuffle, deal
  hand.ts          hand values, soft/hard totals, blackjack detection
  rules.ts         variant configuration
  actions.ts       hit/stand/double/split/surrender/insurance
  strategy.ts      basic strategy and deviations
  engine.ts        hand resolver + round outcome
```

The existing `GameVariant.outcomes` interface can remain the boundary: the
rule-by-rule engine can produce an outcome distribution and feed the same
`runSimulation` loop, charts, and UI. That keeps the chart and worker layers
stable while the game model becomes exact.

## Acceptance criteria for the future engine

- Deterministic seeded shoe and hand resolution.
- Unit tests for hand values, dealer rules, split/double edge cases, and
  variant house edges.
- Generated RTP checked against published values within a documented tolerance.
- Same worker result shape so the UI does not need to change.
