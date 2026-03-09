import { createDeck, drawCard, drawAllCards, preloadImages } from './deckApi'
import { makeCard } from '../test/helpers'

beforeEach(() => {
  globalThis.fetch = vi.fn()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('createDeck', () => {
  it('returns deckId and remaining on success', async () => {
    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ deck_id: 'abc123', remaining: 52 }),
    })

    const result = await createDeck()
    expect(result).toEqual({ deckId: 'abc123', remaining: 52 })
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/new/shuffle/?deck_count=1')
    )
  })

  it('throws on HTTP error', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: false })
    await expect(createDeck()).rejects.toThrow('Failed to create deck')
  })
})

describe('drawCard', () => {
  it('returns card and remaining on success', async () => {
    const card = makeCard('ACE', 'SPADES', 'AS')
    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ cards: [card], remaining: 51 }),
    })

    const result = await drawCard('abc123')
    expect(result).toEqual({ card, remaining: 51 })
  })

  it('throws on HTTP error', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: false })
    await expect(drawCard('abc123')).rejects.toThrow('Failed to draw card')
  })

  it('throws when no cards remaining', async () => {
    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ cards: [], remaining: 0 }),
    })
    await expect(drawCard('abc123')).rejects.toThrow('No cards remaining')
  })
})

describe('drawAllCards', () => {
  it('returns array of cards on success', async () => {
    const cards = [makeCard('ACE', 'SPADES', 'AS'), makeCard('KING', 'HEARTS', 'KH')]
    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ cards, remaining: 0 }),
    })

    const result = await drawAllCards('abc123')
    expect(result).toEqual(cards)
  })

  it('throws on HTTP error', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: false })
    await expect(drawAllCards('abc123')).rejects.toThrow('Failed to draw cards')
  })

  it('throws when no cards remaining', async () => {
    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ cards: [], remaining: 0 }),
    })
    await expect(drawAllCards('abc123')).rejects.toThrow('No cards remaining')
  })
})

describe('preloadImages', () => {
  it('resolves when all images load', async () => {
    const originalImage = globalThis.Image

    let instances = []
    globalThis.Image = class {
      constructor() {
        instances.push(this)
      }
      set src(val) {
        this._src = val
        setTimeout(() => this.onload?.(), 0)
      }
    }

    const cards = [
      makeCard('ACE', 'SPADES', 'AS'),
      makeCard('KING', 'HEARTS', 'KH'),
    ]

    await preloadImages(cards)
    expect(instances).toHaveLength(2)

    globalThis.Image = originalImage
  })
})
