import { expect, type Page } from "@playwright/test";
import { CH } from "../src/data/characters";
import * as E from "../src/game/engine";
import { mkPlayers } from "../src/game/rules";
import type { GameConfig, GameState, SavedGame } from "../src/game/types";

/** Replaces Math.random with one that alternates between two values, which `forceDice` sets. */
export async function fixRandom(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __rand: [number, number] | null };
    const real = Math.random;
    let i = 0;
    w.__rand = null;
    Math.random = () => (w.__rand ? w.__rand[i++ % 2] : real());
  });
}

/** The next rolls show `a` and `b` (in either order). */
export const forceDice = (page: Page, a: number, b: number) =>
  page.evaluate(
    (v) => {
      (window as unknown as { __rand: [number, number] }).__rand = v;
    },
    [(a - 0.5) / 6, (b - 0.5) / 6] as [number, number],
  );

export const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
export const dialog = (page: Page) => page.getByRole("dialog");

/** Rolls `a` + `b` for the current human player and waits until something can be done again. */
export async function roll(page: Page, a: number, b: number) {
  await forceDice(page, a, b);
  await button(page, "Roll the Dice").click();
  await expect(page.locator(".hint")).not.toHaveText("Travelling…");
}

/** Finish Game, and yes to the question that follows. */
export async function finish(page: Page) {
  await button(page, "Finish Game").click();
  await button(page, "End the Game").click();
}

export const stored = <T>(page: Page, key: string): Promise<T> =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), key) as Promise<T>;

export const watchErrors = (page: Page): string[] => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
};

/** Puts values in localStorage before the page's own scripts run, once per tab. */
export async function seed(page: Page, values: Record<string, unknown>) {
  await page.addInitScript((v) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    for (const [k, x] of Object.entries(v)) localStorage.setItem(k, JSON.stringify(x));
  }, values);
}

/** A saved local game some turns in, changed by `f`. */
export function savedGame(
  f: (g: GameState) => GameState = (g) => g,
  players = 4,
  played = 60_000,
): SavedGame {
  const cfg: GameConfig = { mode: "local", cash: 1500, rounds: 20, diff: "normal" };
  const init = mkPlayers(
    CH.slice(0, players).map((c) => ({ cid: c.id })),
    cfg,
  );
  const g = E.newGame(init, Date.now() - 60_000);
  return { g: f({ ...g, turns: players * 2 }), cfg, init, played };
}
