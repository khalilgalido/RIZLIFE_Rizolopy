import { GL } from "../art/glyphs";
import { Ico } from "../art/Ico";
import { GR, SQ } from "../data/board";
import { rentOf } from "../game/rules";
import type { GameState } from "../game/types";

export function SqInfo({ i, g }: { i: number; g: Pick<GameState, "own" | "ps"> }) {
  const s = SQ[i],
    gp = s.g ? GR[s.g] : null,
    o = g.own[i];
  return (
    <div className="deed">
      <div className="dband" style={{ background: gp ? gp[1] : "var(--bur)" }}>
        {gp ? "Title Deed" : s.t === "c" ? "Special Space" : "Card Space"}
      </div>
      <div className="lab">
        {gp ? gp[0] : s.t === "n" ? "Noli Me Tangere" : s.t === "f" ? "El Filibusterismo" : ""}
      </div>
      <div className="dart">
        <Ico k={GL[s.n]} />
      </div>
      <h2>{s.n}</h2>
      <p className="it">
        {s.d ||
          (s.t === "n" ? "Draw a NOLI card: usually good news." : "Draw a FILI card: beware of trouble.")}
      </p>
      {s.pr && (
        <table className="sched">
          <tbody>
            <tr>
              <td>Purchase price</td>
              <td>₱{s.pr}</td>
            </tr>
            <tr>
              <td>Rent</td>
              <td>₱{rentOf(i)}</td>
            </tr>
            <tr>
              <td>Rent with full color group</td>
              <td>₱{rentOf(i) * 2}</td>
            </tr>
            <tr>
              <td>Owner</td>
              <td>{o != null ? g.ps[o].n : "Unclaimed"}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
