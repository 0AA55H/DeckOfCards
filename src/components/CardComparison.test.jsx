import { render, screen } from '@testing-library/react'
import CardComparison from './CardComparison'
import { makeCard } from '../test/helpers'

describe('CardComparison', () => {
  it('renders both labels', () => {
    render(<CardComparison previousCard={null} currentCard={null} />)
    expect(screen.getByText('Previous')).toBeInTheDocument()
    expect(screen.getByText('Current')).toBeInTheDocument()
  })

  it('renders the "vs" divider', () => {
    render(<CardComparison previousCard={null} currentCard={null} />)
    expect(screen.getByText('vs')).toBeInTheDocument()
  })

  it('shows card backs when both cards are null', () => {
    render(<CardComparison previousCard={null} currentCard={null} />)
    const backs = screen.getAllByAltText('Card back')
    expect(backs).toHaveLength(2)
  })

  it('shows card images when cards are provided', () => {
    const prev = makeCard('KING', 'HEARTS', 'KH')
    const current = makeCard('ACE', 'SPADES', 'AS')
    render(<CardComparison previousCard={prev} currentCard={current} />)
    expect(screen.getByAltText('KING of HEARTS')).toBeInTheDocument()
    expect(screen.getByAltText('ACE of SPADES')).toBeInTheDocument()
  })
})
