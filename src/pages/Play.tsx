import { useState } from "react";
import { Ico } from "../art/Ico";
import { Page } from "../components/shell";
import type { GameConfig, Mode, Player } from "../game/types";
import type { Go } from "../state/routes";
import type { Profile } from "../state/settings";
import { Lobby } from "./Lobby";
import { Setup } from "./Setup";

export type StartGame = (players: Player[], cfg: GameConfig) => void;

const MODES: [Mode, string, string, string][] = [
  ["local", "Local Multiplayer", "Two to six players share one device and take turns.", "columns"],
  [
    "cpu",
    "Play Against Computer",
    "One human against one to five rivals, at three difficulty levels.",
    "castle",
  ],
  ["online", "Online Multiplayer", "Room codes and a waiting lobby. Simulated for now.", "map"],
];

export function Play({ go, start, prof }: { go: Go; start: StartGame; prof: Profile }) {
  const [mode, setMode] = useState<Mode | null>(null);
  return (
    <Page sc="play" go={go} title="Choose Your Game" sub="Three ways to travel through history">
      <div className="doors">
        {MODES.map(([k, t, d, ic]) => (
          <button key={k} className={"door" + (mode === k ? " on" : "")} onClick={() => setMode(k)}>
            <Ico k={ic} />
            <b className="disp">{t}</b>
            <span>{d}</span>
          </button>
        ))}
      </div>
      {!mode && (
        <p style={{ textAlign: "center" }}>
          <i>Select a mode to continue. An unfinished game can be resumed from the Home page.</i>
        </p>
      )}
      {(mode === "local" || mode === "cpu") && <Setup key={mode} mode={mode} start={start} prof={prof} />}
      {mode === "online" && <Lobby start={start} prof={prof} />}
    </Page>
  );
}
