import { useState, type CSSProperties } from "react";
import { scryfall } from "../lib/scryfall";
import { useInView } from "../lib/useInView";
import type { CardInfo } from "./cards";

/** Carta de la galería de la guía, con reveal al hacer scroll y stagger. */
export function MtgCard({ c, i }: { c: CardInfo; i: number }) {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const [failed, setFailed] = useState(false);

  const cls = ["mtgcard", inView && "in", failed && "failed"]
    .filter(Boolean)
    .join(" ");

  return (
    <figure ref={ref} className={cls} style={{ "--i": i } as CSSProperties}>
      <div className="cardframe">
        <img
          src={scryfall(c.n)}
          alt={c.n}
          loading="lazy"
          onError={() => setFailed(true)}
        />
        <div className="ph">
          <span>{c.n}</span>
          <small>imagen no disponible</small>
        </div>
      </div>
      {c.d && (
        <figcaption>
          <b>{c.n}</b>
          {c.d}
        </figcaption>
      )}
    </figure>
  );
}

/** Galería de cartas. */
export function Gallery({
  cards,
  id,
  style,
}: {
  cards: CardInfo[];
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <div className="gallery" id={id} style={style}>
      {cards.map((c, i) => (
        <MtgCard key={c.n} c={c} i={i} />
      ))}
    </div>
  );
}
