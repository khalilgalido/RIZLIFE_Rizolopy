import { useState } from "react";
import { Badge } from "../art/Badge";
import { Medal } from "../art/Medal";
import { Nav } from "../components/shell";
import { ACH } from "../data/achievements";
import { GR, SQ } from "../data/board";
import { CH } from "../data/characters";
import type { GameResult, Mode, ResultPlayer } from "../game/types";
import { fmt, piso, roman } from "../state/format";
import { topPlayers } from "../state/records";
import type { Go } from "../state/routes";
import type { StartGame } from "./Play";

const MODE: Record<Mode, string> = { local: "Local", cpu: "Vs. computer", online: "Online (simulated)" };

export function Results({ res, go, start }: { res: GameResult; go: Go; start: StartGame }) {
  const [st, setSt] = useState(false),
    w = res.w,
    wc = CH.find((c) => c.id === w.cid)!,
    max = Math.max(1, ...res.pl.map((p) => p.worth));
  const deeds = (p: ResultPlayer) => p.props.reduce((s, k) => s + SQ[k].pr!, 0);
  return (
    <div className="wrap">
      <Nav sc="results" go={go} />
      <section className="award">
        {["tl", "tr", "bl", "br"].map((k) => (
          <i key={k} className={"cn " + k} />
        ))}
        <div className="lab" style={{ color: "var(--glt)" }}>
          Certificate of Honor
        </div>
        <h1 className="mark" style={{ fontSize: "clamp(2rem,6vw,3.6rem)" }}>
          Final Reckoning
        </h1>
        <div className="rule" style={{ color: "var(--glt)" }}>
          <i />
        </div>
        <div className="laurel">
          <svg viewBox="0 0 220 220" aria-hidden="true">
            {Array.from({ length: 15 }).map((_, i) => {
              const a = i * 24;
              return a > 20 && a < 340 ? (
                <ellipse
                  key={i}
                  cx="110"
                  cy="22"
                  rx="6"
                  ry="13"
                  transform={`rotate(${a} 110 110)`}
                  fill="#29483B"
                  stroke="#D8B66A"
                  strokeWidth="1"
                />
              ) : null;
            })}
          </svg>
          <Medal c={wc} cls="big" s="130px" h="160px" ring="#D8B66A" />
        </div>
        <h2 className="disp wname">{topPlayers(res.pl).join(" & ")}</h2>
        <p className="wsub">
          {res.tie ? "share the highest net worth with" : "is crowned the wealthiest traveller with"}{" "}
          <b>{piso(w.worth)}</b>
        </p>
        {res.tie && (
          <p className="resnote">The game is a tie, and a tie is not recorded as a win for anyone.</p>
        )}
        {res.counted === false && (
          <p className="resnote">
            This game does not count toward records or achievements: it ended before every player had a turn.
          </p>
        )}
        <div className="meta">
          <span>
            Duration <b>{fmt(res.dur)}</b>
          </span>
          <span>
            Turns played <b>{res.turns}</b>
          </span>
          <span>
            Mode <b>{MODE[res.cfg.mode]}</b>
          </span>
        </div>
      </section>
      <div className="tscroll">
        <table className="rank">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Final wealth</th>
              <th>Properties owned</th>
              <th>Rent collected</th>
              <th>Quiz correct</th>
              <th>Cards drawn</th>
            </tr>
          </thead>
          <tbody>
            {res.pl.map((p, i) => (
              <tr key={p.id} className={p.worth === w.worth ? "you" : ""}>
                <td>{roman[i]}</td>
                <td>
                  <Medal c={CH.find((c) => c.id === p.cid)!} s="1.8em" ring={p.c} /> {p.n}
                  {p.out ? " (bankrupt)" : ""}
                </td>
                <td>₱{p.worth.toLocaleString()}</td>
                <td>
                  {p.props.length
                    ? p.props.map((k) => (
                        <i key={k} className="chip" title={SQ[k].n} style={{ background: GR[SQ[k].g!][1] }} />
                      ))
                    : "—"}{" "}
                  {p.props.length}
                </td>
                <td>₱{p.rent}</td>
                <td>{p.quiz}</td>
                <td>{p.noli + p.fili}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {res.unlocked.length > 0 && (
        <>
          <h3 className="sect" style={{ marginTop: 20 }}>
            Achievements unlocked
          </h3>
          <div className="badges">
            {res.unlocked.map((id) => (
              <Badge key={id} a={ACH.find((a) => a.id === id)!} on when={res.ts} />
            ))}
          </div>
        </>
      )}
      <div className="row" style={{ justifyContent: "center", marginTop: 18 }}>
        <button
          className="play"
          onClick={() =>
            start(
              res.init.map((p) => ({ ...p, cash: res.cfg.cash, pos: 0, out: false })),
              res.cfg,
            )
          }
        >
          Play Again
        </button>
        <button className="alt" onClick={() => go("home")}>
          Return Home
        </button>
        <button className="ghost" aria-expanded={st} onClick={() => setSt(!st)}>
          {st ? "Hide" : "View"} Game Statistics
        </button>
      </div>
      {st && (
        <div className="panel" style={{ marginTop: 16 }}>
          <h3>Game statistics</h3>
          {res.pl.map((p) => (
            <div key={p.id} className="barrow">
              <span>{p.n}</span>
              <div className="bar">
                <div style={{ width: Math.max(2, (p.worth / max) * 100) + "%", background: p.c }} />
              </div>
              <small>
                {p.out ? "Bankrupt" : `Cash ₱${p.cash} · Properties ₱${deeds(p)}`} · NOLI {p.noli} · FILI{" "}
                {p.fili} · Spaces visited {p.vis.length}/32
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
