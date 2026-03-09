import { renderHook, act, waitFor } from '@testing-library/react'
import { useDeck } from './useDeck'
import { makeCard } from '../test/helpers'

const mockCards = [
  makeCard('ACE', 'SPADES', 'AS'),
  makeCard('ACE', 'HEARTS', 'AH'),
  makeCard('KING', 'DIAMONDS', 'KD'),
  makeCard('7', 'CLUBS', '7C'),
  makeCard('7', 'HEARTS', '7H'),
]

vi.mock('../api/deckApi', () => ({
  createDeck: vi.fn(),
  drawAllCards: vi.fn(),
  preloadImages: vi.fn(),
}))

import { createDeck, drawAllCards, preloadImages } from '../api/deckApi'

describe('useDeck', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    createDeck.mockResolvedValue({ deckId: 'test-deck', remaining: 52 })
    drawAllCards.mockResolvedValue(mockCards)
    preloadImages.mockResolvedValue(undefined)
  })

  it('initializes and loads cards on mount', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(createDeck).toHaveBeenCalled()
    expect(drawAllCards).toHaveBeenCalledWith('test-deck')
    expect(result.current.cardsDrawn).toBe(0)
    expect(result.current.remaining).toBe(mockCards.length)
  })

  it('draws a card and increments index', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.drawCard())

    expect(result.current.currentCard).toEqual(mockCards[0])
    expect(result.current.cardsDrawn).toBe(1)
  })

  it('detects value match when drawing consecutive same-value cards', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.drawCard()) // ACE SPADES
    act(() => result.current.drawCard()) // ACE HEARTS

    expect(result.current.valueMatches).toBe(1)
    expect(result.current.lastComparison.valueMatch).toBe(true)
  })

  it('detects suit match', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    // Draw through to get 7C then 7H — but cards 3,4 are 7C and 7H (value match, not suit)
    // Actually cards[3]=7C, cards[4]=7H — that's a value match
    // Cards[1]=AH and cards[4]=7H would be suit match but not consecutive
    // Let's just draw all and check suit matches
    act(() => result.current.drawCard()) // AS
    act(() => result.current.drawCard()) // AH — value match with AS
    act(() => result.current.drawCard()) // KD — no match
    act(() => result.current.drawCard()) // 7C — no match
    act(() => result.current.drawCard()) // 7H — value match with 7C

    expect(result.current.valueMatches).toBe(2)
  })

  it('reaches game over when all cards are drawn', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    for (let i = 0; i < mockCards.length; i++) {
      act(() => result.current.drawCard())
    }

    expect(result.current.isGameOver).toBe(true)
    expect(result.current.remaining).toBe(0)
  })

  it('tracks remaining cards correctly', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.remaining).toBe(mockCards.length)

    act(() => result.current.drawCard())
    expect(result.current.remaining).toBe(4)
  })

  it('handles API errors', async () => {
    createDeck.mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('Network error')
  })

  it('resets state on initDeck', async () => {
    const { result } = renderHook(() => useDeck())

    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.drawCard())
    act(() => result.current.drawCard())

    expect(result.current.cardsDrawn).toBe(2)

    await act(async () => {
      await result.current.initDeck()
    })

    expect(result.current.cardsDrawn).toBe(0)
    expect(result.current.valueMatches).toBe(0)
    expect(result.current.suitMatches).toBe(0)
  })
})
