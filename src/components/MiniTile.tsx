import { GL } from "../art/glyphs";
import { Ico } from "../art/Ico";
import { GR, SQ } from "../data/board";

export function MiniTile({ i }: { i: number }) {
  const s = SQ[i],
    gr = s.g ? GR[s.g] : null;
  return (
    <div className={"mt cell " + (s.t === "c" ? "corner" : s.t === "n" ? "c-n" : s.t === "f" ? "c-f" : "")}>
      {gr && <div className="band" style={{ background: gr[1] }} />}
      <div className="art" style={gr ? { background: gr[1] + "33" } : undefined}>
        <Ico k={GL[s.n]} />
      </div>
      <div className="nm">{s.n}</div>
      {s.pr && <div className="pr">₱{s.pr}</div>}
    </div>
  );
}
