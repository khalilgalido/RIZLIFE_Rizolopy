import { describe, expect, it } from "vitest";
import { SQ } from "../data/board";
import { FILI, NOLI } from "../data/cards";
import { CH } from "../data/characters";
import { QZ } from "../data/quiz";
import * as E from "./engine";
import { aiBuy, chOf, mkPlayers, rentDue, rentOf, tileIx, worth } from "./rules";
import type { Difficulty, GameState, Player } from "./types";

const at = tileIx;
/** Random numbers in order; running out is a test bug. */
const queue =
  (...v: number[]) =>
  () => {
    if (!v.length) throw new Error("rng used more often than expected");
    return v.shift()!;
  };
const never = queue();
const players = (n: number, cash = 1500, ai = false, diff: Difficulty = "normal"): Player[] =>
  mkPlayers(
    CH.slice(0, n).map((c, i) => ({ cid: c.id, name: "P" + i, ai, diff })),
    { cash },
  );
/** A game with the first player standing on `i`. */
const standing = (i: number, change: Partial<GameState> = {}, ps = players(3)): GameState => {
  const g = E.newGame(ps, 0);
  return { ...g, phase: "busy", ...change, ps: g.ps.map((p, k) => (k ? p : { ...p, pos: i })) };
};
const withCash = (g: GameState, id: number, cash: number): GameState => ({
  ...g,
  ps: g.ps.map((p) => (p.id === id ? { ...p, cash } : p)),
});
const land = (g: GameState, rng = never, showRent = true) => E.land(g, { showRent, rng });

describe("rent", () => {
  it("is a tenth of the price to the nearest 5", () => {
    const want = {
      Calamba: 5,
      Biñan: 5,
      UST: 10,
      Intramuros: 10,
      Madrid: 15,
      Heidelberg: 20,
      Berlin: 20,
      Bagumbayan: 35,
    };
    for (const [n, r] of Object.entries(want)) expect(rentOf(at(n)), n).toBe(r);
  });
  it("doubles only when the owner holds the whole colour group", () => {
    const [m, b, p] = ["Madrid", "Barcelona", "Paris"].map(at);
    expect(rentDue({ [m]: 1 }, m, 1)).toBe(15);
    expect(rentDue({ [m]: 1, [b]: 1 }, m, 1)).toBe(15);
    expect(rentDue({ [m]: 1, [b]: 1, [p]: 2 }, m, 1)).toBe(15);
    expect(rentDue({ [m]: 1, [b]: 1, [p]: 1 }, m, 1)).toBe(30);
  });
  it("moves money from the visitor to the owner and counts it", () => {
    const g = land(standing(at("Madrid"), { own: { [at("Madrid")]: 1 } }));
    expect(g.ps.map((p) => p.cash)).toEqual([1485, 1515, 1500]);
    expect(g.st[1].rent).toBe(15);
    expect(g.modal).toEqual({ k: "rent", i: at("Madrid"), o: 1, r: 15, me: 0 });
    expect(g.phase).toBe("act");
  });
  it("skips the notice when rent notices are off", () => {
    const g = land(standing(at("Madrid"), { own: { [at("Madrid")]: 1 } }), never, false);
    expect([g.modal, g.phase]).toEqual([null, "end"]);
  });
  it("is not charged on your own property", () => {
    const g = land(standing(at("Madrid"), { own: { [at("Madrid")]: 0 } }));
    expect([g.ps[0].cash, g.phase, g.modal]).toEqual([1500, "end", null]);
  });
});

describe("buying", () => {
  it("offers an unowned property to a human, who can buy it", () => {
    const i = at("Calamba"),
      g = land(standing(i));
    expect(g.modal).toEqual({ k: "buy", i });
    const b = E.buy(g, i);
    expect([b.ps[0].cash, b.own[i], b.st[0].cal, b.phase, b.modal]).toEqual([1440, 0, 1, "end", null]);
  });
  it("leaves a skipped property with the bank: there is no auction", () => {
    const g = E.skip(land(standing(at("Calamba"))));
    expect([g.own, g.phase, g.modal]).toEqual([{}, "end", null]);
    expect(g.log[0]).toBe("P0 skipped Calamba.");
  });
  it("notes a completed colour group", () => {
    const g = E.buy(standing(at("Biñan"), { own: { [at("Calamba")]: 0 } }), at("Biñan"));
    expect(g.st[0].mag).toBe(1);
    expect(g.log[0]).toContain("completed Early Life");
  });
});

