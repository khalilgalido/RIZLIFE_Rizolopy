import { useState } from "react";
import { Medal } from "../art/Medal";
import { Page } from "../components/shell";
import { CH, CHD } from "../data/characters";
import type { Go, RouteArg } from "../state/routes";

export function People({ go, arg }: { go: Go; arg: RouteArg }) {
  const [sel, setSel] = useState<string | null>(typeof arg === "string" ? arg : null);
  const i = CH.findIndex((c) => c.id === sel),
    c = CH[i],
    d = sel ? CHD[sel] : null;
  return (
    <Page sc="people" go={go} title="Dramatis Personae" sub="The people of Rizalopoly">
      {!c && (
        <div className="gallery">
          {CH.map((c) => (
            <button key={c.id} className="frame" onClick={() => setSel(c.id)}>
              <Medal c={c} cls="big" />
              <span className="plaque">{c.n}</span>
              <span className={"stamp " + (c.real ? "h" : "f")}>{c.real ? "Historical" : "Fictional"}</span>
              <small>{c.d}</small>
            </button>
          ))}
        </div>
      )}
      {c && d && (
        <div className="dossier">
          <div className="dport">
            <Medal c={c} s="230px" h="290px" cls="big" />
            <div className={"stamp " + (c.real ? "h" : "f")}>
              {c.real ? "Historical figure" : "Fictional character"}
            </div>
          </div>
          <div className="dtx">
            <div className="lab">{d.cls}</div>
            <h2 className="disp">{c.n}</h2>
            <div className="rule">
              <i />
            </div>
            <p>{d.bio}</p>
            <h3>Connection to José Rizal</h3>
            <p>{d.rizal}</p>
            <h3>Context</h3>
            <p>{d.ctx}</p>
            <div className="note">
              <b>Did you know?</b> {d.fact}
            </div>
            <div className="note alt2">
              <b>{c.real ? "Documented and popular accounts" : "About this character"}:</b> {d.note}
            </div>
            <div className="row">
              <button className="ghost" onClick={() => setSel(null)}>
                All characters
              </button>
              <button className="ghost" onClick={() => setSel(CH[(i + 7) % 8].id)}>
                ← Previous
              </button>
              <button className="ghost" onClick={() => setSel(CH[(i + 1) % 8].id)}>
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
