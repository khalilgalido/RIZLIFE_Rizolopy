# Merge plan: Rizalopoly (single HTML file) into Rizolopy (this repo)

Status: **replaced, kept for its history.** The merge was done to a later brief. See [HANDOFF.md](HANDOFF.md) and [DECISIONS.md](DECISIONS.md). The names below are those of the time: "Rizalopoly" was the HTML version. The game is now called Rizolopy.

Branch: `merge/rizalopoly-progress`, created from `origin/release/full-game` at `8d80d4d`.

---

## 0. What I found before planning

### 0.1 Where "their" game lives

| Ref | What it contains |
| --- | --- |
| `main` (= `origin/main`, `2b947cf`) | Only `README.md`, `data/*.json` (board, characters, 12 NOLI + 12 FILI cards, 20 quiz questions), `data/README.md` and `docs/RULES.md` (a rules spec). **There is no game code on main.** |
| `origin/release/full-game` (`8d80d4d`, 27 Nov) | The playable game: Vite + Phaser 3 + GSAP + Howler + MQTT, about 6,000 lines of plain JavaScript in `src/`. This is the newest work: PRs #7 to #10 were merged here and not into main. |
| local `release/full-game` (`2bd593f`) | Stale. It is 4 merges behind `origin/release/full-game`. I did not touch it. |
| `claude/project-thread-*` | Feature branches that are already merged into `origin/release/full-game`. |

`main` and `release/full-game` only share the initial commit. Main's `data/` and `docs/RULES.md` are **not** in the game branch. So that nothing is lost, I propose to merge `main` into the merge branch (see Stage 1). The only file in both is `README.md`.

### 0.2 Where "my" game lives

`reference/rizalopoly.html` **does not exist** in this repo. I found three candidates in the Downloads folder:

| File | Date | Lines | Matches the description? |
| --- | --- | --- | --- |
| `Rizalopoly.html` | 23 Nov | 228 | No (older, has no `rz_*` storage keys) |
| `Rizalopoly (1).html` | 24 Nov | 348 | No (older, has no `rz_*` storage keys) |
| `Rizalopoly (2).html` | 26 Nov | 617 | **Yes.** It has all 10 pages and the 7 `rz_*` keys, plus CH, GR, SQ, NOLI, FILI, QZ, CHD, ARCH, TL, LB and ACH |

I surveyed `Rizalopoly (2).html`. **However, this file does not include some fixes your brief describes**, so it may not be your latest copy:

- `finishGame` always records the game and counts a win whenever player 0 is ranked first. It has **no "turns ≥ players" rule and no "a tie is not a win" rule.**
- `.cn.tl` (cover corner) and `.tl` (timeline) still collide. This is visible in a screenshot: the top-left ornament on the Home cover is out of place.
- `Medal` always sets an inline `--s` (default `"2.4em"`), so `.med.big` never gets its 112px size from CSS.
- Settings toggles use `setSet({...set,[k]:v})`, which is not functional setState.
- Modals have no `role="dialog"`, no focus trap and no Escape handling.

→ **Q1** below asks which file is the reference.

### 0.3 Baseline: what runs today (their branch, Node 24.18, npm 11.16)

| Check | Result |
| --- | --- |
| `npm ci` | ✅ 68 packages, 0 vulnerabilities |
| `npm run build` | ✅ `dist/index.html`, 2.8 MB (1.19 MB gzip), built in 1.7 s |
| lint | ⚪ No script, no config, no linter installed |
| typecheck | ⚪ Plain JavaScript, no `tsconfig` |
| tests | ⚪ **No tests on any branch.** `src/net.js` mentions "automated tests" (a `?broker=` override) and `game.js` exposes `window.__rizalopoly`, but no test files exist |
| Browser | ✅ Headless Chrome (installed at `C:\Program Files\Google\Chrome`) rendered both their `dist/index.html` and my HTML file at 1440×900. Edge is also installed. Neither game was played through: these were home-page screenshots only |

---

## 1. Feature matrix

