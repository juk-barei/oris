import type { GameOddsAnalysis } from '../types/game';

/**
 * European Roulette odds analysis reference dataset.
 * Baseline: 37 pockets (0–36), 2.70% house edge across all standard bets.
 */
export const europeanRouletteOddsAnalysis: GameOddsAnalysis = {
  expectedValue: -0.027,
  formattedExpectedValue: '-2.70%',
  variance: 34.08,
  formattedVariance: '34.08',
  standardDeviation: 5.84,
  formattedStandardDeviation: '5.84',
  betTypes: [
    {
      id: 'straight-up',
      name: 'Straight Up (Single Number)',
      betType: 'Straight Up (Single Number)',
      category: 'Inside',
      payout: '35:1',
      payoutMultiplier: 35,
      probability: 0.027,
      formattedProbability: '2.70% (1/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 34.08,
      standardDeviation: 5.84,
      houseEdgePercent: 2.7,
      description: 'Wager on a single specific number from 0 to 36.',
    },
    {
      id: 'split',
      name: 'Split (2 Numbers)',
      betType: 'Split (2 Numbers)',
      category: 'Inside',
      payout: '17:1',
      payoutMultiplier: 17,
      probability: 0.0541,
      formattedProbability: '5.41% (2/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 16.54,
      standardDeviation: 4.07,
      houseEdgePercent: 2.7,
      description: 'Wager on two adjacent numbers on the roulette grid.',
    },
    {
      id: 'street',
      name: 'Street (3 Numbers)',
      betType: 'Street (3 Numbers)',
      category: 'Inside',
      payout: '11:1',
      payoutMultiplier: 11,
      probability: 0.0811,
      formattedProbability: '8.11% (3/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 10.7,
      standardDeviation: 3.27,
      houseEdgePercent: 2.7,
      description: 'Wager on a horizontal row of three numbers.',
    },
    {
      id: 'corner',
      name: 'Corner / Square (4 Numbers)',
      betType: 'Corner / Square (4 Numbers)',
      category: 'Inside',
      payout: '8:1',
      payoutMultiplier: 8,
      probability: 0.1081,
      formattedProbability: '10.81% (4/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 7.78,
      standardDeviation: 2.79,
      houseEdgePercent: 2.7,
      description: 'Wager on four numbers intersecting at a grid corner.',
    },
    {
      id: 'six-line',
      name: 'Six Line (6 Numbers)',
      betType: 'Six Line (6 Numbers)',
      category: 'Inside',
      payout: '5:1',
      payoutMultiplier: 5,
      probability: 0.1622,
      formattedProbability: '16.22% (6/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 4.86,
      standardDeviation: 2.21,
      houseEdgePercent: 2.7,
      description: 'Wager on two adjacent rows of three numbers.',
    },
    {
      id: 'column-dozen',
      name: 'Column / Dozen (12 Numbers)',
      betType: 'Column / Dozen (12 Numbers)',
      category: 'Outside',
      payout: '2:1',
      payoutMultiplier: 2,
      probability: 0.3243,
      formattedProbability: '32.43% (12/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 1.95,
      standardDeviation: 1.4,
      houseEdgePercent: 2.7,
      description: 'Wager on 12 consecutive numbers (1-12, 13-24, 25-36) or a column.',
    },
    {
      id: 'even-money',
      name: 'Even / Odd, Red / Black, 1-18 / 19-36',
      betType: 'Even / Odd, Red / Black, 1-18 / 19-36',
      category: 'Outside',
      payout: '1:1',
      payoutMultiplier: 1,
      probability: 0.4865,
      formattedProbability: '48.65% (18/37)',
      expectedValue: -0.027,
      formattedExpectedValue: '-2.70%',
      variance: 1.0,
      standardDeviation: 1.0,
      houseEdgePercent: 2.7,
      description: 'Outside 18-number wager. Green 0 causes total loss.',
    },
  ],
  fallacyNotes: [
    {
      id: 'gamblers-fallacy-roulette',
      title: "The Gambler's Fallacy",
      description:
        'Believing that past outcomes dictate future spins (e.g. "Red must hit next because Black has landed 6 times in a row"). Every wheel revolution is a strictly independent trial with an identical 18/37 (48.65%) probability.',
      note: 'Believing that past outcomes dictate future spins (e.g. "Red must hit next because Black has landed 6 times in a row"). Every wheel revolution is a strictly independent trial with an identical 18/37 (48.65%) probability.',
      fallacy: "Gambler's Fallacy",
    },
    {
      id: 'monte-carlo-dilution',
      title: 'The Fallacy of Compensation (Monte Carlo)',
      description:
        'Expecting deviations from expected value to self-correct through compensatory opposite streaks. The Law of Large Numbers operates through dilution across millions of trials, never through active compensation.',
      note: 'Expecting deviations from expected value to self-correct through compensatory opposite streaks. The Law of Large Numbers operates through dilution across millions of trials, never through active compensation.',
      fallacy: 'Fallacy of Compensation',
    },
    {
      id: 'hedging-illusion',
      title: 'The Hedging Illusion',
      description:
        'Placing simultaneous bets on Red and Black, or spreading chips across all three dozens, does not reduce the casino house extraction. It merely multiplies the total turnover exposed to the fixed 2.70% house edge.',
      note: 'Placing simultaneous bets on Red and Black, or spreading chips across all three dozens, does not reduce the casino house extraction. It merely multiplies the total turnover exposed to the fixed 2.70% house edge.',
      fallacy: 'Hedging Illusion',
    },
  ],
};
europeanRouletteOddsAnalysis.bets = europeanRouletteOddsAnalysis.betTypes;

