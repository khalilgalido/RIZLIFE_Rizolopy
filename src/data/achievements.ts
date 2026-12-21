import type { Achievement } from "./types";

export const ACH: Achievement[] = [
  { id: "first", n: "First Steps", d: "Complete your first game.", k: "flag", ok: (p) => p.games >= 1 },
  { id: "calamba", n: "Anak ng Calamba", d: "Purchase Calamba.", k: "house", ok: (p) => !!p.cal },
  {
    id: "euro",
    n: "European Wanderer",
    d: "Visit all European properties in one game.",
    k: "ship",
    ok: (p) => !!p.euro,
  },
  { id: "noli", n: "Noli Reader", d: "Draw five NOLI cards.", k: "rose", ok: (p) => p.noli >= 5 },
  { id: "fili", n: "Fili Scholar", d: "Draw five FILI cards.", k: "lamp", ok: (p) => p.fili >= 5 },
  {
    id: "hist",
    n: "Historian",
    d: "Answer ten quiz questions correctly.",
    k: "columns",
    ok: (p) => p.quiz >= 10,
  },
  {
    id: "mag",
    n: "Property Magnate",
    d: "Own an entire property color group.",
    k: "gem",
    ok: (p) => !!p.mag,
  },
  { id: "champ", n: "Rizalopoly Champion", d: "Win your first game.", k: "obelisk", ok: (p) => p.wins >= 1 },
];
