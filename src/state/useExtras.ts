import { useEffect, useRef } from "react";
import { ACH } from "../data/achievements";
import type { GameConfig, GameResult, GameState, Player } from "../game/types";
import { addProg, finishGame, isCounted, type Earned } from "./records";
import { PROG0, type Settings } from "./settings";
import { KEY, LS } from "./storage";

/** Everything around a running game: autosave, achievement and turn alerts, and the final tally. */
export function useExtras(
  g: GameState,
  cfg: GameConfig,
  init: Player[],
  onEnd: (r: GameResult) => void,
  set: Settings,
  toast: (t: string) => void,
): void {
  const done = useRef(false),
    base = useRef(LS.get(KEY.progress, PROG0)),
    prev = useRef(g.turn);
  useEffect(() => {
    // During a move the save already holds its result (see pages/Game.tsx).
    if (!g.over && g.phase !== "busy") LS.set(KEY.save, { g, cfg, init });
  }, [g, cfg, init]);
  useEffect(() => {
    if (!isCounted(g)) return;
    const pr = addProg(base.current, g.st[0]),
      have = LS.get<Earned>(KEY.achievements, {}),
      fresh = ACH.filter((a) => !have[a.id] && a.ok(pr));
    if (!fresh.length) return;
    fresh.forEach((a) => {
      have[a.id] = Date.now();
      if (set.nAch) toast("Achievement unlocked: " + a.n);
    });
    LS.set(KEY.achievements, have);
  }, [g, set.nAch, toast]);
  useEffect(() => {
    if (set.nTurn && g.turn !== prev.current && !g.over) toast("It is now " + g.ps[g.turn].n + "’s turn");
    prev.current = g.turn;
  }, [g, set.nTurn, toast]);
  useEffect(() => {
    if (!g.over || done.current) return;
    done.current = true;
    onEnd(finishGame(g, cfg, init, base.current));
  }, [g, cfg, init, onEnd]);
}
