import { expect, test } from "@playwright/test";
import type { GameRecord } from "../src/game/types";
import {
  button,
  dialog,
  finish,
  fixRandom,
  forceDice,
  roll,
  savedGame,
  seed,
  stored,
  watchErrors,
} from "./helpers";

let errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors = watchErrors(page);
  await fixRandom(page);
});
test.afterEach(() => expect(errors, "errors in the browser console").toEqual([]));

test("all eight navigation links open their page", async ({ page }) => {
  await page.goto("/");
  const pages: [string, string, string][] = [
    ["Play", "play", "Choose Your Game"],
    ["How to Play", "rules", "The Rulebook"],
    ["Characters", "people", "Dramatis Personae"],
    ["Historical Archive", "archive", "The Historical Archive"],
    ["Leaderboard", "honors", "Hall of Honors"],
    ["My Profile", "profile", "Player Record"],
    ["Settings", "prefs", "Settings"],
    ["Home", "home", "RIZOLOPY"],
  ];
  for (const [link, hash, title] of pages) {
    await page.getByRole("navigation").getByRole("button", { name: link, exact: true }).click();
    await expect(page).toHaveURL(new RegExp("#" + hash + "$"));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page).toHaveTitle("Rizolopy");
    expect(await page.locator("body").innerText(), "the project's former name").not.toMatch(/rizalopoly/i);
  }
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Settings");
});

test("local game: three named players", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "3").click();
  await page.getByLabel("Name of player 1").fill("Ana");
  await page.getByLabel("Character of player 2").selectOption("elias");
  await button(page, "₱2,000").click();
  await button(page, "Start Game").click();
  await expect(page.locator(".pl")).toHaveCount(3);
  await expect(page.locator(".pl").first()).toContainText("Ana");
  await expect(page.locator(".pl").first()).toContainText("₱ 2,000.00");
});

for (const level of ["Easy", "Hard"])
  test(`against ${level.toLowerCase()} computers: they take their turns by themselves`, async ({ page }) => {
    await page.goto("/#play");
    await page.getByText("Play Against Computer").click();
    await button(page, "1").click();
    await button(page, level).click();
    await button(page, "Start Game").click();
    await expect(page.locator(".pl")).toHaveCount(2);
    await roll(page, 4, 4); // Dapitan Exile: nothing happens
    await button(page, "End Turn").click();
    await expect(button(page, "Roll the Dice")).toBeDisabled();
    await expect(page.locator(".hint")).toContainText("is taking a turn");
    await expect(button(page, "Roll the Dice")).toBeEnabled({ timeout: 15_000 });
    const save = await stored<{ g: { turns: number }; cfg: { diff: string } }>(page, "rz_save");
    expect(save.g.turns).toBe(2);
    expect(save.cfg.diff).toBe(level.toLowerCase());
  });

test("online lobby is labelled as simulated and fills up", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Online Multiplayer").click();
  await expect(page.getByText("Simulated lobby.")).toBeVisible();
  await button(page, "3").click();
  await expect(page.getByText("All seats filled.")).toBeVisible({ timeout: 10_000 });
  await button(page, "Ready").click();
  await button(page, "Start Game").click();
  await expect(page.locator(".pl")).toHaveCount(3);
});

test("a turn: buy a property, then collect rent on it", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await expect(page.locator(".dsum")).toHaveCount(0);
  await roll(page, 4, 5); // Madrid
  await expect(page.locator(".dsum")).toHaveText("9");
  await expect(dialog(page)).toContainText("₱ 1,500.00 → ₱ 1,360.00");
  await button(page, "Buy Property").click();
  await expect(page.locator(".cell.owned")).toHaveCount(1);
  await expect(page.locator(".pl").first()).toContainText("₱ 1,360.00");
  await button(page, "End Turn").click();
  await roll(page, 4, 5);
  await expect(dialog(page)).toContainText("Notice of Rent Due");
  await expect(page.locator(".bigamt")).toHaveText("−₱15");
  await button(page, "Acknowledged").click();
  await expect(page.locator(".pl").nth(0)).toContainText("₱ 1,375.00");
  await expect(page.locator(".pl").nth(1)).toContainText("₱ 1,485.00");
  await expect(page.locator(".journal .new")).toHaveClass(/j-rent/);
});

test("NOLI pays, FILI costs", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await roll(page, 1, 1);
  await expect(dialog(page).locator(".deck")).toHaveText("NOLI");
  await expect(page.locator(".amt")).toHaveText("+₱200");
  await button(page, "Continue").click();
  await expect(page.locator(".pl").nth(0)).toContainText("₱ 1,700.00");
  await button(page, "End Turn").click();
  await roll(page, 3, 3);
  await expect(dialog(page).locator(".deck")).toHaveText("FILI");
  await expect(page.locator(".amt")).toHaveText("−₱100");
  await button(page, "Continue").click();
  await expect(page.locator(".pl").nth(1)).toContainText("₱ 1,400.00");
});

