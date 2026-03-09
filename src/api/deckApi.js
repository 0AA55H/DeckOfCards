const BASE_URL = 'https://deckofcardsapi.com/api/deck'

export async function createDeck() {
  const response = await fetch(`${BASE_URL}/new/shuffle/?deck_count=1`)
  if (!response.ok) throw new Error('Failed to create deck')
  const data = await response.json()
  return { deckId: data.deck_id, remaining: data.remaining }
}

export async function drawCard(deckId) {
  const response = await fetch(`${BASE_URL}/${deckId}/draw/?count=1`)
  if (!response.ok) throw new Error('Failed to draw card')
  const data = await response.json()
  if (data.cards.length === 0) throw new Error('No cards remaining')
  return { card: data.cards[0], remaining: data.remaining }
}

export async function drawAllCards(deckId) {
  const response = await fetch(`${BASE_URL}/${deckId}/draw/?count=52`)
  if (!response.ok) throw new Error('Failed to draw cards')
  const data = await response.json()
  if (data.cards.length === 0) throw new Error('No cards remaining')
  return data.cards
}

export function preloadImages(cards) {
  return Promise.all(
    cards.map(
      (card) =>
        new Promise((resolve) => {
          const img = new Image()
          img.onload = resolve
          img.onerror = resolve
          img.src = card.image
        })
    )
  )
}
