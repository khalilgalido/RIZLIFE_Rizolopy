import { Ico } from "../art/Ico";
import { SQ } from "../data/board";
import type { BuyModal, CardModal, GameState, QuizModal, RentModal } from "../game/types";
import { piso } from "../state/format";
import { CardView } from "./CardView";
import { Modal } from "./Modal";
import { SqInfo } from "./SqInfo";

export function BuyDialog({
  g,
  m,
  onBuy,
  onSkip,
}: {
  g: GameState;
  m: BuyModal;
  onBuy: () => void;
  onSkip: () => void;
}) {
  const cash = g.ps[g.turn].cash,
    pr = SQ[m.i].pr!,
    ok = cash >= pr;
  return (
    <Modal label={`Buy ${SQ[m.i].n}?`}>
      <SqInfo i={m.i} g={g} />
      <p className="after">
        <span>{piso(cash)}</span> <span aria-label="becomes">→</span>{" "}
        <b>{ok ? piso(cash - pr) : "not enough Piso"}</b>
        <small>{ok ? "Your balance after purchase" : `You need ₱${pr - cash} more to buy this.`}</small>
      </p>
      <div className="row mid">
        <button disabled={!ok} onClick={onBuy}>
          Buy Property
        </button>
        <button className="ghost" onClick={onSkip}>
          Skip
        </button>
      </div>
    </Modal>
  );
}

export function RentDialog({ g, m, onClose }: { g: GameState; m: RentModal; onClose: () => void }) {
  return (
    <Modal label={`Rent due for ${SQ[m.i].n}`} cls="rentm" onClose={onClose}>
      <div className="lab">Notice of Rent Due</div>
      <h2>{SQ[m.i].n}</h2>
      <div className="rule">
        <i />
      </div>
      <div className="bigamt">−₱{m.r.toLocaleString()}</div>
      {m.paid == null ? (
        <p>
          {g.ps[m.me].n} paid <b>{piso(m.r)}</b> in rent to <b>{g.ps[m.o].n}</b>, who holds the deed to this
          property.
        </p>
      ) : (
        <p>
          {g.ps[m.me].n} could pay <b>{g.ps[m.o].n}</b> only <b>{piso(m.paid)}</b> of the rent and is
          bankrupt. Their properties return to the bank.
        </p>
      )}
      <button onClick={onClose}>Acknowledged</button>
    </Modal>
  );
}

export function CardDialog({ m, onClose }: { m: CardModal; onClose: () => void }) {
  return (
    <Modal label={`${m.t === "n" ? "NOLI" : "FILI"} card`} cls="bare" onClose={onClose}>
      <CardView t={m.t} c={m.c} big />
      <div className="row mid">
        <button onClick={onClose}>Continue</button>
      </div>
    </Modal>
  );
}

export function QuizDialog({
  name,
  m,
  onAnswer,
  onClose,
}: {
  name: string;
  m: QuizModal;
  onAnswer: (j: number) => void;
  onClose: () => void;
}) {
  const done = m.sel != null,
    right = m.sel === m.q.a;
  return (
    <Modal label="Rizal Examination" cls="exam" onClose={done ? onClose : undefined}>
      <div className="hd">
        <span className="lab">Rizal Examination</span>
        <span className="lab">Prize ₱50</span>
      </div>
      <div className="lab">Candidate: {name}</div>
      <h2>{m.q.q}</h2>
      {done && (
        <div className={"verdict " + (right ? "good" : "wrong")} role="status">
          <Ico k={right ? "rose" : "quill"} />
          {right ? "Correct! +₱50" : "Not quite. No penalty."}
        </div>
      )}
      {m.q.o.map((o, j) => (
        <button
          key={j}
          className={"opt" + (done ? (j === m.q.a ? " ok" : j === m.sel ? " bad" : "") : "")}
          disabled={done}
          onClick={() => onAnswer(j)}
        >
          <b>{"ABCD"[j]}.</b> {o}
        </button>
      ))}
      {done && (
        <>
          <div className="note">
            <b>Examiner’s note:</b> {m.q.x}
          </div>
          <div className="row">
            <button autoFocus onClick={onClose}>
              Continue
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