| Area | Theirs (Rizolopy, `release/full-game`) | Mine (Rizalopoly, single HTML) |
| --- | --- | --- |
| **Stack** | Vite 8, plain JS modules, Phaser 3 (canvas), GSAP, Howler, mqtt.js, qrcode-generator. Single-file build | React 18 + TSX transpiled **in the browser** by Babel standalone. React, ReactDOM and Babel come from cdnjs; fonts come from Google Fonts. Needs a network connection to start |
| **Board** | Phaser canvas: 3D dice, hopping tokens, flying cards, confetti, Filipino motifs (capiz centre, banig frame, baybayin). Plus a DOM preview board on the landing page | CSS-grid 9×9 board, inline SVG glyph per space, world-map centre, owner flags, portrait tokens. Click any space for its deed |
| **Same 32 spaces?** | Yes: same names, same order, **same prices** (60 to 360), same `gridPos` path | Yes |
| **Rules** | Doubles, exile-as-jail, auctions, landmarks, mortgages, trading, raise-funds and bankruptcy to the creditor (see §2) | Buy or skip, flat rent, money-only cards, ₱50 quiz, bankruptcy to the bank, Finish Game button (see §2) |
| **AI** | `ai.js` + `trade.js`: Easy/Hard; decides buy, bid, exile, build, mortgage lifts, quiz answers (55% / 85%) and trades; speed setting | `aiBuy` with Easy/Normal/Hard; Quiz Corner success 35/50/75%; never uses the quiz button |
| **Cards** | 8 NOLI + 8 FILI with money, collect-from-each, pay-each, move-to, move-back, exile and keep-to-escape effects. Shuffled decks, no repeats until a deck is empty. Each card has a fact | 4 NOLI (+₱200/100/75/50) + 4 FILI (−₱50/100/75/25), random draw with replacement. Each card has a fact |
| **Quiz** | 22 questions, answers shuffled, no explanation text, ₱100, Quiz Corner only | 5 questions with an explanation each, ₱50, Quiz Corner **plus a Rizal Quiz button once per turn** |
| **Pages / screens** | Landing, Setup, Online lobby, Certificate, Game. Rules and About are modals; the tutorial is an overlay. No URL routing (only `?room=CODE` join links) | 10 hash routes: home, play (Setup + Lobby), rules, people, archive, honors, profile, prefs, game, results |
| **Content pages** | None beyond About and Rules | Character dossiers (CHD), 8-chapter Historical Archive (ARCH, TL), leaderboard, profile, achievements |
| **Online** | **Real:** host and guests on separate phones through free public MQTT brokers (emqx, hivemq, mosquitto test server), 4-letter code + QR, CPU seats online, chat with word filter, host resume | **Simulated** and labelled as such: room code, seats "join" on a timer, all opponents are CPUs |
| **Tutorial** | Interactive first-game tutorial (376 lines) | None |
| **Certificates / results** | Canvas certificate (PNG download / print), up to 40 kept, "Completed" badge on landing | Results page (ranking, laurel, stats bars), records list, 8 achievements, sample leaderboard + your own row |
| **Art** | Generated SVG portraits and emblems (`tools/art/*.mjs` → `src/assets/svg/`), Fluent Emoji 3D WebP fallbacks (MIT), PNG icons, web manifest | All inline SVG: `G` glyph paths, `GL` map, `PD` portraits, Board, WorldMap, Die, Badge, Ico, Portrait, Medal. No image files |
| **Visual identity** | Maroon `#6e1a2c`, green `#1e4d3a`, gold `#b8913a`, cream `#f8ecd4`; Playfair Display + Lato (+ Noto Sans Tagalog) via @fontsource | Parchment `#F3E9D2`, burgundy `#702F36`, forest `#29483B`, antique gold `#B08A45`; Playfair Display + EB Garamond + IM Fell English SC via Google Fonts |
| **Persistence** | `rizalopoly-save-v1` (one save), `rizolopy-certificates`, `rizalopoly-muted`, `rizalopoly-music`, `rizalopoly-tutorial-seen`, `rizolopy-chat-hidden`, `rizolopy-online-profile`; sessionStorage `rizolopy-cid` | `rz_set`, `rz_prof`, `rz_prog`, `rz_ach`, `rz_games`, `rz_last`, `rz_save` |
| **Settings** | 🔊 and 🎵 buttons in the game sidebar | Settings page: sfx, music, animations, reduced motion, 3 notification toggles, 3 board-info toggles, reset all data |
| **Responsiveness** | Breakpoints at 1000/700/600/560/380 px, phone money bar, container-query units on the board | Flex-wrap layout, board `min(94vw,84vh,780px)`, burger nav below 860 px, scrolling tables |
| **Accessibility** | Modal has `role="dialog" aria-modal`; first button gets focus; Space/Enter rolls or ends the turn; aria-labels on inputs; character cards are `role=button`. **No** focus trap, no Escape (except chat). Reduced motion is CSS-only: GSAP and Phaser tweens ignore it. The canvas board is not exposed to screen readers | `role="switch"` toggles and `:focus-visible` outlines. **No** dialog role, focus trap or Escape on modals. Board cells and property chips are clickable `div`/`i` elements that cannot be reached by keyboard |
| **Tests** | None | None |
| **Deploy** | `vercel.json` (live at rizolopy.vercel.app); GitHub Pages workflow (triggers on push to `main`) | None |

