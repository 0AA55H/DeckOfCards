export function compareCards(prev, current) {
  if (!prev || !current) return { valueMatch: false, suitMatch: false }
  return {
    valueMatch: prev.value === current.value,
    suitMatch: prev.suit === current.suit,
  }
}

export function calculateProbability(drawnCards, currentCard) {
  if (!currentCard || drawnCards.length >= 52) {
    return { valueProbability: 0, suitProbability: 0 }
  }

  const totalRemaining = 52 - drawnCards.length

  // Count how many cards with the same value are still in the deck
  const sameValueDrawn = drawnCards.filter(
    (c) => c.value === currentCard.value
  ).length
  const sameValueRemaining = 4 - sameValueDrawn

  // Count how many cards with the same suit are still in the deck
  const sameSuitDrawn = drawnCards.filter(
    (c) => c.suit === currentCard.suit
  ).length
  const sameSuitRemaining = 13 - sameSuitDrawn

  return {
    valueProbability:
      totalRemaining > 0 ? (sameValueRemaining / totalRemaining) * 100 : 0,
    suitProbability:
      totalRemaining > 0 ? (sameSuitRemaining / totalRemaining) * 100 : 0,
  }
}
