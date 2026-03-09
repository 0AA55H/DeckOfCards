import { render, screen } from '@testing-library/react'
import GameStats from './GameStats'

describe('GameStats', () => {
  const defaultProps = {
    valueMatches: 3,
    suitMatches: 5,
    cardsDrawn: 20,
    remaining: 32,
    probability: { valueProbability: 9.4, suitProbability: 25.0 },
  }

  it('shows card count', () => {
    render(<GameStats {...defaultProps} />)
    expect(screen.getByText('Card 20 of 52')).toBeInTheDocument()
  })

  it('shows remaining count', () => {
    render(<GameStats {...defaultProps} />)
    expect(screen.getByText('32 remaining')).toBeInTheDocument()
  })

  it('displays value match counter', () => {
    render(<GameStats {...defaultProps} />)
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Value Matches')).toBeInTheDocument()
  })

  it('displays suit match counter', () => {
    render(<GameStats {...defaultProps} />)
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Suit Matches')).toBeInTheDocument()
  })

  it('shows probability when cards are drawn and remaining > 0', () => {
    render(<GameStats {...defaultProps} />)
    expect(screen.getByText('9.4%')).toBeInTheDocument()
    expect(screen.getByText('25.0%')).toBeInTheDocument()
  })

  it('hides probability when no cards drawn', () => {
    render(<GameStats {...defaultProps} cardsDrawn={0} />)
    expect(screen.queryByText('Next value match chance:')).not.toBeInTheDocument()
  })

  it('hides probability when no cards remaining', () => {
    render(<GameStats {...defaultProps} remaining={0} />)
    expect(screen.queryByText('Next value match chance:')).not.toBeInTheDocument()
  })

  it('sets progress bar width correctly', () => {
    const { container } = render(<GameStats {...defaultProps} />)
    const bar = container.querySelector('.bg-amber-400')
    expect(bar.style.width).toBe(`${(20 / 52) * 100}%`)
  })
})
