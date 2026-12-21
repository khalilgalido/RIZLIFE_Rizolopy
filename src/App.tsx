import { useCallback, useEffect, useRef, useState } from "react";
import { Modal } from "./components/Modal";
import { Foot } from "./components/shell";
import type { GameConfig, GameResult, GameState, Player, SavedGame } from "./game/types";
import { Archive } from "./pages/Archive";
import { Game } from "./pages/Game";
import { Honors } from "./pages/Honors";
import { Landing } from "./pages/Landing";
import { People } from "./pages/People";
import { Play, type StartGame } from "./pages/Play";
import { Prefs } from "./pages/Prefs";
import { Profile } from "./pages/Profile";
import { Results } from "./pages/Results";
import { Rules } from "./pages/Rules";
import { music, setSfx } from "./state/audio";
import { routeFromHash, type Go, type Route, type RouteArg } from "./state/routes";
import { PROF0, SET0, type Profile as Prof, type Settings } from "./state/settings";
import { clearAll, KEY, LS } from "./state/storage";

type Session = { init: Player[]; cfg: GameConfig; resume?: GameState; played?: number; k: string };

const loadSave = (): Session | null => {
  const s = LS.get<SavedGame | null>(KEY.save, null);
  return s && { init: s.init, cfg: s.cfg, resume: s.g, played: s.played, k: "resume" + Date.now() };
};

export function App() {
  const [sc, setSc] = useState<Route>(() => routeFromHash(location.hash)),
    [arg, setArg] = useState<RouteArg>(null),
    [about, setAbout] = useState(false),
    [set, setSet] = useState<Settings>(() => ({ ...SET0, ...LS.get(KEY.settings, {}) })),
    [prof, setProf] = useState<Prof>(() => ({ ...PROF0, ...LS.get(KEY.profile, {}) })),
    [gm, setGm] = useState<Session | null>(() => (sc === "game" ? loadSave() : null)),
    [res, setRes] = useState<GameResult | null>(() => LS.get<GameResult | null>(KEY.last, null)),
    /** Counts page visits, so opening Characters or the Archive again starts them afresh. */
    [visit, setVisit] = useState(0),
    shown = useRef(sc);

  useEffect(() => {
    LS.set(KEY.settings, set);
    document.body.className = [
      !set.anim && "noanim",
      set.reduce && "reduce",
      !set.iPrice && "hp",
      !set.iFlag && "hf",
      !set.iName && "hn",
    ]
      .filter(Boolean)
      .join(" ");
    setSfx(set.sfx);
    music(set.music);
  }, [set]);
  useEffect(() => LS.set(KEY.profile, prof), [prof]);

  const show = useCallback((r: Route, a: RouteArg) => {
    if (r === "game") setGm((x) => x ?? loadSave());
    else setGm(null);
    shown.current = r;
    setSc(r);
    setArg(a);
    setVisit((v) => v + 1);
  }, []);
  // the browser's Back and Forward buttons, and typed addresses
  useEffect(() => {
    const f = () => {
      const r = routeFromHash(location.hash);
      if (r !== shown.current) show(r, null);
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, [show]);

  const go = useCallback<Go>(
    (r, a = null) => {
      show(r, a);
      location.hash = r;
      window.scrollTo(0, 0);
    },
    [show],
  );
  const start: StartGame = (init, cfg) => {
    LS.del(KEY.save);
    setGm({ init, cfg, k: String(Date.now()) });
    go("game");
  };
  const reset = () => {
    clearAll();
    setSet({ ...SET0 });
    setProf({ ...PROF0 });
    setRes(null);
    setGm(null);
  };

  const home = <Landing go={go} info={() => setAbout(true)} prof={prof} />;
  return (
    <>
      {sc === "home" && home}
      {sc === "play" && <Play go={go} start={start} prof={prof} />}
      {sc === "rules" && <Rules go={go} />}
      {sc === "people" && <People key={visit} go={go} arg={arg} />}
      {sc === "archive" && <Archive key={visit} go={go} arg={arg} />}
      {sc === "honors" && <Honors go={go} prof={prof} />}
      {sc === "profile" && <Profile go={go} prof={prof} setProf={setProf} />}
      {sc === "prefs" && <Prefs go={go} set={set} setSet={setSet} reset={reset} />}
      {sc === "game" &&
        (gm ? (
          <Game
            key={gm.k}
            init={gm.init}
            cfg={gm.cfg}
            resume={gm.resume}
            played={gm.played}
            set={set}
            go={go}
            onEnd={setRes}
          />
        ) : (
          home
        ))}
      {sc === "results" && (res ? <Results res={res} go={go} start={start} /> : home)}
      {!(sc === "game" && gm) && <Foot />}
      {about && (
        <Modal label="About the game" onClose={() => setAbout(false)}>
          <div className="lab">Preface</div>
          <h2>About the Game</h2>
          <div className="rule">
            <i />
          </div>
          <p>
            Rizalopoly is a student project that teaches the life, travels and novels of José Rizal through a
            property-trading board game. It runs entirely in your browser; profiles, records and settings are
            kept in local storage, and online play is simulated.
          </p>
          <button onClick={() => setAbout(false)}>Close</button>
        </Modal>
      )}
    </>
  );
}
