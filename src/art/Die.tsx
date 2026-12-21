import { PIPS } from "./glyphs";

export function Die({ v, r }: { v: number; r?: boolean }) {
  return (
    <svg className={"die" + (r ? " roll" : "")} viewBox="0 0 10 10" aria-hidden="true">
      <rect
        x=".4"
        y=".4"
        width="9.2"
        height="9.2"
        rx="1.7"
        fill="#F6EEDB"
        stroke="#7a6446"
        strokeWidth=".4"
      />
      <rect x=".9" y=".9" width="8.2" height="8.2" rx="1.3" fill="none" stroke="#D9C9A5" strokeWidth=".3" />
      {PIPS[v].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r=".85" fill="#29251F" />
      ))}
    </svg>
  );
}
