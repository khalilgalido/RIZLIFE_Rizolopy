/**
 * Runs the code inside reference/Rizalopoly.html, unchanged, as the oracle for our tests.
 *
 * The page's script is transpiled with TypeScript and evaluated with a tiny stand-in for React:
 * enough hooks to run the original Game function, whose element tree we search for buttons to press.
 */
import { readFileSync } from "node:fs";
import ts from "typescript";
import type { Achievement, Card, Ch, Group, Progress, Quiz, Sq } from "../data/types";
import type { Rng } from "../game/rng";
import type { GameConfig, GameResult, GameState, Player, PlayerSpec } from "../game/types";
import type { LbRow } from "../state/records";
import type { Profile, Settings } from "../state/settings";

type El = { type: unknown; props: Record<string, unknown>; children: unknown[] };
type Effect = { deps: unknown[]; run: () => void | (() => void); clean?: void | (() => void); due: boolean };

export type ReferenceApi = {
  CH: Ch[];
  GR: Record<string, Group>;
  SQ: Sq[];
  NOLI: Card[];
  FILI: Card[];
  QZ: Quiz[];
  CHD: unknown;
  ARCH: unknown;
  TL: unknown;
  LB: unknown;
  ACH: Achievement[];
  G: unknown;
  GL: unknown;
  SET0: Settings;
  pos: (i: number) => [number, number];
  worth: (g: GameState, p: Player) => number;
  rentOf: (i: number) => number;
  mkPlayers: (s: PlayerSpec[], cfg: { cash: number }) => Player[];
  aiBuy: (p: Player, s: Sq, i: number, g: Pick<GameState, "own">) => boolean;
  addProg: (b: Progress, s: GameState["st"][string]) => Progress;
  finishGame: (g: GameState, cfg: GameConfig, init: Player[], base: Progress) => GameResult;
  lbRows: (f: number, prof: Profile) => LbRow[];
  Game: (props: Record<string, unknown>) => El;
};
const NAMES =
  "CH,GR,SQ,NOLI,FILI,QZ,CHD,ARCH,TL,LB,ACH,G,GL,SET0,pos,worth,rentOf,mkPlayers,aiBuy,addProg,finishGame,lbRows,Game";

/** A deliberate rule change, written as an edit to the original source. It must still match it. */
export type Deviation = { why: string; from: string; to: string };

const compile = (deviations: Deviation[]): string => {
  const html = readFileSync("reference/Rizalopoly.html", "utf8");
  let src = html.match(/<script type="text\/plain" id="src">([\s\S]*?)<\/script>/)![1];
  src = src.replace(/^ReactDOM\.createRoot.*$/m, "");
  for (const d of deviations) {
    if (!src.includes(d.from)) throw new Error("Deviation no longer matches the reference: " + d.why);
    src = src.replace(d.from, () => d.to);
  }
  return ts.transpileModule(src + `\nreturn {${NAMES}};`, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React },
    fileName: "reference.tsx",
  }).outputText;
};
const compiled = new Map<Deviation[], string>();

const NONE: Deviation[] = [];
export function loadReference(rng: Rng, deviations: Deviation[] = NONE) {
  if (!compiled.has(deviations)) compiled.set(deviations, compile(deviations));

  // ----- the React stand-in -----
  let cells: unknown[] = [],
    at = 0,
    queued = false,
    render = () => {};
  const cell = <T>(init: () => T): [T, number] => {
    const i = at++;
    if (!(i in cells)) cells[i] = init();
    return [cells[i] as T, i];
  };
  const effects = () => cells.filter((c): c is Effect => !!c && typeof c === "object" && "due" in c);
  const React = {
    useState(init: unknown) {
      const [v, i] = cell(() => (typeof init === "function" ? init() : init));
      const set = (x: unknown) => {
        cells[i] = typeof x === "function" ? x(cells[i]) : x;
        if (queued) return;
        queued = true;
        queueMicrotask(() => {
          queued = false;
          render();
        });
      };
      return [v, set];
    },
    useRef: (v: unknown) => cell(() => ({ current: v }))[0],
    useEffect(run: Effect["run"], deps: unknown[]) {
      const [e] = cell<Effect>(() => ({ deps: [], run, due: true }));
      e.due = e.due || deps.some((d, i) => !Object.is(d, e.deps[i]));
      e.deps = deps;
      e.run = run;
    },
    createElement: (type: unknown, props: Record<string, unknown> | null, ...children: unknown[]): El => ({
      type,
      props: props || {},
      children,
    }),
    Fragment: "fragment",
  };
  const FakeMath = Object.create(Math, { random: { value: rng } });
  const api = new Function("React", "Math", "window", compiled.get(deviations)!)(
    React,
    FakeMath,
    {},
  ) as ReferenceApi;

  /** Mounts the original Game component. */
  const play = (props: {
    init: Player[];
    cfg: GameConfig;
    set: Settings;
    onEnd: (r: GameResult) => void;
  }) => {
    cells = [];
    let tree: El,
      dead = false;
    render = () => {
      if (dead) return;
      at = 0;
      tree = api.Game({ ...props, go: () => {} });
      for (const e of effects().filter((x) => x.due)) {
        e.due = false;
        if (e.clean) e.clean();
        e.clean = e.run();
      }
    };
    render();
    const text = (x: unknown): string =>
      Array.isArray(x)
        ? x.map(text).join("")
        : typeof x === "string" || typeof x === "number"
          ? String(x)
          : x && typeof x === "object"
            ? text((x as El).children)
            : "";
    const find = (x: unknown, label: string): El | undefined => {
      if (Array.isArray(x)) {
        for (const y of x) {
          const hit = find(y, label);
          if (hit) return hit;
        }
        return;
      }
      if (!x || typeof x !== "object") return;
      const e = x as El;
      if (e.type === "button" && !e.props.disabled && text(e).includes(label)) return e;
      return find(e.children, label);
    };
    return {
      /** The first useState cell is the game state. */
      state: () => cells[0] as GameState,
      can: (label: string) => !!find(tree, label),
      press: (label: string) => {
        const b = find(tree, label);
        if (!b) throw new Error("No enabled button: " + label);
        return (b.props.onClick as () => unknown)();
      },
      stop: () => {
        dead = true;
        effects().forEach((e) => e.clean?.());
      },
    };
  };
  return { ...api, play };
}

/** Small seeded generator (mulberry32). */
export const seeded =
  (a: number): Rng =>
  () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

/** An in-memory localStorage for tests that run outside a browser. Keys are enumerable, as in a browser. */
export const memoryStorage = (): Storage => {
  const data: Record<string, string> = {};
  const methods: Record<string, unknown> = {
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => void (data[k] = String(v)),
    removeItem: (k: string) => void delete data[k],
    clear: () => Object.keys(data).forEach((k) => delete data[k]),
  };
  return new Proxy(data, { get: (t, k: string) => methods[k] ?? t[k] }) as unknown as Storage;
};