---

## 2. Rule differences, listed explicitly (none resolved silently)

The two versions share the same board but play by different rules. Your brief's rule list matches **mine**. Their README and `docs/RULES.md` on main (which says "confirmed by Khalil, 26 Nov 2026") match **theirs**. Every difference:

| # | Topic | Theirs | Mine (= your brief) |
| --- | --- | --- | --- |
| R1 | Direction wording | Rules text says "counter-clockwise" | Rules text says "clockwise". **Both use the same `gridPos` path** (START at bottom right, then along the bottom to the left), so only the wording differs; that path is clockwise |
| R2 | Doubles | Roll again; three doubles sends you to Dapitan Exile | No effect |
| R3 | Dapitan Exile (space 8) | Jail: leave by paying ₱50, using Blumentritt's letter or rolling doubles (3 tries) | Rest space, nothing happens |
| R4 | Skipped property | Goes to **auction** (opening bid ₱10, raises of +10/50/100) | Stays unowned. **No auctions** |
| R5 | Base rent | `round(price / 10)` | `Math.round(price / 50) * 5` |
| R5a | Rent examples | Calamba 6, Biñan 7, UST 11, Intramuros 12, Madrid 14, Heidelberg 18, Berlin 19, Bagumbayan 36 | Calamba 5, Biñan 5, UST 10, Intramuros 10, Madrid 15, Heidelberg 20, Berlin 20, Bagumbayan 35 |
| R6 | Full colour group | ×2 if the group has no landmarks; a mortgaged place charges ₱0 | ×2 always |
| R7 | Buildings | Up to 3 landmarks per place (rent ×5 / ×12 / ×25), cost half the price, built evenly, sold back at half | **None** |
| R8 | Mortgages | Half the price; lifting costs +10% | None |
| R9 | Trading | Places, Piso and letters; up to 3 offers per turn | None |
| R10 | Cards | Movement, exile, collect/pay-each, keep-card effects; shuffled decks | Money only, applied immediately; random draw with replacement |
| R11 | Quiz reward | **₱100**, Quiz Corner only | **₱50**, Quiz Corner + a Rizal Quiz button once per turn |
| R12 | CPU quiz accuracy | Easy 55%, Hard 85% | Easy 35%, Normal 50%, Hard 75% |
| R13 | Can't pay | Bank mortgages places and sells landmarks automatically. If still short: bankrupt, remaining cash **and places go to the creditor** (or the bank if owed to the bank) | Payment always goes through. If cash < 0: bankrupt, places **return to the bank**. The owner still receives the full rent |
| R14 | Net worth | Cash + price (minus mortgage value if mortgaged) + landmark costs. Bankrupt players rank as −1 | Cash + price of owned places. Bankrupt players count as 0 |
| R15 | Game end | Last player standing, or round limit (10 / 20 / none). "Quit" saves and leaves; there is **no Finish Game** | Last player standing, round limit (10 / 20 / open), or **Finish Game** |
| R16 | Round limit counted as | `G.round` goes up when play wraps to seat 0; the game ends when `round > maxRounds` | Ends when `turns >= rounds × players`, where players includes bankrupt seats, so real rounds stretch after a bankruptcy |
| R17 | Ties | First in a stable sort wins (lower seat index) | Same in the file (stable sort, lower id). Your brief says **a tied top worth is not a win**, which the file does not do |
| R18 | When a game counts | Every game that reaches the winner screen earns certificates | Every finished game is recorded. Your brief says **only if turns ≥ number of players**, which the file does not do |
| R19 | Starting money | 1,000 / 1,500 / 2,000 / 3,000 or custom 500 to 10,000 (steps of 50) | 1,000 / 1,500 / 2,000 (the online lobby is fixed at 1,500) |
| R20 | Seats | Any mix of humans and CPUs; computer speed setting | Local = all humans; vs computer = 1 human + 1 to 5 CPUs at one difficulty |
| R21 | Difficulty levels | Easy, Hard | Easy, Normal, Hard |

Same in both: 2 to 6 players, ₱200 for passing or landing on START, buy at list price, unique characters, highest net worth wins, NOLI/FILI on spaces 2, 6, 11, 18, 25 and 28, Quiz Corner at 24, Café Rest does nothing.

---

## 3. Recommendation: how to merge two games with different rules

This is the main decision, so I am asking it first (**Q2**).

