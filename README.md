# Rizolopy

A property-trading board game about the life, travels and novels of José Rizal. Players follow him from Calamba to Berlin, Ghent, Dapitan and Bagumbayan, buy the places that shaped his life, and learn a fact along the way.

**[Play it in your browser](https://rizolopy.vercel.app)**. There is nothing to install and no account to make.

![A game in progress: the board on the left, the current player, balances and journal on the right](docs/images/game.jpg)

## The idea

Rizolopy is a student project made for RIZLIFE. It puts Rizal's biography on the board of a familiar kind of game: the 22 properties are places from his life and his novels, in eight groups that run from *Early Life* to *Final Days*. Every property has a historical note, every card a fact, and the quiz rewards what players have picked up. Fictional characters and places are always marked as fiction.

## What you can do

- **Play** with 2 to 6 people on one device, or against one to five computer players at three levels.
- **Look things up**: a gallery of eight characters, a historical archive in eight chapters with a timeline, and an illustrated rulebook.
- **Keep a record**: a player profile, eight achievements, past games and statistics. The leaderboard mixes your own results with invented sample players and says so.
- **Stop and go on later**: the game saves itself in your browser.
- **Use it your way**: it works on desktops, tablets and phones and with the keyboard, and movement and sound can be turned off.

| Home | Historical archive | On a phone |
| --- | --- | --- |
| ![The home page](docs/images/home.jpg) | ![The archive chapter about Rizal's early life](docs/images/archive.jpg) | <img src="docs/images/phone.jpg" alt="The game on a phone" width="190"> |

## How to play

1. Choose a mode, the characters, a starting balance and a length on the Play page.
2. Roll the dice and move. Passing START pays ₱200.
3. Buy a free property you land on, or skip it. On someone else's you pay rent, about a tenth of the price. Owning a whole color group doubles the rent.
4. NOLI cards pay you, FILI cards cost you. The Quiz Corner, or the Rizal Quiz button once per turn, pays ₱50 for a right answer.
5. If your money falls below ₱0 you are out. The last player left wins, or the richest in cash and property when the game ends.

The full rules are in the game under *How to Play*.

## Run it yourself

You need [Node.js](https://nodejs.org) 22.13 or later, or 24.

```bash
git clone -b release/full-game https://github.com/khalilgalido/RIZLIFE_Rizolopy.git
cd RIZLIFE_Rizolopy
npm install
npm run dev        # local server; the legacy version is at /legacy.html
npm run build      # writes dist/index.html and dist/legacy.html, one file each
npm run preview    # serves the build
```

## Two versions

| | Main game | Legacy version |
| --- | --- | --- |
| Page | `index.html` | `legacy.html`, linked at the bottom of the main game's pages |
| Built with | React and TypeScript | Phaser and JavaScript |
| Online play | **Simulated** | Real rooms, with a code or QR |
| Also has | Archive, character gallery, records | Auctions, trading, mortgages, landmarks |

The legacy version came first and is kept unchanged. See [docs/LEGACY.md](docs/LEGACY.md).

## Technology

- **Main game:** React 18, TypeScript, CSS; the art is SVG drawn in code
- **Legacy version:** Phaser 3, GSAP, Howler.js, MQTT
- **Build:** Vite, which turns each version into a single HTML file
- **Checks:** Vitest, Playwright, ESLint

## Project structure

| Path | What it holds |
| --- | --- |
| `src/pages`, `src/components`, `src/art`, `src/styles` | The main game's pages, parts, drawings and styles |
| `src/game` | Its rules, without any interface |
| `src/data` | Its board, cards, quiz, characters and archive |
| `src/state` | Settings, saved games, records and sound |
| `src/*.js`, `src/style.css`, `src/assets`, `tools` | The legacy version |
| `data` | Early board and card data, used by neither version |
| `reference` | The original HTML version that the tests compare against. Do not edit |
| `e2e` | Browser tests |
| `docs` | [Hand-over](docs/HANDOFF.md), [decisions](docs/DECISIONS.md), [audit](docs/AUDIT.md), [fact check](docs/FACT_CHECK.md), [legacy version](docs/LEGACY.md), and the early [rules plan](docs/RULES.md) and [merge plan](docs/MERGE_PLAN.md) |

## Tests

```bash
npm run typecheck
npm run lint
npm test                            # 92 unit tests
npm run build && npm run test:e2e   # 67 browser tests
```

The unit tests also play 40 games side by side with the original HTML version and compare every step. The browser tests play whole turns and check the layout at four screen sizes. They use the installed Chrome; without it, run `npx playwright install chromium` first. The tests are run by hand, because the repository has no workflow for them.

## Known limits

- **Online play in the main game is a simulation.** The other travellers are computer players and nothing is sent over the internet. The lobby says so.
- **Records stay in one browser.** Clearing its data erases them.
- **The history was checked mostly against secondary sources**: encyclopedia articles, newspapers and library pages, some details only against student work. Uncertain points are worded carefully. See the [fact check](docs/FACT_CHECK.md) before citing the game.
- **Not tested:** Firefox, Safari, real phones and tablets, and screen readers.

## Deployment

Vercel builds the `release/full-game` branch and publishes it at https://rizolopy.vercel.app, with the settings in `vercel.json`. Changes reach it through pull requests into that branch.

## Credits

Made for RIZLIFE.

Legacy version (Phaser):

- Rico Albania
- Sheila Cheng
- Joshmar Clavero
- Khalil Galido
- Gwyneth Salud
- Nina Ramos

Main game (HTML/UI version author(s)): TODO confirm names

Third-party libraries, fonts and icons, with their licenses, are listed in [LICENSES.md](LICENSES.md).

## License

No license has been chosen for the project's own code, texts and art, so no permission to reuse them is given yet. Third-party parts keep their own licenses.
