export interface Matchup {
  ic: string;
  title: string;
  risk: string;
  plan: string;
  keycards: string;
}

export const MATCHUPS: Matchup[] = [
  {
    ic: "⚔️",
    title: "Aggro / otro Voltron",
    risk: "Te corren por debajo antes de montar el motor, o su amenaza única va más rápido que Rose.",
    plan: "No entres en carreras que pierdes. Una Rose grande también <strong>bloquea</strong> muy bien: úsala como muro defensivo mientras montas. Fasea su amenaza con <em>Out of Time</em> / <em>The Pandorica</em> para ganar turnos, y resetea con <em>Everything Comes to Dust</em> si te desbordan.",
    keycards:
      "Out of Time · The Pandorica · Everything Comes to Dust · Rose como bloqueadora",
  },
  {
    ic: "🛡️",
    title: "Control (azul, contras y removal)",
    risk: "Te contestan a Rose una y otra vez y te ahogan en recursos a largo plazo.",
    plan: "Tu baza es que Rose <strong>solo cuesta 2</strong> (la rebajan barata) y que tus amenazas suspendidas <strong>esquivan el removal a velocidad de conjuro</strong> y sobreviven a sus wipes. Cebálos: tira amenazas menores para gastar sus contras, guarda protección (<em>Lightning Greaves</em>, <em>Run for Your Life</em>, <em>Sonic Screwdriver</em>, <em>Psychic Paper</em>) para el remate. Acumula suspendidos con el Décimo sin vaciar la mano. Paciencia.",
    keycards:
      "amenazas suspendidas · Lightning Greaves · Psychic Paper · El Décimo Doctor",
  },
  {
    ic: "⚡",
    title: "Combo",
    risk: "Te ganan de la nada y tu stock no trae apenas contramagia ni interacción instantánea.",
    plan: "Corre. Tu reloj es rápido: <strong>mátalos con Rose antes de que ensamblen</strong>. Usa <em>Farewell</em> / <em>Everything Comes to Dust</em> para exiliar piezas del combo, y <em>The Pandorica</em> / <em>Out of Time</em> para fasear una pieza clave y comprar un turno. Presiona vidas para forzarlos a defenderse en vez de combar.",
    keycards: "Farewell · The Pandorica · velocidad de Rose",
  },
  {
    ic: "⚖️",
    title: "Midrange / Goodstuff",
    risk: "Matchup parejo; ganan por ventaja de cartas en el juego largo, que es tu punto débil.",
    plan: "Gana la carrera de tempo: sé el que cierra <strong>antes</strong> con Rose. No entres en guerra de atrición. Si te quedas por detrás, usa tus wipes para resetear (tu suspendido sobrevive) y reconstruye más rápido. Exprime <em>Sally Sparrow</em> y <em>War Room</em> para no quedarte sin gasolina.",
    keycards: "Sally Sparrow · War Room · board wipes · cierre rápido",
  },
  {
    ic: "🐝",
    title: "Go-wide tokens / Aristócratas",
    risk: "Te desbordan en ancho; a los aristócratas no les importa que bloquees: drenan vida igual.",
    plan: "Aquí <strong>brillan tus board wipes</strong>. <em>Farewell</em> exilia (nada de recursión), <em>Everything Comes to Dust</em> convoca y exilia lo demás (casi unilateral), <em>Out of Time</em> fasea todo. Resetea su tablero ancho y cierra con Rose <strong>por evasión</strong> (<em>Rogue's Passage</em>), sin importar cuántos bloqueadores monten.",
    keycards:
      "Farewell · Everything Comes to Dust · Out of Time · Rogue's Passage",
  },
  {
    ic: "🌋",
    title: "Big-mana / Ramp / Superfriends",
    risk: "Sueltan bombas y planeswalkers que superan tu tablero si les das tiempo.",
    plan: "Tu velocidad les gana: la evasión + daño de comandante <strong>ignora sus muros</strong>. <em>Farewell</em> resetea su gran inversión (exilia, no vuelve), <em>Out of Time</em> / <em>The Pandorica</em> neutralizan la bomba temporalmente, y Rose evasiva castiga sus planeswalkers. No les dejes llegar al juego largo.",
    keycards: "Farewell · Out of Time · Rose evasiva · presión temprana",
  },
  {
    ic: "🔒",
    title: "Stax / Prison",
    risk: "Probablemente tu peor matchup: te bloquean maná y ataques, y dependes de muchos disparos.",
    plan: "Rose es barata y resiliente: úsala como un reloj que <strong>no depende de tener gran tablero</strong>. <em>Farewell</em> vuela sus artefactos/encantamientos de stax. Identifica la pieza que más te ahoga y rómpela primero; mantén tus costes bajos suspendiendo barato.",
    keycards: "Farewell · Rose como reloj barato · suspender low-cost",
  },
  {
    ic: "🤝",
    title: "Mesa casual / otros precons (política)",
    risk: 'Rose es "matar a la vista": si explotas pronto, te conviertes en el archienemigo de la mesa.',
    plan: "No seas la amenaza obvia demasiado pronto. <strong>Guarda tu explosión</strong>, deja que se peguen entre ellos y cierra cuando puedas matar a alguien limpio o asegurar el remate. Usa el faseo para esquivar los wipes que lancen otros, no solo los tuyos.",
    keycards: "Gallifrey Falls // No More · paciencia · golpe de gracia preparado",
  },
];

export interface CheatRow {
  s: string;
  a: string;
}

export const CHEAT: CheatRow[] = [
  { s: "Tengo a Rose en mano", a: "Bájala pronto (turno 2 si puedes)" },
  {
    s: "Tengo Dinosaurs on a Spaceship",
    a: "Suspéndela y <strong>mantenla</strong> suspendida (fábrica de 2/2)",
  },
  {
    s: "Viaje en el tiempo",
    a: "Quita a lo que quieras lanzar/disparar ya; añade a Rose y a lo de esfumarse",
  },
  { s: "Rose va a atacar", a: "Hazla inbloqueable / protégela primero" },
  {
    s: "Me van a borrar el tablero",
    a: "Gallifrey Falls // No More para fasear tus criaturas",
  },
  {
    s: "Voy por detrás",
    a: "Farewell o Everything Comes to Dust (tu suspendido sobrevive)",
  },
  {
    s: "Tengo 7+ manás y el Décimo",
    a: "Activa Timey-Wimey: viaja 3 veces y suelta lo gordo",
  },
  {
    s: "Enfrente hay control/stax",
    a: "Ceba contras, guarda protección, ve a la carrera",
  },
  {
    s: "Enfrente hay go-wide/aristócratas",
    a: "Resetea con wipes y cierra por evasión",
  },
];
