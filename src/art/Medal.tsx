import { cssVars } from "../components/cssVars";
import type { Ch } from "../data/types";
import { Portrait } from "./portraits";

/** Round portrait. `s` sets its size; without it the stylesheet decides (e.g. .med.big, board tokens). */
export function Medal({
  c,
  s,
  ring = "#463329",
  cls = "",
  h,
}: {
  c: Ch;
  s?: string;
  ring?: string;
  cls?: string;
  h?: string;
}) {
  return (
    <span
      className={"med " + cls}
      style={{ ...cssVars({ "--ring": ring, ...(s ? { "--s": s } : {}) }), ...(h ? { height: h } : {}) }}
    >
      <Portrait id={c.id} />
    </span>
  );
}
