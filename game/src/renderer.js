// Canvas renderer: HUD, both panels, markers, overlays. The cover
// screenshot must read at a glance: two panels, green found rings,
// a big REMAINING counter, timer pressure and the SHIFT TIME control.
import { INK, fillRR, circle, line, text, star } from "./props.js";
import { SCENES, SCENE_PAINTERS } from "./scenes.js";
import { differencesForScene, isVisibleInMoment } from "./differences.js";

export const LAYOUT = {
  panelY: 142,
  panelW: 590,
  panelH: 440,
  leftX: 24,
  rightX: 666,
  shiftBtn: { x: 440, y: 640, w: 400, h: 76 },
  hintBtn: { x: 1010, y: 640, w: 246, h: 76 },
  restartBtn: { x: 24, y: 640, w: 180, h: 76 },
  nextBtn: { x: 490, y: 470, w: 300, h: 68 },
};

function pill(g, x, y, w, label, value, accent) {
  fillRR(g, x, y, w, 58, 12, "#241a3d");
  text(g, label, x + w / 2, y + 17, 13, "#cbb8e8");
  text(g, value, x + w / 2, y + 40, 25, accent || "#fff6df", "center", "900");
}
function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function drawPanel(g, state, panelX, isRight, now) {
  const scene = SCENES[state.scene];
  // Frame + label strip
  fillRR(g, panelX - 6, LAYOUT.panelY - 34, LAYOUT.panelW + 12, LAYOUT.panelH + 46, 16, isRight ? "#4a2c50" : "#2c3a5e");
  text(g, (isRight ? "PANEL B · ALTERED" : "PANEL A · ORIGINAL") + "   " + scene.times[state.moment],
    panelX + LAYOUT.panelW / 2, LAYOUT.panelY - 17, 17, "#ffe9a8", "center", "900");
  g.save();
  g.beginPath();
  g.roundRect(panelX, LAYOUT.panelY, LAYOUT.panelW, LAYOUT.panelH, 10);
  g.clip();
  g.translate(panelX, LAYOUT.panelY);
  const alt = (id) => isRight;
  // alt() must answer per-difference: right panel alters every defined
  // difference; scene painters only query their own ids.
  SCENE_PAINTERS[state.scene](g, alt, state.shiftValue);
  // Found markers: numbered mint rings on both panels
  const diffs = differencesForScene(state.scene);
  let n = 0;
  for (const d of diffs) {
    if (!state.found.has(d.id)) continue;
    n++;
    if (!isVisibleInMoment(d, state.moment)) continue;
    const age = now - (state.foundAt[d.id] || 0);
    const pop = age < 350 ? 1 + 0.45 * (1 - age / 350) : 1;
    g.beginPath();
    g.arc(d.x, d.y, d.r * 0.82 * pop, 0, Math.PI * 2);
    g.lineWidth = 6;
    g.strokeStyle = "#2ee6a8";
    g.stroke();
    g.beginPath();
    g.arc(d.x, d.y, d.r * 0.82 * pop, 0, Math.PI * 2);
    g.lineWidth = 2;
    g.strokeStyle = "#0b3d2e";
    g.stroke();
    circle(g, d.x + d.r * 0.62, d.y - d.r * 0.62, 13, "#2ee6a8");
    text(g, String(n), d.x + d.r * 0.62, d.y - d.r * 0.62 + 1, 15, "#0b3d2e", "center", "900");
  }
  // Hint search ring
  if (state.hintDiff && now < state.hintUntil && isVisibleInMoment(state.hintDiff, state.moment)) {
    const pulse = 46 + Math.sin(now / 160) * 7;
    g.beginPath();
    g.arc(state.hintDiff.x, state.hintDiff.y, pulse, 0, Math.PI * 2);
    g.lineWidth = 5;
    g.setLineDash([12, 9]);
    g.strokeStyle = "#ffd34d";
    g.stroke();
    g.setLineDash([]);
    text(g, "HINT", state.hintDiff.x, state.hintDiff.y - pulse - 14, 15, "#ffd34d", "center", "900");
  }
  // Wrong-click X
  if (state.wrong && now < state.wrong.until && state.wrong.right === isRight) {
    const { x, y } = state.wrong;
    line(g, x - 16, y - 16, x + 16, y + 16, "#ff4d6d", 7);
    line(g, x + 16, y - 16, x - 16, y + 16, "#ff4d6d", 7);
  }
  // Floating score popups
  for (const f of state.floaters) {
    if (f.right !== isRight) continue;
    const t = (now - f.at) / 1100;
    if (t < 0 || t > 1) continue;
    g.globalAlpha = 1 - t;
    text(g, f.label, f.x, f.y - 44 * t, 26, "#2ee6a8", "center", "900");
    g.globalAlpha = 1;
  }
  g.restore();
}

