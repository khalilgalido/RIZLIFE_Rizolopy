import { useEffect, useRef, useState } from "react";
import { ACH } from "../data/achievements";
import type { GameConfig, GameResult, GameState, Player, SavedGame } from "../game/types";
import { playClock } from "./playClock";
import { addProg, finishGame, isCounted, type Earned } from "./records";
import { PROG0, type Settings } from "./settings";
import { KEY, LS } from "./storage";

/** Everything around a running game: playing time, autosave, achievement and turn alerts, and the final tally. */
export function useExtras(
  g: GameState,
  cfg: GameConfig,
  init: Player[],
  onEnd: (r: GameResult) => void,
  set: Settings,
  toast: (t: string) => void,
  played = 0,
): void {
  const done = useRef(false),
    base = useRef(LS.get(KEY.progress, PROG0)),
    prev = useRef(g.turn),
    [clock] = useState(() => playClock(played));
  useEffect(() => {
    // During a move the save already holds its result (see pages/Game.tsx).
    if (!g.over && g.phase !== "busy") LS.set(KEY.save, { g, cfg, init, played: clock.read() });
  }, [g, cfg, init, clock]);
  // The clock stops while the page is hidden, and the time is written down when the player leaves.
  useEffect(() => {
    const note = () => {
      const s = LS.get<SavedGame | null>(KEY.save, null);
      if (s && !done.current) LS.set(KEY.save, { ...s, played: clock.read() });
    };
    const seen = () => {
      if (document.hidden) {
        clock.pause();
        note();
      } else clock.resume();
    };
    clock.resume();
    seen();
    document.addEventListener("visibilitychange", seen);
    window.addEventListener("pagehide", note);
    return () => {
      clock.pause();
      note();
      document.removeEventListener("visibilitychange", seen);
      window.removeEventListener("pagehide", note);
    };
  }, [clock]);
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
    onEnd(finishGame(g, cfg, init, base.current, clock.read()));
  }, [g, cfg, init, onEnd, clock]);
}