/**
 * American Roulette odds analysis reference dataset.
 * Baseline: 38 pockets (0, 00, 1–36), 5.26% house edge (7.89% on Five-Number basket).
 */
export const americanRouletteOddsAnalysis: GameOddsAnalysis = {
  expectedValue: -0.0526,
  formattedExpectedValue: '-5.26%',
  variance: 33.21,
  formattedVariance: '33.21',
  standardDeviation: 5.76,
  formattedStandardDeviation: '5.76',
  betTypes: [
    {
      id: 'straight-up',
      name: 'Straight Up (Single Number)',
      betType: 'Straight Up (Single Number)',
      category: 'Inside',
      payout: '35:1',
      payoutMultiplier: 35,
      probability: 0.0263,
      formattedProbability: '2.63% (1/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 33.21,
      standardDeviation: 5.76,
      houseEdgePercent: 5.26,
      description: 'Wager on a single number including 0 and 00.',
    },
    {
      id: 'split',
      name: 'Split (2 Numbers)',
      betType: 'Split (2 Numbers)',
      category: 'Inside',
      payout: '17:1',
      payoutMultiplier: 17,
      probability: 0.0526,
      formattedProbability: '5.26% (2/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 16.11,
      standardDeviation: 4.01,
      houseEdgePercent: 5.26,
      description: 'Wager on two adjacent numbers on the layout.',
    },
    {
      id: 'street',
      name: 'Street (3 Numbers)',
      betType: 'Street (3 Numbers)',
      category: 'Inside',
      payout: '11:1',
      payoutMultiplier: 11,
      probability: 0.0789,
      formattedProbability: '7.89% (3/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 10.42,
      standardDeviation: 3.23,
      houseEdgePercent: 5.26,
      description: 'Wager on a horizontal row of three numbers.',
    },
    {
      id: 'corner',
      name: 'Corner (4 Numbers)',
      betType: 'Corner (4 Numbers)',
      category: 'Inside',
      payout: '8:1',
      payoutMultiplier: 8,
      probability: 0.1053,
      formattedProbability: '10.53% (4/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 7.57,
      standardDeviation: 2.75,
      houseEdgePercent: 5.26,
      description: 'Wager on four intersecting numbers.',
    },
    {
      id: 'five-number-basket',
      name: 'Five-Number Basket (0, 00, 1, 2, 3)',
      betType: 'Five-Number Basket (0, 00, 1, 2, 3)',
      category: 'Inside',
      payout: '6:1',
      payoutMultiplier: 6,
      probability: 0.1316,
      formattedProbability: '13.16% (5/38)',
      expectedValue: -0.0789,
      formattedExpectedValue: '-7.89%',
      variance: 5.6,
      standardDeviation: 2.37,
      houseEdgePercent: 7.89,
      description:
        'The mathematically worst wager on the table, extracting a 7.89% house edge.',
    },
    {
      id: 'column-dozen',
      name: 'Column / Dozen (12 Numbers)',
      betType: 'Column / Dozen (12 Numbers)',
      category: 'Outside',
      payout: '2:1',
      payoutMultiplier: 2,
      probability: 0.3158,
      formattedProbability: '31.58% (12/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 1.89,
      standardDeviation: 1.38,
      houseEdgePercent: 5.26,
      description: '12-number outside column or dozen.',
    },
    {
      id: 'even-money',
      name: 'Even / Odd, Red / Black, 1-18 / 19-36',
      betType: 'Even / Odd, Red / Black, 1-18 / 19-36',
      category: 'Outside',
      payout: '1:1',
      payoutMultiplier: 1,
      probability: 0.4737,
      formattedProbability: '47.37% (18/38)',
      expectedValue: -0.0526,
      formattedExpectedValue: '-5.26%',
      variance: 1.0,
      standardDeviation: 1.0,
      houseEdgePercent: 5.26,
      description: '18-number even-money wager; 0 and 00 result in a loss.',
    },
  ],
  fallacyNotes: [
    {
      id: 'double-zero-penalty',
      title: 'The Double-Zero Drag',
      description:
        'The addition of the green 00 pocket nearly doubles the casino house edge from 2.70% to 5.26% without increasing player payouts. Over 1,000 $10 wagers, expected loss jumps from $270 to $526.',
      note: 'The addition of the green 00 pocket nearly doubles the casino house edge from 2.70% to 5.26% without increasing player payouts. Over 1,000 $10 wagers, expected loss jumps from $270 to $526.',
      fallacy: 'Double-Zero Drag',
    },
    {
      id: 'hot-number-scoreboard',
      title: 'The Hot/Cold Number Scoreboard Trap',
      description:
        'Electronic displays highlighting recent numbers exploit the clustering illusion. In truly random 38-slot distributions, short-term clusters are statistically inevitable but hold zero predictive power for subsequent spins.',
      note: 'Electronic displays highlighting recent numbers exploit the clustering illusion. In truly random 38-slot distributions, short-term clusters are statistically inevitable but hold zero predictive power for subsequent spins.',
      fallacy: 'Clustering Illusion',
    },
  ],
};
americanRouletteOddsAnalysis.bets = americanRouletteOddsAnalysis.betTypes;