function drawOverlay(g, state) {
  g.fillStyle = "rgba(16,10,32,.78)";
  g.fillRect(0, 0, 1280, 800);
  fillRR(g, 340, 190, 600, 380, 22, "#241a3d");
  const scene = SCENES[state.scene];
  if (state.phase === "won") {
    star(g, 640, 262, 34, "#ffd34d");
    text(g, "CAMPAIGN COMPLETE", 640, 326, 42, "#ffe9a8", "center", "900");
    text(g, "32 / 32 differences found across 4 scenes · 8 moments", 640, 368, 20, "#f3e7cf");
    text(g, "FINAL SCORE  " + state.score.toLocaleString("en-US"), 640, 412, 34, "#2ee6a8", "center", "900");
    text(g, "Hints left: " + state.hints + " of 3", 640, 448, 19, "#cbb8e8");
  } else if (state.phase === "failed") {
    text(g, "TIME RAN OUT", 640, 272, 42, "#ff8fa3", "center", "900");
    text(g, scene.name + " still hides " + (8 - state.found.size) + " differences.", 640, 322, 21, "#f3e7cf");
    text(g, "Score so far: " + state.score.toLocaleString("en-US"), 640, 362, 24, "#2ee6a8", "center", "900");
    text(g, "Retry this scene: its finds reset, earlier scenes keep theirs.", 640, 402, 18, "#cbb8e8");
  } else {
    text(g, "SCENE CLEAR", 640, 262, 42, "#ffe9a8", "center", "900");
    text(g, scene.name + " · 8 / 8 found", 640, 312, 23, "#f3e7cf");
    text(g, "Time bonus +" + state.lastBonus + "   ·   Score " + state.score.toLocaleString("en-US"), 640, 356, 24, "#2ee6a8", "center", "900");
    text(g, "Next: " + SCENES[state.scene + 1].name + " · " + SCENES[state.scene + 1].level, 640, 400, 20, "#cbb8e8");
  }
  const b = LAYOUT.nextBtn;
  fillRR(g, b.x, b.y, b.w, b.h, 16, "#2ee6a8");
  const label = state.phase === "won" ? "▶  PLAY AGAIN" : state.phase === "failed" ? "↻  RETRY SCENE" : "▶  NEXT SCENE";
  text(g, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 26, "#0b3d2e", "center", "900");
}

