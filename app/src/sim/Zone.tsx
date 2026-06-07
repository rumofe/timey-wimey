import { SimCard } from "./SimCard";
import { Token } from "./Token";
import type { ZoneState } from "./types";

/** Una zona del tablero (campo, exilio, fichas, rival…). */
export function Zone({ zone }: { zone: ZoneState }) {
  const cls = ["zone", zone.variant === "opp" && "opp", zone.hidden && "hide"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      <div className="zlabel">{zone.label}</div>
      <div className="zrow">
        {zone.cards.map((c) => (
          <SimCard key={c.id} card={c} />
        ))}
        {zone.tokens.map((t) => (
          <Token key={t.id} token={t} />
        ))}
      </div>
    </div>
  );
}
