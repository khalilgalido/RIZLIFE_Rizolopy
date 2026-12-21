import { describe, expect, it } from "vitest";
import { logKind } from "./journal";

describe("journal colours", () => {
  it.each([
    ["Elias paid 15 Piso in rent to Paciano for Madrid.", "rent"],
    ["Elias paid only 4 of 15 Piso in rent to Paciano for Madrid.", "rent"],
    ["Elias purchased Madrid for 140 Piso.", "buy"],
    ["Elias completed Europe — rent is doubled!", "buy"],
    ["Elias drew a FILI card (-50 Piso).", "card"],
    ["Elias went bankrupt!", "bankrupt"],
    ["Elias answered correctly and earned 50 Piso!", "quiz"],
    ["Elias answered the quiz incorrectly.", "quiz"],
    ["Elias missed the quiz question.", "quiz"],
    ["Elias rolled 7.", "plain"],
    ["Elias skipped Madrid.", "plain"],
  ])("%s -> %s", (line, kind) => expect(logKind(line)).toBe(kind));
});
