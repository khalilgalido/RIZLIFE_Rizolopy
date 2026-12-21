import { useState, type ReactNode } from "react";
import type { Go, Route } from "../state/routes";
import { KEY, LS } from "../state/storage";

const NAV: [Route, string][] = [
  ["home", "Home"],
  ["play", "Play"],
  ["rules", "How to Play"],
  ["people", "Characters"],
  ["archive", "Historical Archive"],
  ["honors", "Leaderboard"],
  ["profile", "My Profile"],
  ["prefs", "Settings"],
];

export function Nav({ sc, go, cover }: { sc: Route; go: Go; cover?: boolean }) {
  const [o, setO] = useState(false),
    last = !!LS.get<unknown>(KEY.last, null);
  return (
    <nav className={"nav" + (cover ? " cover" : "")} aria-label="Main">
      {!cover && (
        <button className="brand" onClick={() => go("home")}>
          RIZALOPOLY
        </button>
      )}
      <button className="burger ghost" aria-expanded={o} onClick={() => setO(!o)}>
        {o ? "Close" : "Menu"}
      </button>
      <div className={"links" + (o ? " open" : "")}>
        {NAV.map(([k, l]) => (
          <button
            key={k}
            className={"nl" + (sc === k || (sc === "game" && k === "play") ? " on" : "")}
            onClick={() => {
              setO(false);
              go(k);
            }}
          >
            {l}
          </button>
        ))}
        {last && (
          <button className={"nl" + (sc === "results" ? " on" : "")} onClick={() => go("results")}>
            Last Results
          </button>
        )}
      </div>
    </nav>
  );
}
export function Foot() {
  return (
    <footer className="foot">
      <div className="rule">
        <i />
      </div>
      <b className="disp">Rizalopoly</b>
      <p>
        A student educational project about the life, travels and novels of José Rizal. Historical entries are
        summaries for learning; fictional characters and places are labelled as fiction. Leaderboard figures
        are sample data, and online play is a simulation.
      </p>
      <p>
        <a href="legacy.html">Play the group’s other version, Rizolopy</a>
      </p>
    </footer>
  );
}
export function Page({
  sc,
  go,
  title,
  sub,
  children,
}: {
  sc: Route;
  go: Go;
  title: string;
  sub: string;
  children: ReactNode;
}) {
  return (
    <div className="wrap">
      <Nav sc={sc} go={go} />
      {title && (
        <header className="pghead">
          <div className="lab">{sub}</div>
          <h1 className="disp">{title}</h1>
          <div className="rule">
            <i />
          </div>
        </header>
      )}
      {children}
    </div>
  );
}
