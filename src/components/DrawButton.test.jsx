import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DrawButton from './DrawButton'

describe('DrawButton', () => {
  const defaultProps = {
    onDraw: vi.fn(),
    onNewGame: vi.fn(),
    disabled: false,
    loading: false,
    isGameOver: false,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders "Draw Card" button', () => {
    render(<DrawButton {...defaultProps} />)
    expect(screen.getByRole('button', { name: 'Draw Card' })).toBeInTheDocument()
  })

  it('calls onDraw when clicked', async () => {
    const user = userEvent.setup()
    render(<DrawButton {...defaultProps} />)
    await user.click(screen.getByRole('button', { name: 'Draw Card' }))
    expect(defaultProps.onDraw).toHaveBeenCalledTimes(1)
  })

  it('shows "Drawing..." when loading', () => {
    render(<DrawButton {...defaultProps} loading={true} />)
    const button = screen.getByRole('button', { name: 'Drawing...' })
    expect(button).toBeDisabled()
  })

  it('shows game over state with New Game button', () => {
    render(<DrawButton {...defaultProps} isGameOver={true} />)
    expect(screen.getByText(/Game Over/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'New Game' })).toBeInTheDocument()
  })

  it('calls onNewGame when New Game is clicked', async () => {
    const user = userEvent.setup()
    render(<DrawButton {...defaultProps} isGameOver={true} />)
    await user.click(screen.getByRole('button', { name: 'New Game' }))
    expect(defaultProps.onNewGame).toHaveBeenCalledTimes(1)
  })

  it('disables button when disabled prop is true', () => {
    render(<DrawButton {...defaultProps} disabled={true} />)
    expect(screen.getByRole('button', { name: 'Draw Card' })).toBeDisabled()
  })
})