test("quiz: once per turn, pays for a right answer, no penalty for a wrong one", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await forceDice(page, 1, 1); // first question: Where was José Rizal executed?
  await button(page, "Rizal Quiz").click();
  await dialog(page).getByRole("button", { name: "Bagumbayan" }).click();
  await expect(page.locator(".verdict")).toHaveText("Correct! +₱50");
  await button(page, "Continue").click();
  await expect(page.locator(".pl").nth(0)).toContainText("₱ 1,550.00");
  await expect(button(page, "Rizal Quiz")).toBeDisabled();
  await roll(page, 4, 4);
  await button(page, "End Turn").click();
  await forceDice(page, 1, 1);
  await button(page, "Rizal Quiz").click();
  await dialog(page).getByRole("button", { name: "Calamba" }).click();
  await expect(page.locator(".verdict")).toHaveClass(/wrong/);
  await button(page, "Continue").click();
  await expect(page.locator(".pl").nth(1)).toContainText("₱ 1,500.00");
});

test("Save & Leave, reload, Continue", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await roll(page, 4, 5);
  await button(page, "Buy Property").click();
  await button(page, "Save & Leave").click();
  await page.reload();
  await button(page, "Continue Game").click();
  await expect(page.locator(".cell.owned")).toHaveCount(1);
  await expect(page.locator(".pl").first()).toContainText("₱ 1,360.00");
  await expect(button(page, "End Turn")).toBeEnabled();
  await page.reload(); // also straight from the game's own address
  await expect(button(page, "End Turn")).toBeEnabled();
});

test("leaving in the middle of a move keeps the roll", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await forceDice(page, 4, 5);
  await button(page, "Roll the Dice").click();
  await expect(page.locator(".dsum")).toHaveText("9"); // rolled, still walking
  await button(page, "Save & Leave").click();
  await button(page, "Continue Game").click();
  await expect(dialog(page)).toContainText("Madrid");
  await expect(button(page, "Roll the Dice")).toBeDisabled();
});

test("a bankrupt player cannot earn quiz money, and the statistics say bankrupt", async ({ page }) => {
  const poor = savedGame((g) => ({ ...g, ps: g.ps.map((p, i) => (i ? p : { ...p, cash: 10 })) }));
  await seed(page, { rz_save: poor });
  await page.goto("/#game");
  await roll(page, 3, 3); // FILI: pay 100
  await button(page, "Continue").click();
  await expect(page.locator(".pl").first()).toHaveClass(/out/);
  await expect(button(page, "Rizal Quiz")).toBeDisabled();
  await button(page, "End Turn").click();
  await finish(page);
  await button(page, "View Game Statistics").click();
  await expect(page.locator(".barrow").last()).toContainText("Bankrupt · NOLI 0 · FILI 1");
});

test("finish, results, statistics, Last Results, Play Again", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await roll(page, 1, 1); // +200 for player 1
  await button(page, "Continue").click();
  await button(page, "End Turn").click();
  await roll(page, 4, 4);
  await button(page, "End Turn").click();
  await finish(page);
  await expect(page.getByText("Tallying the fortunes…")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Final Reckoning" })).toBeVisible();
  await expect(page.locator(".wname")).toHaveText("Traveller");
  await button(page, "View Game Statistics").click();
  await expect(page.locator(".barrow")).toHaveCount(2);
  await button(page, "My Profile").click();
  await expect(page.locator(".rank tbody tr")).toHaveCount(1);
  await expect(page.locator(".rank tbody tr")).toContainText("Victory");
  await button(page, "Last Results").click();
  await expect(page.locator(".wname")).toHaveText("Traveller");
  await button(page, "Play Again").click();
  await expect(page.locator(".pl").first()).toContainText("₱ 1,500.00");
  await expect(page.locator(".cell.owned")).toHaveCount(0);
});

test("the duration leaves out the time the game was closed", async ({ page }) => {
  const old = savedGame((g) => ({ ...g, t0: g.t0 - 3 * 3600_000 }), 2, 120_000); // started 3 hours ago
  await seed(page, { rz_save: old });
  await page.goto("/#game");
  await expect(button(page, "Roll the Dice")).toBeEnabled();
  await button(page, "Save & Leave").click();
  expect((await stored<{ played: number }>(page, "rz_save")).played).toBeGreaterThan(120_000);
  await button(page, "Continue Game").click();
  await finish(page);
  await expect(page.locator(".meta")).toContainText(/Duration 2m \ds/);
});

