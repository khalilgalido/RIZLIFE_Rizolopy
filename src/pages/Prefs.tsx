import { useState, type Dispatch, type SetStateAction } from "react";
import { Sw } from "../components/controls";
import { Modal } from "../components/Modal";
import { Page } from "../components/shell";
import { tone } from "../state/audio";
import type { Go } from "../state/routes";
import type { Settings } from "../state/settings";

export function Prefs({
  go,
  set,
  setSet,
  reset,
}: {
  go: Go;
  set: Settings;
  setSet: Dispatch<SetStateAction<Settings>>;
  reset: () => void;
}) {
  const [ask, setAsk] = useState(false),
    u = (k: keyof Settings) => (v: boolean) => setSet((s) => ({ ...s, [k]: v }));
  return (
    <Page sc="prefs" go={go} title="Settings" sub="Preferences kept on this device">
      <div className="setgrid">
        <div className="panel">
          <h3>Sound</h3>
          <Sw
            lab="Sound effects"
            d="Dice, coins and card sounds."
            on={set.sfx}
            set={(v) => {
              setSet((s) => ({ ...s, sfx: v }));
              if (v) tone(660, 0.15);
            }}
          />
          <Sw
            lab="Music"
            d="A quiet looping melody (starts after your first click)."
            on={set.music}
            set={u("music")}
          />
        </div>
        <div className="panel">
          <h3>Motion</h3>
          <Sw
            lab="Animations"
            d="Page reveals, card flips and dice tumbling."
            on={set.anim}
            set={u("anim")}
          />
          <Sw
            lab="Reduced motion"
            d="Shortens or removes movement effects."
            on={set.reduce}
            set={u("reduce")}
          />
        </div>
        <div className="panel">
          <h3>Game notifications</h3>
          <Sw lab="Achievement alerts" on={set.nAch} set={u("nAch")} />
          <Sw lab="Turn alerts" d="Announce whose turn it is." on={set.nTurn} set={u("nTurn")} />
          <Sw lab="Rent notices" d="Show a pop-up when rent is paid." on={set.nRent} set={u("nRent")} />
        </div>
        <div className="panel">
          <h3>Board information</h3>
          <Sw lab="Show property prices" on={set.iPrice} set={u("iPrice")} />
          <Sw lab="Show owner flags" on={set.iFlag} set={u("iFlag")} />
          <Sw lab="Show space names" on={set.iName} set={u("iName")} />
        </div>
      </div>
      <div className="panel danger">
        <h3>Local data</h3>
        <p>Profile, achievements, game records, saved game and settings are stored only in this browser.</p>
        <button onClick={() => setAsk(true)}>Reset all local game data</button>
      </div>
      {ask && (
        <Modal label="Erase all local data?" onClose={() => setAsk(false)}>
          <div className="lab">Confirm</div>
          <h2>Erase all local data?</h2>
          <p>
            This removes your profile, achievements, game records, any saved game and your settings. It cannot
            be undone.
          </p>
          <div className="row">
            <button
              onClick={() => {
                reset();
                setAsk(false);
              }}
            >
              Erase everything
            </button>
            <button className="ghost" onClick={() => setAsk(false)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </Page>
  );
}
