import { useState } from "react";
import { Badge } from "../art/Badge";
import { Medal } from "../art/Medal";
import { Page } from "../components/shell";
import { ACH } from "../data/achievements";
import { CH } from "../data/characters";
import type { GameRecord, Mode } from "../game/types";
import { fmt } from "../state/format";
import type { Earned } from "../state/records";
import type { Go } from "../state/routes";
import type { Profile as Prof } from "../state/settings";
import { KEY, LS } from "../state/storage";

const MODE: Record<Mode, string> = { local: "Local", cpu: "Vs. computer", online: "Online (sim.)" };

export function Profile({ go, prof, setProf }: { go: Go; prof: Prof; setProf: (p: Prof) => void }) {
  const recs = LS.get<GameRecord[]>(KEY.games, []),
    have = LS.get<Earned>(KEY.achievements, {}),
    wins = recs.filter((r) => r.won).length,
    earned = recs.reduce((s, r) => s + r.earned, 0),
    av = CH.find((c) => c.id === prof.avatar)!,
    fav = CH.find((c) => c.id === prof.fav)!;
  const [nm, setNm] = useState(prof.name),
    [saved, setSaved] = useState(false);
  return (
    <Page sc="profile" go={go} title="Player Record" sub="Registration of the traveller">
      <div className="reg">
        <div className="regtop">
          <div className="regph">
            <Medal c={av} cls="big" s="140px" h="175px" />
            <div className="lab">Official portrait</div>
          </div>
          <div className="fields">
            {[
              ["Name", prof.name],
              ["Favorite character", fav.n],
              ["Games played", recs.length],
              ["Victories", wins],
              ["Win rate", (recs.length ? Math.round((wins / recs.length) * 100) : 0) + "%"],
              ["Piso earned (net gains)", "₱ " + earned.toLocaleString()],
              ["Achievements", Object.keys(have).length + " of " + ACH.length],
            ].map(([k, v]) => (
              <div className="fl" key={String(k)}>
                <span>{k}</span>
                <i />
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="edit">
          <h3>Amend the record</h3>
          <div className="row" style={{ alignItems: "center" }}>
            <label className="lab" htmlFor="pname">
              Display name
            </label>
            <input
              id="pname"
              style={{ textTransform: "none", letterSpacing: 0 }}
              value={nm}
              maxLength={18}
              onChange={(e) => {
                setNm(e.target.value);
                setSaved(false);
              }}
            />
            <button
              onClick={() => {
                setProf({ ...prof, name: nm.trim() || "Traveller" });
                setSaved(true);
              }}
            >
              Save name
            </button>
            {saved && <small>Saved on this device.</small>}
          </div>
          <div className="lab" style={{ marginTop: 10 }}>
            Profile avatar
          </div>
          <div className="avs">
            {CH.map((c) => (
              <button
                key={c.id}
                className={"av" + (prof.avatar === c.id ? " on" : "")}
                title={c.n}
                aria-pressed={prof.avatar === c.id}
                onClick={() => setProf({ ...prof, avatar: c.id })}
              >
                <Medal c={c} s="3.2em" />
              </button>
            ))}
          </div>
          <div className="row" style={{ alignItems: "center" }}>
            <label className="lab" htmlFor="pfav">
              Favorite character
            </label>
            <select id="pfav" value={prof.fav} onChange={(e) => setProf({ ...prof, fav: e.target.value })}>
              {CH.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.n}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <h2 className="sect">Recent Games</h2>
      <div className="rule">
        <i />
      </div>
      {recs.length ? (
        <div className="tscroll">
          <table className="rank">
            <thead>
              <tr>
                <th>Date</th>
                <th>Mode</th>
                <th>Players</th>
                <th>Result</th>
                <th>Winner</th>
                <th>Net worth</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {recs.slice(0, 6).map((r, i) => (
                <tr key={i}>
                  <td>{new Date(r.ts).toLocaleDateString()}</td>
                  <td>{MODE[r.mode]}</td>
                  <td>{r.n}</td>
                  <td>{r.tie ? "Tie" : r.won ? "Victory" : "Defeat"}</td>
                  <td>{r.winner}</td>
                  <td>₱{r.worth.toLocaleString()}</td>
                  <td>{fmt(r.dur)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>
          <i>No finished games yet. Complete a game to fill your record.</i>
        </p>
      )}
      <h2 className="sect" style={{ marginTop: 24 }}>
        Achievements
      </h2>
      <div className="rule">
        <i />
      </div>
      <div className="badges">
        {ACH.map((a) => (
          <Badge key={a.id} a={a} on={!!have[a.id]} when={have[a.id]} />
        ))}
      </div>
    </Page>
  );
}
