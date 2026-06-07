/** URL de la imagen de una carta en Scryfall por nombre exacto. */
export const scryfall = (name: string): string =>
  `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(name)}&format=image&version=normal`;
