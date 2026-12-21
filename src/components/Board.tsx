import type { KeyboardEvent } from "react";
import { Die } from "../art/Die";
import { GL } from "../art/glyphs";
import { Ico } from "../art/Ico";
import { Medal } from "../art/Medal";
import { WorldMap } from "../art/WorldMap";
import { GR, SQ } from "../data/board";
import { chOf, pos } from "../game/rules";
import type { GameState, Player } from "../game/types";
import { cssVars } from "./cssVars";

const KIND = { c: "corner k", n: "c-n", f: "c-f", p: "" };

/** What a screen reader says for a space. */
export const spaceLabel = (i: number, ps: Player[], own: GameState["own"]): string => {
  const s = SQ[i],
    here = ps.filter((p) => p.pos === i && !p.out).map((p) => p.n);
  return [
    s.n + (s.t === "n" || s.t === "f" ? " card space" : ""),
    s.g &&
      `${GR[s.g][0]}, ₱${s.pr}, ${own[i] == null ? "unclaimed" : ps[own[i]] ? "owned by " + ps[own[i]].n : "owned"}`,
    here.length > 0 && "here: " + here.join(", "),
  ]
    .filter(Boolean)
    .join(". ");
};

/** The 32-space board. With `onSel`, spaces can be opened by click, tap or keyboard. */
export function Board({
  ps,
  own,
  dice,
  sum,
  cur,
  onSel,
  rolling,
}: {
  ps: Player[];
  own: GameState["own"];
  dice?: number[];
  /** Total of the last roll, if it should be shown. */
  sum?: number | null;
  cur?: number;
  onSel?: (i: number) => void;
  rolling?: boolean;
}) {
  const active = (i: number) =>
    onSel && {
      role: "button",
      tabIndex: 0,
      "aria-label": spaceLabel(i, ps, own),
      onClick: () => onSel(i),
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onSel(i);
      },
    };
  return (
    <div className="board" {...(onSel ? {} : { role: "img", "aria-label": "The Rizalopoly game board" })}>
      {["tl", "tr", "bl", "br"].map((k) => (
        <i key={k} className={"bc " + k} />
      ))}
      {SQ.map((s, i) => {
        const [r, c] = pos(i),
          gr = s.g ? GR[s.g] : null,
          o = own[i],
          owned = o != null;
        return (
          <div
            key={i}
            className={
              "cell " + KIND[s.t] + (s.t === "c" ? i : "") + (owned ? " owned" : "") + (onSel ? "" : " still")
            }
            style={{ gridRow: r, gridColumn: c, ...(owned ? cssVars({ "--f": ps[o].c }) : {}) }}
            {...active(i)}
          >
            {gr && <div className="band" style={{ background: gr[1] }} />}
            <div className="art" style={gr ? { background: gr[1] + "33" } : undefined}>
              <Ico k={GL[s.n]} />
            </div>
            <div className="nm">{s.n}</div>
            {s.pr && <div className="pr">₱{s.pr}</div>}
            {i === 0 && <div className="pr">Collect ₱200</div>}
            {i === 24 && <div className="pr">Bonus ₱50</div>}
            <div className="tk">
              {ps
                .filter((p) => p.pos === i && !p.out)
                .map((p) => (
                  <Medal key={p.id} c={chOf(p)} ring={p.c} cls={p.id === cur ? "now" : ""} />
                ))}
            </div>
            {owned && <div className="flag" />}
          </div>
        );
      })}
      <div className="ctr">
        <WorldMap />
        <div className="plate">
          <div className="t">RIZALOPOLY</div>
          <div className="s">Travel Through History</div>
        </div>
        {dice && (
          <div className="dice" role="img" aria-label={sum ? `Dice: ${dice[0]} and ${dice[1]}` : "Two dice"}>
            <Die v={dice[0]} r={rolling} />
            <Die v={dice[1]} r={rolling} />
            {sum != null && <b className="dsum">{sum}</b>}
          </div>
        )}
      </div>
    </div>
  );
}
