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
  language: {
    label: 'Language',
    english: 'English',
    khmer: 'ខ្មែរ',
  },
  header: {
    primaryNav: 'Primary',
    landingSections: 'Landing sections',
    games: 'Games',
  },
  category: {
    table: 'Table',
    slots: 'Slots',
    videoPoker: 'Video Poker',
  },
  volatility: {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    label: '{level} volatility',
  },
  metrics: {
    rtp: 'RTP',
    houseEdge: 'House edge',
    hitFrequency: 'Hit frequency',
    roundsAnalyzed: 'Rounds analyzed',
    rounds: 'Rounds',
  },
  catalog: {
    title: 'Game catalog',
    description:
      'Search the tracked titles and narrow the grid by category or volatility. Every card opens a deep dive with the underlying figures and rule set.',
    trackedGames: {
      one: '{count} tracked game',
      other: '{count} tracked games',
    },
    configuration: 'Configuration',
    search: 'Search',
    searchPlaceholder: 'Search games...',
    category: 'Category',
    volatility: 'Volatility',
    results: 'Game results',
    allGames: 'All games',
    allVolatilities: 'All volatilities',
    emptyTitle: 'No games match those filters',
    emptyDescription:
      'Try a different game name, category, or volatility band. Every game in the catalog is still available once the filters are cleared.',
    clearFilters: 'Clear search and filters',
    entityName: 'games',
  },
  gameDetail: {
    backToCatalog: 'Back to catalog',
    mockData: 'Mock data',
    referenceFigures: 'Reference figures',
    mathematicalAnalysis: 'Mathematical analysis',
    mathematicalAnalysisDescription:
      'Explore the rules, assumptions, and probability-based results for this game.',
    configuration: 'Configuration',
    ruleSet: 'Rule set',
    sources: 'Sources',
    simulationNotImplemented:
      'Estimates are sample-size aware. Simulation for this game is not implemented yet.',
    browseAllGames: 'Browse all games',
    catalogActions: 'Catalog actions',
  },
  gameStates: {
    loadingTitle: 'Loading game analysis',
    loadingDescription:
      'Fetching the reference figures and rule set for this game.',
    unavailableTitle: 'Game analysis unavailable',
    unavailableDescription:
      'No analysis is available for this game yet. It may still be processing, or the data service may be temporarily unavailable.',
    invalidTitle: 'Game analysis data is invalid',
    invalidDescription:
      'The analysis returned for this game is incomplete or malformed, so the page stopped before showing unreliable figures. Retry, or return to the catalog.',
    notFoundTitle: 'Game not found',
    notFoundDescription:
      'No catalog entry exists for “{slug}”. It may have been renamed or removed from the mock data set.',
    errorTitle: 'This game page could not be displayed',
    errorDescription:
      'An unexpected error stopped this page from rendering. Retry, or return to the catalog.',
    tryAgain: 'Try again',
    backToCatalog: 'Back to catalog',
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
    configuration: 'Simulation configuration',
    ruleVariant: 'Rule variant',
    bettingProgression: 'Betting progression',
    randomSeed: 'Random seed',
    randomSeedHint: 'Same seed and inputs reproduce the same run.',
    ruleSet: 'Rule set',
    sources: 'Sources',
    previewNote:
      'This preview uses a calibrated outcome distribution for each rule variant, not a card-by-card rules engine.',
    publishedRtp: 'published RTP',
    houseEdge: 'house edge',
    simulatingProgress: 'Simulating {percent}%',
    noVariants: 'No simulation variants are configured.',
    parametersChanged: 'Parameters changed — run again for fresh results',
    footerNote: 'Run the simulation with different betting strategies.',
    invalidBaseWager: 'Enter a wager above $0.',
    invalidBankroll: 'Enter a bankroll above $0.',
    baseWagerExceedsBankroll: 'The base wager cannot exceed the bankroll.',
    invalidRounds: 'Use 1–5,000 whole rounds.',
    invalidPlayers: 'Use 1–50,000 whole players.',
    invalidSeed: 'Use a non-negative whole-number seed.',
    failedTitle: 'Simulation failed',
    failedDescription:
      'The simulation could not be completed. Try again with fewer players or rounds.',
    failedToast:
      'The simulation failed. Try again with fewer players or rounds.',
    runningTitle: 'Running simulation',
    runningDescription:
      'The Monte Carlo loop is running in a Web Worker. The interface stays responsive while players are evaluated.',
    progressComplete: '{percent}% complete',
    emptyTitle: 'No simulation yet',
    emptyDescription:
      'Choose a rule variant and bankroll on the left, then run the simulation to generate the charts and interpretation.',
    unknownVariant: 'Unknown variant',
    sliderAria: '{label} slider',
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
    axisRounds: 'rounds',
    playerNoun: { one: 'simulated player', other: 'simulated players' },
    playerCount: { one: 'player', other: 'players' },
    roundCount: { one: 'round', other: 'rounds' },
    bankrollLabel: 'bankroll',
    baseWagerLabel: 'base wager',
    pedagogicalTitle: 'What this shows',
    pedagogicalNoRuin: 'No simulated player hit ruin in this horizon.',
    pedagogicalEveryRuin: 'Every simulated player hit ruin in this horizon.',
    pedagogicalSomeRuin:
      '{ruinPercent} of simulated players hit ruin before the horizon ended.',
    pedagogicalBody:
      'Across {players} {playerNoun} with a {bankroll} bankroll and a {baseWager} base wager on {variant}, {ruinSentence} The median ending bankroll was {median} (10th–90th percentile: {p10}–{p90}). The empirical return was {empiricalRtp} versus the {theoreticalRtp} theoretical RTP, a net of {netPerUnit} per $1 staked.',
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
    playerNoun: { one: 'player', other: 'players' },
    overflowPrefix: '≥',
  },
  ruinCurveChart: {
    title: 'Survival curve',
    description:
      'Share of simulated players who still have at least their next wager available.',
    ariaLabel: 'Share of players surviving over time',
    playersNotRuined: 'Players not ruined',
    selectedVariant: 'Selected variant',
    bankrollHalfLife: 'Bankroll half-life',
    axisRounds: 'rounds',
  },
  landingNav: {
    brand: 'Oris',
    devBadge: 'Dev',
    navLabel: 'Landing sections',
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
    houseEdgeRowAria: '{game} house edge',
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
    copyright: 'Copyright {year} {brand}.',
    disclaimer: 'Statistical analysis, not gambling advice.',
    navLabel: 'Footer',
    sampleData: 'Sample data',
    overview: 'Overview',
    methodology: 'Methodology',
  },
  common: {
    loading: 'Loading',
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
