# Update: AI-slop cleanup

- **Status:** Implemented — needs review
- **Created:** 2026-11-17T03:50:16Z (2026-11-17 10:50 +07)
- **Related design:** `DESIGN.md`
- **Related:** `update-design-tokens.md`, `update-maintainability-cleanup.md`

> Collaboration note: the rules added here are now part of `AGENTS.md` and the
> kill-ai-slop skill. If you change a shared badge, label, or chart, re-run the
> scanner and triage against `DESIGN.md`.

## Scope

Landing page, catalog, game detail, simulation panels, shared atoms, and footers.
No data-flow or simulation behavior changed.

## Confirmed slop removed

1. **Traffic-light volatility badge.** `Low / Medium / High` was mapped to
   green / amber / red. Volatility is a neutral risk band, not a good/bad state.
   It now uses the ordinary outline badge and lets the word carry the meaning.
2. **Unused semantic badge variants.** Removed the unused success, danger, and
   accent badge variants. Warning remains for real warnings.
3. **Hero kicker badge.** Removed the “See numbers before you go bankrupt” badge
   above the hero heading. It restated the headline.
4. **01 / 02 / 03 methodology markers.** Removed the ornamental ordinals from
   the three methodology cards. The cards are not a sequence.
5. **All-caps micro-label wallpaper.** Replaced tracked uppercase labels across
   stats, fields, filters, cards, page sections, and table headers with normal
   case. Shared classes now live in `SECTION_LABEL_CLASS` and
   `FIELD_LABEL_CLASS`.
6. **Mono footer chrome.** Footers use the sans font. Monospace remains for
   numbers, chart axes, seeds, and formulas only.
7. **Icon tile in empty states.** Removed the bordered background square around
   the empty-state icon. The icon remains; the decorative tile is gone.
8. **Flat side-panel hierarchy.** “Rule set” and “Sources” moved from `text-sm`
   to `text-base` against `text-xs` body copy.
9. **Legacy `teal` filter name.** Renamed the active filter variant to `action`.

## False positives kept

- **Monospace data.** Stats, table values, chart axes, seeds, and simulation
  metadata use mono because `DESIGN.md` requires it.
- **Short hero headline.** Six words at display size is not a full-sentence
  display headline.
- **Data grids.** The catalog card metrics and simulation summary are real
  data grids, not decorative equal-weight cards.

## Rule updates

- `DESIGN.md`: semantic colour is for value/state, not category; volatility is
  neutral; no decorative kickers, ordinals, or badge rows; normal-case labels.
- `AGENTS.md`: added a Design and UI rules section with the same constraints.
- The global kill-ai-slop `SKILL.md`: added calibration notes for data
  monospace, short headlines, copyright symbols, neutral categories, uppercase
  labels, and short card grids.

## Scanner result

Before:

```text
7 groups, 65 hits
```

After:

```text
4 groups, 21 hits
```

Remaining hits are the documented false positives above.

## Verification

- `npm run format` — pass
- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (32 tests)
- `npm run build` — pass
- kill-ai-slop scan — 65 hits before, 21 intentional/false-positive hits after
