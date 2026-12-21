# Decisions and assumptions

Choices made while merging the HTML version and the Phaser version into one project, where the brief left room. Each can be changed; the third column says how.

## Where the repository differed from the brief

| Expected | Found | What was done |
| --- | --- | --- |
| The latest HTML version at `reference/Rizalopoly.html` | It was not in the repository. The newest copy in Downloads was `Rizalopoly (2).html` of 26 November. It has all pages and storage keys but none of the section 3 fixes | Added unchanged as `reference/Rizalopoly.html`. The section 3 fixes were written from the brief |
| Their game on `main` | `main` has only `data/`, `docs/RULES.md` and a README. The game is on `origin/release/full-game` | The merge branch starts from `origin/release/full-game` (`8d80d4d`), with `main` merged in |

## Release

| Decision | Why |
| --- | --- |
| Pull request #11 went to `release/full-game`, not to the default branch `main` | The game, its earlier pull requests and the live site are there. `main` has no game code. See [HANDOFF.md](HANDOFF.md) |
| The GitHub Pages workflow from the Phaser version was left as it is | It runs only for `main`, and it is not part of this work |

## Rules

| Decision | Why | To change it |
| --- | --- | --- |
| One rule set, Classic, exactly as in the HTML version except for the two points below | As asked | The rules are in `src/game/` |
| **A visitor who cannot pay the rent**: the owner gets the money the visitor has left. The visitor is charged in full, falls below ₱0 and is bankrupt. The deeds go back to the bank, as before | Otherwise money appears from nowhere. The legacy version does something similar | `land` in `src/game/engine.ts` |
| A bankrupt player can no longer use the Rizal Quiz button | They could earn money after leaving the game | The button in `src/pages/Game.tsx` |
| The result of a roll is fixed and saved before the token walks | Leaving during a move allowed a second roll | `roll` in `src/pages/Game.tsx` |
| Two players with the same highest worth tie, and nobody records a win. The record names both | From the brief; naming both was our choice | `src/state/records.ts` |
| Achievements appear during a game only once every player has had a turn | A game too short to count should not unlock any | `src/state/useExtras.ts` |
| Playing time stops while the page is hidden. A game saved by the HTML version starts from zero, because its earlier playing time is unknown | "Active play time" | `src/state/playClock.ts` |

## Interface

| Decision | Why |
| --- | --- |
| Escape closes every dialog except the purchase and an unanswered quiz question | Those two need an answer |
| The strip under the board appears on phones only | Larger boards show the names |
| The menu entry Characters or Historical Archive always opens the page from the start | It did nothing when already inside a dossier |
| Resetting the data deletes only keys that start with `rz_` | The legacy version keeps its own saves in the same browser |

## Code and tools

| Decision | Why |
| --- | --- |
| Two builds, `index.html` and `legacy.html`, each a single file | Keeps what the legacy version did, and Phaser (2.8 MB) is not loaded for the main game |
| Links with `?room=` on the main page are passed on to `legacy.html` | Old invitations and QR codes for the online game keep working |
| The main page has its own web manifest and uses the legacy version's icons | The colors differ. No new icons had to be made |
| Packages beyond the approved list: `typescript-eslint`, `@eslint/js`, `eslint-plugin-react-hooks` | ESLint cannot read TypeScript or check React hooks without them |
| Also `@types/react`, `@types/react-dom`, `@types/node` | TypeScript needs the type descriptions of React 18 and Node. Development only |
| No React plugin for Vite | Vite compiles the pages without it. The cost: a change reloads the page during development |
| Fonts include only the Latin characters | Smaller file |
| `.gitattributes` keeps the reference file's bytes unchanged | Tests compare against it |
| Tests run the original HTML code next to ours. Intended differences are listed in `src/test/deviations.ts` | Shows that nothing else changed |

## Names

| Decision | Why |
| --- | --- |
| The project and both versions are called **Rizolopy**; the package is `rizolopy` | Final decision of 21 December 2026. It matches the repository, the web address and the legacy version. During the merge the main game was called Rizalopoly, the HTML version's name |
| The Phaser page is titled "Rizolopy (legacy version)" | Otherwise both browser tabs would have the same name |
| The achievement "Rizalopoly Champion" became "Rizolopy Champion" | Its stored id did not change, so players keep it |
| `reference/Rizalopoly.html` keeps its name and text | It is the original, and the tests compare against it. `src/test` names it for the same reason |
| The legacy version's storage keys (`rizalopoly-save-v1`, `-muted`, `-music`, `-tutorial-seen`) and its `__rizalopoly` test hook stay | Renaming the keys would erase players' saved games and settings |
| [MERGE_PLAN.md](MERGE_PLAN.md) keeps the old name | It is a plan from the time when there were two names |
| Credits for the main game are a placeholder in the README | The names have not been confirmed |
