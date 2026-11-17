# Oris User Stories Backlog

A comprehensive backlog of user stories for the **Oris Casino Game Analytics Platform**, structured for Jira import and agile sprint planning.

---

## Epic: Simulation Engine (`SCRUM-15`)

### SCRUM-31: Interactive Simulation Parameter Configuration Form
- **Summary:** Build interactive input controls for Monte Carlo initial conditions and constraints
- **Epic:** `SCRUM-15` (Simulation Engine)
- **Priority:** High
- **Story Points:** 5

#### Description
As an analytical user,  
I want to configure initial financial state variables (starting bankroll, base wager, time horizon, and iteration count),  
So that I can simulate tailored gambling scenarios and observe outcomes across custom betting horizons.

#### Acceptance Criteria
- Renders accessible numeric input fields and sliders for:
  - Starting Bankroll ($S_0$, e.g., $\$100$ to $\$100,000$).
  - Base Wager Size ($W$, e.g., $\$1$ to $\$1,000$).
  - Number of Rounds/Horizon ($N$, e.g., $10$ to $5,000$ hands/spins).
  - Iteration Count ($M$, constrained options: $1,000$, $10,000$, $25,000$, $50,000$).
- Validates inputs in real-time using shared validation rules (`src/lib/simulation/validation.ts`):
  - $W \le S_0$ (wager cannot exceed bankroll).
  - Horizon and iterations must be positive integers within supported limits.
- Disables the "Run Simulation" button and displays inline validation error messages when inputs are invalid.
- Persists valid configuration states within URL search parameters so simulations can be shared and bookmarked.

---

### SCRUM-32: Asynchronous Simulation Execution via Web Worker
- **Summary:** Compute Monte Carlo simulations off the main thread using a Web Worker
- **Epic:** `SCRUM-15` (Simulation Engine)
- **Priority:** High
- **Story Points:** 8

#### Description
As a user,  
I want large Monte Carlo simulations to execute asynchronously in a background Web Worker,  
So that the browser UI remains responsive and fluid without stuttering or freezing during intensive $O(M \times N)$ calculations.

#### Acceptance Criteria
- Offloads pseudo-random number generation, trial progression, and terminal stats computation to a dedicated Web Worker (`apps/client/src/workers/simulation.worker.ts`).
- Dispatches periodic progress messages (percentage completed) from the worker to the main thread.
- Displays an accessible, non-blocking progress indicator and skeleton state on the main UI while running.
- Provides a "Cancel Simulation" button to immediately terminate active runs and reset worker resources.
- Gracefully handles computation timeouts and worker exceptions, presenting non-crashing error toasts to the user.

---

### SCRUM-33: Betting Progression Strategies (Martingale & Variations)
- **Summary:** Implement dynamic betting systems and Markov chain wager calculations
- **Epic:** `SCRUM-15` (Simulation Engine)
- **Priority:** Medium
- **Story Points:** 5

#### Description
As a student or researcher,  
I want to toggle popular betting progression strategies (such as Flat Betting, Martingale, or Reverse Martingale),  
So that I can empirically test whether progressive staking can alter mathematical expectation or accelerates ruin.

#### Acceptance Criteria
- Provides a strategy selection dropdown with supported modes:
  - Flat Betting (Constant base wager).
  - Martingale (Double wager after each loss, reset on win).
  - Reverse Martingale / Paroli (Double wager after each win, reset on loss).
- Includes an optional "Table Maximum Bet" constraint field to replicate real-world casino limits.
- Correctly updates wager $W_t$ dynamically based on previous trial outcome $X_{t-1}$.
- Halts an individual simulation run when the required wager exceeds remaining bankroll or table limit, logging it as a bankrupt/capped event.
- Surfaces summary statistics comparing ruin rates between flat betting and progressive strategies.

---

## Epic: Stochastic Visualization Suite (`SCRUM-34`)

### SCRUM-35: Bankroll Sample Path Trajectory Chart
- **Summary:** Multi-trajectory random walk chart with percentile confidence bands
- **Epic:** Stochastic Visualization Suite
- **Priority:** High
- **Story Points:** 8

