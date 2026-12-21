import { Medal } from "../art/Medal";
import type { Ch } from "../data/types";

export function CharCard({
  c,
  sel,
  onSel,
  open,
}: {
  c: Ch;
  sel?: boolean;
  onSel?: () => void;
  open?: () => void;
}) {
  return (
    <div className={"pcard" + (sel ? " sel" : "")}>
      {sel && <span className="ribbon">Chosen</span>}
      <Medal c={c} cls="big" />
      <h3>{c.n}</h3>
      <span className={"stamp " + (c.real ? "h" : "f")}>{c.real ? "Historical" : "Fictional"}</span>
      <small>{c.d}</small>
      {onSel && (
        <button className={sel ? "alt" : ""} onClick={onSel}>
          {sel ? "Selected" : "Select Character"}
        </button>
      )}
      {open && (
        <button className="ghost" onClick={open}>
          View Profile
        </button>
      )}
    </div>
  );
}