/**
 * Blackjack odds analysis reference dataset.
 * Baseline: 6-deck shoe, S17, DAS, basic strategy expectation -0.46%.
 */
export const blackjackOddsAnalysis: GameOddsAnalysis = {
  expectedValue: -0.0046,
  formattedExpectedValue: '-0.46%',
  variance: 1.32,
  formattedVariance: '1.32',
  standardDeviation: 1.15,
  formattedStandardDeviation: '1.15',
  betTypes: [
    {
      id: 'standard-hand',
      name: 'Standard Hand (Basic Strategy)',
      betType: 'Standard Hand (Basic Strategy)',
      category: 'Main Game',
      payout: '1:1 / 3:2',
      payoutMultiplier: 1.0,
      probability: 0.4222,
      formattedProbability: '42.22% win / 8.48% push',
      expectedValue: -0.0046,
      formattedExpectedValue: '-0.46%',
      variance: 1.32,
      standardDeviation: 1.15,
      houseEdgePercent: 0.46,
      description:
        'Base game hand played under mathematically optimal basic strategy.',
    },
    {
      id: 'insurance',
      name: 'Insurance Wager',
      betType: 'Insurance Wager',
      category: 'Side Bet',
      payout: '2:1',
      payoutMultiplier: 2.0,
      probability: 0.3061,
      formattedProbability: '30.61% (16/49)',
      expectedValue: -0.0735,
      formattedExpectedValue: '-7.35%',
      variance: 1.86,
      standardDeviation: 1.36,
      houseEdgePercent: 7.35,
      description:
        'Side bet offered when dealer shows an Ace; carries a steep 7.35% house edge.',
    },
    {
      id: 'even-money-natural',
      name: 'Even Money on Natural',
      betType: 'Even Money on Natural',
      category: 'Side Bet',
      payout: '1:1',
      payoutMultiplier: 1.0,
      probability: 1.0,
      formattedProbability: '100% guarantee',
      expectedValue: -0.04,
      formattedExpectedValue: '-4.00% delta',
      variance: 0.0,
      standardDeviation: 0.0,
      houseEdgePercent: 4.0,
      description:
        'Taking 1:1 on a natural blackjack forfeits +0.04 EV compared to letting 3:2 payout stand.',
    },
  ],
  fallacyNotes: [
    {
      id: 'third-base-myth',
      title: 'The Third-Base Player Fallacy',
      description:
        'The persistent casino myth that a "bad" player in the final seat steals the dealer bust card and causes the table to lose. Stochastically, irrational plays are mathematically just as likely to save the table as hurt it.',
      note: 'The persistent casino myth that a "bad" player in the final seat steals the dealer bust card and causes the table to lose. Stochastically, irrational plays are mathematically just as likely to save the table as hurt it.',
      fallacy: 'Scapegoat Fallacy',
    },
    {
      id: 'dealer-bust-overestimation',
      title: 'Overestimating Dealer Bust Frequency',
      description:
        'Players often stand on weak totals like 12–16 against a dealer 5 or 6, assuming a bust is guaranteed. In reality, a dealer showing a 6 still makes a qualifying hand approximately 58% of the time.',
      note: 'Players often stand on weak totals like 12–16 against a dealer 5 or 6, assuming a bust is guaranteed. In reality, a dealer showing a 6 still makes a qualifying hand approximately 58% of the time.',
      fallacy: 'Probability Distortion',
    },
  ],
};
blackjackOddsAnalysis.bets = blackjackOddsAnalysis.betTypes;

