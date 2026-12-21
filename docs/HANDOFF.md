# Hand-over

For the team that keeps Rizolopy going. State of 21 December 2026. How to run, test and publish the game is in the [README](../README.md); this page holds what else you need to know.

## Where things stand

- The React game is the main page and the Phaser game is the legacy version at `/legacy.html`. Both are live at https://rizolopy.vercel.app since pull request #11 was merged into `release/full-game` (merge commit `e377f5b`).
- The game is called **Rizolopy** everywhere players can see. The HTML version it grew from was called Rizalopoly; what still has that name, and why, is in [DECISIONS.md](DECISIONS.md#names).

## Still to do

1. **Credits.** The README says "TODO confirm names" for the main game's author(s).
2. **License.** None has been chosen for the project's own work.
3. **Default branch.** GitHub opens on `main`, which holds only early data files, a rules plan and a README. The game is on `release/full-game`. Making that the default takes a repository administrator.
4. **Old pull requests.** #1 to #4 are open, but everything in them is already in `release/full-game`.

## Working on it

- Send changes through a pull request into `release/full-game`. Vercel builds a preview for each one, and publishes the branch after the merge.
- Run the tests yourself before merging; nothing runs them for you.
- `.github/workflows/deploy.yml` came with the Phaser version. It publishes to GitHub Pages when something is pushed to `main`. Pages is not switched on, so it would fail there. It does not run for other branches.
- The rules are in `src/game/engine.ts` and `rules.ts`. Tests compare them with `reference/Rizalopoly.html`. If you change a rule or a text on purpose, add it to `src/test/deviations.ts`; otherwise the tests fail.
- Do not rename stored keys (`rz_…` in the main game, `rizalopoly-…` and `rizolopy-…` in the legacy version). Players would lose their games and records.

## Where the main game differs from the HTML version

Two rules changed:

- **Rent from a visitor who cannot pay.** The owner gets only what the visitor has left. Before, the full amount appeared from nowhere.
- **Bankrupt players cannot use the quiz button.** They could still collect ₱50.

Also noticeable: leaving during a move no longer allows a second roll, Finish Game asks first, the duration counts only playing time, and there are eleven quiz questions instead of five.

## Quality

- **Audit:** the nine points of the brief are dealt with. Of sixteen further faults, thirteen are fixed and three are open, because they belong to the original rules or are harmless. See [AUDIT.md](AUDIT.md).
- **Fact check:** about 60 claims were checked, five texts corrected and seven softened. The sources are mostly secondary. See [FACT_CHECK.md](FACT_CHECK.md).
- **Tests:** 92 unit tests and 67 browser tests pass in Chrome, with layout checks at 1440x900, 1280x800, 768x1024 and 390x844. The live site was tried in Chrome after pull request #11: all pages, a game with save and reload, the lobby's "simulated" label, the legacy version, and forwarding of old room links.

## Not tested

- Firefox, Safari, and real phones or tablets. Phone size was tested in Chrome.
- A screen reader. Labels, focus and keyboard use are tested, but nobody listened to it.
- Sound and music by ear.
- The legacy version beyond starting a game, and its online rooms.

## Known limits

- Online play in the main game is a simulation.
- Records exist only in the player's own browser.
- The legacy version still calls Josephine Bracken "Irish-born" (`src/data.js`). She was born in Hong Kong. Its texts were left alone.
