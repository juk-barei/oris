# Manual browser testing

Run the client:

```bash
npm run dev
```

Then open `http://localhost:3000`. Each bullet below lists the URL or action and
the text that should appear on screen.

## 1. Normal testing

- Open `/` — expect the heading **“See what the math actually says.”**, the
  introduction, and the **“Sample game report”** section.
- Open `/games` — expect the heading **“Game catalog”**, **“15 tracked games”**,
  the search placeholder **“Search games...”**, and the **“All games”** filter.
- On `/games`, type `jacks` in the search box — expect **“Jacks or Better”** and
  no **“Blackjack (6D, S17)”** card.
- On `/games`, click the **“Video poker”** category — expect **“Jacks or Better”**
  and **“Deuces Wild”**.
- On `/games`, type `zzzz-no-match` in the search box — expect the heading
  **“No games match those filters”** and the **“Clear search and filters”**
  button. Click it; the full grid should return.
- Open `/games/european-roulette` — expect the heading **“European Roulette”**,
  **“Single-zero wheel”**, the reference figures section, and **“Simulation
  configuration”**.
- Open `/games/blackjack-6d-s17` — expect the heading
  **“Blackjack (6D, S17)”**, **“dealer stands on soft 17”**, **“99.54%”**, and
  **“Simulation configuration”**.
- Open `/games/jacks-or-better` — expect the heading **“Jacks or Better”**,
  **“Simulation configuration”**, the **“9/6 Full Pay · Optimal Hold”** variant,
  and **“99.54% published RTP”**.
- Open `/games/not-a-real-game` — expect the heading **“Game not found”** and the
  **“Back to catalog”** link.

## 2. State testing

These states are reachable only in development through the `state` query
parameter. Production builds ignore it.

- Open `/games/european-roulette?state=loading` — expect the heading
  **“Loading game analysis”**, the loading description, and the static skeleton
  bars.
- Open `/games/european-roulette?state=unavailable` — expect the heading
  **“Game analysis unavailable”**, the **“Try again”** button, and the
  **“Back to catalog”** link.
- Open `/games/european-roulette?state=invalid` — expect the heading
  **“Game analysis data is invalid”**, the **“Try again”** button, and the
  **“Back to catalog”** link.
- Open `/games/european-roulette?state=not-found` — expect the heading
  **“Game not found”** and the **“Back to catalog”** link.
- Remove the `state` parameter — expect the normal **“European Roulette”** page.

## 3. Simulation testing

- Open `/games/blackjack-6d-s17`, set **Players** to `200` and **Rounds** to
  `100`, then click **“Run simulation”**.
- Expect the progress state first, then **“Simulation summary”**.
- Expect the charts **“Sample bankroll paths”**, **“Terminal wealth
  distribution”**, **“Convergence to expected value”**, and **“Survival
  curve”**.
- On **“Terminal wealth distribution”**, expect a separate red **“Ruin”** bar
  plus **“Final bankroll”** bins, with bar heights shown as percentages of the
  simulated players.
- Expect the interpretation heading **“What this shows”**.
- Change **Random seed** after a run — expect the warning
  **“Parameters changed — run again for fresh results”**.
- Clear **Bankroll** — expect the error **“Enter a bankroll above $0.”**
- Set **Rounds** above `5000` — expect the error
  **“Use 1–5,000 whole rounds.”**
- Open `/games/european-roulette`, set **Players** to `200` and **Rounds** to
  `100`, then click **“Run simulation”** — expect the same summary and charts as
  the blackjack run.
- Open `/games/baccarat-banker` and `/games/craps-pass-line` — expect the
  **“Simulation configuration”** panel with their rule variants.
- Open each video poker page — `/games/jacks-or-better`, `/games/deuces-wild`,
  `/games/bonus-poker`, `/games/double-bonus`, and `/games/joker-poker` — expect
  the **“Simulation configuration”** panel, a single rule variant, and the
  matching published RTP. Run a small simulation and expect the same summary and
  four charts as the other games. The note **“Simulation for this game is not
  implemented yet.”** must be absent.

## 4. Automated checks

- `npm run test` — run all client tests.
- `npm run test -w @repo/client -- test/lib/game-analysis.spec.ts` — run the
  analysis validator and client tests.
- `npm run test -w @repo/client -- test/routes/games.spec.tsx` — run the catalog,
  game detail, and page-state tests.
- `npm run typecheck` — run TypeScript checks.
- `npm run lint` — run ESLint.
- `npm run build` — run the production build and typecheck.

## 5. Expected state text

| State            | Heading                               | Actions                    |
| ---------------- | ------------------------------------- | -------------------------- |
| Loading          | Loading game analysis                 | None                       |
| Unavailable      | Game analysis unavailable             | Try again, Back to catalog |
| Invalid          | Game analysis data is invalid         | Try again, Back to catalog |
| Not found        | Game not found                        | Back to catalog            |
| Unexpected error | This game page could not be displayed | Try again, Back to catalog |
