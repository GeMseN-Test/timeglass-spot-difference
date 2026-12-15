// Screenshot presets (?shot=1..4): each one plays a real campaign
// through the same markAt/shiftTime/useHint handlers a player uses,
// clearing earlier scenes first so scores and progress tabs are
// earned, then freezes the clock so the capture is stable.
import { differencesForScene, isVisibleInMoment } from "./differences.js";

function findVisible(api, count, now) {
  const { state } = api;
  let done = 0;
  for (const d of differencesForScene(state.scene)) {
    if (done >= count) break;
    if (state.found.has(d.id) || !isVisibleInMoment(d, state.moment)) continue;
    if (api.markAt(done % 2 === 1, d.x, d.y, now - 900) === "found") done++;
  }
  return done;
}
function findById(api, id, now) {
  const d = differencesForScene(api.state.scene).find((x) => x.id === id);
  return d ? api.markAt(true, d.x, d.y, now - 900) : "missing";
}
function shiftInstant(api, now) {
  api.shiftTime(now - 1000);
  const { state } = api;
  state.moment = state.shifting ? state.shifting.to : state.moment;
  state.shiftValue = state.moment;
  state.shifting = null;
}
function clearCurrentScene(api, now) {
  const { state } = api;
  state.timeLeft = 45;
  findVisible(api, 6, now);
  shiftInstant(api, now);
  findVisible(api, 2, now);
  if (state.phase === "sceneClear") api.advance();
}

export function applyShotPreset(api) {
  const shot = new URLSearchParams(location.search).get("shot");
  if (!shot) return;
  const { state } = api;
  const now = performance.now();
  state.frozen = true;
  if (shot === "1") {
    // Cover: Bakery cleared for real, then Midnight Express 07:42,
    // train present, 3 found, 5 remaining.
    clearCurrentScene(api, now);
    findVisible(api, 3, now);
    state.timeLeft = 102;
    state.message = "Midnight Express · 07:42 — Train hides the station wall. 5 remaining.";
  } else if (shot === "2") {
    // Same station after the shift: train gone, wall revealed, and
    // the fourth marker sits on the newly uncovered trolley wheel.
    clearCurrentScene(api, now);
    findVisible(api, 3, now);
    shiftInstant(api, now);
    findById(api, "exp-wheel", now);
    state.timeLeft = 88;
    state.message = "07:43 — Train departed. Trolley wheel found. 4 remaining.";
  } else if (shot === "3") {
    // Theatre, curtain open, hint ring active, timer pressure,
    // after clearing Bakery and Express for real.
    clearCurrentScene(api, now);
    clearCurrentScene(api, now);
    findVisible(api, 3, now);
    shiftInstant(api, now);
    findVisible(api, 2, now);
    state.timeLeft = 43;
    api.useHint(now);
    state.timeLeft = 28;
    state.message = "Velvet Theatre · 20:00 — Stage revealed. Hint ring active, 3 remaining.";
  } else if (shot === "4") {
    // Campaign victory on the observatory, played through all scenes.
    for (let s = 0; s < 4; s++) {
      state.timeLeft = 60;
      findVisible(api, 6, now);
      shiftInstant(api, now);
      findVisible(api, 2, now);
      if (s < 3) api.advance();
    }
  }
  state.frozen = true;
}