**Option A, recommended: one site with two rule sets, nothing lost.**
- **Full rules** = their Phaser engine, unchanged in behaviour: auctions, landmarks, trading, mortgages, exile, real online play, tutorial and certificates. It is the default on the Play page.
- **Classic rules** = my React game, ported exactly, with your rule list (no auctions, no buildings, ₱50 quiz, Finish Game).
- The Rules page has two tabs, and each tab describes only what that engine does.
- Shared around both engines: my pages (Home, Characters, Archive, Leaderboard, Profile, Settings, Results), records, achievements and visual identity.
- Why: it is the only option that keeps their work **and** preserves your logic exactly. The group can later remove either engine in its own pull request.
- Cost: two game screens to maintain, and players have to pick a rule set.

**Option B: their engine only.** Your Game component and its rules are retired. Your pages, records and achievements wrap their engine. The Rules page describes their mechanics only.
- Simpler to maintain.
- Drops your rules and the Finish Game and quiz buttons. It needs your approval because it removes a feature of yours (allowed by "keep theirs unless mine is clearly better").

**Option C: your engine only.** Not recommended: it discards their rules, online play, tutorial and certificates, which your brief forbids.

The rest of this plan assumes **Option A**. Under B, the Classic game screen and its rules tab simply drop out.

---

## 4. Overlaps: which version to keep, and why

| Overlap | Keep | Why |
| --- | --- | --- |
| Build tooling | **Theirs** (Vite, single-file build, Vercel config) | It works, and it replaces Babel-in-browser as you asked. My code becomes `.ts`/`.tsx` compiled by Vite |
| Game engine | **Both** (Option A) | See §3 |
| Board in the game | Each engine keeps its own board | Their Phaser board is tied to their animations; my SVG board is tied to my Game component |
| Landing page | **Mine**, with their unique pieces moved in: Play Online, Tutorial, "Resume saved game" and the "Completed" certificate badge | Mine has the nav, archive teasers and honors. Their buttons and badge are features that must stay |
| Play / setup | **My Play page "doors"** (Local / vs Computer / Online), plus a **rule-set choice**. Full rules opens **their** setup screen; Classic opens **my** Setup | Mine is clearer for choosing a mode; their setup has mixed seats, custom money and CPU speed, which must stay |
| Online | **Theirs (real)**, labelled honestly: "uses free public relay servers; no account; nothing is stored by us" | Theirs actually works. Your brief says online "stays simulated", so this conflicts. **Q3** |
| Rules page | **Mine** (illustrated sections), with a tab per rule set. Their rules modal in the game stays | "Only describe implemented mechanics", applied per engine |
| About | **Mine** (modal on Home); their About text goes into it as a paragraph | Avoids duplicate About texts |
| Results | **Mine** for Classic. For Full: **their** winner modal and certificate, **plus** a link to my Results page fed by an adapter | Keeps their certificate flow; gives both engines records and achievements |
| Records, achievements, leaderboard | **Mine**, fed from both engines (Full through an adapter, §5.4) | They don't have these |
| Characters | **Both data sets are kept.** My `CH`/`CHD` drive the Characters page | IDs differ: theirs `josephine`/`mariaclara`, mine `bracken`/`clara`. One mapping table in `src/data/characters.ts` |
| Portraits | **Mine** on all my pages; **theirs** inside the Full engine's canvas, splash and certificate | Your brief: "keep my SVG portraits". Swapping their canvas art changes their look → **Q6** |
| Data (groups, notes, cards, quiz) | **Each engine keeps its own data, unchanged** | Group names, notes, cards and quiz banks differ (e.g. "Childhood" vs "Early Life", ₱100 vs ₱50). Merging content means choosing historical wording, which I should not do silently. Differences are listed for the group to settle later. Main's `data/*.json` (a third data set, unused by either build) is kept as is |
| Visual identity | **Mine** (parchment, burgundy, forest, antique gold; Playfair Display, EB Garamond, IM Fell English SC) | Your brief. I map their CSS variables to mine (`--maroon` → `--bur`, etc.) instead of rewriting their CSS. Lato stays loaded because Phaser draws canvas text with it |
| Fonts | **@fontsource** (their approach): add `@fontsource/eb-garamond` and `@fontsource/im-fell-english-sc` | Works offline and inside the single-file build; no Google Fonts CDN |
| Sound | **Theirs** (Howler + synth fallback) for Full; **mine** (WebAudio tones) for Classic. Both obey one setting | One `rz_set.sfx` / `rz_set.music` setting drives both (§5.5) |
| Settings | **Mine** (Settings page) as the single source, `rz_set` | Their 🔊/🎵 buttons stay and write to the same setting |

