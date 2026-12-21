import { expect, it } from "vitest";
import { playClock } from "./playClock";

it("counts time only while running, on top of the time already played", () => {
  let t = 1000;
  const c = playClock(60_000, () => t);
  t += 5_000;
  expect(c.read()).toBe(65_000);
  c.pause();
  t += 3_600_000; // an hour away from the game
  c.pause();
  expect(c.read()).toBe(65_000);
  c.resume();
  c.resume();
  t += 2_000;
  expect(c.read()).toBe(67_000);
  t -= 90_000; // the computer's clock was set back
  expect(c.read()).toBe(65_000);
});
