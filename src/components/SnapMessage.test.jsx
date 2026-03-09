import { render, screen } from '@testing-library/react'
import SnapMessage from './SnapMessage'

describe('SnapMessage', () => {
  it('renders empty spacer when no match', () => {
    const { container } = render(
      <SnapMessage valueMatch={false} suitMatch={false} cardsDrawn={1} />
    )
    expect(container.firstChild).toHaveClass('h-12')
    expect(screen.queryByText('SNAP VALUE!')).not.toBeInTheDocument()
    expect(screen.queryByText('SNAP SUIT!')).not.toBeInTheDocument()
  })

  it('shows "SNAP VALUE!" on value match', () => {
    render(<SnapMessage valueMatch={true} suitMatch={false} cardsDrawn={2} />)
    expect(screen.getByText('SNAP VALUE!')).toBeInTheDocument()
    expect(screen.queryByText('SNAP SUIT!')).not.toBeInTheDocument()
  })

  it('shows "SNAP SUIT!" on suit match', () => {
    render(<SnapMessage valueMatch={false} suitMatch={true} cardsDrawn={3} />)
    expect(screen.queryByText('SNAP VALUE!')).not.toBeInTheDocument()
    expect(screen.getByText('SNAP SUIT!')).toBeInTheDocument()
  })

  it('shows both messages when both match', () => {
    render(<SnapMessage valueMatch={true} suitMatch={true} cardsDrawn={4} />)
    expect(screen.getByText('SNAP VALUE!')).toBeInTheDocument()
    expect(screen.getByText('SNAP SUIT!')).toBeInTheDocument()
  })
})
