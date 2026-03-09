import Card from './Card'

export default function CardComparison({ previousCard, currentCard }) {
  return (
    <div className="flex items-center justify-center gap-6 sm:gap-12">
      <Card card={previousCard} label="Previous" />
      <div className="text-3xl font-bold text-white/30">vs</div>
      <Card card={currentCard} label="Current" />
    </div>
  )
}
