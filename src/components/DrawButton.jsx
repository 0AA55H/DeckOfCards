import { memo } from 'react'

const DrawButton = memo(function DrawButton({
  onDraw,
  onNewGame,
  disabled,
  loading,
  isGameOver,
}) {
  if (isGameOver) {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-lg font-semibold text-amber-300">
          Game Over! All cards drawn.
        </p>
        <button
          onClick={onNewGame}
          className="cursor-pointer rounded-lg bg-amber-500 px-8 py-3 text-lg font-bold text-black shadow-lg transition-all hover:bg-amber-400 hover:shadow-amber-500/30 active:scale-95"
        >
          New Game
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={onDraw}
      disabled={disabled || loading}
      className="cursor-pointer rounded-lg bg-white/90 px-8 py-3 text-lg font-bold text-green-900 shadow-lg transition-all hover:bg-white hover:shadow-white/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? 'Drawing...' : 'Draw Card'}
    </button>
  )
})

export default DrawButton
