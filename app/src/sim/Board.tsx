import { Zone } from "./Zone";
import type { BoardState } from "./types";

/** El tablero completo: render puro a partir de un frame inmutable. */
export function Board({ board }: { board: BoardState }) {
  return (
    <div className="board">
      {board.zones.map((z) => (
        <Zone key={z.id} zone={z} />
      ))}
    </div>
  );
}
