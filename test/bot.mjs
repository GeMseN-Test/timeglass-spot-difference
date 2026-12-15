// Logic test bot: verifies the 32 differences, the 4/2/2 moment
// split, panel bounds, and that time-exclusive differences really
// sit under each scene's occluding object in the other moment.
import { DIFFERENCES, differencesForScene, isVisibleInMoment } from "../game/src/differences.js";
import { SCENES } from "../game/src/scenes.js";

let failures = 0;
function check(label, ok) {
  console.log((ok ? "PASS" : "FAIL") + " " + label);
  if (!ok) failures++;
}

// Occluder rectangles per scene/moment (panel-local), matching scenes.js.
const OCCLUDERS = [
  { early: [26, 238, 184, 96], late: [382, 238, 184, 96] },      // bakery tray
  { early: [206, 158, 386, 218], late: null },                    // departing train
  { early: [163, 84, 264, 308], late: null },                     // theatre curtain
  { early: [356, 200, 224, 204], late: [20, 200, 224, 204] },     // chart screen
];
function inside(d, rect) {
  if (!rect) return false;
  const [x, y, w, h] = rect;
  return d.x >= x && d.x <= x + w && d.y >= y && d.y <= y + h;
}

check("32 differences total", DIFFERENCES.length === 32);
check("4 scenes, 8 moments", SCENES.length === 4 && SCENES.every((s) => s.times.length === 2));
check("timers ramp 150/140/130/120", SCENES.map((s) => s.seconds).join() === "150,140,130,120");
check("unique ids", new Set(DIFFERENCES.map((d) => d.id)).size === 32);

for (let s = 0; s < 4; s++) {
  const diffs = differencesForScene(s);
  check("scene " + s + " has 8 differences", diffs.length === 8);
  check("scene " + s + " split 4 both / 2 early / 2 late",
    diffs.filter((d) => d.when === "both").length === 4 &&
    diffs.filter((d) => d.when === "early").length === 2 &&
    diffs.filter((d) => d.when === "late").length === 2);
  check("scene " + s + " 6 visible per moment",
    diffs.filter((d) => isVisibleInMoment(d, 0)).length === 6 &&
    diffs.filter((d) => isVisibleInMoment(d, 1)).length === 6);
  for (const d of diffs) {
    check(d.id + " inside panel", d.x > 20 && d.x < 570 && d.y > 20 && d.y < 425 && d.r >= 34);
    if (d.when === "late") {
      check(d.id + " concealed early by occluder", inside(d, OCCLUDERS[s].early));
    }
    if (d.when === "early" && OCCLUDERS[s].late) {
      check(d.id + " concealed late by occluder", inside(d, OCCLUDERS[s].late));
    }
  }
}

// Simulated campaign: find 6, shift, find 2, per scene = 32 finds.
let found = 0;
for (let s = 0; s < 4; s++) {
  const diffs = differencesForScene(s);
  found += diffs.filter((d) => isVisibleInMoment(d, 0)).length;
  found += diffs.filter((d) => d.when === "late").length;
}
check("bot campaign finds all 32", found === 32);
check("max find score 3200", found * 100 === 3200);

console.log(failures === 0 ? "ALL PASS" : failures + " FAILURES");
process.exit(failures === 0 ? 0 : 1);