test("a game finished before everyone had a turn is not recorded", async ({ page }) => {
  await page.goto("/#play");
  await page.getByText("Local Multiplayer").click();
  await button(page, "Start Game").click();
  await button(page, "Finish Game").click(); // asks first
  await expect(dialog(page)).toContainText("will not count toward records");
  await button(page, "Keep Playing").click();
  await expect(button(page, "Roll the Dice")).toBeEnabled();
  await finish(page);
  await expect(page.getByText("does not count toward records")).toBeVisible();
  await expect(page.getByText("a tie is not recorded as a win")).toBeVisible();
  expect(await stored<GameRecord[] | null>(page, "rz_games")).toBeNull();
});

test("profile and settings survive a reload", async ({ page }) => {
  await page.goto("/#profile");
  await page.getByLabel("Display name").fill("Basilio");
  await button(page, "Save name").click();
  await page.locator('.av[title="Elias"]').click();
  await page.getByLabel("Favorite character").selectOption("clara");
  await page.goto("/#prefs");
  // two quick toggles in one go: neither may undo the other
  await page.evaluate(() => {
    for (const l of ["Sound effects", "Show property prices"])
      document.querySelector<HTMLElement>(`[role=switch][aria-label="${l}"]`)!.click();
  });
  await page.reload();
  await expect(page.getByRole("switch", { name: "Sound effects" })).not.toBeChecked();
  await expect(page.getByRole("switch", { name: "Show property prices" })).not.toBeChecked();
  await expect(page.getByRole("switch", { name: "Turn alerts" })).toBeChecked();
  await page.goto("/#profile");
  await expect(page.getByLabel("Display name")).toHaveValue("Basilio");
  await expect(page.locator(".fl").nth(1)).toContainText("Maria Clara");
  await expect(page.locator('.av[title="Elias"]')).toHaveAttribute("aria-pressed", "true");
});

test("reset asks first, and leaves the other game's data alone", async ({ page }) => {
  await seed(page, { rz_prof: { name: "Basilio", avatar: "elias", fav: "elias" }, "rizalopoly-save-v1": 1 });
  await page.goto("/#prefs");
  await button(page, "Reset all local game data").click();
  await button(page, "Cancel").click();
  expect(await stored(page, "rz_prof")).toMatchObject({ name: "Basilio" });
  await button(page, "Reset all local game data").click();
  await button(page, "Erase everything").click();
  await expect(dialog(page)).toHaveCount(0);
  expect(await stored(page, "rz_prof")).toMatchObject({ name: "Traveller" });
  expect(await stored(page, "rizalopoly-save-v1")).toBe(1);
});

test("dialogs trap the focus, close with Escape and give the focus back", async ({ page }) => {
  await seed(page, { rz_save: savedGame() });
  await page.goto("/#game");
  const calamba = page.getByRole("button", { name: /^Calamba\. Early Life, ₱60, unclaimed/ });
  await calamba.focus();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toHaveAttribute("aria-modal", "true");
  for (let k = 0; k < 3; k++) {
    await page.keyboard.press("Tab");
    expect(await dialog(page).evaluate((d) => d.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog(page)).toHaveCount(0);
  await expect(calamba).toBeFocused();
});

test("a whole turn can be played with the keyboard", async ({ page }) => {
  await seed(page, { rz_save: savedGame() });
  await page.goto("/#game");
  await expect(button(page, "Roll the Dice")).toBeFocused();
  await forceDice(page, 4, 5);
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toBeVisible();
  await page.keyboard.press("Escape"); // buying needs an answer
  await expect(dialog(page)).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(button(page, "Buy Property")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button(page, "End Turn")).toBeFocused();
});

test("the legacy version is one link away, and its old join links still reach it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Play the legacy version of Rizolopy" }).click();
  await expect(page).toHaveURL(/legacy\.html$/);
  await expect(page).toHaveTitle("Rizolopy (legacy version)");
  await expect(page.locator("#landing .logo")).toHaveText("RIZOLOPY");
  await expect(page.locator("#landingChars > *").first()).toBeVisible(); // it has started
  await page.getByText("▶ Play Now").click();
  await expect(page.locator("#modal")).toContainText("New to Rizolopy?");
  await page.getByText("Skip, set up a game").click();
  await page.getByText("Start Game").click();
  await expect(page.locator("#gameBoard canvas")).toBeVisible();
  await page.goto("/?room=ABCD");
  await expect(page).toHaveURL(/legacy\.html\?room=ABCD$/);
});
