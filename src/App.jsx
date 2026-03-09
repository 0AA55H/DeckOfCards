import './App.css'
import { useDeck } from './hooks/useDeck'
import { useGameSounds } from './hooks/useGameSounds'
import { resumeAudio } from './utils/soundManager'
import CardComparison from './components/CardComparison'
import SnapMessage from './components/SnapMessage'
import DrawButton from './components/DrawButton'
import GameStats from './components/GameStats'

function App() {
  const {
    previousCard,
    currentCard,
    remaining,
    valueMatches,
    suitMatches,
    cardsDrawn,
    loading,
    error,
    isGameOver,
    probability,
    lastComparison,
    drawCard,
    initDeck,
  } = useDeck()

  useGameSounds({ cardsDrawn, lastComparison, isGameOver, loading })

  const handleDraw = () => {
    resumeAudio()
    drawCard()
  }

  const handleNewGame = () => {
    resumeAudio()
    initDeck()
  }

  if (!currentCard && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-green-900">
        <div className="text-xl text-white">Shuffling and loading cards...</div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center gap-6 bg-gradient-to-b from-green-950 via-green-900 to-green-950 px-4 py-8">
      {/* Header */}
      <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        <img src="/snap-logo.svg" alt="SNAP logo" className="h-10 w-10 sm:h-12 sm:w-12" />
        SNAP<span className="text-amber-400">!</span>
      </h1>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-500/20 px-4 py-2 text-red-300">
          {error}
        </div>
      )}

      {/* Card Comparison */}
      <CardComparison previousCard={previousCard} currentCard={currentCard} />

      {/* Snap Message */}
      <SnapMessage
        valueMatch={lastComparison.valueMatch}
        suitMatch={lastComparison.suitMatch}
        cardsDrawn={cardsDrawn}
      />

      {/* Draw / New Game Button */}
      <DrawButton
        onDraw={handleDraw}
        onNewGame={handleNewGame}
        disabled={isGameOver}
        loading={loading}
        isGameOver={isGameOver}
      />

      {/* Stats */}
      <GameStats
        valueMatches={valueMatches}
        suitMatches={suitMatches}
        cardsDrawn={cardsDrawn}
        remaining={remaining}
        probability={probability}
      />
    </div>
  )
}

export default App
