import { useState } from "react";
import { scryfall } from "../lib/scryfall";
import type { CardState } from "./types";

/** Una carta sobre el tablero del simulador (contador de tiempo + P/T). */
export function SimCard({ card }: { card: CardState }) {
  const [failed, setFailed] = useState(false);

  const cls = [
    "ccard",
    card.small && "sm",
    card.lit && "lit",
    card.attacking && "attacking",
    card.phased && "phased",
    failed && "failed",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} style={card.dim ? { opacity: 0.32 } : undefined}>
      <div className="cimg">
        <img
          src={scryfall(card.name)}
          alt={card.name}
          onError={() => setFailed(true)}
        />
        <div className="cph">{card.label ?? card.name}</div>
        {card.ctr != null && (
          // key por valor: al cambiar, el chip se remonta y reproduce el "pop"
          <div className="ctr" key={card.ctr}>
            <span className="h">⏳</span>
            <span className="cv">{card.ctr}</span>
          </div>
        )}
        {card.pt != null && (
          <div className="pt" key={card.pt}>
            {card.pt}
          </div>
        )}
      </div>
      <div className="nm">{card.label ?? card.name}</div>
    </div>
  );
}