**Nothing of theirs is deleted.** These files of theirs would be **edited** (not removed), each in its own commit:

| File | Edit | Why |
| --- | --- | --- |
| `index.html` | Static screens move out into templates mounted by the app; title and meta stay | So the React shell owns the page and their screens mount inside it |
| `src/main.js` | Becomes `src/main.tsx` (same font imports, plus mine) | Single entry point |
| `src/game.js` | `boot()` takes a container and a small API (`onFinish`, settings, `goHome`) instead of grabbing `#landing` etc. Rules unchanged | Mounting inside the shell; records/achievements adapter |
| `src/fx.js` | Reads and writes `rz_set` sound/music (migrating once from their keys) and honours reduced motion | One settings source |
| `src/style.css` | Their variables point to my tokens; selectors scoped under `.rzf` | Visual identity; avoids `.board`, `.modal` and `.btn` collisions with mine |
| `package.json` | New scripts and dependencies (§6) | Tooling |
| `README.md` | Rewritten, with a credits section | Your brief |

Their landing screen markup (`#landing` in `index.html`) is the only piece that gets **replaced** (by my Home page). Every button and badge on it moves over. → **Q4** asks you to approve this.

---

## 5. Module layout

My file is ported into `src/` with **the array names and shapes unchanged**. Their files stay where they are, so their history and blame are preserved. Moving theirs into `src/full/` would be tidier: **Q8**, default no.

```
reference/rizalopoly.html      the exact file you confirm (Q1), committed unchanged for provenance
src/
  main.tsx                     entry: @fontsource imports (theirs + mine), styles, mounts <App/>
  app/
    App.tsx                    hash router (home, play, rules, people, archive, honors, profile, prefs, game, results)
                               + new routes for Full screens: full-setup, online, certificate, full-game
    Nav.tsx  Foot.tsx  Page.tsx
    Modal.tsx                  role="dialog", aria-modal, labelled, focus trap, Escape closes (info dialogs only)
    Toast.tsx
  data/
    types.ts                   Ch, Sq, Group, Card, Quiz, CharDossier, ArchChapter, TimelineEntry, LbRow, Achievement
    characters.ts              CH, CHD, plus ID_MAP to their ids (bracken↔josephine, clara↔mariaclara)
    board.ts                   GR, SQ (with the cnt / P / N / F / C builders kept as in the file)
    cards.ts                   NOLI, FILI
    quiz.ts                    QZ
    archive.ts                 ARCH, TL
    leaderboard.ts             LB (labelled sample data)
    achievements.ts            ACH, PROG0, EURO
  components/
    art/
      glyphs.ts                G, GL
      portraits.tsx            PD, Portrait
      Ico.tsx  Medal.tsx  Die.tsx (PIPS)  Badge.tsx (ROS)  WorldMap.tsx  Board.tsx  MiniTile.tsx  CardView.tsx
    CharCard.tsx  SqInfo.tsx  Quick.tsx  Sw.tsx  Opt.tsx
  pages/
    Landing.tsx  Play.tsx (Setup, Lobby)  Rules.tsx  People.tsx  Archive.tsx  Honors.tsx
    Profile.tsx  Prefs.tsx  Results.tsx
    Game.tsx                   Classic engine UI (my Game component, ported as is)
    FullGame.tsx               mounts their engine into a div; mounted once and kept alive (their boot() adds document-level listeners)
  game/
    logic.ts                   pure: pos, worth, rentOf/rent, aiBuy, mkPlayers, addProg, finishGame, lbRows, chOf
    useExtras.ts               my useExtras hook (autosave, live achievements, turn toasts, finish)
    fullAdapter.ts             their finished-game state → my finishGame input (records, achievements, results)
  lib/
    storage.ts                 LS and the key constants rz_*
    audio.ts                   tone, snd, music (Classic) + bridge to their FX
    format.ts                  piso, fmt, roman
  styles/
    tokens.css                 my :root variables; their variables mapped onto them
    base.css                   my global element styles
    classic.css                my component classes, all prefixed rz- (e.g. .rz-board, .rz-bc--tl, .rz-cn--tl, .rz-timeline)
  (their files, unchanged in place: ai.js, art.js, board.js, certificate.js, chat.js, data.js, filter.js,
   fx.js, game.js, money.js, net.js, online.js, trade.js, tutorial.js, *.css, assets/)
tests/
  unit/*.test.ts               Vitest
  e2e/smoke.spec.ts            Playwright
```

### 5.1 Porting rules I will follow

