import { memo } from 'react'

const CARD_BACK = 'https://deckofcardsapi.com/static/img/back.png'

const Card = memo(function Card({ card, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-sm font-semibold uppercase tracking-wider text-amber-300">
        {label}
      </span>
      <div className="relative">
        <img
          src={card ? card.image : CARD_BACK}
          alt={card ? `${card.value} of ${card.suit}` : 'Card back'}
          className="h-52 w-36 rounded-lg shadow-lg shadow-black/40 transition-all duration-300 sm:h-64 sm:w-44"
        />
      </div>
      <span className={`text-sm ${card ? 'text-white/80' : 'invisible'}`}>
        {card ? `${card.value} of ${card.suit}` : '\u00A0'}
      </span>
    </div>
  )
})

export default Card
