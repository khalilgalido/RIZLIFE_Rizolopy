import { useCallback, useEffect, useRef, useState } from "react";
import { Medal } from "../art/Medal";
import { Board, spaceLabel } from "../components/Board";
import { BuyDialog, CardDialog, QuizDialog, RentDialog } from "../components/dialogs";
import { Modal } from "../components/Modal";
import { Quick } from "../components/Quick";
import { Nav } from "../components/shell";
import { SqInfo } from "../components/SqInfo";
import { GR, SQ } from "../data/board";
import * as E from "../game/engine";
import { defaultRng as rng } from "../game/rng";
import { chOf } from "../game/rules";
import type { GameConfig, GameResult, GameState, Player } from "../game/types";
import { snd } from "../state/audio";
import { piso } from "../state/format";
import { logKind } from "../state/journal";
import { lessMotion } from "../state/motion";
import { isCounted } from "../state/records";
import type { Go } from "../state/routes";
import type { Settings } from "../state/settings";
import { KEY, LS } from "../state/storage";
import { useExtras } from "../state/useExtras";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Tells the current player what to do next. */
const hintFor = (g: GameState): string => {
  const p = g.ps[g.turn];
  if (g.over) return "The game is over.";
  if (p.ai) return `${p.n} is taking a turn…`;
  if (g.phase === "roll")
    return "Roll the dice to travel" + (g.quizzed ? "." : ", or try the Rizal Quiz first.");
  if (g.phase === "busy") return "Travelling…";
  if (g.phase === "act") return "Answer the notice to continue.";
  if (p.out) return `${p.n} is bankrupt. End the turn to go on.`;
  return "Your move is done. End your turn" + (g.quizzed ? "." : ", or try the Rizal Quiz.");
};

/** Whether anyone has rolled yet: until then the dice show a meaningless pair of ones. */
const hasRolled = (g: GameState): boolean =>
  g.turns > 0 ||
  Object.values(g.st).some((s) => s.vis.length > 0) ||
  g.log.some((l) => / rolled \d+\.$/.test(l));