- **Faithful first.** Each component is ported with the same JSX, state and effects. Types are added (no `any` where a real type is known), but behaviour is not changed. `gr` + `up(fn)` stay exactly as they are in Game.
- **Tests before refactor.** Characterization tests are written against the faithful port first. Only then are `land` / `roll` / `endTurn` / `buy` pulled out into pure reducers in `game/logic.ts`, and the same tests must still pass.
- **Bug fixes are separate commits**, each named after the pitfall, so you can review or revert any one of them:
  1. `.tl` collision: prefix and rename classes.
  2. `Medal` sets no inline `--s` when no size is given.
  3. Settings toggles use functional setState (`setSet(s => ({...s, [k]: v}))`).
  4. Modals get dialog role, focus trap and Escape.
  5. `finishGame` gets the counting rule (turns ≥ players) and the tie rule (a tied top worth is not a win), **only if you confirm in Q1/Q5**, because the file does not do this today.
- **Randomness and time** (`Math.random`, `Date.now`, `setTimeout`) are injected in `logic.ts`, so tests are deterministic. Defaults keep the current behaviour.

### 5.2 CSS collisions to fix

| Class | Mine | Theirs | Fix |
| --- | --- | --- | --- |
| `.tl` | board corner `.bc.tl`, cover corner `.cn.tl` **and** timeline `.tl` | — | `rz-` prefix + BEM corners |
| `.board` | my grid board | their DOM preview board | `rz-board` |
| `.modal` / `.mod` / `.ov` | `.mod`, `.ov` | `.modal`, `.modal-backdrop` | `rz-` prefix; theirs scoped under `.rzf` |
| `button` element styles | global `button{…}` | `.btn` classes | My global button rule is scoped to `.rz-app`, so their `.btn` keeps its look |
| `.panel`, `.row`, `.note`, `.lab`, `.chip`, `.toast`, `.round` | various | some overlap | all of mine prefixed |
| body classes | `noanim`, `reduce`, `hp`, `hf`, `hn` | — | kept, renamed `rz-noanim` etc. |

### 5.3 Routing

Hash routes from my file stay. Their join links use the query string (`?room=ABCD`), which doesn't clash. On load, `?room=` opens the Online route.

### 5.4 Records and achievements for Full-rules games (adapter)

When a Full game reaches its winner screen, `fullAdapter.ts` turns their state into the shape my `finishGame` expects:
- worth uses **their** net-worth formula, so ranking matches their winner screen;
- `turns` comes from their round and turn counters;
- `st[0]` is built from their per-player `stats`.

Their stats don't split NOLI and FILI draws, and they don't track visited spaces, Calamba or group completion. I would **add** these counters to their `newStats()` and to the points where they draw, move and buy. These are additive, logic-free edits. In Full games, "player 0" for records means the first human seat (or your own seat online).

### 5.5 Settings bridge

`rz_set` is the single source of truth:
- `sfx` / `music` call their `FX.setMuted` / `FX.setMusic`. Their old keys are read once for migration and then left in place.
- `anim: false` or `reduce: true`, or the OS reduced-motion setting, sets GSAP's global time scale very high and shortens Phaser tweens, so animations end at once. This is a new edit to `fx.js` / `board.js`.
- "Reset all local data" also clears their save, certificates and tutorial flag. **Q7**

---

## 6. New dependencies (I need your OK: you said no heavy ones without asking)

| Package | Kind | Why | Size note |
| --- | --- | --- | --- |
| `react`, `react-dom` 18 | runtime | Your pages are React; rewriting them in vanilla DOM would risk behaviour changes | About 45 KB gzip, compared with Phaser's ~350 KB gzip already in the bundle |
| `@vitejs/plugin-react` | dev | TSX/JSX transform in Vite | build only |
| `typescript`, `@types/react`, `@types/react-dom` | dev | `npm run typecheck` (`tsc --noEmit`); their JS is not type-checked (`allowJs`, `checkJs: false`) | build only |
| `@fontsource/eb-garamond`, `@fontsource/im-fell-english-sc` | runtime (fonts) | Your fonts, offline | a few hundred KB of woff2 inlined into the single-file build |
| `vitest` | dev | unit tests | build only |
| `@playwright/test` | dev | smoke test + screenshots. Uses the **installed Chrome** (`channel: "chrome"`), so no browser download | build only |
| `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks` | dev | `npm run lint`; they have no linter today. Their JS would be linted with a light rule set, and nothing in their files is changed just to satisfy lint | build only |

Alternative if you want the bundle as small as possible: `preact` + `preact/compat` (~5 KB) instead of React. Same code, small risk of compat quirks. **Q9**

