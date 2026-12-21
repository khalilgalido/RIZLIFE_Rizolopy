import { Ico } from "../art/Ico";
import type { Card } from "../data/types";

/** A NOLI or FILI card. `big` is the one drawn in the game: it flips in and shows a stamped amount. */
export function CardView({ t, c, big }: { t: "n" | "f"; c: Card; big?: boolean }) {
  const noli = t === "n";
  return (
    <div className={"cardf " + (big ? "" : "sm ") + (noli ? "cn2" : "cf2")}>
      <div className="in">
        <div className="lab">{noli ? "Noli Me Tangere" : "El Filibusterismo"}</div>
        <div className="deck">{noli ? "NOLI" : "FILI"}</div>
        <div className="cmed">
          <Ico k={noli ? "rose" : "lamp"} />
        </div>
        <h2>{c.t}</h2>
        {big && <div className="amt">{(c.a > 0 ? "+₱" : "−₱") + Math.abs(c.a)}</div>}
        <div className="fact">
          <span className="lab">From the historical record</span>
          {c.f}
        </div>
      </div>
    </div>
  );
}