describe("aiBuy", () => {
  const madrid = SQ[at("Madrid")],
    price = madrid.pr!;
  const ai = (diff: Difficulty, cash: number): Player => ({ ...players(1)[0], ai: true, diff, cash });
  const own = (me: number, other = 0) => ({
    own: Object.fromEntries([
      ...["Barcelona", "Paris"].slice(0, me).map((n) => [at(n), 0]),
      ...["Paris"].slice(0, other).map((n) => [at(n), 1]),
    ]) as Record<string, number>,
  });
  it("easy keeps 50 and passes 40% of the time", () => {
    expect(aiBuy(ai("easy", price + 50), madrid, own(0), never)).toBe(false);
    expect(aiBuy(ai("easy", price + 51), madrid, own(0), queue(0.59))).toBe(true);
    expect(aiBuy(ai("easy", price + 51), madrid, own(0), queue(0.6))).toBe(false);
  });
  it("normal keeps 150", () => {
    expect(aiBuy(ai("normal", price + 150), madrid, own(0), never)).toBe(false);
    expect(aiBuy(ai("normal", price + 151), madrid, own(0), never)).toBe(true);
  });
  it.each([
    ["completing the group", own(2), 20],
    ["part of the group", own(1), 80],
    ["an open group", own(0), 140],
    ["a group a rival is in", own(0, 1), 220],
  ])("hard keeps a reserve that depends on %s", (_, g, reserve) => {
    expect(aiBuy(ai("hard", price + reserve), madrid, g, never)).toBe(false);
    expect(aiBuy(ai("hard", price + reserve + 1), madrid, g, never)).toBe(true);
  });
});

describe("cards", () => {
  it.each([
    ["NOLI", 2, NOLI, "noli"],
    ["FILI", 6, FILI, "fili"],
  ] as const)("%s cards apply at once", (_, space, deck, stat) => {
    expect(deck).toHaveLength(4);
    deck.forEach((c, k) => {
      const g = land(standing(space), queue(k / 4));
      expect(g.ps[0].cash).toBe(1500 + c.a);
      expect(g.st[0][stat]).toBe(1);
      expect(g.modal).toMatchObject({ k: "card", c });
    });
  });
});

describe("corners", () => {
  it.each(["START", "Dapitan Exile", "Café Rest"])("%s does nothing on landing", (n) => {
    const g = land(standing(at(n)));
    expect([g.ps[0].cash, g.phase, g.modal]).toEqual([1500, "end", null]);
  });
  it("START pays 200 when passed or landed on", () => {
    expect(E.step(standing(31)).ps[0]).toMatchObject({ pos: 0, cash: 1700 });
    expect(E.step(standing(30)).ps[0]).toMatchObject({ pos: 31, cash: 1500 });
  });
  it.each([
    ["easy", 0.35],
    ["normal", 0.5],
    ["hard", 0.75],
  ] as const)("a computer (%s) answers the Quiz Corner right with chance %d", (diff, p) => {
    const g = standing(24, {}, players(2, 1500, true, diff));
    expect(land(g, queue(p - 0.001)).ps[0].cash).toBe(1550);
    expect(land(g, queue(p)).ps[0].cash).toBe(1500);
  });
});

