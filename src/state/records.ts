import { ACH } from "../data/achievements";
import { SQ } from "../data/board";
import { LB } from "../data/leaderboard";
import type { Progress } from "../data/types";
import { worth } from "../game/rules";
import type {
  GameConfig,
  GameRecord,
  GameResult,
  GameState,
  Player,
  PlayerStats,
  ResultPlayer,
} from "../game/types";
import type { Profile } from "./settings";
import { KEY, LS } from "./storage";

/** Achievement id -> when it was earned (epoch ms). */
export type Earned = Record<string, number>;

/** The European properties needed for "European Wanderer". */
export const EURO = SQ.map((s, i) => (s.g === "pk" ? i : -1)).filter((i) => i >= 0);

/** Lifetime progress `b` plus one game's statistics `s`. */
export const addProg = (b: Progress, s: PlayerStats): Progress => ({
  ...b,
  noli: b.noli + s.noli,
  fili: b.fili + s.fili,
  quiz: b.quiz + s.quiz,
  cal: b.cal || s.cal,
  mag: b.mag || s.mag,
  euro: b.euro || (EURO.every((i) => s.vis.includes(i)) ? 1 : 0),
});

/** A game counts for records once every player has had a turn. */
export const isCounted = (g: Pick<GameState, "turns" | "ps">): boolean => g.turns >= g.ps.length;

/**
 * Ranks the players and, if the game counts, updates progress, achievements and records.
 * Two players sharing the highest net worth is a tie, and a tie is not a win.
 * `base` is progress before the game, `played` the time spent playing it.
 */
export function finishGame(
  g: GameState,
  cfg: GameConfig,
  init: Player[],
  base: Progress,
  played: number = Date.now() - g.t0,
): GameResult {
  const now = Date.now();
  const pl: ResultPlayer[] = g.ps.map((p) => ({
    ...p,
    worth: p.out ? 0 : worth(g, p),
    props: Object.keys(g.own)
      .filter((k) => g.own[k] === p.id)
      .map(Number),
    ...g.st[p.id],
  }));
  const rank = [...pl].sort((a, b) => b.worth - a.worth),
    w = rank[0],
    dur = played,
    counted = isCounted(g),
    tie = rank.length > 1 && rank[1].worth === w.worth,
    won = !tie && w.id === 0;
  const have = LS.get<Earned>(KEY.achievements, {});
  if (counted) {
    const pr = addProg(base, g.st[0]);
    pr.games = base.games + 1;
    pr.wins = base.wins + (won ? 1 : 0);
    LS.set(KEY.progress, pr);
    ACH.forEach((a) => {
      if (!have[a.id] && a.ok(pr)) have[a.id] = now;
    });
    LS.set(KEY.achievements, have);
    const me = pl[0],
      recs = LS.get<GameRecord[]>(KEY.games, []);
    recs.unshift({
      ts: now,
      mode: cfg.mode,
      n: pl.length,
      won,
      ...(tie ? { tie } : {}),
      winner: topPlayers(rank).join(" & "),
      worth: me.worth,
      earned: Math.max(0, me.worth - cfg.cash),
      cid: me.cid,
      dur,
    });
    LS.set(KEY.games, recs.slice(0, 50));
  }
  const res: GameResult = {
    pl: rank,
    w,
    dur,
    cfg,
    init,
    turns: g.turns || 0,
    counted,
    tie,
    unlocked: ACH.filter((a) => have[a.id] >= g.t0).map((a) => a.id),
    ts: now,
  };
  LS.set(KEY.last, res);
  LS.del(KEY.save);
  return res;
}

/** Names of everyone sharing the highest net worth in a ranked list. */
export const topPlayers = (rank: ResultPlayer[]): string[] =>
  rank.filter((p) => p.worth === rank[0].worth).map((p) => p.n);

/** Leaderboard row: games, wins, Piso earned. */
export type LbRow = { n: string; c: string; g: number; w: number; p: number; you?: boolean };

/** Rows for a period (0 all time, 1 last 30 days, 2 last 7 days): the sample players plus you. */
export function lbRows(f: number, prof: Profile): LbRow[] {
  const mine = LS.get<GameRecord[]>(KEY.games, []),
    cut = [0, 30, 7][f] * 864e5;
  const m = mine.filter((x) => !f || Date.now() - x.ts < cut);
  const rows: LbRow[] = LB.map((r) => ({ n: r.n, c: r.c, g: r.g[f], w: r.w[f], p: r.p[f] }));
  rows.push({
    n: prof.name + " (you)",
    c: prof.fav,
    g: m.length,
    w: m.filter((x) => x.won).length,
    p: m.reduce((s, x) => s + x.earned, 0),
    you: true,
  });
  return rows.filter((r) => r.g > 0).sort((a, b) => b.w - a.w || b.p - a.p);
}
