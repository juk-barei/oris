# Update: Centralized design tokens

- **Status:** Implemented — needs review
- **Created:** 2026-11-11T07:09:24Z (2026-11-11 14:09 +07)
- **Last updated:** 2026-11-11T07:09:24Z (2026-11-11 14:09 +07)
- **Related design:** `DESIGN.md`

> Collaboration note: if you add UI, use the semantic utilities in this file
> instead of raw palette classes. Update this document when the token set or a
> major visual decision changes.

## Single source of truth

`apps/client/src/styles/tokens.css`

Change a colour combination there once; every component and chart updates
automatically.

The file has two layers:

1. `:root` / `.dark` — the palette and semantic tokens.
2. `@theme inline` — exposes those tokens to Tailwind as utilities.

`apps/client/src/styles.css` imports the token file. Components do not contain
palette hex values.

## Semantic utilities

| Token                  | Tailwind examples                           | Use                                  |
| ---------------------- | ------------------------------------------- | ------------------------------------ |
| `--canvas`             | `bg-canvas`                                 | Page background                      |
| `--surface`            | `bg-surface`                                | Cards, panels, headers               |
| `--subtle`             | `bg-subtle`                                 | Muted panel and table-header fills   |
| `--ink`                | `text-ink`, `bg-ink`, `border-ink`          | Primary text and high-contrast chips |
| `--ink-muted`          | `text-ink-muted`, `fill-ink-muted`          | Secondary text and chart labels      |
| `--ink-subtle`         | `text-ink-subtle`                           | Placeholder / tertiary text          |
| `--line`               | `border-line`, `bg-line`, `divide-line`     | Default 1px borders and grid gaps    |
| `--line-strong`        | `border-line-strong`                        | Stronger borders and inputs          |
| `--action`             | `bg-action`, `text-action`, `border-action` | Primary buttons and links            |
| `--action-strong`      | `bg-action-strong`, `text-action-strong`    | Primary hover/pressed                |
| `--action-soft`        | `bg-action-soft`                            | Selected / soft primary surface      |
| `--action-soft-strong` | `bg-action-soft-strong`                     | Stronger selected surface            |
| `--action-line`        | `border-action-line`                        | Primary-tinted borders               |
| `--on-action`          | `text-on-action`, `bg-on-action/20`         | Text/icons on action fills           |
| `--on-action-muted`    | `text-on-action-muted`                      | Secondary text on action fills       |
| `--positive`           | `text-positive`, `bg-positive`              | Success / win                        |
| `--positive-soft`      | `bg-positive-soft`                          | Success background                   |
| `--positive-line`      | `border-positive-line`                      | Success border                       |
| `--warning`            | `text-warning`                              | Warning state                        |
| `--warning-soft`       | `bg-warning-soft`                           | Warning background                   |
| `--warning-line`       | `border-warning-line`                       | Warning border                       |
| `--negative`           | `text-negative`, `bg-negative`              | Loss / error / ruin                  |
| `--negative-soft`      | `bg-negative-soft`                          | Loss background                      |
| `--negative-line`      | `border-negative-line`                      | Loss border                          |
| `--chart-*`            | SVG `var(--chart-primary)`                  | Simulation charts                    |

## How to try a new palette

Edit only `:root` in `apps/client/src/styles/tokens.css`:

```css
:root {
  --canvas: #f9fafb;
  --surface: #ffffff;
  --ink: #111827;
  --action: #1d4ed8;
  --positive: #15803d;
  --warning: #b45309;
  --negative: #b91c1c;
  /* … */
}
```

Keep `@theme inline` unchanged. All semantic utilities, shadcn/Base UI aliases,
and chart colours resolve from these variables.

For dark mode, edit the `.dark` block in the same file. The app currently forces
a light colour scheme via `color-scheme: light`.

## What changed

- Added `apps/client/src/styles/tokens.css`.
- Removed the duplicated `@theme inline`, `:root`, and `.dark` blocks from
  `apps/client/src/styles.css`; it now imports the token file.
- Replaced raw palette classes across app components with semantic utilities:
  `bg-surface`, `bg-canvas`, `bg-subtle`, `text-ink`, `text-ink-muted`,
  `border-line`, `bg-action`, `text-positive`, `text-negative`, etc.
- Simulation chart colours now use `var(--chart-*)` instead of hex constants.

Unused form and shadcn primitives were removed in the later maintainability
cleanup. The token aliases remain available for any future generated component.

## Verification

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — pass (14 tests)
- `npm run build` — pass
- Browser check: simulation page renders with token-based colours and charts.
