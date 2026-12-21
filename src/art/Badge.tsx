import type { Achievement } from "../data/types";
import { G, ROS } from "./glyphs";

export function Badge({ a, on, when }: { a: Achievement; on: boolean; when?: number }) {
  return (
    <div className={"badge2" + (on ? "" : " lock")}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <polygon points={ROS} fill="#B08A45" stroke="#463329" strokeWidth=".8" />
        <circle cx="32" cy="32" r="21" fill="#702F36" stroke="#F3E9D2" strokeWidth="1.2" />
        <g
          transform="translate(16 16)"
          fill="rgba(243,233,210,.25)"
          stroke="#F3E9D2"
          strokeWidth="1.3"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d={G[a.k]} />
        </g>
      </svg>
      <b>{a.n}</b>
      <small>{a.d}</small>
      {on && when ? <em>Earned {new Date(when).toLocaleDateString()}</em> : <em>Locked</em>}
    </div>
  );
}
