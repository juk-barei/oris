import type { GameVariant, Outcome } from './types';

interface BlackjackVariantInput {
  id: string;
  label: string;
  ruleSet: string;
  /** Target RTP as a fraction, e.g. 0.9954. */
  rtpFraction: number;
  /** Total return on a natural blackjack, e.g. 2.5 for 3:2. */
  blackjackPayout: number;
}

const BLACKJACK_PROBABILITY = 0.0475;
const PUSH_PROBABILITY = 0.0848;

function buildVariant({
  id,
  label,
  ruleSet,
  rtpFraction,
  blackjackPayout,
}: BlackjackVariantInput): GameVariant {
  const winProbability =
    (rtpFraction - BLACKJACK_PROBABILITY * blackjackPayout - PUSH_PROBABILITY) /
    2;
  const lossProbability =
    1 - BLACKJACK_PROBABILITY - PUSH_PROBABILITY - winProbability;

  const outcomes: Outcome[] = [
    {
      label: 'Blackjack',
      payout: blackjackPayout,
      probability: BLACKJACK_PROBABILITY,
    },
    { label: 'Win', payout: 2, probability: winProbability },
    { label: 'Push', payout: 1, probability: PUSH_PROBABILITY },
    { label: 'Loss', payout: 0, probability: lossProbability },
  ];

  return {
    id,
    label,
    ruleSet,
    rtpPercent: rtpFraction * 100,
    houseEdgePercent: (1 - rtpFraction) * 100,
    hitFrequencyPercent: (BLACKJACK_PROBABILITY + winProbability) * 100,
    outcomes,
  };
}

/**
 * Calibrated basic-strategy outcome distributions, not a card-by-card engine.
 * Probabilities are fitted to published 6-deck house edges while keeping a
 * realistic blackjack / push / win / loss composition.
 */
export const blackjackVariants: GameVariant[] = [
  buildVariant({
    id: 's17-3to2',
    label: '6D · S17 · 3:2',
    ruleSet:
      '6 decks · dealer stands on soft 17 · double after split · no surrender',
    rtpFraction: 0.9954,
    blackjackPayout: 2.5,
  }),
  buildVariant({
    id: 's17-6to5',
    label: '6D · S17 · 6:5',
    ruleSet:
      '6 decks · dealer stands on soft 17 · 6:5 blackjack payout · double after split',
    rtpFraction: 0.9815,
    blackjackPayout: 2.2,
  }),
  buildVariant({
    id: 'h17-3to2',
    label: '6D · H17 · 3:2',
    ruleSet:
      '6 decks · dealer hits soft 17 · double after split · no surrender',
    rtpFraction: 0.9932,
    blackjackPayout: 2.5,
  }),
  buildVariant({
    id: 'h17-6to5',
    label: '6D · H17 · 6:5',
    ruleSet:
      '6 decks · dealer hits soft 17 · 6:5 blackjack payout · double after split',
    rtpFraction: 0.9793,
    blackjackPayout: 2.2,
  }),
];

export function getBlackjackVariant(id: string): GameVariant | undefined {
  return blackjackVariants.find((variant) => variant.id === id);
}