New scripts: `typecheck`, `lint`, `test`, `test:e2e`, `screenshots`. Existing scripts keep their behaviour.

---

## 7. Stages and commits (after approval)

Each stage ends with `build`, `lint`, `typecheck` and `test`, and I fix failures before moving on. Commits are small and each covers one area. Nothing is pushed unless you ask.

| Stage | Commits |
| --- | --- |
| 1. Bring everything onto the branch | Merge `main` into the branch (brings `data/`, `docs/RULES.md`; README conflict resolved by keeping theirs until Stage 9). Commit `reference/rizalopoly.html` as is. Add tooling and dependencies (§6) with empty test suites passing |
| 2. Data | `src/data/*.ts` verbatim with types; a test that the 32 spaces, prices and group counts match the file |
| 3. Logic + tests | `game/logic.ts` (functions already top-level in the file); unit tests for rent, aiBuy, finishGame (counting + ties), achievements, lbRows |
| 4. Art | `components/art/*` |
| 5. Shell, pages, styles | App, router, Nav, pages, prefixed CSS, tokens; Classic game playable end to end |
| 6. Integrate their engine | Their screens mount inside the shell; landing merged; settings bridge; Full-game adapter for records and results |
| 7. Fixes | One commit per pitfall (§5.1), reduced motion for GSAP and Phaser, then the Game reducers refactor under the existing tests |
| 8. E2E + screenshots | Playwright smoke test (all pages; local / vs-computer / online starts; take a turn; buy; save and continue; finish; results; settings after reload). Screenshots at 1440×900, 1280×800, 768×1024 and 390×844 (phone emulation) for every page and the active game, checked for horizontal overflow, overlaps and unreadable tiles |
| 9. Docs | README: how to run, structure, what came from each version, credits for both authors (names from you, Q10) |
| 10. Rename (optional) | One separate commit (§8) |

The Playwright "online" test can only cover the **Online lobby and room creation** offline. A real two-device game needs a public MQTT broker. I can run a local broker for the test (their `?broker=` override exists for this), but that needs `aedes` or similar as one more dev dependency. **Q11**

---

## 8. Naming: every place the name appears (nothing renamed yet)

Note: their spelling in the code is **"Rizolopy"** (no "-oly"), not "Rizolopoly". Some of their storage keys already use "rizalopoly".

**User-visible (shown on screen or in files people see)**
- `index.html:6` `<title>Rizolopy</title>`, `:12` meta description, `:21` `<h1 class="logo">RIZOLOPY</h1>`, `:38` preview board centre `RIZOLOPY`, `:56` footer
- `public/site.webmanifest:2-3` `name`, `short_name`
- `src/board.js:178` Phaser board centre text `RIZOLOPY`
- `src/certificate.js:145` canvas text `RIZOLOPY`, `:172` "completed a full game of Rizolopy", `:215` seal text, `:270` download filename `Rizolopy-certificate-*.png`
- `src/game.js:1358-1359` About modal, `:1807` "New to Rizolopy?"
- `src/online.js:121` "Players open Rizolopy…"
- `src/tutorial.js:38` "Welcome to Rizolopy!"
- `README.md:1` heading, `:48` link `rizolopy.vercel.app`
- `LICENSES.md:5`
- Icons (`public/*.png`, `favicon.ico`) show only a letter **R**, so no artwork change is needed

**Code and storage identifiers (renaming these has side effects)**
- `package.json:2` and `package-lock.json` (2 places): `"name": "rizolopy"`
- localStorage: `rizolopy-certificates` (certificate.js:15), `rizolopy-chat-hidden` (chat.js:19), `rizolopy-online-profile` (online.js:10). Already "rizalopoly": `rizalopoly-save-v1` (game.js:17), `rizalopoly-muted` / `rizalopoly-music` (fx.js), `rizalopoly-tutorial-seen` (tutorial.js:8)
- sessionStorage `rizolopy-cid` (net.js:44)
- **MQTT topic prefix `rizolopy/v1/`** (net.js:20): changing it means the new build can't join rooms hosted by the live build
- `window.__rizalopoly` test hook (game.js:1872), already "rizalopoly"
- File header comments in `ai.js, art.js, board.js, certificate.js, chat.js, data.js, filter.js, fx.js, game.js, net.js, online.js, trade.js, tutorial.js, tools/art/build.mjs, emblems.mjs, portraits.mjs`

**On `main`** (arrives with the Stage 1 merge): `README.md:1` "RIZLIFE_Rizolopy"; `data/README.md`, `data/board.json` and `docs/RULES.md` already say "Rizalopoly" (`RULES.md:134` asks this same question).

