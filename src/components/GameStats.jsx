import { memo } from 'react'

const GameStats = memo(function GameStats({
  valueMatches,
  suitMatches,
  cardsDrawn,
  remaining,
  probability,
}) {
  const progress = (cardsDrawn / 52) * 100

  return (
    <div className="w-full max-w-md space-y-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm">
      {/* Progress */}
      <div>
        <div className="mb-1 flex justify-between text-sm text-white/70">
          <span>Card {cardsDrawn} of 52</span>
          <span>{remaining} remaining</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Match counters */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-yellow-500/20 p-3 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {valueMatches}
          </div>
          <div className="text-xs text-white/60">Value Matches</div>
        </div>
        <div className="rounded-lg bg-red-500/20 p-3 text-center">
          <div className="text-2xl font-bold text-red-400">{suitMatches}</div>
          <div className="text-xs text-white/60">Suit Matches</div>
        </div>
      </div>

      {/* Probability */}
      {cardsDrawn > 0 && remaining > 0 && (
        <div className="space-y-1 text-sm text-white/60">
          <div className="flex justify-between">
            <span>Next value match chance:</span>
            <span className="text-yellow-300">
              {probability.valueProbability.toFixed(1)}%
            </span>
          </div>
          <div className="flex justify-between">
            <span>Next suit match chance:</span>
            <span className="text-red-300">
              {probability.suitProbability.toFixed(1)}%
            </span>
          </div>
        </div>
      )}
    </div>
  )
})

export default GameStats
