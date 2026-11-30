# Project Scope: Oris Casino Game Analytics Platform

**Oris** is a web-based educational analytics platform engineered to demonstrate the mathematical certainty of negative expectation in casino gaming. By utilizing stochastic Monte Carlo simulations and rigorous probabilistic modeling across 15 casino games, the platform provides empirical, visual proof of Gambler's Ruin, dismantling cognitive biases and betting strategy myths for an adolescent demographic.

---

## Feature Breakdown and Technical Mechanisms

### A. Deterministic Environment Selection (Game Engine)

The foundation of the platform relies on mathematically modeling the rulesets of 15 distinct casino games (e.g., Blackjack, Roulette, Baccarat).

- **Mechanism:** Each environment computes and exposes its theoretical Return to Player (RTP), Expected Value (EV), and baseline probability mass function.
- **Contextual Modifiers:** Games include dynamic rule variants that directly alter the house edge (e.g., European single-zero versus American double-zero Roulette; 3:2 versus 6:5 payout ratios for Blackjack).

### B. Hierarchical State Configuration

A bifurcated parameter architecture that prevents cognitive overload while maintaining statistical rigor.

- **Global Parameters:** Initial conditions applying to all simulations, including Starting Bankroll ($S_0$), Base Wager Size ($W$), and Duration/Time Horizon ($N$ independent trials).
- **Strategy Implementation:** Toggles for state-dependent betting progressions (e.g., Martingale), transforming independent wagers into a Markov chain where wager size $W_t$ depends on outcome $X_{t-1}$.
- **Iteration Control:** A constrained dropdown (e.g., 10,000 to 50,000 iterations) for the aggregate simulated player count ($M$) to ensure statistical power for probability density functions without exceeding browser memory heaps.

### C. Asynchronous Monte Carlo Execution Engine

The computational core responsible for generating empirical data sets.

- **Mechanism:** Execution is offloaded to a dedicated Web Worker to prevent synchronous $O(M \times N)$ calculations from blocking the main thread's event loop.
- **Output Vectors:** Generates pseudorandom outcomes, computes vector arrays for sample path trajectories, aggregates terminal wealth, and calculates summary statistics (mean, median, variance).

### D. Stochastic Visualization Suite

Four deterministic graphs designed to visually bridge short-term variance with long-term mathematical reality.

- **Sample Path Trajectory:** Plots the random walk of bankrolls over time ($S_t = S_{t-1} + X_t$). Displays 10th, 50th, and 90th percentile confidence bands alongside a select few individual chaotic paths to highlight variance.
- **Terminal Wealth Distribution and Ruin:** A probability-mass histogram of survivor final bankrolls with a separate ruin bar for players who could not fund the next scheduled wager. Bar heights are shares of all simulated players; the right tail is capped at the 99th percentile with a labelled overflow bin so the distribution remains readable.
- **Convergence Plot:** Tracks empirical average returns against the theoretical EV line as iterations scale, providing visual proof of the Law of Large Numbers.
- **Probability of Ruin (Survival Curve):** Translates the exponential mathematical decay of Gambler's Ruin into a survival percentage at each discrete time step.

### E. Dynamic Pedagogical Interpretation

Modules that contextually bridge the gap between raw stochastic data and educational comprehension.

- **Mechanism:** Injects the user's specific state parameters into plain-language explanations adjacent to the visualizations (e.g., dynamically calculating and stating the exact failure rate of a configured Martingale strategy).

---

## System Execution Flow

1.  **Environment Initialization:** The user selects the specific casino game, loading the base probability distributions and EV logic.
2.  **Parameter Configuration:** The user defines the global state (bankroll, wager, duration) and contextual rules/strategies.
3.  **Asynchronous Execution:** The main thread dispatches the parameter payload to the Web Worker. The main thread renders loading states while the worker calculates the Monte Carlo iteration loops.
4.  **Output Synthesis:** The Web Worker returns structured matrices. The DOM simultaneously mounts the four core graphs and populates the dynamic interpretation modules.
5.  **Iterative Experimentation:** The user alters a single variable (e.g., toggling inflation adjustment or switching to a logarithmic scale) and retriggers the pipeline to observe immediate, comparative statistical variance.