/**
 * Baccarat odds analysis reference dataset.
 * Baseline: 8 decks, Banker commission 5%, Tie 8:1 payout.
 */
export const baccaratOddsAnalysis: GameOddsAnalysis = {
  expectedValue: -0.0106,
  formattedExpectedValue: '-1.06%',
  variance: 0.86,
  formattedVariance: '0.86',
  standardDeviation: 0.93,
  formattedStandardDeviation: '0.93',
  betTypes: [
    {
      id: 'banker',
      name: 'Banker Hand',
      betType: 'Banker Hand',
      category: 'Main Bet',
      payout: '0.95:1',
      payoutMultiplier: 0.95,
      probability: 0.4586,
      formattedProbability: '45.86% (50.68% resolved)',
      expectedValue: -0.0106,
      formattedExpectedValue: '-1.06%',
      variance: 0.86,
      standardDeviation: 0.93,
      houseEdgePercent: 1.06,
      description:
        'The lowest-house-edge bet in baccarat despite 5% commission on wins.',
    },
    {
      id: 'player',
      name: 'Player Hand',
      betType: 'Player Hand',
      category: 'Main Bet',
      payout: '1:1',
      payoutMultiplier: 1.0,
      probability: 0.4462,
      formattedProbability: '44.62% (49.32% resolved)',
      expectedValue: -0.0124,
      formattedExpectedValue: '-1.24%',
      variance: 0.87,
      standardDeviation: 0.93,
      houseEdgePercent: 1.24,
      description: 'Even-money wager with no commission.',
    },
    {
      id: 'tie',
      name: 'Tie Wager',
      betType: 'Tie Wager',
      category: 'Proposition',
      payout: '8:1',
      payoutMultiplier: 8.0,
      probability: 0.0952,
      formattedProbability: '9.52% (1 in 10.5)',
      expectedValue: -0.1436,
      formattedExpectedValue: '-14.36%',
      variance: 6.44,
      standardDeviation: 2.54,
      houseEdgePercent: 14.36,
      description:
        'High-payout proposition bet carrying a severe 14.36% house advantage.',
    },
  ],
  fallacyNotes: [
    {
      id: 'big-road-pattern-tracing',
      title: 'Roadmap Pattern Tracing (Big Road, Bead Plate)',
      description:
        'Electronic scoreboards record shoe trends with elaborate visual patterns. Because cards are drawn from an 8-deck shoe with rigid tableau rules, past hand outcomes do not create predictive momentum.',
      note: 'Electronic scoreboards record shoe trends with elaborate visual patterns. Because cards are drawn from an 8-deck shoe with rigid tableau rules, past hand outcomes do not create predictive momentum.',
      fallacy: 'Patternicity / Apophenia',
    },
    {
      id: 'tie-temptation',
      title: 'The Near-Miss / High-Payout Tie Trap',
      description:
        'Frequent one-point margins between Player and Banker mimic a near miss, tempting players toward the 8:1 payout. At -14.36% EV, playing the Tie bet accelerates capital ruin over 13 times faster than Banker.',
      note: 'Frequent one-point margins between Player and Banker mimic a near miss, tempting players toward the 8:1 payout. At -14.36% EV, playing the Tie bet accelerates capital ruin over 13 times faster than Banker.',
      fallacy: 'Near-Miss Effect',
    },
  ],
};
baccaratOddsAnalysis.bets = baccaratOddsAnalysis.betTypes;

