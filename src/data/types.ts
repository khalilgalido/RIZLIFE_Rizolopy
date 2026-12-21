/** A playable character. `real` separates historical figures from Rizal's fictional ones. */
export type Ch = { id: string; n: string; e: string; c: string; real: boolean; d: string };

/** A board space: "p" property, "n" NOLI card, "f" FILI card, "c" corner. `pr` is the price. */
export type Sq = { t: "p" | "n" | "f" | "c"; n: string; g?: string; pr?: number; d?: string; ic?: string };

/** Colour group: [name, colour, price of its first property]. */
export type Group = [string, string, number];

/** NOLI/FILI card: text, amount added to the player's cash, and a fact. */
export type Card = { t: string; a: number; f: string };

/** Quiz question: text, options, index of the right option, explanation. */
export type Quiz = { q: string; o: string[]; a: number; x: string };

export type CharDossier = {
  cls: string;
  bio: string;
  rizal: string;
  ctx: string;
  fact: string;
  note: string;
};

/** [name, kind, note], where kind is 0 real place, 1 fictional place, 2 real place with a fictional scene. */
export type ArchPlace = [string, 0 | 1 | 2, string];
export type ArchChapter = {
  id: string;
  t: string;
  g: string;
  ov: string;
  ev: [string, string][];
  pl: ArchPlace[];
  ft: string[];
};

/** [year, label, index of the archive chapter it opens]. */
export type TimelineEntry = [number, string, number];

/** Sample leaderboard row. Each triple is [all time, this month, this week]. */
export type LbSample = {
  n: string;
  c: string;
  g: [number, number, number];
  w: [number, number, number];
  p: [number, number, number];
};

/** Lifetime progress of the record holder (player 1, or "you"). cal/euro/mag are 0 or 1. */
export type Progress = {
  games: number;
  wins: number;
  noli: number;
  fili: number;
  quiz: number;
  cal: number;
  euro: number;
  mag: number;
};
export type Achievement = { id: string; n: string; d: string; k: string; ok: (p: Progress) => boolean };
