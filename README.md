# TIMEGLASS: Shift Time to Reveal Hidden Differences — 4 Scenes, 8 Moments, 32 Differences, 3 Hints

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![entry](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/GeMseN-Test/timeglass-spot-difference.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/GeMseN-Test/timeglass-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/GeMseN-Test/timeglass-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) on make.fun.

## The idea

Same place. Different moment. Hidden differences.

Two near-identical illustrated panels sit side by side — but each scene
exists at two moments in time. A serving tray slides across the bakery
counter, the Midnight Express departs and uncovers the station wall, the
theatre curtain rises, the observatory chart screen slides on its rails.
Both panels always shift together, so ordinary movement is never a
difference. The real decision: keep hunting this moment, or shift time
and trade the differences you can see for the ones concealed behind the
moving object? Found differences stay found even while concealed, and the
SHIFT TIME button always tells the truth: how many unfound differences
are visible now, and how many are concealed until you shift.

## Content (all numbers real)

- **4 scenes**: The Morning Bakery (EASY, 150s), Midnight Express
  (MEDIUM, 140s), The Velvet Theatre (HARD, 130s), The Last Observatory
  (EXPERT, 120s)
- **8 moments**: 2 per scene (07:00→07:01, 07:42→07:43, 19:59→20:00,
  23:58→23:59)
- **32 differences**: 8 per scene — 4 visible in both moments, 2 only
  before the shift, 2 only after it
- **3 hints** shared across the whole campaign; a hint rings a search
  area for 4 seconds, costs 15 seconds, and is never spent when nothing
  unfound is visible in the current moment (it tells you to shift)
- Scoring: +100 per find, −5 seconds per wrong click, +1 per second
  left when a scene clears

## Controls

- **Click** a difference in either panel to mark it (numbered mint ring
  appears on both panels)
- **SPACE** or the SHIFT TIME button: shift both panels one minute
- **H**: hint · **R**: restart campaign · **Enter**: next scene

## Run it

Serve the repo with any static file server (for example
`python3 -m http.server`) and open `game/index.html` in a desktop
browser — static files, no network requests, no build step. All art is drawn in canvas code; all sound is procedural
WebAudio. `main.ts` (Node 22) hands the game in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with
the kit's `buildDossier`.

## Source layout

- `game/src/differences.js` — the 32 difference definitions
- `game/src/scenes.js` — 4 illustrated dioramas, 8 time states
- `game/src/props.js` — shared canvas drawing helpers
- `game/src/renderer.js` — HUD, panels, markers, overlays
- `game/src/main.js` — campaign state and rules
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — procedural sounds
- `game/src/shots.js` — screenshot presets that play real moves
- `test/bot.mjs` — headless logic test: a bot finds all 32 differences
  through both moments of every scene and verifies the counters

MIT licensed.
