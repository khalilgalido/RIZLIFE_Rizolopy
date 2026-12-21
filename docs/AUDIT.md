# Audit of the HTML version

The main game began as an HTML version, which was first ported exactly (commits `890439d` and `f8905dd`). The findings below were checked against the running code and then fixed one at a time, each with a test. "Unit" tests are in `src/`, "browser" tests in `e2e/`.

## The nine points from the brief

| # | Finding | Real? | What was done | Commit | Test |
| --- | --- | --- | --- | --- | --- |
| 1 | The duration counts time when the game was closed | **Yes** | Counts only while the game is open and visible, and is saved with the game | `e5ee960` | unit `playClock.test.ts`; browser "the duration leaves out the time the game was closed" |
| 2 | Finish Game has no confirmation | **Yes** | Asks first, and warns when the game would not count | `2d89476` | browser "a game finished before everyone had a turn…" |
| 3 | Only five quiz questions | **Yes** | Six more, eleven in all, made only from verified facts | `d4e6164` | unit `data.test.ts` |
| 4 | An owner collects the full rent from a visitor who cannot pay it | **Yes** | The owner gets only what the visitor has | `ced9ddb` | unit `engine.test.ts`, "bankruptcy" |
| 5 | Unused emoji fields (`ic`, `e`) | **Yes, unused** | Kept, because the data and old saves have to keep their shape. A test makes sure no page shows them | `0b9ff8c` | unit `data.test.ts` |
| 6 | Phone board: names hidden, prices about 7px | **Yes** | Larger prices, and a strip under the board with the current space, its price and owner. The board still fits without scrolling. Names stay hidden on the small spaces; tapping one shows it | `a08f700` | browser layout checks at 390x844 |
| 7 | Lobby: tiny captions, crowded "identity page" label | **Yes**: the label was partly covered by the card | Larger captions, room above the card | `0b9ff8c` | browser: label not covered, captions at least 13px |
| 8 | Phone dialogs clip or overflow | **Yes**: tall dialogs lost their top edge, out of reach of scrolling | They now scroll from the top. All dialogs looked at on 390x844 | `a08f700` | browser layout checks for every dialog |
| 9 | Stale closures in the game loop | **A risk, not a visible bug**: we found no wrong result in the original | Rules rewritten as pure functions, and the page always acts on the newest state | `f8905dd` | unit `engine.parity.test.ts`: 40 seeded games, equal to the original at every step |

## Found along the way

| Finding | Status |
| --- | --- |
| Leaving in the middle of a move saved a half-moved token, and Continue let the player roll again from there | **Fixed** in `ce2cb12`: the result is saved before the token walks |
| A bankrupt player could still take the quiz and collect ₱50 | **Fixed** in `a83c310` |
| The statistics showed a bankrupt player with properties worth ₱35 and cash of −₱35 | **Fixed** in `a83c310` |
| A style name shared by the menu and the cover (`cover`) damaged the Home layout, and one shared by the timeline and a corner ornament (`tl`) damaged the archive | **Fixed** in the port |
| Home: the title was too wide, so text and board never sat side by side | **Fixed** in `a08f700` |
| Captions on card and corner spaces were cut off | **Fixed** in `a08f700` and `0b9ff8c` |
| Messages covered the menu | **Fixed**: they appear at the bottom, and taps pass through them |
| The dice kept spinning while the token walked | **Fixed** in `a08f700` |
| The glowing Play button redrew the page all the time and kept the processor busy | **Fixed** in `a08f700`: about 40% less processor time on Home |
| The roll and its sounds went on after leaving the game | **Fixed** in the port |
| Characters in the menu did not lead back to the gallery from a dossier | **Fixed** in the port |
| On the Rulebook the number VIII touched the text beside it | **Fixed** in `a823344`; browser layout check |
| On the results page "₱" and the amount could be split over two lines; the eighth archive chapter stood alone on a second row | **Fixed** in `0b9ff8c` |
| Questions are drawn at random, so the same one can come up twice in a row | **Open.** Same as the original. Less likely with eleven questions |
| The round limit is counted in turns (rounds × players at the start). After a bankruptcy the others share those turns, so they play a few more rounds than the limit says | **Open.** Part of the Classic rules that had to stay exact |
| Achievements earned during a game stay earned when the game is abandoned, although its other progress is not counted | **Open.** Same as the original, and harmless |
