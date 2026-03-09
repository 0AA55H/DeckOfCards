import { useEffect, useRef } from 'react'
import {
  playCardDraw,
  playSnapValue,
  playSnapSuit,
  playGameOver,
  playShuffle,
} from '../utils/soundManager'

export function useGameSounds({ cardsDrawn, lastComparison, isGameOver, loading }) {
  const prevCardsDrawn = useRef(cardsDrawn)
  const prevIsGameOver = useRef(isGameOver)
  const prevLoading = useRef(loading)

  useEffect(() => {
    // Card draw sound
    if (cardsDrawn > prevCardsDrawn.current) {
      playCardDraw()

      // SNAP sounds with 80ms delay to layer after draw pop
      if (lastComparison.valueMatch) {
        setTimeout(playSnapValue, 80)
      }
      if (lastComparison.suitMatch) {
        setTimeout(playSnapSuit, 80)
      }
    }

    // Game over sound
    if (isGameOver && !prevIsGameOver.current) {
      playGameOver()
    }

    // Shuffle complete sound
    if (prevLoading.current && !loading && cardsDrawn === 0) {
      playShuffle()
    }

    prevCardsDrawn.current = cardsDrawn
    prevIsGameOver.current = isGameOver
    prevLoading.current = loading
  }, [cardsDrawn, lastComparison, isGameOver, loading])
}
