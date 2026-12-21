/**
 * The Classic rules as pure steps: each takes a state and returns a new one. Timing, sound and
 * dialogs live in pages/Game.tsx. engine.test.ts plays whole games here and in the original HTML
 * file side by side and compares every state.
 */
import { FILI, NOLI } from "../data/cards";
import { GR, SQ } from "../data/board";
import { QZ } from "../data/quiz";
import { pick, rollDie, type Rng } from "./rng";
import {
  AI_QUIZ_CHANCE,
  aiBuy,
  BOARD_SIZE,
  ownsGroup,
  QUIZ_CORNER,
  QUIZ_PRIZE,
  rentDue,
  START_BONUS,
} from "./rules";
import type { GameConfig, GameState, Phase, Player } from "./types";

const LOG_LINES = 40;

/** Copies the state, lets `f` change the copy, and returns it. */
const update = (g: GameState, f: (n: GameState) => void): GameState => {
  const n: GameState = {
    ...g,
    ps: g.ps.map((p) => ({ ...p })),
    own: { ...g.own },
    log: [...g.log],
    st: Object.fromEntries(Object.entries(g.st).map(([k, s]) => [k, { ...s, vis: [...s.vis] }])),
  };
  f(n);
  return n;
};

const say = (n: GameState, t: string) => {
  n.log = [t, ...n.log].slice(0, LOG_LINES);
};

/** Puts player `i` out of the game if their money is below 0; their properties go back to the bank. */
const bust = (n: GameState, i: number) => {
  if (n.ps[i].cash >= 0) return;
  n.ps[i].out = true;
  Object.keys(n.own).forEach((k) => {
    if (n.own[k] === i) delete n.own[k];
  });
  say(n, n.ps[i].n + " went bankrupt!");
};

export const newGame = (init: Player[], now: number): GameState => ({
  ps: init,
  own: {},
  turn: 0,
  log: ["The game begins. Travel through history!"],
  dice: [1, 1],
  phase: "roll",
  modal: null,
  over: false,
  quizzed: false,
  turns: 0,
  t0: now,
  st: Object.fromEntries(
    init.map((p) => [p.id, { rent: 0, quiz: 0, noli: 0, fili: 0, vis: [], cal: 0, mag: 0 }]),
  ),
});

/** A game saved in the middle of a move goes back to rolling. */
export const resumeGame = (g: GameState): GameState => ({
  ...g,
  phase: g.phase === "busy" ? "roll" : g.phase,
});

// ----- rolling and moving -----

export const beginRoll = (g: GameState): GameState => update(g, (n) => void (n.phase = "busy"));

/** One frame of tumbling dice. */
export const tumble = (g: GameState, rng: Rng): GameState =>
  update(g, (n) => void (n.dice = [rollDie(rng), rollDie(rng)]));

/** The roll that counts. */
export const settleDice = (g: GameState, rng: Rng): GameState => {
  const d: [number, number] = [rollDie(rng), rollDie(rng)];
  return update(g, (n) => {
    n.dice = d;
    say(n, `${n.ps[n.turn].n} rolled ${d[0] + d[1]}.`);
  });
};

/** Moves the current player one space, paying the START bonus on the way past. */
export const step = (g: GameState): GameState =>
  update(g, (n) => {
    const p = n.ps[n.turn];
    p.pos = (p.pos + 1) % BOARD_SIZE;
    if (p.pos === 0) {
      p.cash += START_BONUS;
      say(n, `${p.n} passed Start and collected 200 Piso.`);
    }
  });

// ----- landing -----

export const buy = (g: GameState, i: number): GameState =>
  update(g, (n) => {
    const me = n.turn,
      p = n.ps[me];
    p.cash -= SQ[i].pr!;
    n.own[i] = me;
    if (SQ[i].n === "Calamba") n.st[me].cal = 1;
    say(n, `${p.n} purchased ${SQ[i].n} for ${SQ[i].pr} Piso.`);
    if (ownsGroup(n.own, i, me)) {
      n.st[me].mag = 1;
      say(n, `${p.n} completed ${GR[SQ[i].g!][0]} — rent is doubled!`);
    }
    n.modal = null;
    n.phase = "end";
  });

