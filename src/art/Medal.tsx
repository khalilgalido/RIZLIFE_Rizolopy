import type { Ch } from "../data/types";
import { Portrait } from "./portraits";

export function Medal({
  c,
  s = "2.4em",
  ring,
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
      style={{ ["--s" as any]: s, ["--ring" as any]: ring || "#463329", ...(h ? { height: h } : {}) }}
    >
      <Portrait id={c.id} />
    </span>
  );
}
