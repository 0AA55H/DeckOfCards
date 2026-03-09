import { renderHook } from '@testing-library/react'
import { useGameSounds } from './useGameSounds'

vi.mock('../utils/soundManager', () => ({
  playCardDraw: vi.fn(),
  playSnapValue: vi.fn(),
  playSnapSuit: vi.fn(),
  playGameOver: vi.fn(),
  playShuffle: vi.fn(),
}))

import {
  playCardDraw,
  playSnapValue,
  playSnapSuit,
  playGameOver,
  playShuffle,
} from '../utils/soundManager'

describe('useGameSounds', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const baseProps = {
    cardsDrawn: 0,
    lastComparison: { valueMatch: false, suitMatch: false },
    isGameOver: false,
    loading: false,
  }

  it('plays card draw sound when cardsDrawn increases', () => {
    const { rerender } = renderHook(({ props }) => useGameSounds(props), {
      initialProps: { props: baseProps },
    })

    rerender({ props: { ...baseProps, cardsDrawn: 1 } })
    expect(playCardDraw).toHaveBeenCalledTimes(1)
  })

  it('plays snap value sound with delay on value match', () => {
    const { rerender } = renderHook(({ props }) => useGameSounds(props), {
      initialProps: { props: baseProps },
    })

    rerender({
      props: {
        ...baseProps,
        cardsDrawn: 1,
        lastComparison: { valueMatch: true, suitMatch: false },
      },
    })

    expect(playSnapValue).not.toHaveBeenCalled()
    vi.advanceTimersByTime(80)
    expect(playSnapValue).toHaveBeenCalledTimes(1)
  })

  it('plays snap suit sound with delay on suit match', () => {
    const { rerender } = renderHook(({ props }) => useGameSounds(props), {
      initialProps: { props: baseProps },
    })

    rerender({
      props: {
        ...baseProps,
        cardsDrawn: 1,
        lastComparison: { valueMatch: false, suitMatch: true },
      },
    })

    expect(playSnapSuit).not.toHaveBeenCalled()
    vi.advanceTimersByTime(80)
    expect(playSnapSuit).toHaveBeenCalledTimes(1)
  })

  it('plays game over sound on game over transition', () => {
    const { rerender } = renderHook(({ props }) => useGameSounds(props), {
      initialProps: { props: { ...baseProps, isGameOver: false } },
    })

    rerender({ props: { ...baseProps, isGameOver: true } })
    expect(playGameOver).toHaveBeenCalledTimes(1)
  })

  it('plays shuffle sound when loading transitions to false with cardsDrawn 0', () => {
    const { rerender } = renderHook(({ props }) => useGameSounds(props), {
      initialProps: { props: { ...baseProps, loading: true } },
    })

    rerender({ props: { ...baseProps, loading: false, cardsDrawn: 0 } })
    expect(playShuffle).toHaveBeenCalledTimes(1)
  })
})
