// TIMEGLASS campaign state and rules. One distinctive decision:
// keep hunting this moment, or shift time and trade visible
// differences for concealed ones. Every counter shown is computed
// from the same state the click handler mutates.
import { SCENES } from "./scenes.js";
import { differencesForScene, isVisibleInMoment } from "./differences.js";
import { drawGame, LAYOUT } from "./renderer.js";
import { attachInput } from "./input.js";
import { playFind, playWrong, playShift, playClear, playHint } from "./audio.js";
import { applyShotPreset } from "./shots.js";

const canvas = document.getElementById("game");
const g = canvas.getContext("2d");
document.getElementById("fallback").style.display = "none";

export const state = {
  scene: 0,
  moment: 0,
  shiftValue: 0,
  shifting: null,
  found: new Set(),
  foundAt: {},
  score: 0,
  hints: 3,
  timeLeft: SCENES[0].seconds,
  phase: "playing",
  message: "",
  hintDiff: null,
  hintUntil: 0,
  wrong: null,
  floaters: [],
  lastBonus: 0,
  sceneStartScore: 0,
  frozen: false,
};

function sceneMessage() {
  const s = SCENES[state.scene];
  return s.name + " · " + s.times[state.moment] + " — " +
    (state.moment === 0 ? s.earlyNote : s.lateNote) + ".";
}

export function startScene(index, keepScore) {
  state.scene = index;
  state.moment = 0;
  state.shiftValue = 0;
  state.shifting = null;
  state.found = new Set();
  state.foundAt = {};
  state.timeLeft = SCENES[index].seconds;
  state.phase = "playing";
  state.hintDiff = null;
  state.wrong = null;
  state.floaters = [];
  if (!keepScore) state.sceneStartScore = state.score;
  state.message = sceneMessage() + " Find 8 differences.";
}

export function restartCampaign() {
  state.frozen = false;
  state.score = 0;
  state.hints = 3;
  state.sceneStartScore = 0;
  startScene(0, true);
}

function completeScene(now) {
  state.lastBonus = Math.max(0, Math.floor(state.timeLeft));
  state.score += state.lastBonus;
  state.phase = state.scene === SCENES.length - 1 ? "won" : "sceneClear";
  playClear();
}

export function markAt(right, lx, ly, now) {
  if (state.phase !== "playing" || state.shifting) return "ignored";
  const diffs = differencesForScene(state.scene);
  const near = diffs
    .filter((d) => isVisibleInMoment(d, state.moment))
    .map((d) => ({ d, dist: Math.hypot(lx - d.x, ly - d.y) }))
    .filter((c) => c.dist <= c.d.r + 14)
    .sort((a, b) => a.dist - b.dist);
  const target = near.find((c) => !state.found.has(c.d.id));
  if (!target && near.length) {
    state.message = "Already found: " + near[0].d.name + ".";
    return "already";
  }
  for (const { d } of target ? [target] : []) {
    state.found.add(d.id);
    state.foundAt[d.id] = now;
    state.score += 100;
    state.floaters.push({ right, x: d.x, y: d.y - 20, at: now, label: "+100" });
    if (state.hintDiff && state.hintDiff.id === d.id) state.hintDiff = null;
    playFind();
    const remaining = 8 - state.found.size;
    state.message = "Found: " + d.name + ". " + remaining + " remaining.";
    if (remaining === 0) completeScene(now);
    return "found";
  }
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrong = { right, x: lx, y: ly, until: now + 650 };
  state.message = "No difference there — −5 seconds. " + (8 - state.found.size) + " remaining.";
  playWrong();
  if (state.timeLeft <= 0) state.phase = "failed";
  return "wrong";
}

export function shiftTime(now) {
  if (state.phase !== "playing" || state.shifting) return;
  const from = state.shiftValue;
  const to = state.moment === 0 ? 1 : 0;
  state.shifting = { from, to, start: now, dur: 350 };
  playShift();
}

function finishShift() {
  state.moment = state.shifting.to;
  state.shiftValue = state.shifting.to;
  state.shifting = null;
  const diffs = differencesForScene(state.scene);
  const revealed = diffs.filter((d) => !state.found.has(d.id) && isVisibleInMoment(d, state.moment)).length;
  state.message = sceneMessage() + " " + revealed + " unfound visible now.";
}

export function useHint(now) {
  if (state.phase !== "playing" || state.shifting) return;
  const diffs = differencesForScene(state.scene);
  const visible = diffs.filter((d) => !state.found.has(d.id) && isVisibleInMoment(d, state.moment));
  if (visible.length === 0) {
    state.message = "Nothing unfound is visible in this moment — SHIFT TIME. Hint not spent.";
    return;
  }
  if (state.hintDiff && now < state.hintUntil) {
    state.message = "Hint ring is already active — follow it before spending another.";
    return;
  }
  if (state.hints <= 0) {
    state.message = "No hints left in this campaign. Trust your eyes.";
    return;
  }
  state.hints -= 1;
  state.timeLeft = Math.max(0, state.timeLeft - 15);
  state.hintDiff = visible[0];
  state.hintUntil = now + 4000;
  state.message = "Hint ring shows a search area — it does not mark the find. −15s.";
  playHint();
  if (state.timeLeft <= 0) state.phase = "failed";
}

export function advance() {
  if (state.phase === "won") restartCampaign();
  else if (state.phase === "failed") {
    state.score = state.sceneStartScore;
    startScene(state.scene, true);
  } else if (state.phase === "sceneClear") {
    state.sceneStartScore = state.score;
    startScene(state.scene + 1, true);
  }
}

const api = { state, markAt, shiftTime, useHint, advance, restartCampaign, startScene, LAYOUT };
attachInput(canvas, api);
restartCampaign();
applyShotPreset(api);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state.shifting) {
    const t = Math.min(1, (now - state.shifting.start) / state.shifting.dur);
    const ease = t * t * (3 - 2 * t);
    state.shiftValue = state.shifting.from + (state.shifting.to - state.shifting.from) * ease;
    if (t >= 1) finishShift();
  }
  if (state.phase === "playing" && !state.frozen) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = "failed";
      state.message = "Time ran out.";
    }
  }
  state.floaters = state.floaters.filter((f) => now - f.at < 1200);
  drawGame(g, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
