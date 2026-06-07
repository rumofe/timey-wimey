/** Tipos del simulador de combos. El estado del tablero es inmutable:
 *  cada paso del combo produce un "frame" completo y el render es puro. */

export interface CardState {
  id: string;
  name: string;
  label?: string;
  small?: boolean;
  pt?: string | null;
  ctr?: number | null;
  lit?: boolean;
  attacking?: boolean;
  phased?: boolean;
  /** opacidad reducida (p. ej. el board wipe rival ya resuelto) */
  dim?: boolean;
}

export interface TokenState {
  id: string;
  icon?: string;
  label: string;
  pt: string;
}

export interface ZoneState {
  id: string;
  label: string;
  variant?: "opp";
  hidden?: boolean;
  cards: CardState[];
  tokens: TokenState[];
}

export interface MeterState {
  value: number;
  max: number;
  lethal?: boolean;
}

export interface BoardState {
  zones: ZoneState[];
  meter: MeterState | null;
}

export interface Step {
  n: string;
  /** texto del paso; admite marcado simple (<b>, <em>) */
  t: string;
}

export interface Combo {
  id: string;
  label: string;
  title: string;
  tip: string;
  /** frames[0] = estado inicial; frames[i] = estado tras el paso i */
  frames: BoardState[];
  steps: Step[];
}
