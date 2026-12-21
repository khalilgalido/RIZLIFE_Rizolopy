import { useState } from "react";
import { Medal } from "../art/Medal";
import { Page } from "../components/shell";
import { CH } from "../data/characters";
import { roman } from "../state/format";
import { lbRows, type LbRow } from "../state/records";
import type { Go } from "../state/routes";
import type { Profile } from "../state/settings";

export function Honors({ go, prof }: { go: Go; prof: Profile }) {
  const [f, setF] = useState(0),
    rows = lbRows(f, prof),
    top = rows.slice(0, 3),
    pct = (r: LbRow) => (r.g ? Math.round((r.w / r.g) * 100) : 0),
    order = [1, 0, 2];
  return (
    <Page sc="honors" go={go} title="Hall of Honors" sub="Rankings of the finest travellers">
      <div className="sim">
        <b>Sample data.</b> There is no online leaderboard yet. The named players are invented for
        demonstration; the row marked “you” is built from games finished on this device.
      </div>
      <div className="row" style={{ justifyContent: "center" }}>
        {["All Time", "This Month", "This Week"].map((l, i) => (
          <button key={l} className={"ghost" + (f === i ? " on" : "")} onClick={() => setF(i)}>
            {l}
          </button>
        ))}
      </div>
      <div className="certs">
        {order.map(
          (i) =>
            top[i] && (
              <div key={i} className={"cert c" + (i + 1)}>
                <div className="seal">{roman[i]}</div>
                <div className="lab">Certificate of Honor</div>
                <Medal c={CH.find((c) => c.id === top[i].c)!} cls="big" />
                <h3 className="disp">{top[i].n}</h3>
                <div className="rule">
                  <i />
                </div>
                <b>{top[i].w} victories</b>
                <small>
                  {pct(top[i])}% win rate · ₱{top[i].p.toLocaleString()} earned
                </small>
              </div>
            ),
        )}
      </div>
      {!rows.length && (
        <p style={{ textAlign: "center" }}>
          <i>No games in this period yet.</i>
        </p>
      )}
      <div className="tscroll">
        <table className="rank">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>Games</th>
              <th>Won</th>
              <th>Win %</th>
              <th>Piso earned</th>
              <th>Favorite</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const c = CH.find((x) => x.id === r.c)!;
              return (
                <tr key={i} className={r.you ? "you" : ""}>
                  <td>{i + 1}</td>
                  <td>
                    <Medal c={c} s="1.8em" /> {r.n}
                  </td>
                  <td>{r.g}</td>
                  <td>{r.w}</td>
                  <td>{pct(r)}%</td>
                  <td>₱{r.p.toLocaleString()}</td>
                  <td>{c.n}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
