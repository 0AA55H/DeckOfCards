export function makeCard(value, suit, code) {
  return {
    value,
    suit,
    code: code || `${value.charAt(0)}${suit.charAt(0)}`,
    image: `https://deckofcardsapi.com/static/img/${code || `${value.charAt(0)}${suit.charAt(0)}`}.png`,
    images: {
      svg: `https://deckofcardsapi.com/static/img/${code || `${value.charAt(0)}${suit.charAt(0)}`}.svg`,
      png: `https://deckofcardsapi.com/static/img/${code || `${value.charAt(0)}${suit.charAt(0)}`}.png`,
    },
  }
}
