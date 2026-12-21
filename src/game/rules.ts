import { CH } from "../data/characters";
import { SQ } from "../data/board";
import type { Ch, Sq } from "../data/types";
import type { Rng } from "./rng";
import type { GameConfig, GameState, Player, PlayerSpec } from "./types";

export const BOARD_SIZE = 32;
export const START_BONUS = 200;
export const QUIZ_PRIZE = 50;
export const QUIZ_CORNER = 24;
/** How often a computer player answers the Quiz Corner correctly. */
export const AI_QUIZ_CHANCE = { easy: 0.35, normal: 0.5, hard: 0.75 };

/** Grid cell [row, column] of a space on the 9x9 board: START bottom right, then clockwise. */
export const pos = (i: number): [number, number] =>
  i <= 8 ? [9, 9 - i] : i <= 16 ? [9 - (i - 8), 1] : i <= 24 ? [1, 1 + (i - 16)] : [1 + (i - 24), 9];

export const tileIx = (n: string): number => SQ.findIndex((s) => s.n === n);

export const chOf = (p: { cid?: string; n?: string }): Ch =>
  CH.find((x) => x.id === p.cid) || CH.find((x) => x.n === p.n) || CH[0];

/** Rent before any colour-group bonus: about a tenth of the price, to the nearest 5. */
export const rentOf = (i: number): number => Math.round(SQ[i].pr! / 50) * 5;

/** Whether player `id` owns every property in the colour group of space `i`. */
export const ownsGroup = (own: GameState["own"], i: number, id: number): boolean =>
  SQ.every((s, j) => s.g !== SQ[i].g || own[j] === id);

export const rentDue = (own: GameState["own"], i: number, owner: number): number =>
  rentOf(i) * (ownsGroup(own, i, owner) ? 2 : 1);

/** Cash plus the purchase price of every property owned. */
export const worth = (g: Pick<GameState, "own">, p: Player): number =>
  p.cash +
  Object.keys(g.own)
    .filter((k) => g.own[k] === p.id)
    .reduce((s, k) => s + SQ[+k].pr!, 0);

export const mkPlayers = (spec: PlayerSpec[], cfg: Pick<GameConfig, "cash">): Player[] =>
  spec.map((s, i) => {
    const c = CH.find((x) => x.id === s.cid) || CH[0];
    return {
      id: i,
      n: s.name || c.n,
      cid: c.id,
      e: c.e,
      c: c.c,
      cash: cfg.cash,
      pos: 0,
      ai: !!s.ai,
      out: false,
      diff: s.diff || "normal",
      you: !!s.you,
    };
  });

/** Whether computer player `p` buys the unowned property `s` it landed on. */
export const aiBuy = (p: Player, s: Sq, g: Pick<GameState, "own">, rng: Rng): boolean => {
  const d = p.diff || "normal",
    pr = s.pr!,
    tot = SQ.filter((q) => q.g === s.g).length,
    mine = SQ.filter((q, j) => q.g === s.g && g.own[j] === p.id).length;
  if (d === "easy") return p.cash > pr + 50 && rng() < 0.6;
  if (d === "hard") {
    const blocked = SQ.some((q, j) => q.g === s.g && g.own[j] != null && g.own[j] !== p.id);
    return p.cash > pr + (mine === tot - 1 ? 20 : mine > 0 ? 80 : blocked ? 220 : 140);
  }
  return p.cash > pr + 150;
};
