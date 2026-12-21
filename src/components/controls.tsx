export function Opt<T extends string | number>({
  lab,
  v,
  set,
  opts,
}: {
  lab: string;
  v: T;
  set: (x: T) => void;
  opts: [T, string][];
}) {
  return (
    <div role="group" aria-label={lab} style={{ marginTop: 12 }}>
      <div className="lab">{lab}</div>
      <div className="row" style={{ marginTop: 4 }}>
        {opts.map(([k, l]) => (
          <button
            key={String(k)}
            className={"ghost" + (v === k ? " on" : "")}
            aria-pressed={v === k}
            onClick={() => set(k)}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Sw({ on, set, lab, d }: { on: boolean; set: (b: boolean) => void; lab: string; d?: string }) {
  return (
    <div className="swrow">
      <div>
        <b>{lab}</b>
        {d && <small>{d}</small>}
      </div>
      <button
        role="switch"
        aria-label={lab}
        aria-checked={on}
        className={"sw" + (on ? " on" : "")}
        onClick={() => set(!on)}
      />
    </div>
  );
}
