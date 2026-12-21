import { useEffect, useState } from "react";
import { Portrait } from "../art/portraits";
import { CharCard } from "../components/CharCard";
import { CH } from "../data/characters";
import { mkPlayers } from "../game/rules";
import type { GameConfig } from "../game/types";
import type { Profile } from "../state/settings";
import type { StartGame } from "./Play";

export function Lobby({ start, prof }: { start: StartGame; prof: Profile }) {
  const [mode, setMode] = useState("create"),
    [code, setCode] = useState(() => "RZL-" + Math.random().toString(36).slice(2, 6).toUpperCase()),
    [inp, setInp] = useState(""),
    [n, setN] = useState(4),
    [ch, setCh] = useState(prof.avatar),
    [ready, setReady] = useState(false),
    [joined, setJ] = useState(0),
    [rd, setRd] = useState(0),
    [inRoom, setIn] = useState(false);
  const room = mode === "create" || (mode === "join" && inRoom);
  useEffect(() => {
    if (!room) return;
    const t = setInterval(() => setJ((j) => Math.min(j + 1, n - 1)), 1100);
    return () => clearInterval(t);
  }, [room, n]);
  useEffect(() => {
    if (rd < joined) {
      const t = setTimeout(() => setRd(rd + 1), 700);
      return () => clearTimeout(t);
    }
  }, [rd, joined]);
  const mk = () => setCode("RZL-" + Math.random().toString(36).slice(2, 6).toUpperCase());
  const full = rd >= n - 1 && room;
  const go = () => {
    const cfg: GameConfig = { mode: "online", cash: 1500, rounds: 20, diff: "normal" };
    const others = CH.filter((c) => c.id !== ch)
      .sort(() => Math.random() - 0.5)
      .slice(0, n - 1);
    start(
      mkPlayers(
        [{ cid: ch, name: prof.name, you: true }, ...others.map((c) => ({ cid: c.id, ai: true }))],
        cfg,
      ),
      cfg,
    );
  };
  const me = CH.find((c) => c.id === ch)!,
    RN = ["I", "II", "III", "IV", "V", "VI"];
  return (
    <div>
      <div className="sim">
        <b>Simulated lobby.</b> No connection is made over the internet: the other travellers are
        computer-controlled stand-ins that “join” automatically.
      </div>
      <div className="passport">
        <div className="panel pp">
          <div className="lab">Travel Passport · Room Registration</div>
          <h2 className="disp" style={{ color: "var(--bur)" }}>
            Online Room
          </h2>
          <div className="rule">
            <i />
          </div>
          <div className="tabs">
            {[
              ["create", "Create Room"],
              ["join", "Join Room"],
            ].map(([k, l]) => (
              <button
                key={k}
                className={"ghost" + (mode === k ? " on" : "")}
                onClick={() => {
                  setMode(k);
                  setReady(false);
                  setJ(0);
                  setRd(0);
                  setIn(false);
                  if (k === "create") mk();
                }}
              >
                {l}
              </button>
            ))}
          </div>
          {mode === "create" && (
            <div>
              <div className="lab" style={{ marginTop: 10 }}>
                Registration No.
              </div>
              <div className="ticket">
                <b>{code}</b>
              </div>
              <div>
                <small>Share this code with friends (simulated).</small>
              </div>
            </div>
          )}
          {mode === "join" && (
            <div className="row">
              <input
                placeholder="Registration no."
                aria-label="Registration number"
                value={inp}
                onChange={(e) => setInp(e.target.value.toUpperCase())}
              />
              <button disabled={inp.length < 4} onClick={() => setIn(true)}>
                Join
              </button>
            </div>
          )}
          <div className="lab" style={{ marginTop: 14 }}>
            Number of travellers
          </div>
          <div className="row" style={{ marginTop: 4 }}>
            {[2, 3, 4, 5, 6].map((k) => (
              <button
                key={k}
                className={"ghost" + (n === k ? " on" : "")}
                style={{ padding: ".25em .8em" }}
                onClick={() => {
                  setN(k);
                  setReady(false);
                }}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="seats">
            {Array.from({ length: n }).map((_, i) => (
              <div className="seat" key={i}>
                <div className="ph">
                  {i === 0 ? (
                    <Portrait id={ch} />
                  ) : i <= joined ? (
                    <svg viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#E6D5B8" />
                      <circle cx="50" cy="40" r="16" fill="#B9A584" />
                      <path d="M14 100Q14 68 50 66Q86 68 86 100Z" fill="#B9A584" />
                    </svg>
                  ) : (
                    "…"
                  )}
                </div>
                Seat {RN[i]}
                <br />
                {i === 0 ? (ready ? "Ready" : "You") : i <= rd ? "Ready" : i <= joined ? "Joined" : "Empty"}
              </div>
            ))}
          </div>
          <small>
            {full
              ? "All seats filled."
              : room
                ? "Waiting for travellers to join…"
                : "Create or join a room to begin."}
          </small>
          <div className="row">
            <button className="alt" disabled={!full} onClick={() => setReady(!ready)}>
              {ready ? "✓ Ready" : "Ready"}
            </button>
            <button className="play" style={{ fontSize: "1.1rem" }} disabled={!ready} onClick={go}>
              Start Game
            </button>
          </div>
        </div>
        <div className="prev">
          <div className="lab">Your identity page</div>
          <CharCard c={me} sel />
        </div>
      </div>
      <h3 className="sect" style={{ marginTop: 16 }}>
        Choose Your Character
      </h3>
      <div className="rule">
        <i />
      </div>
      <div className="grid8">
        {CH.map((c) => (
          <CharCard key={c.id} c={c} sel={ch === c.id} onSel={() => setCh(c.id)} />
        ))}
      </div>
    </div>
  );
}
