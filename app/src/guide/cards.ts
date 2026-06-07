export interface CardInfo {
  n: string;
  d?: string;
}

export const CMD_MAIN: CardInfo[] = [{ n: "The Tenth Doctor" }, { n: "Rose Tyler" }];

export const CMD_ALT: CardInfo[] = [
  { n: "The Ninth Doctor", d: "Mantenimiento extra" },
  { n: "The Eleventh Doctor", d: "Daño al golpear jugador" },
  { n: "Donna Noble", d: "Compañera roja del 11º" },
  { n: "The War Doctor", d: "Daño a cualquier objetivo" },
  { n: "Martha Jones", d: "Compañera azul, inbloqueable" },
];

export const CARDS_ENGINE: CardInfo[] = [
  { n: "Time Beetle", d: "Acecho; al pegar, viaja en el tiempo" },
  { n: "The Face of Boe", d: "Lanza suspendidos desde la mano" },
  { n: "Clockspinning", d: "Manipula contadores" },
  { n: "Wibbly-wobbly, Timey-wimey", d: "Carga de viaje en el tiempo" },
  { n: "As Foretold", d: "Lanza gratis cada turno" },
];

export const CARDS_THREATS: CardInfo[] = [
  { n: "Dinosaurs on a Spaceship", d: "Fábrica de Dinos 2/2 voladores" },
  { n: "Star Whale", d: "Bomba suspendida" },
  { n: "Atraxi Warden", d: "Amenaza que exilia al entrar" },
  { n: "Wilfred Mott", d: "Premia añadir contadores" },
  { n: "Kate Stewart", d: "Premia añadir contadores" },
];

export const CARDS_PROTECT: CardInfo[] = [
  { n: "Lightning Greaves", d: "Prisa + protección" },
  { n: "Rogue’s Passage", d: "Vuelve a Rose inbloqueable" },
  { n: "Sonic Screwdriver", d: "Equipo de evasión/protección" },
  { n: "Run for Your Life", d: "Truco de combate" },
  { n: "Psychic Paper", d: "Engaña a la mesa" },
];

export const CARDS_DEFENSE: CardInfo[] = [
  { n: "Gallifrey Falls // No More", d: "Fasea tus criaturas (anti-wipe)" },
  { n: "The Pandorica", d: "Fasea un problema" },
  { n: "Out of Time", d: "Fasea todo el tablero" },
  { n: "Regenerations Restored", d: "Turno extra" },
  { n: "Farewell", d: "Reinicio modular por exilio" },
  { n: "Everything Comes to Dust", d: "Wipe casi unilateral" },
  { n: "Sol Ring", d: "Aceleración explosiva" },
];