/** Applies the space the current player stands on. `showRent` is the "Rent notices" setting. */
export const land = (g0: GameState, opts: { showRent: boolean; rng: Rng }): GameState => {
  const me = g0.turn,
    p = g0.ps[me],
    i = p.pos,
    s = SQ[i],
    o = g0.own[i],
    { rng, showRent } = opts;
  const g = update(g0, (n) => {
    if (!n.st[me].vis.includes(i)) n.st[me].vis.push(i);
  });
  if (s.t === "p") {
    if (o == null) {
      const l = update(g, (n) => say(n, `${p.n} landed on ${s.n}.`));
      if (!p.ai)
        return update(l, (n) => {
          n.modal = { k: "buy", i };
          n.phase = "act";
        });
      if (aiBuy(p, s, l, rng)) return buy(l, i);
      return update(l, (n) => {
        say(n, `${p.n} skipped ${s.n}.`);
        n.phase = "end";
      });
    }
    if (o === me)
      return update(g, (n) => {
        say(n, `${p.n} landed on their own ${s.n}.`);
        n.phase = "end";
      });
    const r = rentDue(g.own, i, o);
    // The owner gets what the visitor has, not money from nowhere. The visitor still owes the full rent,
    // so their cash drops below 0 and they are bankrupt.
    const paid = Math.min(r, p.cash);
    return update(g, (n) => {
      n.ps[me].cash -= r;
      n.ps[o].cash += paid;
      n.st[o].rent += paid;
      say(n, `${p.n} paid ${paid < r ? `only ${paid} of ${r}` : r} Piso in rent to ${n.ps[o].n} for ${s.n}.`);
      n.modal = showRent ? { k: "rent", i, o, r, me, ...(paid < r ? { paid } : {}) } : null;
      n.phase = showRent ? "act" : "end";
      bust(n, me);
    });
  }
  if (s.t === "n" || s.t === "f") {
    const t = s.t,
      c = pick(t === "n" ? NOLI : FILI, rng);
    return update(g, (n) => {
      n.ps[me].cash += c.a;
      n.st[me][t === "n" ? "noli" : "fili"]++;
      say(n, `${p.n} drew a ${s.n} card (${c.a > 0 ? "+" : ""}${c.a} Piso).`);
      n.modal = { k: "card", t, c };
      n.phase = "act";
      bust(n, me);
    });
  }
  if (i === QUIZ_CORNER) {
    if (!p.ai) return openQuiz(g, "end", false, rng);
    const ok = rng() < AI_QUIZ_CHANCE[p.diff];
    return update(g, (n) => {
      say(n, `${p.n} ${ok ? "answered the quiz and earned 50 Piso." : "missed the quiz question."}`);
      if (ok) {
        n.ps[me].cash += QUIZ_PRIZE;
        n.st[me].quiz++;
      }
      n.phase = "end";
    });
  }
  return update(g, (n) => {
    say(n, `${p.n} landed on ${s.n}.`);
    n.phase = "end";
  });
};

/** Where the roll in `g.dice` ends: every step taken and the space applied. */
export const playOut = (g: GameState, opts: { showRent: boolean; rng: Rng }): GameState => {
  let n = g;
  for (let k = g.dice[0] + g.dice[1]; k > 0; k--) n = step(n);
  return land(n, opts);
};

// ----- dialogs -----

export const closeModal = (g: GameState): GameState =>
  update(g, (n) => {
    n.phase = (n.modal?.k === "quiz" && n.modal.back) || "end";
    n.modal = null;
  });

export const skip = (g: GameState): GameState => {
  const m = g.modal;
  if (m?.k !== "buy") return g;
  return closeModal(update(g, (n) => say(n, `${n.ps[n.turn].n} skipped ${SQ[m.i].n}.`)));
};

/** `manual` is the Rizal Quiz button (once per turn), as opposed to landing on the Quiz Corner. */
export const openQuiz = (g: GameState, back: Phase, manual: boolean, rng: Rng): GameState =>
  update(g, (n) => {
    n.modal = { k: "quiz", q: pick(QZ, rng), sel: null, back };
    if (manual) n.quizzed = true;
    n.phase = "act";
  });

export const answerQuiz = (g: GameState, j: number): GameState => {
  const m = g.modal;
  if (m?.k !== "quiz") return g;
  return update(g, (n) => {
    const p = n.ps[n.turn];
    n.modal = { ...m, sel: j };
    if (j === m.q.a) {
      p.cash += QUIZ_PRIZE;
      n.st[n.turn].quiz++;
      say(n, `${p.n} answered correctly and earned 50 Piso!`);
    } else say(n, `${p.n} answered the quiz incorrectly.`);
  });
};

// ----- turns and the end of the game -----

/** Passes the turn. Ends the game when one player is left or the round limit is reached. */
export const endTurn = (g: GameState, cfg: Pick<GameConfig, "rounds">): GameState =>
  update(g, (n) => {
    let t = n.turn;
    do {
      t = (t + 1) % n.ps.length;
    } while (n.ps[t].out);
    n.turn = t;
    n.phase = "roll";
    n.modal = null;
    n.quizzed = false;
    n.turns = (n.turns || 0) + 1;
    if (n.ps.filter((p) => !p.out).length < 2 || (cfg.rounds && n.turns >= cfg.rounds * n.ps.length))
      n.over = true;
  });

/** The Finish Game button. */
export const finishNow = (g: GameState): GameState => update(g, (n) => void (n.over = true));