export function Game({
  init,
  cfg,
  resume,
  played,
  onEnd,
  go,
  set,
}: {
  init: Player[];
  cfg: GameConfig;
  resume?: GameState;
  /** Playing time before this visit, in ms. */
  played?: number;
  /** Called with the result as soon as the game is over. */
  onEnd: (r: GameResult) => void;
  go: Go;
  set: Settings;
}) {
  const [g, setG] = useState<GameState>(() => (resume ? E.resumeGame(resume) : E.newGame(init, Date.now()))),
    [tumbling, setTumbling] = useState(false),
    [sel, setSel] = useState<number | null>(null),
    [qr, setQr] = useState(false),
    [ending, setEnding] = useState(false),
    [note, setNote] = useState<string | null>(null),
    controls = useRef<HTMLDivElement>(null);

  // `now` always holds the newest state, so a roll in progress and timers never act on an old one.
  const now = useRef(g),
    alive = useRef(true);
  const act = useCallback((f: (g: GameState) => GameState) => {
    const old = now.current,
      n = f(old);
    now.current = n;
    setG(n);
    if (Object.keys(n.own).length > Object.keys(old.own).length) snd("coin");
    if (n.modal?.k === "card" && old.modal?.k !== "card") snd("card");
  }, []);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);

  const toast = useCallback((t: string) => {
    setNote(t);
    setTimeout(() => setNote((x) => (x === t ? null : x)), 2800);
  }, []);
  const quick = lessMotion(set);
  const finished = useCallback(
    (r: GameResult) => {
      onEnd(r);
      setTimeout(() => alive.current && go("results"), quick ? 150 : 1500);
    },
    [onEnd, go, quick],
  );
  useExtras(g, cfg, init, finished, set, toast, played);

  const showRent = set.nRent;
  const roll = useCallback(async () => {
    if (now.current.phase !== "roll" || now.current.over) return;
    /** False once the player has left or finished the game in the middle of a move. */
    const wait = async (ms: number) => {
      await sleep(ms);
      return alive.current && !now.current.over;
    };
    snd("dice");
    act(E.beginRoll);
    setTumbling(true);
    for (let k = 0; k < 8; k++) {
      act((n) => E.tumble(n, rng));
      if (!(await wait(70))) return;
    }
    act((n) => E.settleDice(n, rng));
    // The result of the move is settled, and saved, before the marker walks there. Leaving or reloading
    // in the middle of a move can therefore not be used to roll again.
    const result = E.playOut(now.current, { showRent, rng });
    LS.set(KEY.save, { ...LS.get(KEY.save, {}), g: result, cfg, init });
    setTumbling(false);
    for (let k = now.current.dice[0] + now.current.dice[1]; k > 0; k--) {
      if (!(await wait(150))) return;
      act(E.step);
    }
    if (await wait(250)) act(() => result);
  }, [act, showRent, cfg, init]);

  // computer players: read a notice, roll, end the turn
  useEffect(() => {
    if (!g.ps[g.turn].ai || g.over) return;
    const later = (f: () => void, ms: number) => {
      const t = setTimeout(f, ms);
      return () => clearTimeout(t);
    };
    if (g.modal) return later(() => act(E.closeModal), 2300);
    if (g.phase === "roll") return later(() => void roll(), 900);
    if (g.phase === "end") return later(() => act((n) => E.endTurn(n, cfg)), 800);
  }, [g, act, roll, cfg]);

  // When a dialog closes or the turn comes round, keyboard focus would be lost: give it to the next button.
  useEffect(() => {
    if (g.over || g.modal || !["roll", "end"].includes(g.phase)) return;
    if (document.activeElement && document.activeElement !== document.body) return;
    controls.current?.querySelector<HTMLElement>("button:not([disabled])")?.focus({ preventScroll: true });
  }, [g]);

  const cur = g.ps[g.turn],
    human = !cur.ai && !g.over,
    m = g.over ? null : g.modal,
    close = () => act(E.closeModal),
    here = SQ[cur.pos];
  return (
    <div className="wrap">
      <Nav sc="game" go={go} />
      <div className="game">
        <Board
          ps={g.ps}
          own={g.own}
          dice={g.dice}
          sum={!tumbling && hasRolled(g) ? g.dice[0] + g.dice[1] : null}
          cur={g.turn}
          onSel={setSel}
          rolling={tumbling}
        />
        <button
          className="strip"
          aria-label={`Current space: ${spaceLabel(cur.pos, [], g.own)}`}
          onClick={() => setSel(cur.pos)}
        >
          <b>{here.n}</b>
          {here.pr && (
            <span>
              ₱{here.pr} · {g.own[cur.pos] != null ? g.ps[g.own[cur.pos]].n : "Unclaimed"}
            </span>
          )}
          <em>Deed →</em>
        </button>
        <div className="side">
          <div className="panel ctl">
            <div className="lab">Now playing</div>
            <div className="who">
              <Medal c={chOf(cur)} s="3.2em" ring={cur.c} />
              <h3>
                {cur.n}
                {cur.you && " (you)"}
              </h3>
              <span className="at">at {here.n}</span>
            </div>
            <p className="hint" aria-live="polite">
              {hintFor(g)}
            </p>
            <div className="row" ref={controls}>
              <button disabled={!human || g.phase !== "roll"} onClick={() => void roll()}>
                Roll the Dice
              </button>
              <button
                className="alt"
                disabled={!human || g.phase !== "end"}
                onClick={() => act((n) => E.endTurn(n, cfg))}
              >
                End Turn
              </button>
              <button
                className="ghost"
                disabled={!human || cur.out || g.quizzed || !["roll", "end"].includes(g.phase)}
                onClick={() => act((n) => E.openQuiz(n, n.phase, true, rng))}
              >
                Rizal Quiz
              </button>
            </div>
          </div>
          <div className="panel ledger">
            <h3>Ledger of Players</h3>
            {g.ps.map((p) => (
              <div key={p.id} className={"pl" + (p.id === g.turn ? " on" : "") + (p.out ? " out" : "")}>
                <Medal c={chOf(p)} s="2.3em" ring={p.c} />
                <b>
                  {p.n}
                  {p.you && " (you)"}
                </b>
                <span className="dots" />
                <span className={"bal" + (p.cash < 0 ? " neg" : "")}>{piso(p.cash)}</span>
                <div className="chips">
                  {Object.keys(g.own)
                    .filter((k) => g.own[k] === p.id)
                    .map((k) => (
                      <button
                        key={k}
                        className="chip"
                        title={SQ[+k].n}
                        aria-label={`Deed: ${SQ[+k].n}`}
                        style={{ color: GR[SQ[+k].g!][1] }}
                        onClick={() => setSel(+k)}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
          <details open className="panel log">
            <summary>Journal of Events</summary>
            <div className="journal" tabIndex={0} role="log" aria-label="Journal of events, newest first">
              {g.log.map((l, i) => (
                <div key={g.log.length - i} className={"j-" + logKind(l) + (i ? "" : " new")}>
                  {l}
                </div>
              ))}
            </div>
          </details>
          <div className="row acts">
            <button className="ghost" onClick={() => setEnding(true)}>
              Finish Game
            </button>
            <button className="ghost" onClick={() => setQr(true)}>
              Quick Reference
            </button>
            <button className="ghost" onClick={() => go("home")}>
              Save &amp; Leave
            </button>
          </div>
        </div>
      </div>
      {qr && (
        <Modal label="Quick reference" onClose={() => setQr(false)}>
          <Quick />
          <div className="row">
            <button onClick={() => setQr(false)}>Close</button>
          </div>
        </Modal>
      )}
      {ending && !g.over && (
        <Modal label="Finish the game now?" onClose={() => setEnding(false)}>
          <div className="lab">Finish Game</div>
          <h2>Finish the game now?</h2>
          <div className="rule">
            <i />
          </div>
          <p>
            The game ends for everyone, and the player with the highest net worth (cash plus the price of
            their properties) wins. You cannot return to it.
          </p>
          {!isCounted(g) && (
            <p>
              <b>Not every player has had a turn yet,</b> so this game will not count toward records or
              achievements.
            </p>
          )}
          <div className="row mid">
            <button onClick={() => setEnding(false)}>Keep Playing</button>
            <button className="alt" onClick={() => act(E.finishNow)}>
              End the Game
            </button>
          </div>
        </Modal>
      )}
      {sel != null && (
        <Modal label={SQ[sel].n} onClose={() => setSel(null)}>
          <SqInfo i={sel} g={g} />
          <div className="row mid">
            <button onClick={() => setSel(null)}>Close</button>
          </div>
        </Modal>
      )}
      {m?.k === "buy" && (
        <BuyDialog g={g} m={m} onBuy={() => act((n) => E.buy(n, m.i))} onSkip={() => act(E.skip)} />
      )}
      {m?.k === "rent" && <RentDialog g={g} m={m} onClose={close} />}
      {m?.k === "card" && <CardDialog m={m} onClose={close} />}
      {m?.k === "quiz" && (
        <QuizDialog name={cur.n} m={m} onAnswer={(j) => act((n) => E.answerQuiz(n, j))} onClose={close} />
      )}
      {g.over && (
        <div className="ov tally" role="status">
          <div className="tallybox">
            <div className="lab">Final Reckoning</div>
            <h2 className="disp">Tallying the fortunes…</h2>
            <div className="rule">
              <i />
            </div>
          </div>
        </div>
      )}
      {note && (
        <div className="toast" role="status">
          {note}
        </div>
      )}
    </div>
  );
}
