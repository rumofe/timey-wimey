import type { TokenState } from "./types";

/** Una ficha de criatura (Dino, etc.). */
export function Token({ token }: { token: TokenState }) {
  return (
    <div className="token">
      <div className="ico">{token.icon ?? "🦕"}</div>
      <div className="tn">{token.label}</div>
      <div className="tpt">{token.pt}</div>
    </div>
  );
}
