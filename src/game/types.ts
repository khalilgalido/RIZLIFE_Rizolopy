import type { Card, Quiz } from "../data/types";

export type Difficulty = "easy" | "normal" | "hard";
export type Mode = "local" | "cpu" | "online";

/** Options chosen on the Play page. `rounds: 0` means open-ended. */
export type GameConfig = { mode: Mode; cash: number; rounds: number; diff: Difficulty };

export type Player = {
  id: number;
  n: string;
  cid: string;
  e: string;
  c: string;
  cash: number;
  pos: number;
  ai: boolean;
  /** Bankrupt. */
  out: boolean;
  diff: Difficulty;
  /** The human in a game against computer players. */
  you: boolean;
};

export type PlayerSpec = { cid: string; name?: string; ai?: boolean; diff?: Difficulty; you?: boolean };

/** Per-player statistics for one game. `vis` lists the spaces landed on; cal/mag are 0 or 1. */
export type PlayerStats = {
  rent: number;
  quiz: number;
  noli: number;
  fili: number;
  vis: number[];
  cal: number;
  mag: number;
};

/** "act" means a dialog is waiting for the player. */
export type Phase = "roll" | "busy" | "act" | "end";

export type BuyModal = { k: "buy"; i: number };
/** `paid` is set only when the visitor could not pay the whole rent `r`. */
export type RentModal = { k: "rent"; i: number; o: number; r: number; me: number; paid?: number };
export type CardModal = { k: "card"; t: "n" | "f"; c: Card };
export type QuizModal = { k: "quiz"; q: Quiz; sel: number | null; back: Phase };
export type GameModal = BuyModal | RentModal | CardModal | QuizModal;

export type GameState = {
  ps: Player[];
  /** Space index -> id of the player who owns it. */
  own: Record<string, number>;
  turn: number;
  /** Journal lines, newest first. */
  log: string[];
  dice: [number, number];
  phase: Phase;
  modal: GameModal | null;
  over: boolean;
  /** The manual quiz button was used this turn. */
  quizzed: boolean;
  /** Turns finished so far, over all players. */
  turns: number;
  /** When the game started (epoch ms). */
  t0: number;
  st: Record<string, PlayerStats>;
};

/** `played` is the active playing time in ms. Saves from the HTML version do not have it. */
export type SavedGame = { g: GameState; cfg: GameConfig; init: Player[]; played?: number };

export type ResultPlayer = Player & PlayerStats & { worth: number; props: number[] };
export type GameResult = {
  /** Ranked, richest first. */
  pl: ResultPlayer[];
  w: ResultPlayer;
  dur: number;
  cfg: GameConfig;
  init: Player[];
  turns: number;
  /** False when the game was too short to count for records. Missing in results from the HTML version. */
  counted?: boolean;
  /** Two or more players share the highest net worth. */
  tie?: boolean;
  unlocked: string[];
  ts: number;
};

/** One line of the player's game history (rz_games). */
export type GameRecord = {
  ts: number;
  mode: Mode;
  n: number;
  won: boolean;
  tie?: boolean;
  winner: string;
  worth: number;
  earned: number;
  cid: string;
  dur: number;
};
