# Oris Platform: UI/UX Design System & Guidelines

## 1. Core Design Philosophy

The primary objective of the Oris interface is **cognitive clarity**. Because the platform delivers dense stochastic data to teenagers, the UI must act as an invisible, utilitarian container. The design must feel empirical, academic, and highly responsive. Form follows function completely; if an element does not aid in understanding the math, it is removed.

---

## 2. Strict Anti-Patterns (What NOT to Do)

To preserve the serious, empirical nature of the simulation, the following modern web design trends are strictly forbidden:

- **No "AI Slop" or Web3 Aesthetics:** Zero glowing borders, neon text, or floating glassmorphism elements.
- **No Gradients:** Backgrounds, buttons, and charts must use solid, flat colors.
- **No Physics-Based Animations:** Buttons and interactive elements must not bounce, scale, or jitter on hover. Avoid complex CSS easing functions for standard UI elements.
- **No Unnecessary Drop Shadows:** Avoid soft, diffuse shadows that create fake depth. If depth is needed to separate panels, use solid 1px borders or hard, flat shadows (brutalist style).
- **No 3D Charts:** All Monte Carlo graphs, histograms, and convergence plots must be strictly 2D flat visualizations.
- **No decorative labels:** No kickers above every heading, no 01/02/03 section markers unless the sequence is real, and no badge rows. A badge must carry a real status.
- **No all-caps label wallpaper:** Table headers may use a quiet normal case. Do not set every metric, field, and section label in tracked uppercase.

---

## 3. Visual Language

### A. Typography

- **Data & Math (Numbers, Stats, Formulas):** Use a legible **Monospace** font (e.g., JetBrains Mono, Roboto Mono, or system-ui monospace). This ensures tabular data aligns perfectly and looks empirical.
- **UI & Explanations (Headers, Paragraphs, Labels, Legal Copy):** Use a clean, highly legible **Sans-Serif** font (e.g., Inter, Helvetica Neue, system-ui). Keep font weights standardized (Regular for body, Bold for headers/emphasis). Do not use monospace for UI chrome.

### B. Color Palette

- **Monochromatic Base:** The background should be a stark white or very light off-white (e.g., `#F9F9FA`). Text should be high-contrast dark gray/black (`#111827`).
- **Semantic Colors (Strict Usage):**
  - **Action/Primary:** A muted, flat blue or standard hyperlink blue for primary buttons and active sliders.
  - **Negative Expectation (House Edge/Loss):** A flat, accessible red.
  - **Positive/Winning (Rare):** A flat, accessible green.
  - **Warning:** A flat amber only for an actual warning, not a neutral label.
  - **Semantic colour describes value or state, never category.** Do not use green/amber/red traffic lights for volatility, difficulty, tier, or a neutral risk band. Volatility is neutral: use the ordinary border and ink palette, and let the word carry the meaning.
- **Data Visualization:** Use distinct, flat, color-blind-accessible colors for the 10th, 50th, and 90th percentile bands.

---

## 4. Component Guidelines

### A. Forms, Inputs, and Sliders

- **Input Fields:** Flat borders (1px solid gray), no inner shadows. On focus, simply darken the border color or add a harsh 1px outline.
- **Sliders:** Use native or native-looking horizontal sliders. The track should be thin and flat, with a simple circular thumb. No hover expansion or glowing halos on the thumb.
- **Dropdowns:** Standard, native HTML `<select>` behavior is preferred over custom, over-engineered dropdowns to ensure flawless accessibility and instant loading.

### B. Buttons

- **Primary Buttons (e.g., "Run Simulation"):** Solid background color, crisp edges (0px to 4px border radius max), clear centered text.
- **Hover States:** Immediate state changes. On hover, instantly change the background to a 10-20% darker hex value. **Transition time: 0ms or max 100ms.** No scaling, no glowing.

### C. Data Visualization (Charts)

- **Gridlines:** Minimal, light gray (`#E5E7EB`), and only used if absolutely necessary for reading the Y-axis.
- **Tooltips:** Simple rectangular boxes with a 1px border. No soft shadows. Data inside tooltips must use the Monospace font.
- **Legends:** Clean text aligned to the top or side, avoiding floating boxes inside the chart area that obscure data.

---

## 5. Layout & Flow

### A. Two-Column Desktop Architecture

- **Left Panel (Configuration):** A fixed or sticky sidebar containing the Hierarchical State Configuration (Game Selection -> Parameters -> Run Button).
- **Right Panel (Output Synthesis):** The main viewing area containing the stochastic visualization suite and the dynamic text explanations.
- _Note: On mobile, this gracefully degrades to a single-column stacked layout (Config on top, Results below)._

### B. Spacing & Density

- Use an 8pt grid system for margins and padding.
- Maintain high spatial density for configuration parameters to avoid unnecessary scrolling, but provide generous padding around the charts to isolate the visual proofs.
- Keep the dynamic pedagogical explanations directly attached (e.g., immediately underneath or in a side-panel next to) the specific graph they reference, avoiding long walls of text.
