export const en = {
  simulationComparison: {
    title: 'Strategy comparison',
    strategy: 'Strategy',
    runs: 'Total runs',
    bankrupt: 'Bankrupt',
    capped: 'Capped',
    completed: 'Completed',
    ruinRate: 'Ruin rate',
    seed: 'seed',
    explanation:
      'Each strategy uses the same configuration and random seed. Counts represent individual player runs; charts show the selected strategy.',
    ruinDefinition:
      'Ruin rate = bankrupt runs / total runs. Bankrupt means unable to fund the next scheduled wager; capped means the wager exceeds the table maximum. Capped runs are counted separately. Bankroll is checked first when both limits are exceeded.',
  },
  simulationExport: {
    exportData: 'Export Data',
    csv: 'Download CSV',
    json: 'Download JSON',
  },
  variantComparison: {
    title: 'Variant comparison',
    explanation:
      'All rule variants simulated with the same bankroll, wager, progression, and random seed.',
    variant: 'Variant',
    theoreticalRtp: 'Theoretical RTP',
    houseEdge: 'House edge',
    ruinRate: 'Ruin rate',
    medianFinal: 'Median final',
    averageNet: 'Avg. net',
  },
  simulation: {
    startingBankroll: 'Starting bankroll',
    baseWagerSize: 'Base wager size',
    roundsHorizon: 'Rounds / horizon',
    iterationCount: 'Iteration count (M)',
    bankrollHint: 'Slider covers $100–$100,000. Type any valid amount.',
    baseWagerHint:
      'Slider covers $1–$1,000. The wager cannot exceed the bankroll.',
    roundsHint: 'Slider covers 10–5,000 rounds.',
    iterationHint: 'Choose 1,000, 10,000, 25,000, or 50,000 iterations.',
    invalidIteration: 'Choose 1,000, 10,000, 25,000, or 50,000 iterations.',
    invalidStrategy: 'Choose a supported betting progression.',
    invalidTableMaxBet:
      'Enter a table maximum at least equal to the base wager.',
    flatBetting: 'Flat Betting',
    martingale: 'Martingale',
    reverseMartingale: 'Reverse Martingale / Paroli',
    tableMaxBet: 'Table Maximum Bet (optional)',
    tableMaxBetHint:
      'Leave blank for no table limit. Must be at least the base wager.',
    flatNote:
      'Flat betting keeps the base wager constant. Staking patterns do not change the theoretical expected return per unit staked.',
    martingaleNote:
      'Martingale doubles the wager after a loss and resets to the base on a win. Losing streaks can require a wager above the bankroll or table limit. Pushes keep the wager unchanged.',
    reverseMartingaleNote:
      'Reverse Martingale / Paroli doubles the wager after a win and resets to the base on a loss. Pushes keep the wager unchanged. Progressive staking does not change the theoretical expected return per unit staked.',
    runSimulation: 'Run simulation',
    compareAllVariants: 'Compare all variants',
    cancelRun: 'Cancel run',
  },
  simulationSummary: {
    title: 'Simulation summary',
    seed: 'seed',
    ruinRate: 'Ruin rate',
    ruinHint: 'Could not fund the next scheduled wager',
    profitableCohort: 'Profitable cohort',
    profitableCohortHint: 'Finished above the starting bankroll',
    averageNetProfit: 'Average net profit / loss',
    averageNetProfitHint:
      'Observed mean final bankroll minus the starting bankroll',
    totalTurnover: 'Total turnover',
    totalTurnoverHint: 'Wagered volume across all simulated players',
    meanFinal: 'Mean final bankroll',
    medianFinal: 'Median final bankroll',
    p10: '10th percentile',
    p90: '90th percentile',
    meanRounds: 'Mean rounds played',
    simulatedReturn: 'Simulated return',
    netPerUnit: 'Net per $1 staked',
    theoretical: 'theoretical',
    perPlayer: 'per player',
    roundNumber: 'Round number (t)',
    bankrollAxis: 'Bankroll (Sₜ)',
    startingBankrollReference: 'Starting bankroll (S₀)',
    absoluteRuin: 'Absolute ruin (S = 0)',
    chartTitle: 'Sample bankroll paths',
    chartDescription:
      'The shaded band is the 10th–90th percentile envelope; the solid line is the median. The dashed line is the theoretical mean before ruin.',
    chartAriaLabel: 'Simulated bankroll paths over time',
    percentileBand: '10th–90th percentile envelope',
    medianPath: 'Median path',
    individualPaths: 'Individual paths',
    theoreticalMean: 'Theoretical mean (pre-ruin)',
    convergenceTitle: 'Convergence to expected value',
    convergenceDescription:
      'Cumulative net return per $1 staked versus the theoretical edge. Hover or use the arrow keys to inspect any round.',
    convergenceAriaLabel:
      'Convergence of empirical return to the theoretical edge',
    convergenceLegendEmpirical: 'Empirical return',
    convergenceLegendTheoretical: 'Theoretical edge',
    convergenceRound: 'Round',
    convergenceTheoreticalReturn: 'Theoretical',
    convergenceEmpiricalReturn: 'Empirical',
    selectedVariant: 'Selected variant',
    convergenceCaption:
      'Short samples can run above or below expectation through luck alone. As rounds accumulate, the empirical average settles toward the theoretical edge and lucky streaks stop mattering; the spread shrinks roughly with 1/√N.',
  },
  terminalWealthChart: {
    title: 'Terminal wealth distribution',
    description:
      'Final bankrolls after the full horizon, as a share of all simulated players.',
    ariaLabel: 'Terminal wealth distribution and ruin share',
    ruinLegend: 'Ruin',
    wealthLegend: 'Final bankroll',
    ruinDefinition: 'Ruin means unable to fund the next scheduled wager.',
    medianFinal: 'Median final bankroll',
    noSurvivors: 'No surviving players — every simulated player was ruined.',
    axisBankroll: 'final bankroll',
    players: 'players',
    overflowPrefix: '≥',
  },
  landingNav: {
    brand: 'Oris',
    devBadge: 'Dev',
    overview: 'Overview',
    sampleGames: 'Sample games',
    methodology: 'Methodology',
    exploreGames: 'Explore Games',
  },
  landingHero: {
    title: 'See what the math actually says.',
    description:
      'Oris turns hand histories, rule sets, and simulation output into comparable RTP, house-edge, and volatility figures for casino games. Same definitions, every title.',
    exploreGames: 'Explore Games',
    readMethodology: 'Read the methodology',
    houseEdgeTitle: 'House edge by game',
    houseEdgeNote: 'Lower is better for the player',
  },
  landingMetrics: {
    sectionLabel: 'Coverage summary',
    gamesTracked: 'Games tracked',
    gamesTrackedNote: 'tables, slots, video poker',
    roundsAnalyzed: 'Rounds analyzed',
    roundsAnalyzedNote: 'sample corpus',
    medianRtp: 'Median RTP',
    medianRtpNote: 'across tracked titles',
    dataSources: 'Data sources',
    dataSourcesNote: 'reports, sims, hand logs',
  },
  landingValueProps: {
    sectionLabel: 'Why it matters',
    houseEdgeTitle: 'House edge compounds every round',
    houseEdgeBody:
      'Even a small 1% to 5% house edge steadily erodes a bankroll over hundreds of independent trials.',
    strategiesTitle: 'Betting systems do not beat the math',
    strategiesBody:
      'Compare Flat, Martingale, and Paroli progressions across 10,000+ simulated runs to see how ruin rates behave under losing streaks.',
    rulesTitle: 'Rule variants quietly shift the odds',
    rulesBody:
      'See how payout changes like 3:2 vs 6:5 Blackjack or single-zero vs double-zero Roulette change expected loss before you play.',
  },
  landingSampleGames: {
    title: 'Sample game report',
    description:
      'Compare baseline RTP, house edge, and volatility across representative titles. Select any game to inspect its rule variants and run Monte Carlo simulations.',
    caption: 'Sample casino game statistics',
    exploreAll: 'Explore all games',
    columns: {
      game: 'Game',
      category: 'Category',
      rtp: 'RTP',
      houseEdge: 'House edge',
      volatility: 'Volatility',
      roundsAnalyzed: 'Rounds analyzed',
    },
  },
  landingMethodology: {
    title: 'How the numbers are built',
    description:
      'The reporting layer stays boring on purpose: fixed definitions, visible sample sizes, and a trail back to source data.',
    oneVocabularyTitle: 'One metric vocabulary',
    oneVocabularyBody:
      'RTP, house edge, hit frequency, and volatility share definitions across every game, so comparisons are honest.',
    sampleSizeTitle: 'Sample-size aware',
    sampleSizeBody:
      'Every estimate carries its round count and confidence band. Small samples are labeled, not hidden.',
    reproducibleTitle: 'Reproducible by default',
    reproducibleBody:
      'Each figure points back to its source, rule set, and calculation window — no black-box percentages.',
  },
  landingCta: {
    title: 'Start with the numbers.',
    body: "Before you bet all your savings or sell your family's properties, see a glimpse of how rigged the system is.",
    backToTop: 'Back to top',
  },
  landingFooter: {
    disclaimer: 'Statistical analysis, not gambling advice.',
    navLabel: 'Footer',
    sampleData: 'Sample data',
    overview: 'Overview',
    methodology: 'Methodology',
  },
  common: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    search: 'Search...',
    active: 'Active',
    restricted: 'Restricted',
    restrictedAccess: 'Restricted Access',
    accessDenied: 'Access Denied',
    close: 'Close',
    closeModal: 'Close modal',
    copy: 'Copy',
    copied: 'Copied!',
    notProvided: 'Not provided',
    all: 'All',
    of: 'of',
  },
  list: {
    countLabel: 'results',
    showing: 'showing',
    clearAllFilters: 'Clear all filters',
    clearSearch: 'Clear search',
    searchPlaceholder: 'Search...',
    route: 'Group',
    filters: 'Filters',
    readOnlyLocked: 'Locked (Read-only access)',
  },
  status: {
    active: 'Active',
    suspended: 'Suspended',
    pending: 'Pending',
    inactive: 'Inactive',
  },
  photoUpload: {
    label: 'Image',
    optional: '(Optional)',
    uploadButton: 'Upload Photo',
    changeButton: 'Change Photo',
    removeButton: 'Remove Photo',
    dragDropText: 'Drag & drop image here or click to browse',
    supportedFormats: 'JPG, PNG, WebP up to 5MB',
    fileSizeError: 'File size exceeds 5MB limit',
    fileTypeError: 'Please select a valid image file (JPG, PNG, WebP)',
    enterUrl: 'Or paste image URL',
    urlPlaceholder: 'https://example.com/photo.jpg',
    imageSelected: 'Image Selected',
    uploadedFromDevice: 'Uploaded from device',
    apply: 'Apply',
    readError: 'Failed to read image file',
  },
  unsavedChanges: {
    title: 'Discard Unsaved Changes?',
    description:
      'You have unsaved changes in this form. If you leave now, all your unsaved modifications will be permanently lost.',
    keepEditing: 'Keep Editing',
    discard: 'Discard Changes',
  },
};

type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends Record<string, unknown>
    ? DeepString<T[K]>
    : string;
};

export type TranslationSchema = DeepString<typeof en>;
