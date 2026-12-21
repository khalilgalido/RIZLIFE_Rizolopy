import { useState } from "react";
import { G, GL } from "../art/glyphs";
import { Ico } from "../art/Ico";
import { cssVars } from "../components/cssVars";
import { MiniTile } from "../components/MiniTile";
import { Page } from "../components/shell";
import { ARCH, TL } from "../data/archive";
import { GR, SQ } from "../data/board";
import { tileIx } from "../game/rules";
import { roman } from "../state/format";
import type { Go, RouteArg } from "../state/routes";

export function Archive({ go, arg }: { go: Go; arg: RouteArg }) {
  const [ci, setCi] = useState(typeof arg === "number" ? arg : 0),
    [pi, setPi] = useState(0);
  const a = ARCH[ci],
    pl = a.pl[pi] || a.pl[0],
    ix = tileIx(pl[0]),
    n = a.pl.length;
  const pick = (i: number) => {
    setCi(i);
    setPi(0);
  };
  return (
    <Page sc="archive" go={go} title="The Historical Archive" sub="The world of Rizal · atlas and chronicle">
      <div className="tlw">
        <div className="tline" />
        {TL.map(([y, t, c], i) => (
          <button
            key={i}
            className={"tp" + (c === ci ? " on" : "")}
            style={cssVars({ "--g": GR[ARCH[c].g][1] })}
            onClick={() => pick(c)}
          >
            <i />
            <b>{y}</b>
            <span>{t}</span>
          </button>
        ))}
      </div>
      <div className="plates">
        {ARCH.map((c, i) => (
          <button key={c.id} className={"pt" + (i === ci ? " on" : "")} onClick={() => pick(i)}>
            <span className="band" style={{ background: GR[c.g][1] }} />
            <Ico k={GL[c.pl[0][0]]} />
            <b>
              {roman[i]}. {c.t}
            </b>
          </button>
        ))}
      </div>
      <div className="chapter">
        <div className="chl">
          <div className="atlasplate" style={{ borderTopColor: GR[a.g][1] }}>
            <div className="lab">Chapter {roman[ci]}</div>
            <h2 className="disp">{a.t}</h2>
            <p>{a.ov}</p>
          </div>
          <h3>Dates and events</h3>
          <dl className="dates">
            {a.ev.map((e, i) => (
              <div key={i}>
                <dt>{e[0]}</dt>
                <dd>{e[1]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="chr">
          <h3>Route and locations</h3>
          <svg className="route" viewBox="0 0 320 100">
            <path
              d={a.pl
                .map(
                  (_, i) =>
                    (i ? "L" : "M") + (40 + i * (n > 1 ? 240 / (n - 1) : 0)) + " " + (i % 2 ? 64 : 36),
                )
                .join(" ")}
              fill="none"
              stroke="#702F36"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            {a.pl.map((p, i) => {
              const x = 40 + i * (n > 1 ? 240 / (n - 1) : 0),
                y = i % 2 ? 64 : 36;
              return (
                <g key={i} className="rp" onClick={() => setPi(i)}>
                  <circle
                    cx={x}
                    cy={y}
                    r="14"
                    fill={i === pi ? "#702F36" : "#F3E9D2"}
                    stroke="#463329"
                    strokeWidth="1.5"
                    strokeDasharray={p[1] === 1 ? "3 2" : "0"}
                  />
                  <g
                    transform={`translate(${x - 9} ${y - 9}) scale(.56)`}
                    fill="none"
                    stroke={i === pi ? "#F3E9D2" : "#29251F"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={G[GL[p[0]]]} />
                  </g>
                  <text
                    x={x}
                    y={y + (i % 2 ? 24 : -20)}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="IM Fell English SC,serif"
                    fill="#463329"
                  >
                    {p[0]}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="locd">
            <div className="lab">
              {pl[1] === 1 ? "Fictional place" : pl[1] === 2 ? "Real place · fictional scene" : "Real place"}
            </div>
            <h3 className="disp">{pl[0]}</h3>
            <p>{pl[2]}</p>
            {ix >= 0 && (
              <div className="onboard">
                <MiniTile i={ix} />
                <span>
                  <b>On the game board</b>
                  <br />
                  {GR[a.g][0]} group · ₱{SQ[ix].pr}
                </span>
              </div>
            )}
          </div>
          <h3>Interesting facts</h3>
          <ul className="facts">
            {a.ft.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
          <div className="row">
            <button className="ghost" disabled={ci === 0} onClick={() => pick(ci - 1)}>
              ← Earlier
            </button>
            <button className="ghost" disabled={ci === 7} onClick={() => pick(ci + 1)}>
              Later →
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
}
