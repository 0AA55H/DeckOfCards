import { useState, useCallback, useMemo, useEffect } from 'react'
import { createDeck, drawAllCards, preloadImages } from '../api/deckApi'
import { compareCards, calculateProbability } from '../utils/cardUtils'

export function useDeck() {
  const [allCards, setAllCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [valueMatches, setValueMatches] = useState(0)
  const [suitMatches, setSuitMatches] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastComparison, setLastComparison] = useState({
    valueMatch: false,
    suitMatch: false,
  })

  const currentCard = currentIndex >= 0 ? allCards[currentIndex] : null
  const previousCard = currentIndex >= 1 ? allCards[currentIndex - 1] : null
  const remaining = allCards.length > 0 ? allCards.length - currentIndex - 1 : 52
  const drawnCards = useMemo(() => allCards.slice(0, currentIndex + 1), [allCards, currentIndex])

  const initDeck = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { deckId } = await createDeck()
      const cards = await drawAllCards(deckId)
      await preloadImages(cards)
      setAllCards(cards)
      setCurrentIndex(-1)
      setValueMatches(0)
      setSuitMatches(0)
      setLastComparison({ valueMatch: false, suitMatch: false })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const drawCard = useCallback(() => {
    if (allCards.length === 0 || loading) return
    const nextIndex = currentIndex + 1
    if (nextIndex >= allCards.length) return

    setCurrentIndex(nextIndex)

    const prev = nextIndex >= 1 ? allCards[nextIndex - 1] : null
    const newCard = allCards[nextIndex]

    const comparison = compareCards(prev, newCard)
    setLastComparison(comparison)
    if (comparison.valueMatch) setValueMatches((v) => v + 1)
    if (comparison.suitMatch) setSuitMatches((s) => s + 1)
  }, [allCards, currentIndex, loading])

  const isGameOver = useMemo(() => remaining === 0 && drawnCards.length > 0, [remaining, drawnCards.length])

  const cardsDrawn = useMemo(() => drawnCards.length, [drawnCards.length])

  const probability = useMemo(
    () => calculateProbability(drawnCards, currentCard),
    [drawnCards, currentCard]
  )

  useEffect(() => {
    initDeck()
  }, [initDeck])

  return {
    previousCard,
    currentCard,
    remaining,
    valueMatches,
    suitMatches,
    cardsDrawn,
    loading,
    error,
    isGameOver,
    probability,
    lastComparison,
    drawCard,
    initDeck,
  }
}
