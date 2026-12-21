import { useState } from "react";
import { Medal } from "../art/Medal";
import { Opt } from "../components/controls";
import { CH } from "../data/characters";
import { mkPlayers } from "../game/rules";
import type { Difficulty, GameConfig } from "../game/types";
import type { Profile } from "../state/settings";
import type { StartGame } from "./Play";

const DH: Record<Difficulty, string> = {
  easy: "Buys cautiously and sometimes passes on properties.",
  normal: "Buys when it keeps a comfortable cash reserve.",
  hard: "Plans around color groups, keeps a smaller reserve for key properties and answers quizzes well.",
};

export function Setup({ mode, start, prof }: { mode: "local" | "cpu"; start: StartGame; prof: Profile }) {
  const loc = mode === "local";
  const [n, setN] = useState(loc ? 2 : 3),
    [names, setNames] = useState([prof.name, "Player 2", "Player 3", "Player 4", "Player 5", "Player 6"]),
    [cids, setCids] = useState<string[]>(() => [
      prof.avatar,
      ...CH.map((c) => c.id).filter((x) => x !== prof.avatar),
    ]);
  const [cash, setCash] = useState(1500),
    [rounds, setRounds] = useState(20),
    [diff, setDiff] = useState<Difficulty>("normal");
  const setC = (i: number, v: string) =>
    setCids((a) => {
      const b = [...a],
        j = b.indexOf(v);
      if (j >= 0) b[j] = b[i];
      b[i] = v;
      return b;
    });
  const rnd8 = () => setCids((a) => [a[0], ...a.slice(1).sort(() => Math.random() - 0.5)]);
  const go = () => {
    const cfg: GameConfig = { mode, cash, rounds, diff: loc ? "normal" : diff };
    start(
      mkPlayers(
        Array.from({ length: n }).map((_, i) => ({
          cid: cids[i],
          name: i === 0 || loc ? names[i].trim() || "Player " + (i + 1) : undefined,
          ai: !loc && i > 0,
          diff,
          you: !loc && i === 0,
        })),
        cfg,
      ),
      cfg,
    );
  };
  return (
    <div className="panel setup">
      <div className="lab">{loc ? "Local multiplayer · one device" : "Against the computer"}</div>
      <h2 className="disp" style={{ color: "var(--bur)" }}>
        Set Up the Game
      </h2>
      <div className="rule">
        <i />
      </div>
      <Opt
        lab={loc ? "Number of players" : "Computer opponents"}
        v={loc ? n : n - 1}
        set={(x) => setN(loc ? x : x + 1)}
        opts={(loc ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5]).map((k) => [k, String(k)] as [number, string])}
      />
      <div className="plist">
        {Array.from({ length: n }).map((_, i) => (
          <div className="prow" key={i}>
            <Medal c={CH.find((c) => c.id === cids[i])!} s="3em" />
            {loc || i === 0 ? (
              <input
                className="nin"
                aria-label={"Name of player " + (i + 1)}
                value={names[i]}
                maxLength={18}
                onChange={(e) => setNames((a) => a.map((x, j) => (j === i ? e.target.value : x)))}
              />
            ) : (
              <span className="nin2">Computer {i}</span>
            )}
            <select
              aria-label={"Character of player " + (i + 1)}
              value={cids[i]}
              onChange={(e) => setC(i, e.target.value)}
            >
              {CH.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.n}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      {!loc && (
        <div className="row">
          <button className="ghost" onClick={rnd8}>
            Shuffle opponents
          </button>
        </div>
      )}
      {!loc && (
        <>
          <Opt
            lab="Difficulty"
            v={diff}
            set={setDiff}
            opts={[
              ["easy", "Easy"],
              ["normal", "Normal"],
              ["hard", "Hard"],
            ]}
          />
          <small>{DH[diff]}</small>
        </>
      )}
      <Opt
        lab="Starting balance"
        v={cash}
        set={setCash}
        opts={[
          [1000, "₱1,000"],
          [1500, "₱1,500"],
          [2000, "₱2,000"],
        ]}
      />
      <Opt
        lab="Game length"
        v={rounds}
        set={setRounds}
        opts={[
          [10, "Quick · 10 rounds"],
          [20, "Standard · 20 rounds"],
          [0, "Open-ended"],
        ]}
      />
      <small>
        A round is one turn for every player. When the limit is reached, the wealthiest player wins.
      </small>
      <p>
        <small>Statistics and achievements are recorded for {loc ? "Player 1" : "you"}.</small>
      </p>
      <div className="row">
        <button className="play" style={{ fontSize: "1.2rem" }} onClick={go}>
          Start Game
        </button>
      </div>
    </div>
  );
}
