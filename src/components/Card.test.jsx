import { render, screen } from '@testing-library/react'
import Card from './Card'
import { makeCard } from '../test/helpers'

describe('Card', () => {
  it('shows card back when card is null', () => {
    render(<Card card={null} label="Previous" />)
    const img = screen.getByAltText('Card back')
    expect(img).toBeInTheDocument()
    expect(img.src).toContain('back.png')
  })

  it('shows card image when card is provided', () => {
    const card = makeCard('KING', 'HEARTS', 'KH')
    render(<Card card={card} label="Current" />)
    const img = screen.getByAltText('KING of HEARTS')
    expect(img).toBeInTheDocument()
    expect(img.src).toContain('KH.png')
  })

  it('displays the label', () => {
    render(<Card card={null} label="Previous" />)
    expect(screen.getByText('Previous')).toBeInTheDocument()
  })

  it('hides caption when card is null', () => {
    const { container } = render(<Card card={null} label="Previous" />)
    const caption = container.querySelector('.invisible')
    expect(caption).toBeInTheDocument()
  })

  it('shows caption when card is provided', () => {
    const card = makeCard('ACE', 'SPADES', 'AS')
    render(<Card card={card} label="Current" />)
    expect(screen.getByText('ACE of SPADES')).toBeVisible()
  })
})
