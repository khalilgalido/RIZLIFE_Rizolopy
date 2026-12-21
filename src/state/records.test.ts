import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ACH } from "../data/achievements";
import { SQ } from "../data/board";
import { CH } from "../data/characters";
import * as E from "../game/engine";
import { mkPlayers, tileIx, worth } from "../game/rules";
import type { GameConfig, GameRecord, GameState } from "../game/types";
import { loadReference, memoryStorage } from "../test/reference";
import { addProg, EURO, finishGame, lbRows } from "./records";
import { PROF0, PROG0 } from "./settings";
import { clearAll, LS } from "./storage";

const T0 = 1_700_000_000_000,
  DAY = 864e5;
const cfg: GameConfig = { mode: "local", cash: 1500, rounds: 20, diff: "normal" };
const init = mkPlayers(
  CH.slice(0, 3).map((c) => ({ cid: c.id })),
  cfg,
);
const game = (change: Partial<GameState> = {}, cash = [1500, 1400, 1300]): GameState => {
  const g = E.newGame(init, T0);
  return { ...g, turns: 9, ...change, ps: g.ps.map((p, i) => ({ ...p, cash: cash[i] })) };
};

beforeEach(() => {
  vi.stubGlobal("localStorage", memoryStorage());
  vi.useFakeTimers({ now: T0 + 65_000 });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("finishGame", () => {
  it("ranks by net worth and records the game", () => {
    LS.set("rz_save", { any: 1 });
    const own = { [tileIx("Bagumbayan")]: 2 };
    const r = finishGame(game({ own }), cfg, init, PROG0);
    expect(r.pl.map((p) => [p.id, p.worth])).toEqual([
      [2, 1660],
      [0, 1500],
      [1, 1400],
    ]);
    expect(r.w.id).toBe(2);
    expect(LS.get<GameRecord[]>("rz_games", [])).toMatchObject([
      { won: false, winner: "Paciano", worth: 1500, n: 3 },
    ]);
    expect(LS.get("rz_prog", PROG0)).toMatchObject({ games: 1, wins: 0 });
    expect(LS.get("rz_last", null)).toEqual(r);
    expect(LS.get("rz_save", null)).toBeNull();
  });
  it("counts a win for the first player, and only positive earnings", () => {
    finishGame(game({}, [1700, 1400, 1300]), cfg, init, PROG0);
    finishGame(game({}, [1200, 1400, 1300]), cfg, init, LS.get("rz_prog", PROG0));
    expect(LS.get<GameRecord[]>("rz_games", []).map((g) => [g.won, g.earned])).toEqual([
      [false, 0],
      [true, 200],
    ]);
    expect(LS.get("rz_prog", PROG0)).toMatchObject({ games: 2, wins: 1 });
  });
  it("ranks a bankrupt player as worth 0", () => {
    const g = game({}, [-20, 1400, 1300]);
    g.ps[0].out = true;
    expect(finishGame(g, cfg, init, PROG0).pl.at(-1)).toMatchObject({ id: 0, worth: 0 });
  });
  it("keeps the last 50 games", () => {
    for (let k = 0; k < 53; k++) finishGame(game(), cfg, init, PROG0);
    expect(LS.get<GameRecord[]>("rz_games", [])).toHaveLength(50);
  });
});

describe("achievements", () => {
  const p = (c: Partial<typeof PROG0>) => ACH.filter((a) => a.ok({ ...PROG0, ...c })).map((a) => a.id);
  it("unlock at their thresholds", () => {
    expect(p({})).toEqual([]);
    expect(p({ games: 1 })).toEqual(["first"]);
    expect(p({ wins: 1 })).toEqual(["champ"]);
    expect([p({ noli: 4 }), p({ noli: 5 })]).toEqual([[], ["noli"]]);
    expect([p({ fili: 4 }), p({ fili: 5 })]).toEqual([[], ["fili"]]);
    expect([p({ quiz: 9 }), p({ quiz: 10 })]).toEqual([[], ["hist"]]);
    expect(p({ cal: 1, mag: 1, euro: 1 })).toEqual(["calamba", "euro", "mag"]);
  });
  it("add up over games; European Wanderer needs all of Europe in one game", () => {
    const s = { rent: 0, quiz: 2, noli: 1, fili: 3, vis: EURO.slice(1), cal: 1, mag: 0 };
    const a = addProg({ ...PROG0, quiz: 1 }, s);
    expect(a).toMatchObject({ quiz: 3, noli: 1, fili: 3, cal: 1, euro: 0 });
    expect(addProg(a, { ...s, vis: EURO.slice(0, 1) }).euro).toBe(0);
    expect(addProg(a, { ...s, vis: EURO }).euro).toBe(1);
    expect(EURO.map((i) => SQ[i].n)).toEqual(["Madrid", "Barcelona", "Paris"]);
  });
  it("earned in this game are listed in the results", () => {
    LS.set("rz_ach", { calamba: T0 - DAY });
    const r = finishGame(game({}, [1700, 1400, 1300]), cfg, init, { ...PROG0, cal: 1 });
    expect(r.unlocked).toEqual(["first", "champ"]);
    expect(LS.get("rz_ach", {})).toMatchObject({ calamba: T0 - DAY });
  });
});

describe("lbRows", () => {
  const rec = (days: number, won: boolean, earned: number) => ({ ts: Date.now() - days * DAY, won, earned });
  it("matches the original in every period", () => {
    const ref = loadReference(Math.random);
    LS.set("rz_games", [rec(1, true, 300), rec(10, false, 50), rec(40, true, 700)]);
    for (const f of [0, 1, 2]) expect(lbRows(f, PROF0)).toEqual(ref.lbRows(f, PROF0));
  });
  it("counts your games per period and hides you when you have none", () => {
    const you = (f: number) => lbRows(f, PROF0).find((r) => r.you);
    expect(you(0)).toBeUndefined();
    LS.set("rz_games", [rec(1, true, 300), rec(10, false, 50), rec(40, true, 700)]);
    expect([0, 1, 2].map(you)).toMatchObject([
      { g: 3, w: 2, p: 1050, n: "Traveller (you)" },
      { g: 2, w: 1, p: 350 },
      { g: 1, w: 1, p: 300 },
    ]);
  });
  it("sorts by wins, then by Piso earned", () => {
    const rows = lbRows(0, PROF0);
    expect(rows).toEqual([...rows].sort((a, b) => b.w - a.w || b.p - a.p));
  });
});

describe("persistence", () => {
  it("a game survives saving and loading unchanged", () => {
    let g = E.newGame(init, T0);
    g = E.land(E.step(E.beginRoll(g)), { showRent: true, rng: () => 0 });
    LS.set("rz_save", { g, cfg, init });
    expect(LS.get("rz_save", null)).toEqual({ g, cfg, init });
    expect(worth(g, g.ps[0])).toBe(1500);
  });
  it("falls back to the default when a value is missing or unreadable", () => {
    expect(LS.get("rz_set", "d")).toBe("d");
    localStorage.setItem("rz_set", "{broken");
    expect(LS.get("rz_set", "d")).toBe("d");
  });
  it("reset removes this app's keys only", () => {
    ["rz_set", "rz_games", "rizalopoly-save-v1", "rizolopy-certificates"].forEach((k) => LS.set(k, 1));
    clearAll();
    expect(Object.keys(localStorage).sort()).toEqual(["rizalopoly-save-v1", "rizolopy-certificates"]);
  });
  it("works when storage is blocked", () => {
    vi.stubGlobal("localStorage", undefined);
    LS.set("a", 1);
    LS.del("a");
    clearAll();
    expect(LS.get("a", 7)).toBe(7);
  });
});

describe("which games count", () => {
  const stored = () => ["rz_prog", "rz_ach", "rz_games"].map((k) => LS.get<unknown>(k, null));
  it("a game that ends before everyone had a turn changes no records", () => {
    const r = finishGame(game({ turns: 2 }, [1700, 1400, 1300]), cfg, init, PROG0);
    expect(r).toMatchObject({ counted: false, unlocked: [] });
    expect(stored()).toEqual([null, null, null]);
    expect(LS.get("rz_last", null)).toEqual(r);
  });
  it("a game counts from the turn everyone has played", () => {
    expect(finishGame(game({ turns: 3 }), cfg, init, PROG0).counted).toBe(true);
    expect(LS.get("rz_prog", PROG0).games).toBe(1);
  });
  it("a shared highest net worth is a tie, not a win", () => {
    const r = finishGame(game({}, [1700, 1700, 1300]), cfg, init, PROG0);
    expect(r.tie).toBe(true);
    expect(LS.get("rz_prog", PROG0)).toMatchObject({ games: 1, wins: 0 });
    expect(LS.get("rz_ach", {})).not.toHaveProperty("champ");
    expect(LS.get<GameRecord[]>("rz_games", [])[0]).toMatchObject({
      won: false,
      tie: true,
      winner: "José Rizal & Josephine Bracken",
    });
  });
  it("a tie lower down does not matter", () => {
    expect(finishGame(game({}, [1700, 1300, 1300]), cfg, init, PROG0).tie).toBe(false);
    expect(LS.get("rz_prog", PROG0).wins).toBe(1);
  });
});
