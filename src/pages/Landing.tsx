import { GL } from "../art/glyphs";
import { Ico } from "../art/Ico";
import { Board } from "../components/Board";
import { CharCard } from "../components/CharCard";
import { Nav } from "../components/shell";
import { ARCH } from "../data/archive";
import { GR } from "../data/board";
import { CH } from "../data/characters";
import type { SavedGame } from "../game/types";
import { roman } from "../state/format";
import { lbRows } from "../state/records";
import type { Go } from "../state/routes";
import type { Profile } from "../state/settings";
import { KEY, LS } from "../state/storage";

export function Landing({ go, info, prof }: { go: Go; info: () => void; prof: Profile }) {
  const sv = LS.get<SavedGame | null>(KEY.save, null),
    top = lbRows(0, prof).slice(0, 3);
  return (
    <div className="wrap">
      <section className="cover">
        {["tl", "tr", "bl", "br"].map((k) => (
          <i key={k} className={"cn " + k} />
        ))}
        <Nav cover sc="home" go={go} />
        <div className="split">
          <div className="txt">
            <div className="lab rise">A historical adventure of property &amp; pilgrimage</div>
            <h1 className="mark rise d1">RIZALOPOLY</h1>
            <div className="tagline rise d2">Travel Through History. Build Your Legacy.</div>
            <div className="rule rise d2">
              <i />
            </div>
            <p className="rise d3">
              Follow José Rizal from Calamba to Berlin, Ghent, Dapitan and Bagumbayan. Roll the dice, buy the
              places that shaped his life and novels, draw NOLI and FILI cards, and answer history questions
              to become the wealthiest player.
            </p>
            <div className="row rise d4" style={{ alignItems: "center" }}>
              <button className="play" onClick={() => go("play")}>
                Play Now
              </button>
              {sv && (
                <button className="alt" onClick={() => go("game", "resume")}>
                  Continue Game
                </button>
              )}
              <button className="alt" onClick={() => go("rules")}>
                How to Play
              </button>
              <button onClick={() => info()}>About the Game</button>
            </div>
          </div>
          <div className="bd">
            <Board ps={[]} own={{}} />
          </div>
        </div>
      </section>
      <div className="chap">
        <div>
          <div className="rn">I</div>
          <h3>Learn while you play</h3>
          <p>Every property carries a historical note, every card a fact from Rizal’s life.</p>
        </div>
        <div>
          <div className="rn">II</div>
          <h3>Eight groups of places</h3>
          <p>From his childhood home to his final days, the board follows his journey.</p>
        </div>
        <div>
          <div className="rn">III</div>
          <h3>The Rizal Examination</h3>
          <p>Answer questions about his life, travels, schooling and novels to earn bonus Piso.</p>
        </div>
      </div>
      <h2 className="sect">Dramatis Personae</h2>
      <div className="rule">
        <i />
      </div>
      <div className="grid8 four">
        {["rizal", "bracken", "ibarra", "clara"].map((id) => {
          const c = CH.find((x) => x.id === id)!;
          return <CharCard key={id} c={c} open={() => go("people", id)} />;
        })}
      </div>
      <div style={{ textAlign: "center" }}>
        <button className="ghost" onClick={() => go("people")}>
          Meet all eight characters
        </button>
      </div>
      <h2 className="sect" style={{ marginTop: 30 }}>
        From the Historical Archive
      </h2>
      <div className="rule">
        <i />
      </div>
      <div className="teasers">
        {[0, 3, 7].map((i) => {
          const a = ARCH[i];
          return (
            <button key={i} className="tease" onClick={() => go("archive", i)}>
              <span className="band" style={{ background: GR[a.g][1] }} />
              <Ico k={GL[a.pl[0][0]]} />
              <b className="disp">{a.t}</b>
              <span>{a.ov.slice(0, 110)}…</span>
              <em>Open chapter →</em>
            </button>
          );
        })}
      </div>
      <div className="split2">
        <div>
          <h2 className="sect" style={{ textAlign: "left" }}>
            Hall of Honors
          </h2>
          <div className="rule">
            <i />
          </div>
          <table className="lbt">
            <tbody>
              {top.map((r, i) => (
                <tr key={i}>
                  <td>{roman[i]}</td>
                  <td>{r.n}</td>
                  <td>{r.w} wins</td>
                </tr>
              ))}
            </tbody>
          </table>
          <small>
            <i>Sample data for demonstration.</i>
          </small>
          <div className="row">
            <button className="ghost" onClick={() => go("honors")}>
              Full leaderboard
            </button>
          </div>
        </div>
        <div>
          <h2 className="sect" style={{ textAlign: "left" }}>
            How to Play
          </h2>
          <div className="rule">
            <i />
          </div>
          <ol className="steps">
            <li>Roll two dice and move clockwise.</li>
            <li>Buy the places you land on.</li>
            <li>Collect rent when others land there.</li>
            <li>Draw NOLI and FILI cards; answer quizzes for bonus Piso.</li>
          </ol>
          <div className="row">
            <button className="ghost" onClick={() => go("rules")}>
              Read the rulebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
