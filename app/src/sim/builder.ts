import type {
  BoardState,
  CardState,
  Combo,
  MeterState,
  Step,
  TokenState,
  ZoneState,
} from "./types";

/** Clona profundamente un estado de tablero para congelar un frame. */
const cloneBoard = (b: BoardState): BoardState =>
  typeof structuredClone === "function"
    ? structuredClone(b)
    : JSON.parse(JSON.stringify(b));

type Handle = { id: string };

/**
 * Constructor mutable que captura un snapshot inmutable tras cada paso.
 * Los autores manipulan el tablero por referencia (cómodo y conciso);
 * el render recibe frames puros, así el clic compulsivo nunca corrompe estado.
 */
export class ComboBuilder {
  private zones: ZoneState[] = [];
  private meter: MeterState | null = null;
  private frames: BoardState[] = [];
  private steps: Step[] = [];
  private seq = 0;

  private id(prefix: string): string {
    return `${prefix}-${this.seq++}`;
  }

  private snapshot(): void {
    this.frames.push(cloneBoard({ zones: this.zones, meter: this.meter }));
  }

  private findCard(id: string): CardState | undefined {
    for (const z of this.zones) {
      const c = z.cards.find((c) => c.id === id);
      if (c) return c;
    }
    return undefined;
  }

  private findZone(id: string): ZoneState | undefined {
    return this.zones.find((z) => z.id === id);
  }

  // ----- construcción -----
  zone(
    label: string,
    opts: { variant?: "opp"; hidden?: boolean } = {},
  ): Handle {
    const z: ZoneState = {
      id: this.id("zone"),
      label,
      variant: opts.variant,
      hidden: opts.hidden,
      cards: [],
      tokens: [],
    };
    this.zones.push(z);
    return { id: z.id };
  }

  card(
    zone: Handle,
    name: string,
    opts: Partial<Omit<CardState, "id" | "name">> = {},
  ): Handle {
    const c: CardState = { id: this.id("card"), name, ...opts };
    this.findZone(zone.id)!.cards.push(c);
    return { id: c.id };
  }

  token(zone: Handle, label: string, pt: string, icon = "🦕"): Handle {
    const t: TokenState = { id: this.id("tok"), label, pt, icon };
    this.findZone(zone.id)!.tokens.push(t);
    return { id: t.id };
  }

  // ----- mutadores -----
  setCtr(h: Handle, n: number): void {
    const c = this.findCard(h.id);
    if (c) c.ctr = n;
  }
  addCtr(h: Handle, n: number): void {
    const c = this.findCard(h.id);
    if (c) c.ctr = (c.ctr ?? 0) + n;
  }
  setPT(h: Handle, p: number, t: number): void {
    const c = this.findCard(h.id);
    if (c) c.pt = `${p}/${t}`;
  }
  lit(h: Handle, on = true): void {
    const c = this.findCard(h.id);
    if (c) c.lit = on;
  }
  attack(h: Handle, on = true): void {
    const c = this.findCard(h.id);
    if (c) c.attacking = on;
  }
  phase(h: Handle, on = true): void {
    const c = this.findCard(h.id);
    if (c) c.phased = on;
  }
  dim(h: Handle, on = true): void {
    const c = this.findCard(h.id);
    if (c) c.dim = on;
  }
  showZone(h: Handle, show = true): void {
    const z = this.findZone(h.id);
    if (z) z.hidden = !show;
  }
  tokensPT(h: Handle, pt: string): void {
    const z = this.findZone(h.id);
    if (z) z.tokens.forEach((t) => (t.pt = pt));
  }
  setMeter(value: number, lethal = false, max = 21): void {
    this.meter = { value, max, lethal: lethal || value >= max };
  }

  /** Limpia banderas de animación transitorias antes del siguiente paso. */
  private clearTransient(): void {
    for (const z of this.zones) {
      for (const c of z.cards) {
        c.attacking = false;
      }
    }
  }

  /** Congela el estado inicial (frame 0) antes de cualquier paso. */
  initial(): void {
    this.snapshot();
  }

  /** Registra un paso: ejecuta la mutación y captura el frame resultante. */
  step(n: string, t: string, fn: () => void): void {
    this.clearTransient();
    fn();
    this.steps.push({ n, t });
    this.snapshot();
  }

  build(meta: Pick<Combo, "id" | "label" | "title" | "tip">): Combo {
    return { ...meta, frames: this.frames, steps: this.steps };
  }
}
