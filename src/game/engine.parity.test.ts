import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CH } from "../data/characters";
import { finishGame } from "../state/records";
import { PROG0, SET0 } from "../state/settings";
import { DEVIATIONS } from "../test/deviations";
import { loadReference, memoryStorage, seeded } from "../test/reference";
import * as E from "./engine";
import { mkPlayers } from "./rules";
import type { Difficulty, GameConfig, GameResult, GameState } from "./types";

beforeEach(() => void vi.useFakeTimers({ now: 1_700_000_000_000 }));
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

type Opts = { n: number; cfg: GameConfig; ai: boolean; diff: Difficulty; showRent: boolean };

/** Plays one seeded game in the original HTML code and in our engine, comparing every settled state. */
async function playBoth(seed: number, { n, cfg, ai, diff, showRent }: Opts) {
  const theirStore = memoryStorage(),
    ourStore = memoryStorage();
  const init = mkPlayers(
    CH.slice(0, n).map((c, i) => ({ cid: c.id, name: "P" + i, ai: ai && i > 0, diff, you: ai && !i })),
    cfg,
  );
  vi.stubGlobal("localStorage", theirStore);
  const ends: GameResult[] = [];
  const them = loadReference(seeded(seed), DEVIATIONS).play({
    init,
    cfg,
    set: { ...SET0, nRent: showRent },
    onEnd: (r) => ends.push(r),
  });

  // The human's choices come from their own generator, so both games see the same decisions.
  const choice = seeded(seed + 7777),
    rng = seeded(seed);
  let g: GameState = E.newGame(init, Date.now());
  const tick = (ms: number) => vi.advanceTimersByTimeAsync(ms);
  const roll = async () => {
    while (them.state().phase === "busy") await vi.advanceTimersToNextTimerAsync();
    g = E.beginRoll(g);
    for (let k = 0; k < 8; k++) g = E.tumble(g, rng);
    g = E.settleDice(g, rng);
    for (let k = g.dice[0] + g.dice[1]; k > 0; k--) g = E.step(g);
    g = E.land(g, { showRent, rng });
  };

  while (!g.over && g.turns < 300) {
    const m = g.modal;
    if (g.ps[g.turn].ai) {
      // the original acts for computer players on timers: 2300 ms to read, 900 to roll, 800 to end
      await tick(m ? 2300 : g.phase === "roll" ? 900 : 800);
      if (m) g = E.closeModal(g);
      else if (g.phase === "roll") await roll();
      else g = E.endTurn(g, cfg);
    } else if (m?.k === "buy") {
      const yes = them.can("Buy Property") && choice() < 0.8;
      them.press(yes ? "Buy Property" : "Skip");
      g = yes ? E.buy(g, m.i) : E.skip(g);
    } else if (m?.k === "quiz" && m.sel == null) {
      const j = Math.floor(choice() * 4);
      them.press(m.q.o[j]);
      g = E.answerQuiz(g, j);
    } else if (m) {
      them.press(m.k === "rent" ? "Acknowledged" : "Continue");
      g = E.closeModal(g);
    } else if (choice() < 0.15 && them.can("Rizal Quiz")) {
      them.press("Rizal Quiz");
      g = E.openQuiz(g, g.phase, true, rng);
    } else if (g.phase === "roll") {
      void them.press("Roll the Dice");
      await tick(0);
      await roll();
    } else {
      them.press("End Turn");
      g = E.endTurn(g, cfg);
    }
    await tick(0);
    expect(them.state(), `seed ${seed}, turn ${g.turns}`).toEqual(g);
  }
  if (!g.over) {
    them.press("Finish Game");
    g = E.finishNow(g);
    await tick(0);
  }
  them.stop();
  vi.stubGlobal("localStorage", ourStore);
  vi.setSystemTime(ends[0].ts);
  const mine = finishGame(g, cfg, init, PROG0);
  // ours adds `counted` and `tie`; everything the original reports must be the same
  expect(ends).toHaveLength(1);
  expect(mine).toMatchObject(ends[0]);
  for (const k of ["rz_prog", "rz_games"]) expect(ourStore.getItem(k)).toEqual(theirStore.getItem(k));
  return g;
}

describe("the engine plays exactly like the HTML version", () => {
  const cases: [string, boolean, Difficulty][] = [
    ["local games", false, "normal"],
    ["against easy computers", true, "easy"],
    ["against normal computers", true, "normal"],
    ["against hard computers", true, "hard"],
  ];
  it.each(cases)("%s", { timeout: 60_000 }, async (_, ai, diff) => {
    let bankrupt = 0,
      limit = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const n = 2 + (seed % 5),
        rounds = [10, 20, 0][seed % 3],
        // 20 is not offered in the game: it makes players go bankrupt, which 1000 or more rarely does
        cash = [1000, 1500, 20][seed % 3];
      const cfg: GameConfig = { mode: ai ? "cpu" : "local", cash, rounds, diff };
      const g = await playBoth(seed, { n, cfg, ai, diff, showRent: seed % 4 !== 0 });
      if (g.ps.some((p) => p.out)) bankrupt++;
      if (rounds && g.turns >= rounds * n) limit++;
    }
    // the seeds must reach both kinds of ending, or the comparison proves less than it seems to
    expect(bankrupt).toBeGreaterThan(0);
    expect(limit).toBeGreaterThan(0);
  });
});
