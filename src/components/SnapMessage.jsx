function SnapMessage({ valueMatch, suitMatch, cardsDrawn }) {
  if (!valueMatch && !suitMatch) return <div className="h-12" />

  return (
    <div className="flex h-12 items-center justify-center gap-4">
      {valueMatch && (
        <span key={`value-${cardsDrawn}`} className="animate-bounce rounded-full bg-yellow-500 px-5 py-2 text-lg font-extrabold text-black shadow-lg shadow-yellow-500/50">
          SNAP VALUE!
        </span>
      )}
      {suitMatch && (
        <span key={`suit-${cardsDrawn}`} className="animate-bounce rounded-full bg-red-500 px-5 py-2 text-lg font-extrabold text-white shadow-lg shadow-red-500/50">
          SNAP SUIT!
        </span>
      )}
    </div>
  )
}

export default SnapMessage