/**
 * Craps odds analysis reference dataset.
 * Baseline: 2 dice (36 outcomes), Pass Line 1.41% edge, 3-4-5x free odds.
 */
export const crapsOddsAnalysis: GameOddsAnalysis = {
  expectedValue: -0.0141,
  formattedExpectedValue: '-1.41%',
  variance: 1.0,
  formattedVariance: '1.00',
  standardDeviation: 1.0,
  formattedStandardDeviation: '1.00',
  betTypes: [
    {
      id: 'pass-line',
      name: 'Pass Line',
      betType: 'Pass Line',
      category: 'Line Bet',
      payout: '1:1',
      payoutMultiplier: 1.0,
      probability: 0.4929,
      formattedProbability: '49.29% (244/495)',
      expectedValue: -0.0141,
      formattedExpectedValue: '-1.41%',
      variance: 1.0,
      standardDeviation: 1.0,
      houseEdgePercent: 1.41,
      description:
        'Fundamental multi-roll line bet on come-out roll (7, 11 win; 2, 3, 12 lose) and point.',
    },
    {
      id: 'dont-pass',
      name: "Don't Pass",
      betType: "Don't Pass",
      category: 'Line Bet',
      payout: '1:1',
      payoutMultiplier: 1.0,
      probability: 0.4793,
      formattedProbability: '47.93% (push on 12)',
      expectedValue: -0.0136,
      formattedExpectedValue: '-1.36%',
      variance: 0.97,
      standardDeviation: 0.99,
      houseEdgePercent: 1.36,
      description:
        'Betting against the shooter; slightly lower house edge than Pass Line.',
    },
    {
      id: 'pass-line-free-odds',
      name: 'Pass Line with 3-4-5x Free Odds',
      betType: 'Pass Line with 3-4-5x Free Odds',
      category: 'Multi-Bet',
      payout: 'True Odds',
      payoutMultiplier: 2.0,
      probability: 0.4929,
      formattedProbability: '49.29%',
      expectedValue: -0.0037,
      formattedExpectedValue: '-0.37%',
      variance: 14.2,
      standardDeviation: 3.77,
      houseEdgePercent: 0.37,
      description:
        'Backing the line bet with true odds (0% edge on odds portion) dilutes total edge to 0.37%.',
    },
    {
      id: 'any-seven',
      name: 'Any Seven (Proposition)',
      betType: 'Any Seven (Proposition)',
      category: 'Center Proposition',
      payout: '4:1',
      payoutMultiplier: 4.0,
      probability: 0.1667,
      formattedProbability: '16.67% (6/36)',
      expectedValue: -0.1667,
      formattedExpectedValue: '-16.67%',
      variance: 3.47,
      standardDeviation: 1.86,
      houseEdgePercent: 16.67,
      description:
        'One-roll center wager with a punishing 16.67% casino house edge.',
    },
    {
      id: 'hard-8',
      name: 'Hard 8 (Hardways)',
      betType: 'Hard 8 (Hardways)',
      category: 'Center Proposition',
      payout: '9:1',
      payoutMultiplier: 9.0,
      probability: 0.0909,
      formattedProbability: '9.09% (1/11)',
      expectedValue: -0.0909,
      formattedExpectedValue: '-9.09%',
      variance: 7.44,
      standardDeviation: 2.73,
      houseEdgePercent: 9.09,
      description:
        'Roll 4-4 before a 7 or an easy 8; carries a 9.09% house edge.',
    },
  ],
  fallacyNotes: [
    {
      id: 'dice-setting-myth',
      title: 'The Dice Control / Setting Myth',
      description:
        'The physical belief that specific grips, launch angles, or wrist motions can reliably alter dice outcomes. Once dice strike the textured pyramid rubber back wall, the trajectory becomes chaotic and non-deterministic.',
      note: 'The physical belief that specific grips, launch angles, or wrist motions can reliably alter dice outcomes. Once dice strike the textured pyramid rubber back wall, the trajectory becomes chaotic and non-deterministic.',
      fallacy: 'Illusion of Control',
    },
    {
      id: 'cold-shooter-fallacy',
      title: 'The Hot Shooter / Table Momentum Illusion',
      description:
        'Believing a shooter who has held the dice for 30 rolls is "in the zone" or that seven is "due". Each two-dice roll has an independent 1/6 (16.67%) probability of producing a seven.',
      note: 'Believing a shooter who has held the dice for 30 rolls is "in the zone" or that seven is "due". Each two-dice roll has an independent 1/6 (16.67%) probability of producing a seven.',
      fallacy: 'Hot-Hand Fallacy',
    },
  ],
};
crapsOddsAnalysis.bets = crapsOddsAnalysis.betTypes;

/**
 * Central dictionary mapping game slug or ID to structured GameOddsAnalysis mock data.
 */
export const mockOddsAnalysis: Record<string, GameOddsAnalysis> = {
  'european-roulette': europeanRouletteOddsAnalysis,
  'american-roulette': americanRouletteOddsAnalysis,
  blackjack: blackjackOddsAnalysis,
  'blackjack-6d-s17': blackjackOddsAnalysis,
  'blackjack-6d-h17': blackjackOddsAnalysis,
  baccarat: baccaratOddsAnalysis,
  'baccarat-banker': baccaratOddsAnalysis,
  'baccarat-player': baccaratOddsAnalysis,
  craps: crapsOddsAnalysis,
  'craps-pass-line': crapsOddsAnalysis,
};

/**
 * Retrieve odds analysis mock data for a game by ID or slug.
 */
export function getMockOddsAnalysis(
  identifier: string,
): GameOddsAnalysis | undefined {
  return mockOddsAnalysis[identifier];
}

export default mockOddsAnalysis;
