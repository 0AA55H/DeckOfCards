import { compareCards, calculateProbability } from './cardUtils'
import { makeCard } from '../test/helpers'

describe('compareCards', () => {
  it('returns no match when prev is null', () => {
    const current = makeCard('KING', 'HEARTS', 'KH')
    expect(compareCards(null, current)).toEqual({ valueMatch: false, suitMatch: false })
  })

  it('returns no match when current is null', () => {
    const prev = makeCard('KING', 'HEARTS', 'KH')
    expect(compareCards(prev, null)).toEqual({ valueMatch: false, suitMatch: false })
  })

  it('detects a value match', () => {
    const prev = makeCard('KING', 'HEARTS', 'KH')
    const current = makeCard('KING', 'SPADES', 'KS')
    const result = compareCards(prev, current)
    expect(result.valueMatch).toBe(true)
    expect(result.suitMatch).toBe(false)
  })

  it('detects a suit match', () => {
    const prev = makeCard('KING', 'HEARTS', 'KH')
    const current = makeCard('7', 'HEARTS', '7H')
    const result = compareCards(prev, current)
    expect(result.valueMatch).toBe(false)
    expect(result.suitMatch).toBe(true)
  })

  it('detects both value and suit match', () => {
    const prev = makeCard('ACE', 'DIAMONDS', 'AD')
    const current = makeCard('ACE', 'DIAMONDS', 'AD')
    const result = compareCards(prev, current)
    expect(result.valueMatch).toBe(true)
    expect(result.suitMatch).toBe(true)
  })

  it('returns no match for different cards', () => {
    const prev = makeCard('KING', 'HEARTS', 'KH')
    const current = makeCard('7', 'SPADES', '7S')
    expect(compareCards(prev, current)).toEqual({ valueMatch: false, suitMatch: false })
  })
})

describe('calculateProbability', () => {
  it('returns zeros when currentCard is null', () => {
    expect(calculateProbability([], null)).toEqual({ valueProbability: 0, suitProbability: 0 })
  })

  it('returns zeros when all 52 cards are drawn', () => {
    const cards = Array.from({ length: 52 }, () => makeCard('ACE', 'SPADES', 'AS'))
    const current = cards[51]
    expect(calculateProbability(cards, current)).toEqual({ valueProbability: 0, suitProbability: 0 })
  })

  it('calculates correct probabilities for the first card drawn', () => {
    const current = makeCard('KING', 'HEARTS', 'KH')
    const drawn = [current]
    const result = calculateProbability(drawn, current)

    // 3 remaining kings out of 51 remaining cards
    expect(result.valueProbability).toBeCloseTo((3 / 51) * 100, 1)
    // 12 remaining hearts out of 51 remaining cards
    expect(result.suitProbability).toBeCloseTo((12 / 51) * 100, 1)
  })

  it('decreases value probability as same-value cards are drawn', () => {
    const current = makeCard('KING', 'HEARTS', 'KH')
    const drawn = [
      makeCard('KING', 'SPADES', 'KS'),
      makeCard('KING', 'DIAMONDS', 'KD'),
      current,
    ]
    const result = calculateProbability(drawn, current)

    // 1 king remaining out of 49 cards
    expect(result.valueProbability).toBeCloseTo((1 / 49) * 100, 1)
  })

  it('returns zero value probability when all of that value are drawn', () => {
    const current = makeCard('KING', 'HEARTS', 'KH')
    const drawn = [
      makeCard('KING', 'SPADES', 'KS'),
      makeCard('KING', 'DIAMONDS', 'KD'),
      makeCard('KING', 'CLUBS', 'KC'),
      current,
    ]
    const result = calculateProbability(drawn, current)
    expect(result.valueProbability).toBe(0)
  })
})
