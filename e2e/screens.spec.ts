import { expect, test, type Page } from "@playwright/test";
import { FILI, NOLI } from "../src/data/cards";
import { QZ } from "../src/data/quiz";
import * as E from "../src/game/engine";
import { PROG0 } from "../src/state/settings";
import type { GameModal, GameState } from "../src/game/types";
import { button, dialog, fixRandom, savedGame, seed, watchErrors } from "./helpers";

/**
 * Takes a screenshot of every page and dialog at four sizes (saved in screenshots/, to be looked at)
 * and fails if anything sticks out of the page, a dialog or a button.
 */
const SIZES = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "390x844", width: 390, height: 844, touch: true },
];

/** Mid-game: owners on the board, a bankrupt player, a journal with every kind of line. */
const busyGame =
  (modal: GameModal | null) =>
  (g: GameState): GameState => ({
    ...g,
    modal,
    phase: modal ? "act" : "end",
    dice: [4, 5],
    own: { 1: 1, 3: 1, 9: 0, 10: 0, 12: 0, 13: 1, 14: 2, 17: 2, 26: 1, 31: 0 },
    ps: g.ps.map((p, i) => ({ ...p, pos: [9, 9, 20, 6][i], cash: [1240, 905, 1610, -35][i], out: i === 3 })),
    st: { ...g.st, 0: { ...g.st[0], vis: [9, 10, 12], mag: 1 } },
    log: [
      "José Rizal purchased Madrid for 140 Piso.",
      "José Rizal rolled 9.",
      "Leonor Rivera went bankrupt!",
      "Leonor Rivera drew a FILI card (-100 Piso).",
      "Paciano paid 30 Piso in rent to José Rizal for Madrid.",
      "Josephine Bracken answered correctly and earned 50 Piso!",
      "The game begins. Travel through history!",
    ],
  });
const longest = [...QZ].sort((a, b) => (b.q + b.o + b.x).length - (a.q + a.o + a.x).length)[0];
const card = (deck: typeof NOLI) => [...deck].sort((a, b) => (b.t + b.f).length - (a.t + a.f).length)[0];

async function check(page: Page, what: string) {
  await page.evaluate(() => document.fonts.ready);
  const bad = await page.evaluate(() => {
    const out: string[] = [],
      W = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > W)
      out.push(`page is ${document.documentElement.scrollWidth} wide, window ${W}`);
    const name = (e: Element) =>
      `${e.tagName.toLowerCase()}.${e.className} "${(e.textContent ?? "").trim().slice(0, 30)}"`;
    for (const e of document.querySelectorAll<HTMLElement>(
      "button, .mod, .panel, .cardf .in, .plaque, .seat, .sn, h1, h2, h3",
    )) {
      const r = e.getBoundingClientRect();
      if (!r.width || e.closest(".tscroll, .tlw")) continue;
      if (r.left < -1 || r.right > W + 1) out.push("off screen: " + name(e));
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== "inline")
        out.push("too wide inside: " + name(e));
      if (
        e.matches(".in, button") &&
        e.scrollHeight > e.clientHeight + 3 &&
        !e.matches(".cell, .frame, .sw, .chip, .av")
      )
        out.push("too tall inside: " + name(e));
    }
    const mod = document.querySelector(".mod")?.getBoundingClientRect();
    if (mod && mod.top < 0) out.push("dialog starts above the window, where it cannot be scrolled to");
    return out;
  });
  expect.soft(bad, what).toEqual([]);
}

