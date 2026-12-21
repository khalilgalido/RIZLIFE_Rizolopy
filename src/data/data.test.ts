import { describe, expect, it } from "vitest";
import { G, GL } from "../art/glyphs";
import { pos, rentOf } from "../game/rules";
import { SET0 } from "../state/settings";
import { CONTENT } from "../test/deviations";
import { loadReference } from "../test/reference";
import { ACH } from "./achievements";
import { ARCH, TL } from "./archive";
import { GR, SQ } from "./board";
import { FILI, NOLI } from "./cards";
import { CH, CHD } from "./characters";
import { LB } from "./leaderboard";
import { QZ } from "./quiz";

const ref = loadReference(Math.random, CONTENT);

describe("data ported from the HTML version (with the edits listed in test/deviations.ts)", () => {
  const ours = { CH, GR, SQ, NOLI, FILI, QZ, CHD, ARCH, TL, LB, G, GL, SET0 };
  for (const [name, value] of Object.entries(ours))
    it(`${name} matches the original`, () => expect(value).toEqual(ref[name as keyof typeof ours]));

  it("ACH matches the original, conditions included", () => {
    const strip = (l: typeof ACH) => l.map(({ id, n, d, k }) => ({ id, n, d, k }));
    expect(strip(ACH)).toEqual(strip(ref.ACH));
    for (const v of [0, 1, 4, 5, 9, 10]) {
      const p = { games: v, wins: v, noli: v, fili: v, quiz: v, cal: v, euro: v, mag: v };
      expect(ACH.map((a) => a.ok(p))).toEqual(ref.ACH.map((a) => a.ok(p)));
    }
  });
});

it("no page shows the emoji fields: they stay only so data and saves keep their shape", () => {
  const code = import.meta.glob<string>("../{art,components,pages,state}/**/*.{ts,tsx}", {
    query: "?raw",
    import: "default",
    eager: true,
  });
  expect(Object.keys(code).length).toBeGreaterThan(30);
  const emoji = [...SQ.map((s) => s.ic!), ...CH.map((c) => c.e)];
  for (const [file, text] of Object.entries(code)) {
    expect(text, file).not.toMatch(/\.ic\b|\b(s|sq|c|ch|p|cur|me)\.e\b/);
    expect(
      emoji.filter((x) => text.includes(x)),
      file,
    ).toEqual([]);
  }
});

describe("board", () => {
  it("has 32 spaces: 22 properties, 3 NOLI, 3 FILI and 4 corners", () => {
    const count = (t: string) => SQ.filter((s) => s.t === t).length;
    expect([SQ.length, count("p"), count("n"), count("f"), count("c")]).toEqual([32, 22, 3, 3, 4]);
  });
  it("lays the spaces out clockwise, each in its own cell", () => {
    expect(SQ.map((_, i) => pos(i))).toEqual(SQ.map((_, i) => ref.pos(i)));
    expect([pos(0), pos(8), pos(16), pos(24)]).toEqual([
      [9, 9],
      [9, 1],
      [1, 1],
      [1, 9],
    ]);
    expect(new Set(SQ.map((_, i) => String(pos(i)))).size).toBe(32);
  });
  it("has a glyph for every space", () => {
    for (const s of SQ) expect(G[GL[s.n]], s.n).toBeTruthy();
  });
  it("charges the original base rents", () => {
    const props = SQ.flatMap((s, i) => (s.t === "p" ? [i] : []));
    expect(props.map(rentOf)).toEqual(props.map(ref.rentOf));
  });
  it("gives every quiz question a valid answer", () => {
    for (const q of QZ) expect(q.o[q.a], q.q).toBeTruthy();
  });
  it("has eleven different questions, each with four different options", () => {
    expect(new Set(QZ.map((q) => q.q)).size).toBe(11);
    for (const q of QZ) expect(new Set(q.o).size, q.q).toBe(4);
  });
});