#### Description
As a user,  
I want to view a trajectory plot of bankrolls over time with 10th, 50th, and 90th percentile bands alongside individual runs,  
So that I can visualize short-term volatility alongside the inevitable long-term negative drift.

#### Acceptance Criteria
- Renders a time-series line chart with Bankroll ($S_t$) on the Y-axis and Round Number ($t$) on the X-axis.
- Visualizes confidence bands:
  - 50th percentile (Median trajectory).
  - 10th and 90th percentile envelope bands shading the variance spread.
- Overlays 3 to 5 distinct individual sample paths in contrasting neutral colors.
- Draws horizontal reference lines for Starting Bankroll ($S = S_0$) and Absolute Ruin ($S = 0$).
- Uses monospace fonts for axis tick labels and tooltip coordinates in accordance with `docs/DESIGN.md`.

---

### SCRUM-36: Terminal Wealth Distribution & Ruin Histogram
- **Summary:** Probability density histogram of final player balances
- **Epic:** Stochastic Visualization Suite
- **Priority:** High
- **Story Points:** 5

#### Description
As a user,  
I want to inspect a histogram of final balances across all simulated players,  
So that I can observe outcome skewness and clearly identify the percentage of players who suffered total ruin ($S_N = 0$).

#### Acceptance Criteria
- Bins final bankrolls ($S_N$) across all $M$ iterations into a normalized frequency distribution histogram.
- Highlights a dedicated ruin bin at $S_N \le 0$ showing the percentage of total bankruptcies.
- Displays key summary statistics alongside the chart: Mean Final Bankroll, Median, Maximum Recorded, and Ruin Probability ($\%$).
- Interactive tooltips display the balance bin range and percentage of players contained in that bucket.
- Uses neutral palette for normal outcome bars and semantic red strictly for the ruin/negative balance category.

---

### SCRUM-37: Law of Large Numbers Convergence Plot
- **Summary:** Empirical Return vs Theoretical Expected Value (EV) convergence line
- **Epic:** Stochastic Visualization Suite
- **Priority:** Medium
- **Story Points:** 5

#### Description
As an educator or student,  
I want to compare cumulative empirical returns against the theoretical EV line as trials increase,  
So that I can observe visual confirmation of the Law of Large Numbers eliminating short-term lucky streaks.

#### Acceptance Criteria
- Displays a dual-line chart:
  - Dashed horizontal line indicating the theoretical mathematical return: $-(\text{House Edge}) \times N \times W$.
  - Solid curve charting cumulative average return per player across rounds.
- Demonstrates convergence toward the theoretical line as rounds scale toward $N$.
- Hover crosshair displays round count, theoretical return, and empirical return in monospace numerals.
- Includes a brief contextual educational caption explaining the convergence principle.

---

### SCRUM-38: Gambler's Ruin Survival Decay Curve
- **Summary:** Discrete survival probability curve across trial duration
- **Epic:** Stochastic Visualization Suite
- **Priority:** Medium
- **Story Points:** 5

#### Description
As a user,  
I want to view a survival probability curve over the course of the simulation horizon,  
So that I can understand how rapidly player solvency decays under continuous negative expectation.

#### Acceptance Criteria
- Plots survival rate (percentage of players with bankroll $> 0$) starting at $100\%$ at $t=0$ down to round $N$.
- Displays an automated milestone marker indicating the "Bankroll Half-Life" (the round by which $50\%$ of players were ruined).
- Allows toggling comparison curves between different wager sizes (e.g., $1\%$ vs $5\%$ base wager).
- Employs accessible monotonic stroke styling without decorative glows or gradients.

---

## Epic: Dynamic Pedagogical Interpretation (`SCRUM-39`)

### SCRUM-40: Dynamic Strategy Failure & Expected Loss Interpretation Callout
- **Summary:** Plain-language educational explanation generated dynamically from simulation state
- **Epic:** Dynamic Pedagogical Interpretation
- **Priority:** Medium
- **Story Points:** 3