export function drawGame(g, state, now) {
  const scene = SCENES[state.scene];
  const diffs = differencesForScene(state.scene);
  const remaining = 8 - state.found.size;
  const visibleLeft = diffs.filter((d) => !state.found.has(d.id) && isVisibleInMoment(d, state.moment)).length;
  const concealedLeft = remaining - visibleLeft;
  // Backdrop
  const bg = g.createLinearGradient(0, 0, 0, 800);
  bg.addColorStop(0, "#241a3d");
  bg.addColorStop(1, "#171226");
  g.fillStyle = bg;
  g.fillRect(0, 0, 1280, 800);
  for (let i = 0; i < 30; i++) star(g, 24 + ((i * 173) % 1230), 14 + ((i * 61) % 760), 3.5, "rgba(255,233,168,.5)");
  // Title block
  text(g, "TIMEGLASS", 24, 34, 40, "#ffe9a8", "left", "900");
  text(g, "Shift time to reveal hidden differences", 26, 66, 17, "#cbb8e8", "left");
  // HUD pills
  pill(g, 470, 14, 196, "SET " + (state.scene + 1) + "/4 · " + scene.level, scene.place, "#ffe9a8");
  pill(g, 678, 14, 128, "FOUND", state.found.size + " / 8", "#2ee6a8");
  pill(g, 818, 14, 150, "REMAINING", String(remaining), remaining ? "#ffd34d" : "#2ee6a8");
  const urgent = state.timeLeft <= 30 && state.phase === "playing";
  pill(g, 980, 14, 128, "TIME LEFT", fmtTime(state.timeLeft), urgent ? "#ff4d6d" : "#fff6df");
  pill(g, 1120, 14, 136, "SCORE", state.score.toLocaleString("en-US"), "#2ee6a8");
  // Timer pressure bar
  fillRR(g, 470, 80, 786, 12, 6, "#372a57");
  const frac = Math.max(0, Math.min(1, state.timeLeft / scene.seconds));
  if (frac > 0) fillRR(g, 470, 80, Math.max(14, 786 * frac), 12, 6, urgent ? "#ff4d6d" : "#ffd34d");
  // Scene progress tabs
  SCENES.forEach((s, i) => {
    const x = 24 + i * 118;
    const done = i < state.scene || state.phase === "won";
    fillRR(g, x, 82, 108, 26, 8, i === state.scene ? "#ffd34d" : done ? "#2ee6a8" : "#372a57");
    text(g, (done ? "✓ " : "") + s.place, x + 54, 96, 13, i === state.scene || done ? "#241a3d" : "#cbb8e8", "center", "900");
  });
  // Panels
  drawPanel(g, state, LAYOUT.leftX, false, now);
  drawPanel(g, state, LAYOUT.rightX, true, now);
  // Centre moment spine
  fillRR(g, 618, 250, 44, 150, 14, "#372a57");
  text(g, "◐", 640, 282, 30, "#ffd34d");
  g.save();
  g.translate(640, 356);
  g.rotate(Math.PI / 2);
  text(g, scene.times[state.moment], 0, 0, 19, "#ffe9a8", "center", "900");
  g.restore();
  // Bottom status line
  text(g, state.message, 640, 616, 21, "#f3e7cf", "center", "700");
  // Buttons
  const rb = LAYOUT.restartBtn;
  fillRR(g, rb.x, rb.y, rb.w, rb.h, 16, "#372a57");
  text(g, "↻ RESTART", rb.x + rb.w / 2, rb.y + 30, 21, "#f3e7cf", "center", "900");
  text(g, "R key", rb.x + rb.w / 2, rb.y + 56, 14, "#cbb8e8");
  const sb = LAYOUT.shiftBtn;
  const glow = concealedLeft > 0 && visibleLeft === 0;
  fillRR(g, sb.x, sb.y, sb.w, sb.h, 18, glow ? "#ffd34d" : "#4a2c50");
  text(g, "◐ SHIFT TIME  " + scene.times[state.moment] + " → " + scene.times[1 - state.moment],
    sb.x + sb.w / 2, sb.y + 28, 26, glow ? "#241a3d" : "#ffe9a8", "center", "900");
  text(g, "Keep hunting " + visibleLeft + " here · shift uncovers " + concealedLeft + " concealed",
    sb.x + sb.w / 2, sb.y + 58, 16, glow ? "#5b3a1e" : "#e8d8ff");
  const hb = LAYOUT.hintBtn;
  fillRR(g, hb.x, hb.y, hb.w, hb.h, 16, state.hints > 0 ? "#37505e" : "#372a57");
  text(g, "◎ HINT × " + state.hints, hb.x + hb.w / 2, hb.y + 30, 23, "#bfe3ea", "center", "900");
  text(g, "H key · costs 15s", hb.x + hb.w / 2, hb.y + 57, 14, "#cbb8e8");
  // Found ledger + controls
  const names = diffs.filter((d) => state.found.has(d.id)).map((d) => "✓ " + d.name);
  text(g, names.length ? names.slice(-3).join("    ") : "No finds yet — click a difference in either panel.",
    640, 742, 16, "#9fe8c9");
  text(g, "Click: mark difference (+100) · Wrong click: −5s · SPACE: shift time (free) · H: hint · R: restart",
    640, 772, 16, "#cbb8e8");
  if (state.phase !== "playing") drawOverlay(g, state);
}
