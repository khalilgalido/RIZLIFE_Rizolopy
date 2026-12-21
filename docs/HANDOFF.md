# Hand-over

For the team that takes over the merged game. State of 21 December 2026, branch `merge/rizalopoly-progress`, meant for a pull request into `release/full-game`. `main` was not touched.

## In short

The HTML version is now a React and TypeScript app and the main page. The Phaser game is unchanged and opens from a link at the bottom of every page (`legacy.html`). All checks pass; see "What was tested".

**Before you merge or publish**

1. **The live site will change.** Until now https://rizolopy.vercel.app has shown the Phaser game as it is on `release/full-game`. After the merge it is expected to open on the new game, with the Phaser game at `/legacy.html`. Old room links and QR codes (`?room=…`) are passed on to it. Which branch Vercel publishes is a setting in the Vercel project, and we could not look at it.
2. **Fill in the credits** in the README: "HTML/UI version author(s): TODO confirm names".
3. **Look at the two rule changes** below, and at the uncertain points in [FACT_CHECK.md](FACT_CHECK.md).

**Why `release/full-game` and not `main`.** `main` is the default branch, but it holds only the `data/` files, a rules plan and a README. The game and its last four pull requests (#7 to #10) are on `release/full-game`. This branch contains everything from both. If it later goes to `main`, note that `.github/workflows/deploy.yml`, which came with the Phaser version, then runs for the first time. It publishes to GitHub Pages, which is not switched on for this repository, so it will fail until someone enables Pages or removes the file.

## What was merged

- `main` into the game branch: the `data/` folder and `docs/RULES.md`. There were no conflicts.
- The HTML version, split into data, art, rules, state, components and pages, plus the improvements listed in section 3 of the brief: accessible dialogs, keyboard play, layouts for desktop, tablet and phone, card and quiz animation, a coloured journal and tie handling.

## What was kept from the Phaser version

Everything: `src/*.js`, `src/style.css`, `src/assets`, `tools`, `data`, `docs/RULES.md`, its icons, its storage keys and its real online rooms. Its page was renamed from `index.html` to `legacy.html`. The new game does not use its engine or its `data/` files.

## What changed in the rules, and why

The Classic rules are the same as in the HTML version, except:

- **Rent from a visitor who cannot pay.** The owner gets only what the visitor has left. Before, the full amount appeared from nowhere.
- **Bankrupt players cannot use the quiz button.** They could still collect ₱50.

Not rules, but noticeable: leaving during a move no longer allows a second roll, Finish Game asks first, the duration counts only playing time, and there are eleven quiz questions instead of five.

## Audit

All nine points were checked: eight were real, and the ninth (stale closures) was a risk without a visible bug. All are dealt with. Sixteen more faults turned up; thirteen are fixed and three are left open, because they belong to the original rules or are harmless. Details, commits and tests: [AUDIT.md](AUDIT.md).

## Fact check

About 60 claims were checked. Five texts were wrong and are corrected: Bracken's birthplace, *Draco rizali*, Simoun's "shop", the date of Rizal's arrest, and what Viola's loan paid for. Seven were uncertain and are softened, among them the year of Leonor Rivera's marriage and Paciano's studies under Burgos. The sources are mostly secondary, and some details rest on student work only. Details and sources: [FACT_CHECK.md](FACT_CHECK.md).

## What was tested, and how

| Check | Result |
| --- | --- |
| `npm run build`, `typecheck`, `lint` | pass |
| `npm test` | 92 of 92 pass. They include 40 seeded games played side by side with the original HTML code and compared at every step |
| `npm run test:e2e`, in installed Chrome | 67 of 67 pass: whole turns, computer opponents (easy and hard), the simulated lobby, cards, quiz, saving, results, settings, reset, keyboard play, and the link to the Phaser game |
| Screenshots of every page and dialog at 1440x900, 1280x800, 768x1024 and 390x844 | Taken by the tests, which also fail when something is cut off or sticks out. They were also looked at one by one, as small copies on overview sheets, and the faults found that way were fixed |

## Not tested

- Firefox, Safari, and real phones or tablets. Phone size was tested in Chrome with touch switched on.
- A screen reader. Labels, focus and keyboard use are tested, but nobody listened to it.
- Sound and music by ear.
- The Phaser version beyond starting a game, and its online rooms. Its code did not change.
- The site as published by Vercel.

## Known gaps

- Three open points in [AUDIT.md](AUDIT.md).
- `src/data.js` in the Phaser version also calls Bracken "Irish-born". It was left alone, as asked.

## The rename

The package name and the README title are now Rizalopoly (commit `40a0874`, first kept apart on `chore/rename-rizalopoly`). The code, storage keys and the online room prefix of the Phaser version, the repository and the web address keep the old name, so saves and rooms go on working.

Assumptions and smaller choices: [DECISIONS.md](DECISIONS.md).