#### Description
As a student,  
I want plain-language mathematical explanations generated directly from my active simulation configuration,  
So that I can understand the underlying probability theory and why betting systems fail to overcome negative expectation.

#### Acceptance Criteria
- Renders an editorial callout panel adjacent to simulation charts.
- Dynamically calculates and displays:
  - Total expected casino profit from turnover: $\text{Total Wagered} \times \text{House Edge}$.
  - Staking breakdown (e.g., *"Under a Martingale progression, a losing streak of 7 rounds occurred in 4.2% of simulations, requiring a wager of $640 which exceeded bankroll."*).
- Explains the relevant cognitive fallacy (e.g., Gambler's Fallacy, Clustering Illusion) in objective, adolescent-accessible language.
- Strictly adheres to the authoritative, calm tone defined in `docs/DESIGN.md` (no clickbait, emojis, or gamified phrasing).

---

### SCRUM-41: Game Rule Variant Comparison Toggle
- **Summary:** Comparative analysis of game rule variants and their mathematical impact on house edge
- **Epic:** Odds Analysis (`SCRUM-13`)
- **Priority:** Medium
- **Story Points:** 5

#### Description
As a user,  
I want to toggle between game rule variants (e.g., American Double-Zero vs European Single-Zero Roulette, or Blackjack 3:2 vs 6:5 payout),  
So that I can directly compare how rule modifications shift the casino edge and expected loss.

#### Acceptance Criteria
- Provides a segmented control or variant picker on specific game pages:
  - Roulette: European Single-Zero ($2.70\%$) vs American Double-Zero ($5.26\%$) vs Triple-Zero ($7.69\%$).
  - Blackjack: Standard 3:2 payout ($\approx 0.5\%$) vs 6:5 payout ($\approx 1.9\%$).
- Immediately updates House Edge, RTP, and Expected Value values in tables and proof sections upon switching.
- Displays a delta badge (e.g., `+2.56% House Edge`) highlighting the exact change in player penalty.
- Passes the chosen variant into the simulation engine when launching a simulation from that game's page.

---

## Epic: Platform, Accessibility & Localization (`SCRUM-42`)

### SCRUM-43: Bilingual English & Khmer Localization for Simulation & Analytics
- **Summary:** Multi-language support (English and Khmer) across simulation forms and charts
- **Epic:** Platform, Accessibility & Localization
- **Priority:** Medium
- **Story Points:** 5

#### Description
As a Khmer-speaking student or educator,  
I want to switch the interface language between English (`en`) and Khmer (`km`),  
So that I can explore statistical concepts, simulations, and game analysis in my native language.

#### Acceptance Criteria
- Implements a locale switcher component accessible from the primary header navigation.
- Keeps `apps/client/src/i18n/locales/en` and `apps/client/src/i18n/locales/km` synchronized for all simulation strings, form labels, tooltips, and educational copy.
- Adapts numeric and monetary formatting according to locale conventions while preserving monospace styling for data values.
- Ensures all typography and UI containers accommodate Khmer script line heights and glyph shapes without clipping.

---

### SCRUM-44: Simulation Dataset Export (CSV & JSON)
- **Summary:** Export trial summary statistics and trajectory vectors for academic reporting
- **Epic:** Simulation Engine (`SCRUM-15`)
- **Priority:** Low
- **Story Points:** 3

#### Description
As a student or researcher,  
I want to export the generated simulation summary statistics and trajectory dataset as CSV or JSON,  
So that I can use the empirical data in external spreadsheets, lab reports, or academic papers.

#### Acceptance Criteria
- Provides an "Export Data" menu button with **CSV** and **JSON** download options on completed simulations.
- CSV export contains tabular columns: `round`, `median_bankroll`, `p10_bankroll`, `p90_bankroll`, `ruin_percentage`.
- JSON export includes comprehensive metadata: input parameters, rule variant, timestamp, and aggregated distribution metrics.
- File generation and download occur client-side via Web Blobs without requiring server roundtrips.