**Outside the repo (I can't and won't change them):** GitHub repo `khalilgalido/RIZLIFE_Rizolopy`, Vercel domain `rizolopy.vercel.app`.

**My ported code** says "Rizalopoly" / "RIZALOPOLY" everywhere. Until the rename commit, the site will show both spellings (my pages "Rizalopoly", their screens "Rizolopy"), because you said not to rename yet.

**Proposed rename commit (accept or reject as one commit):**
- Change every user-visible string, the package name, the manifest and the comments to **Rizalopoly**.
- **Keep** the storage keys and the MQTT prefix unchanged, so saved games, certificates and online play with the live build still work. Optionally, add read-old/write-new migration for the three `rizolopy-*` localStorage keys.
- Leave the URLs alone and mention them in the README.

---

## 9. Risks

1. **The reference file may not be your latest copy** (§0.2). If I port the wrong one, fixes you already made would be lost.
2. **Their `game.js` is a single 1,873-line closure** with document-level listeners and hard-coded element IDs. Mounting it inside a React page needs care: mount once, never unmount, show and hide by route. A double mount would double every event handler.
3. **Two engines = two sets of behaviour** for players and for maintainers (Option A).
4. **Real online play goes through public test brokers** run by third parties. Player names and chat pass through servers nobody in the group controls, and anyone who guesses a room topic can read them. This is a privacy note for a classroom game, and it is not something this merge introduces.
5. **Reduced motion:** their GSAP and Phaser animations ignore it today. My fix (§5.5) touches their animation code.
6. **CSS:** two global stylesheets with overlapping class names. Mitigation: prefix mine and scope theirs; Playwright screenshots catch regressions.
7. **Bundle size:** already 2.8 MB, mostly Phaser and inlined art. React plus fonts adds roughly 0.3 to 0.5 MB.
8. **Content honesty:** the two versions phrase some facts differently (e.g. Fili: Binondo, Leonor Rivera, the Noli ban). I won't edit either side's history text in this merge; differences go into a short list in the README for the group to check. I have **not** fact-checked either data set.
9. **Which branch the PR targets:** Vercel's tracked branch is unknown to me. The GitHub Pages workflow builds `main`, but `main` has no game code.
10. **Phaser canvas text depends on Lato.** If I change fonts globally, their board must keep Lato (it is loaded before boot).

---

## 10. Open questions (please answer by number)

- **Q1. Reference file.** Is `Downloads\Rizalopoly (2).html` (26 Nov, 617 lines) the right file? It lacks the finishGame counting and tie rules and the pitfall fixes your brief describes. If you have a newer copy, please put it at `reference/rizalopoly.html`.
- **Q2. Engine.** Option A (both rule sets, Full = theirs as default, Classic = yours), B (theirs only), or something else?
- **Q3. Online.** Their real online play conflicts with "online stays simulated". Keep theirs, honestly labelled as real play through public relay servers, and drop my simulated lobby? Or keep both (Full → real, Classic → simulated)?
- **Q4. Landing.** OK to replace their landing screen with my Home page, carrying over Play Online, Tutorial, Resume and the Completed badge?
- **Q5. Rule fixes in Classic.** Apply your brief's "turns ≥ players" counting rule and "tie is not a win" rule as separate commits, even though the file does not do them today? And should mid-game achievement unlocks in `useExtras` also wait for the counting rule?
- **Q6. Portraits in the Full engine.** Keep their portraits inside the canvas, splash and certificate (my recommendation, so their look is untouched), or swap in mine?
- **Q7. Reset all data.** Should it also clear their save, certificates, tutorial flag and online profile?
- **Q8. File layout.** Leave their files in `src/` as they are (default), or move them to `src/full/` in one pure-move commit?
- **Q9. Dependencies.** OK to add React 18 (or Preact?), TypeScript, Vitest, ESLint, Playwright (using the installed Chrome) and the two @fontsource packages?
- **Q10. Credits.** What names should I credit for each version? Their README lists Rico Albania, Sheila Cheng, Joshmar Clavero, Khalil Galido, Gwyneth Salud and Nina Ramos "for RIZLIFE". I won't assume who wrote what.
- **Q11. Online test.** May I add a small local MQTT broker (`aedes`) as a dev dependency so the smoke test can cover a real two-tab online game? Otherwise the test stops at creating a room.
- **Q12. Pull request target.** When this is ready, should the PR go to `release/full-game` or `main`?
- **Q13. Group names and other data differences.** Leave each engine's content as is for now (default), or do you want one wording picked for, e.g., "Childhood" vs "Early Life"?