for (const size of SIZES)
  test.describe(size.name, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: !!size.touch,
      isMobile: !!size.touch,
    });
    const shot = async (page: Page, name: string, full = true) => {
      await check(page, name);
      await page.screenshot({
        path: `screenshots/${size.name}/${name}.png`,
        fullPage: full,
        animations: "disabled",
      });
    };
    let errors: string[] = [];
    test.beforeEach(async ({ page }) => {
      errors = watchErrors(page);
      await fixRandom(page);
    });
    test.afterEach(() => expect(errors).toEqual([]));

    test("pages", async ({ page }) => {
      await seed(page, { rz_save: savedGame(busyGame(null)) });
      for (const p of ["home", "rules", "people", "archive", "honors", "profile", "prefs"]) {
        await page.goto("/#" + p);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await shot(page, p);
      }
    });

    test("play and character pages", async ({ page }) => {
      await page.goto("/#play");
      await shot(page, "play");
      await page.getByText("Local Multiplayer").click();
      await button(page, "6").click();
      await shot(page, "play-local");
      await page.getByText("Play Against Computer").click();
      await shot(page, "play-computer");
      await page.getByText("Online Multiplayer").click();
      await button(page, "6").click();
      await page.waitForTimeout(1500);
      await shot(page, "play-online");
      // the identity label is not covered by the enlarged card, and the seat captions can be read
      const [label, idCard, caption] = await page.evaluate(() => [
        document.querySelector(".prev .lab")!.getBoundingClientRect().bottom,
        document.querySelector(".prev .pcard")!.getBoundingClientRect().top,
        parseFloat(getComputedStyle(document.querySelector(".seat")!).fontSize),
      ]);
      expect(idCard).toBeGreaterThan(label);
      expect(caption).toBeGreaterThanOrEqual(13);
      await page.goto("/#people");
      await page.getByText("Josephine Bracken").first().click();
      await shot(page, "people-dossier");
    });

    test("page dialogs", async ({ page }) => {
      await page.goto("/#prefs");
      await button(page, "Reset all local game data").click();
      await shot(page, "dialog-reset", false);
      await page.goto("/#home");
      await button(page, "About the Game").click();
      await shot(page, "dialog-about", false);
    });

    test("game, deed and quick reference", async ({ page }) => {
      await seed(page, { rz_save: savedGame(busyGame(null)) });
      await page.goto("/#game");
      await expect(page.locator(".board")).toBeVisible();
      await shot(page, "game");
      await page.locator(".cell").nth(31).click();
      await shot(page, "dialog-deed", false);
      await page.keyboard.press("Escape");
      await button(page, "Finish Game").click();
      await shot(page, "dialog-finish", false);
      await button(page, "Keep Playing").click();
      await button(page, "Quick Reference").click();
      await shot(page, "dialog-reference", false);
    });

    const modals: Record<string, GameModal> = {
      buy: { k: "buy", i: 11 + 8 },
      rent: { k: "rent", i: 13, o: 1, r: 20, me: 0 },
      noli: { k: "card", t: "n", c: card(NOLI) },
      fili: { k: "card", t: "f", c: card(FILI) },
      quiz: { k: "quiz", q: longest, sel: null, back: "end" },
      "quiz-right": { k: "quiz", q: longest, sel: longest.a, back: "end" },
      "quiz-wrong": { k: "quiz", q: longest, sel: (longest.a + 1) % 4, back: "end" },
    };
    for (const [name, m] of Object.entries(modals))
      test("dialog: " + name, async ({ page }) => {
        await seed(page, { rz_save: savedGame(busyGame(m)) });
        await page.goto("/#game");
        await expect(dialog(page)).toBeVisible();
        await page.waitForTimeout(1300); // the card's flip and stamp
        await shot(page, "dialog-" + name, false);
      });

    test("tallying and results", async ({ page }) => {
      const s = savedGame(busyGame(null));
      s.g = E.finishNow(s.g);
      await seed(page, { rz_save: s, rz_prog: PROG0 });
      await page.goto("/#game");
      await expect(page.locator(".tallybox")).toBeVisible();
      await shot(page, "tallying", false);
      await expect(page.locator(".award")).toBeVisible();
      await button(page, "View Game Statistics").click();
      await shot(page, "results");
    });
  });