describe("quiz", () => {
  it("pays 50 for a right answer and nothing for a wrong one", () => {
    const g = land(standing(24), queue(0));
    expect(g.modal).toMatchObject({ k: "quiz", q: QZ[0], back: "end" });
    const right = E.answerQuiz(g, QZ[0].a),
      wrong = E.answerQuiz(g, (QZ[0].a + 1) % 4);
    expect([right.ps[0].cash, right.st[0].quiz]).toEqual([1550, 1]);
    expect([wrong.ps[0].cash, wrong.st[0].quiz]).toEqual([1500, 0]);
  });
  it("returns to the phase it was opened from, and marks the turn's quiz as used", () => {
    const g = E.openQuiz(E.newGame(players(2), 0), "roll", true, queue(0));
    expect([g.quizzed, g.phase]).toEqual([true, "act"]);
    expect(E.closeModal(E.answerQuiz(g, 0))).toMatchObject({ phase: "roll", quizzed: true, modal: null });
    expect(E.endTurn(g, { rounds: 0 }).quizzed).toBe(false);
  });
});

describe("playOut", () => {
  it("ends where walking the roll step by step ends", () => {
    const g = E.settleDice(E.beginRoll(standing(0)), () => 0.7); // 5 + 5
    let walked = g;
    for (let k = 0; k < 10; k++) walked = E.step(walked);
    expect(E.playOut(g, { showRent: true, rng: never })).toEqual(land(walked));
    expect(walked.ps[0].pos).toBe(10);
  });
});

describe("bankruptcy", () => {
  it("gives the owner only what the visitor has; no money appears from nowhere", () => {
    const i = at("Madrid"),
      b = land(withCash(standing(i, { own: { [i]: 1 } }), 0, 4));
    expect(b.ps.map((p) => p.cash)).toEqual([-11, 1504, 1500]);
    expect(b.st[1].rent).toBe(4);
    expect(b.log[1]).toBe("P0 paid only 4 of 15 Piso in rent to P1 for Madrid.");
    expect(b.modal).toMatchObject({ k: "rent", r: 15, paid: 4 });
  });
  it("happens below 0, not at 0, and returns properties to the bank", () => {
    const own = { [at("Madrid")]: 1, [at("Calamba")]: 0, [at("Berlin")]: 2 };
    const g = standing(at("Madrid"), { own });
    expect(land(withCash(g, 0, 15)).ps[0]).toMatchObject({ cash: 0, out: false });
    const b = land(withCash(g, 0, 14));
    expect(b.ps[0].out).toBe(true);
    expect(b.own).toEqual({ [at("Madrid")]: 1, [at("Berlin")]: 2 });
    expect(b.log[0]).toBe("P0 went bankrupt!");
  });
  it("skips bankrupt players in the turn order", () => {
    const g = E.newGame(players(3), 0);
    g.ps[1].out = true;
    expect(E.endTurn(g, { rounds: 0 }).turn).toBe(2);
  });
  it("ends the game when one player is left", () => {
    const g = E.newGame(players(2), 0);
    g.ps[1].out = true;
    expect(E.endTurn(g, { rounds: 0 }).over).toBe(true);
  });
});

describe("round limit", () => {
  const play = (rounds: number, n: number, turns: number) => {
    let g = E.newGame(players(n), 0);
    for (let k = 0; k < turns; k++) g = E.endTurn(g, { rounds });
    return g;
  };
  it.each([
    [10, 2],
    [10, 6],
    [20, 3],
  ])("%d rounds with %d players end after rounds x players turns", (rounds, n) => {
    expect(play(rounds, n, rounds * n - 1).over).toBe(false);
    expect(play(rounds, n, rounds * n).over).toBe(true);
  });
  it("never ends an open-ended game", () => expect(play(0, 2, 500).over).toBe(false));
});

describe("helpers", () => {
  it("worth is cash plus the price of owned properties", () => {
    const g = standing(0, { own: { [at("Calamba")]: 0, [at("Madrid")]: 0, [at("Berlin")]: 1 } });
    expect(worth(g, g.ps[0])).toBe(1500 + 60 + 140);
  });
  it("chOf finds a character by id, then by name", () => {
    expect(chOf({ cid: "elias" }).n).toBe("Elias");
    expect(chOf({ n: "Paciano" }).id).toBe("paciano");
  });
  it("a game saved in the middle of a move resumes at the roll", () => {
    expect(E.resumeGame(standing(5)).phase).toBe("roll");
    expect(E.resumeGame({ ...standing(5), phase: "end" }).phase).toBe("end");
  });
});
