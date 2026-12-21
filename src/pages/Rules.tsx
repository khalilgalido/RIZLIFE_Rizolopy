import type { ReactNode } from "react";
import { Die } from "../art/Die";
import { Medal } from "../art/Medal";
import { CardView } from "../components/CardView";
import { MiniTile } from "../components/MiniTile";
import { Quick } from "../components/Quick";
import { Page } from "../components/shell";
import { SQ } from "../data/board";
import { FILI, NOLI } from "../data/cards";
import { CH } from "../data/characters";
import { QZ } from "../data/quiz";
import { rentOf, tileIx } from "../game/rules";
import { roman } from "../state/format";
import type { Go } from "../state/routes";

function Sec({ n, t, art, children }: { n: number; t: string; art: ReactNode; children: ReactNode }) {
  return (
    <section className="spread">
      <div className="sn">{roman[n]}</div>
      <div className="stx">
        <h2 className="disp">{t}</h2>
        {children}
      </div>
      <div className="sart">{art}</div>
    </section>
  );
}
export function Rules({ go }: { go: Go }) {
  const mad = tileIx("Madrid"),
    cal = tileIx("Calamba");
  return (
    <Page sc="rules" go={go} title="The Rulebook" sub="How to play Rizalopoly">
      <div className="quickwrap">
        <Quick />
      </div>
      <Sec
        n={0}
        t="Objective of the Game"
        art={
          <div className="row" style={{ justifyContent: "center" }}>
            {CH.slice(0, 3).map((c) => (
              <Medal key={c.id} c={c} s="4em" />
            ))}
          </div>
        }
      >
        <p>
          Travel around the board buying the places of José Rizal’s life and novels. Collect rent from other
          players and aim to be the wealthiest traveller when the game ends.
        </p>
      </Sec>
      <Sec
        n={1}
        t="Setting Up a Game"
        art={
          <div className="row" style={{ justifyContent: "center" }}>
            {CH.slice(4, 8).map((c) => (
              <Medal key={c.id} c={c} s="3.4em" />
            ))}
          </div>
        }
      >
        <p>
          Choose a mode on the Play page: local multiplayer (2–6 players on one device), against the computer,
          or the simulated online lobby. Pick a character, a starting balance (₱1,000, ₱1,500 or ₱2,000) and a
          game length. Everyone starts on START.
        </p>
      </Sec>
      <Sec
        n={2}
        t="Understanding the Board"
        art={
          <div className="row" style={{ justifyContent: "center" }}>
            <MiniTile i={0} />
            <MiniTile i={cal} />
            <MiniTile i={2} />
            <MiniTile i={24} />
          </div>
        }
      >
        <p>
          The board has 32 spaces: four corners (START, Dapitan Exile, Café Rest and the Quiz Corner), 22
          properties in eight color groups, and six card spaces. Each property shows a color band for its
          group, a small engraving and its price. Click any space to read its history.
        </p>
      </Sec>
      <Sec
        n={3}
        t="Rolling the Dice and Moving"
        art={
          <div className="row" style={{ justifyContent: "center", alignItems: "center" }}>
            <div className="dsm">
              <Die v={4} />
            </div>
            <div className="dsm">
              <Die v={3} />
            </div>
            <span className="disp">= 7</span>
          </div>
        }
      >
        <p>
          On your turn, press Roll the Dice. Your token moves that many spaces clockwise. Example: a roll of 4
          and 3 moves you seven spaces from START to Intramuros. Passing or landing on START pays you ₱200.
          Doubles have no special effect.
        </p>
      </Sec>
      <Sec n={4} t="Purchasing Properties" art={<MiniTile i={cal} />}>
        <p>
          Landing on an unowned property opens its title deed. Press Buy Property to pay the price (for
          example, Calamba costs ₱{SQ[cal].pr}) or Skip to leave it for later. There are no auctions, trades
          or mortgages. Owned properties show a small flag in the owner’s color.
        </p>
      </Sec>
      <Sec
        n={5}
        t="Paying Rent"
        art={
          <div className="rentx">
            <MiniTile i={mad} />
            <span>
              Rent
              <br />
              <b className="disp">₱{rentOf(mad)}</b>
            </span>
          </div>
        }
      >
        <p>
          Landing on someone else’s property means paying them rent, which is about one tenth of the price
          rounded to the nearest ₱5. Madrid costs ₱{SQ[mad].pr}, so its rent is ₱{rentOf(mad)}. If you cannot
          pay and your money falls below ₱0, you are out of the game: the owner collects what you have left,
          and your properties return to the bank.
        </p>
      </Sec>
      <Sec
        n={6}
        t="Completing Property Groups"
        art={
          <div className="row" style={{ justifyContent: "center" }}>
            {["Madrid", "Barcelona", "Paris"].map((n) => (
              <MiniTile key={n} i={tileIx(n)} />
            ))}
          </div>
        }
      >
        <p>
          Own every property of one color to double the rent on all of them. Early Life and Final Days have
          two properties; the other groups have three. For example, with all of Europe, Madrid’s rent rises
          from ₱{rentOf(mad)} to ₱{rentOf(mad) * 2}. Houses and hotels are not part of this version of the
          game.
        </p>
      </Sec>
      <Sec
        n={7}
        t="NOLI and FILI Cards"
        art={
          <div className="row" style={{ justifyContent: "center" }}>
            <CardView t="n" c={NOLI[1]} />
            <CardView t="f" c={FILI[0]} />
          </div>
        }
      >
        <p>
          Landing on a NOLI space draws a card that pays you money; a FILI space draws a card that costs you
          money. The effect is applied immediately, and every card includes a short fact from Rizal’s history.
        </p>
      </Sec>
      <Sec
        n={8}
        t="Rizal Quiz Bonuses"
        art={
          <div className="qex">
            <div className="lab">Sample question</div>
            <b>{QZ[0].q}</b>
            <span>A. {QZ[0].o[0]}</span>
            <span>B. {QZ[0].o[1]}</span>
          </div>
        }
      >
        <p>
          Once per turn you can press Rizal Quiz (before rolling or after moving) to answer a history
          question. A correct answer earns ₱50; a wrong answer costs nothing. Landing on the Quiz Corner also
          asks a question.
        </p>
      </Sec>
      <Sec
        n={9}
        t="Winning and Losing"
        art={
          <div className="ledgerx">
            <div>Final reckoning</div>
            <div>
              <span>1. Maria Clara</span>
              <b>₱ 2,340.00</b>
            </div>
            <div>
              <span>2. Elias</span>
              <b>₱ 1,905.00</b>
            </div>
          </div>
        }
      >
        <p>
          The game ends when only one player is left, when the chosen number of rounds has been played, or
          when someone presses Finish Game. Net worth is cash plus the purchase price of owned properties, and
          the player with the highest net worth wins. A results screen shows rankings and statistics.
        </p>
      </Sec>
    </Page>
  );
}
