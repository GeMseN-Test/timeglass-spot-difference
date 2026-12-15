// Four illustrated dioramas. Both panels render from this same code;
// the right panel flips `alt(id)` for each defined difference, and the
// time shift (0 = early, 1 = late) slides one occluding object.
import { INK, rr, fillRR, circle, line, poly, text, star, flower, gear, jar, loaf, bookRow, lamp } from "./props.js";

export const SCENES = [
  { name: "The Morning Bakery", place: "BAKERY", times: ["07:00", "07:01"], level: "EASY", seconds: 150,
    shiftVerb: "Slide the serving tray", earlyNote: "Tray covers the left counter", lateNote: "Tray covers the right counter" },
  { name: "Midnight Express", place: "STATION", times: ["07:42", "07:43"], level: "MEDIUM", seconds: 140,
    shiftVerb: "Let the train depart", earlyNote: "Train hides the station wall", lateNote: "Station wall revealed" },
  { name: "The Velvet Theatre", place: "THEATRE", times: ["19:59", "20:00"], level: "HARD", seconds: 130,
    shiftVerb: "Raise the curtain", earlyNote: "Curtain hides the stage", lateNote: "Stage revealed, curtain folded away" },
  { name: "The Last Observatory", place: "OBSERVATORY", times: ["23:58", "23:59"], level: "EXPERT", seconds: 120,
    shiftVerb: "Slide the star-chart screen", earlyNote: "Chart screen covers the right desk", lateNote: "Chart screen covers the left desk" },
];

function wallpaper(g, base, dot) {
  g.fillStyle = base;
  g.fillRect(0, 0, 590, 440);
  g.fillStyle = dot;
  for (let x = 22; x < 590; x += 44)
    for (let y = 20; y < 440; y += 44) {
      g.beginPath();
      g.arc(x + ((y / 44) % 2) * 22, y, 3, 0, Math.PI * 2);
      g.fill();
    }
}
function floorBoards(g, y, color) {
  g.fillStyle = color;
  g.fillRect(0, y, 590, 440 - y);
  for (let x = 0; x <= 590; x += 59) line(g, x, y, x - 18, 440, "rgba(43,29,51,.35)", 2);
  line(g, 0, y, 590, y, INK, 3);
}
function wallClock(g, x, y, r, hourAngle, minAngle) {
  circle(g, x, y, r, "#fff6df");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, x + Math.cos(a) * (r - 7), y + Math.sin(a) * (r - 7), x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2), INK, 2.5);
  }
  line(g, x, y, x + Math.cos(hourAngle) * r * 0.52, y + Math.sin(hourAngle) * r * 0.52, INK, 5);
  line(g, x, y, x + Math.cos(minAngle) * r * 0.78, y + Math.sin(minAngle) * r * 0.78, "#b33951", 4);
  circle(g, x, y, 4.5, INK);
}

export function drawBakery(g, alt, shift) {
  wallpaper(g, "#f7dfba", "rgba(190,120,60,.20)");
  floorBoards(g, 392, "#b97a45");
  // Window with awning and morning sun
  fillRR(g, 36, 34, 150, 138, 10, "#bfe3ea");
  circle(g, 146, 72, 24, "#ffd34d");
  poly(g, [[36, 150], [92, 96], [140, 150]], "#7fb069");
  poly(g, [[96, 150], [150, 104], [186, 150]], "#5d9153");
  line(g, 111, 34, 111, 172, INK, 4);
  for (let i = 0; i < 6; i++) fillRR(g, 28 + i * 28, 18, 28, 24, 6, i % 2 ? "#fff6df" : "#c94f4f");
  text(g, "FRESH DAILY", 111, 192, 15, "#8a4d16");
  // Clock: minute hand is a difference
  wallClock(g, 330, 78, 36, -Math.PI / 2 + 0.5, alt("bak-clock") ? 2.4 : -Math.PI / 2);
  // Shelf of jars; middle jar label is a difference
  fillRR(g, 398, 132, 172, 10, 4, "#8a5a33");
  jar(g, 424, 102, 34, 52, "#e8a2b4", true);
  jar(g, 472, 96, 38, 64, "#f2c14e", !alt("bak-jar"));
  jar(g, 522, 102, 34, 52, "#9cc5a1", true);
  text(g, "JAM · HONEY · MINT", 484, 158, 13, "#8a4d16");
  // Hanging utensils
  for (let i = 0; i < 4; i++) {
    const ux = 228 + i * 34;
    line(g, ux, 150, ux, 188, INK, 3);
    circle(g, ux, 198, 10, "#c9ced6");
  }
  // Counter and display case
  fillRR(g, 22, 330, 546, 72, 8, "#8a5a33");
  fillRR(g, 22, 318, 546, 18, 6, "#a9713f");
  for (let i = 0; i < 7; i++) fillRR(g, 44 + i * 76, 344, 52, 44, 5, "#74481f");
  // Mug on the counter: handle side is a difference
  fillRR(g, 236, 266, 34, 34, 6, "#4f86c6");
  g.beginPath();
  g.arc(alt("bak-mug") ? 232 : 274, 283, 11, Math.PI / 2, Math.PI * 1.5, !alt("bak-mug"));
  g.lineWidth = 5; g.strokeStyle = "#4f86c6"; g.stroke();
  line(g, 242, 274, 264, 274, "#fff6df", 4);
  // Basket of loaves: scoring lines are a difference
  poly(g, [[282, 352], [384, 352], [368, 392], [298, 392]], "#c98a4b");
  loaf(g, 332, 338, 104, alt("bak-bread") ? 2 : 4);
  loaf(g, 302, 356, 66, 3);
  loaf(g, 364, 356, 66, 3);
  // Right counter: strawberry cake + pastry (early-only differences)
  fillRR(g, 408, 306, 92, 12, 5, "#e8e3d8");
  fillRR(g, 420, 272, 68, 36, 7, "#fff1f2");
  fillRR(g, 420, 272, 68, 12, 6, "#e56b8c");
  const berries = alt("bak-berry") ? 3 : 4;
  for (let i = 0; i < berries; i++) {
    const bx = 432 + i * 16;
    poly(g, [[bx - 7, 262], [bx + 7, 262], [bx, 280]], "#d93a4e");
    star(g, bx, 258, 6, "#5d9153");
  }
  fillRR(g, 502, 292, 56, 26, 10, "#f2c14e");
  if (!alt("bak-cherry")) circle(g, 526, 280, 10, "#c9184a");
  line(g, 512, 300, 548, 300, "#b97a45", 4);
  // Left counter: cookie jar plate + spoon (late-only differences)
  circle(g, 96, 300, 28, "#e8e3d8");
  if (alt("bak-cookie")) star(g, 96, 298, 21, "#c98a4b");
  else circle(g, 96, 298, 20, "#c98a4b");
  circle(g, 88, 292, 4, "#5b3a1e"); circle(g, 104, 304, 4, "#5b3a1e"); circle(g, 100, 290, 4, "#5b3a1e");
  if (alt("bak-spoon")) {
    line(g, 148, 330, 172, 306, "#9aa3ad", 5);
    g.beginPath(); g.ellipse(176, 302, 9, 13, 0.7, 0, Math.PI * 2);
    g.fillStyle = "#c9ced6"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  }
  // Sleeping cat, bottom right
  g.beginPath(); g.ellipse(508, 414, 46, 20, 0, 0, Math.PI * 2);
  g.fillStyle = "#e8913a"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  circle(g, 470, 404, 17, "#e8913a");
  poly(g, [[458, 392], [462, 378], [470, 390]], "#e8913a");
  poly(g, [[472, 390], [480, 378], [484, 392]], "#e8913a");
  line(g, 462, 404, 470, 404, INK, 2.5); line(g, 476, 404, 484, 404, INK, 2.5);
  text(g, "z z", 452, 378, 16, "#8a5a33");
  // The serving tray slides across and occludes one counter
  const trayX = 26 + shift * 356;
  fillRR(g, trayX, 238, 184, 96, 12, "#7a4a63");
  fillRR(g, trayX + 12, 250, 160, 72, 9, "#96617e");
  loaf(g, trayX + 52, 276, 66, 3);
  loaf(g, trayX + 122, 276, 66, 3);
  text(g, "SERVING TRAY", trayX + 92, 312, 14, "#ffe9f4");
  circle(g, trayX + 92, 232, 10, "#ffd34d");
}

export function drawExpress(g, alt, shift) {
  // Dawn sky and station wall
  const sky = g.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#2e3a67"); sky.addColorStop(0.65, "#c96f4a"); sky.addColorStop(1, "#f2c14e");
  g.fillStyle = sky; g.fillRect(0, 0, 590, 440);
  circle(g, 158, 52, 24, "#ffe3a3");
  for (let i = 0; i < 26; i++) star(g, 30 + ((i * 83) % 540), 24 + ((i * 37) % 90), 4, "#fff6df");
  // Brick station wall (revealed when the train departs)
  g.fillStyle = "#9c5b4f"; g.fillRect(196, 108, 394, 246);
  for (let row = 0; row < 9; row++)
    for (let col = 0; col < 8; col++) {
      const bx = 204 + col * 49 + (row % 2) * 24;
      const by = 118 + row * 27;
      if (bx > 548) continue;
      const isHole = alt("exp-brick") && row === 3 && col === 5;
      fillRR(g, bx, by, 42, 20, 3, isHole ? "#5d342c" : "#b06a58");
    }
  fillRR(g, 196, 96, 394, 18, 5, "#37505e");
  text(g, "MIDNIGHT EXPRESS · PLATFORM 2", 393, 132, 16, "#ffe9a8");
  // Poster and platform sign on the left
  fillRR(g, 34, 96, 92, 128, 6, "#f3e7cf");
  circle(g, 80, 152, 24, "#c96f4a");
  poly(g, [[44, 212], [80, 172], [116, 212]], "#37505e");
  text(g, "RIDE THE", 80, 118, 13, "#37505e");
  text(g, "NIGHT LINE", 80, 234, 13, "#37505e");
  // Arrow sign: direction is a difference
  fillRR(g, 76, 236, 88, 38, 7, "#22303c");
  const dir = alt("exp-arrow") ? -1 : 1;
  line(g, 118 - dir * 26, 255, 118 + dir * 26, 255, "#ffd34d", 7);
  poly(g, [[118 + dir * 38, 255], [118 + dir * 16, 241], [118 + dir * 16, 269]], "#ffd34d");
  // Bench: one slat is a difference
  for (let i = 0; i < 3; i++) {
    if (alt("exp-bench") && i === 1) continue;
    fillRR(g, 34, 300 + i * 17, 118, 11, 4, "#7a4a2b");
  }
  fillRR(g, 34, 352, 118, 12, 4, "#8a5a33");
  line(g, 48, 364, 48, 392, INK, 6); line(g, 138, 364, 138, 392, INK, 6);
  // Suitcases: buckle is a difference
  fillRR(g, 104, 368, 96, 52, 9, "#7a4a63");
  line(g, 128, 368, 128, 420, "#ffd34d", 6); line(g, 176, 368, 176, 420, "#ffd34d", 6);
  if (!alt("exp-case")) fillRR(g, 142, 384, 20, 16, 3, "#ffd34d");
  fillRR(g, 30, 384, 66, 38, 8, "#37505e");
  line(g, 52, 384, 52, 422, "#f3e7cf", 5);
  // Hanging flower basket: petal count is a difference
  line(g, 176, 96, 150, 138, INK, 3); line(g, 176, 96, 202, 138, INK, 3);
  poly(g, [[140, 140], [212, 140], [198, 172], [154, 172]], "#b3543f");
  flower(g, 176, 128, alt("exp-flower") ? 5 : 7, "#e56b8c");
  flower(g, 146, 136, 6, "#f2c14e");
  flower(g, 206, 136, 6, "#9cc5a1");
  // Foreground flower pot (same in both panels)
  poly(g, [[512, 408], [568, 408], [558, 440], [522, 440]], "#b3543f");
  flower(g, 540, 396, 6, "#e56b8c");
  flower(g, 514, 402, 6, "#f2c14e");
  flower(g, 566, 402, 6, "#9cc5a1");
  // Platform and rails
  floorBoards(g, 424, "#4a4258");
  line(g, 0, 430, 590, 430, "#c9ced6", 4);
  lamp(g, 176, 84); lamp(g, 330, 84); lamp(g, 500, 84);
  // Luggage trolley behind the train (late-only wheel difference)
  fillRR(g, 282, 330, 120, 14, 5, "#37505e");
  fillRR(g, 300, 286, 58, 46, 7, "#c98a4b");
  fillRR(g, 356, 300, 40, 32, 6, "#4f86c6");
  const spokes = alt("exp-wheel") ? 4 : 6;
  circle(g, 330, 352, 24, "#22303c");
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    line(g, 330, 352, 330 + Math.cos(a) * 20, 352 + Math.sin(a) * 20, "#ffd34d", 4);
  }
  circle(g, 386, 362, 15, "#22303c");
  line(g, 282, 330, 262, 300, INK, 6);
  // The train itself slides out to the right as time shifts
  const tx = 206 + shift * 620;
  if (tx < 620) {
    fillRR(g, tx, 158, 386, 168, 26, "#274156");
    fillRR(g, tx, 158, 386, 34, 16, "#c94f4f");
    for (let i = 0; i < 4; i++) {
      const wx = tx + 34 + i * 92;
      fillRR(g, wx, 206, 68, 62, 9, "#ffe9a8");
      if (!(alt("exp-window") && i === 1)) line(g, wx + 34, 206, wx + 34, 268, INK, 4);
      circle(g, wx + 20, 238, 11, "#8a5a33");
    }
    circle(g, tx + 196, 202 - 26, 24, "#ffd34d");
    text(g, alt("exp-number") ? "1" : "7", tx + 196, 177, 30, "#274156", "center", "900");
    fillRR(g, tx + 16, 292, 354, 14, 6, "#ffd34d");
    fillRR(g, tx + 8, 306, 370, 70, 12, "#1b2f42");
    for (const wx of [tx + 62, tx + 150, tx + 248, tx + 330]) {
      circle(g, wx, 366, 25, "#171226");
      circle(g, wx, 366, 10, "#c9ced6");
    }
    text(g, "SLEEPER · DINING · OBSERVATION", tx + 193, 332, 14, "#f3e7cf");
  }
}

export function drawTheatre(g, alt, shift) {
  wallpaper(g, "#3d2340", "rgba(255,211,77,.14)");
  floorBoards(g, 398, "#5b3a4a");
  // Proscenium arch with bulbs
  g.beginPath();
  g.arc(295, 210, 252, Math.PI, 0);
  g.lineWidth = 26; g.strokeStyle = "#8a5a33"; g.stroke();
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    circle(g, 295 + Math.cos(a) * 252, 210 + Math.sin(a) * 252, 8, i % 2 ? "#ffd34d" : "#fff1c9");
  }
  // Chandelier: crystal count is a difference
  line(g, 295, 0, 295, 34, "#ffd34d", 4);
  circle(g, 295, 52, 17, "#ffd34d");
  const crystals = alt("the-crystal") ? 5 : 7;
  for (let i = 0; i < crystals; i++) {
    const cx = 295 + (i - (crystals - 1) / 2) * 21;
    poly(g, [[cx - 7, 66], [cx + 7, 66], [cx, 88]], "#bfe3ea");
  }
  // Balconies both sides; right ornament is a difference
  for (const bx of [18, 472]) {
    fillRR(g, bx, 196, 100, 16, 6, "#8a5a33");
    for (let i = 0; i < 6; i++) line(g, bx + 10 + i * 16, 196, bx + 10 + i * 16, 164, "#c98a4b", 5);
    fillRR(g, bx, 156, 100, 12, 5, "#a9713f");
    circle(g, bx + 30, 140, 15, "#e8b48c");
    circle(g, bx + 68, 140, 15, "#c98a6b");
  }
  star(g, 68, 178, 13, "#ffd34d");
  if (!alt("the-balcony")) star(g, 538, 178, 13, "#ffd34d");
  // Stage backdrop, organ and stars (revealed when curtain opens)
  fillRR(g, 168, 92, 254, 300, 10, "#1d2a52");
  const stars = [[205, 130], [252, 158], [300, 122], [348, 150], [392, 128], [228, 196], [330, 196]];
  for (const [sx, sy] of stars) star(g, sx, sy, 11, "#ffe9a8");
  if (alt("the-star")) star(g, 252, 158 + 44, 11, "#ffe9a8");
  circle(g, 392, 176, 24, "#f3e7cf");
  circle(g, 382, 168, 20, "#1d2a52");
  // Organ pipes: count is a difference
  const pipes = alt("the-pipes") ? 5 : 7;
  for (let i = 0; i < pipes; i++) {
    const px = 372 + (i - (pipes - 1) / 2) * 15;
    const ph = 92 - Math.abs(i - (pipes - 1) / 2) * 13;
    fillRR(g, px - 7, 330 - ph, 14, ph, 6, "#c9a227");
  }
  fillRR(g, 320, 330, 104, 34, 6, "#5b3a1e");
  // Dancer silhouette on stage
  circle(g, 238, 268, 14, "#f3e7cf");
  poly(g, [[238, 282], [208, 356], [268, 356]], "#e56b8c");
  line(g, 238, 292, 196, 262, "#f3e7cf", 7);
  line(g, 238, 292, 282, 258, "#f3e7cf", 7);
  fillRR(g, 168, 372, 254, 20, 6, "#8a5a33");
  // Curtain: closed across the stage, folds to both sides when open.
  // Embroidery diamonds + tassels are early-only differences.
  const open = shift;
  const leftW = 132 - open * 92;
  const rightX = 295 + (1 - open) * 0 + open * 92;
  for (const [cx, cw] of [[163, leftW], [rightX, 132 - open * 92]]) {
    fillRR(g, cx, 84, cw, 308, 12, "#8e2434");
    for (let i = 1; i < 5; i++) line(g, cx + (cw / 5) * i, 92, cx + (cw / 5) * i, 384, "rgba(0,0,0,.30)", 6);
    fillRR(g, cx, 84, cw, 20, 8, "#b33951");
  }
  if (open < 0.5) {
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 3; col++) {
        const dx = 232 + col * 63;
        const dy = 168 + row * 64;
        const changed = alt("the-diamond") && row === 1 && col === 1;
        poly(g, [[dx, dy - 18], [dx + 15, dy], [dx, dy + 18], [dx - 15, dy]], changed ? "#ffd34d" : "#c96f4a");
      }
    for (const tx2 of [202, 262, 328, 388]) {
      if (alt("the-tassel") && tx2 === 202) continue;
      line(g, tx2, 392, tx2, 412, "#ffd34d", 4);
      poly(g, [[tx2 - 9, 412], [tx2 + 9, 412], [tx2, 434]], "#ffd34d");
    }
  }
  text(g, "VELVET THEATRE", 295, 424, 16, "#ffd34d");
  // Violin on a stand: peg count is a difference
  g.save();
  g.translate(86, 330);
  g.rotate(-0.5);
  g.beginPath(); g.ellipse(0, 14, 30, 38, 0, 0, Math.PI * 2);
  g.fillStyle = "#b3543f"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(0, -18, 21, 24, 0, 0, Math.PI * 2);
  g.fillStyle = "#c96f4a"; g.fill(); g.stroke();
  line(g, 0, -34, 0, -78, "#5b3a1e", 8);
  const pegs = alt("the-violin") ? 3 : 4;
  for (let i = 0; i < pegs; i++) circle(g, i % 2 ? 13 : -13, -52 - i * 9, 6, "#ffd34d");
  g.restore();
  line(g, 62, 392, 86, 356, INK, 5); line(g, 112, 392, 86, 356, INK, 5);
  // Comedy mask on the wall: orientation is a difference
  g.save();
  g.translate(518, 302);
  if (alt("the-mask")) g.rotate(Math.PI);
  g.beginPath(); g.ellipse(0, 0, 30, 38, 0, 0, Math.PI * 2);
  g.fillStyle = "#f3e7cf"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  circle(g, -11, -10, 5, INK); circle(g, 11, -10, 5, INK);
  g.beginPath(); g.arc(0, 6, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  g.lineWidth = 4; g.strokeStyle = "#b33951"; g.stroke();
  g.restore();
  lamp(g, 40, 96, "#ffe9a8"); lamp(g, 550, 96, "#ffe9a8");
}

export function drawObservatory(g, alt, shift) {
  wallpaper(g, "#1d2a52", "rgba(191,227,234,.16)");
  floorBoards(g, 404, "#3a2c50");
  // Dome window with constellation: one line is a difference
  g.beginPath();
  g.arc(295, 196, 238, Math.PI, 0);
  g.lineTo(533, 196); g.lineTo(57, 196); g.closePath();
  g.fillStyle = "#101c3d"; g.fill();
  g.lineWidth = 8; g.strokeStyle = "#8a5a33"; g.stroke();
  for (let i = 0; i < 40; i++) star(g, 80 + ((i * 97) % 430), 30 + ((i * 53) % 150), 4, "#fff6df");
  const cons = [[82, 122], [122, 92], [168, 108], [205, 70], [248, 92]];
  for (let i = 0; i < cons.length - 1; i++) {
    if (alt("obs-stars") && i === 1) continue;
    line(g, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], "#bfe3ea", 3);
  }
  for (const [sx, sy] of cons) star(g, sx, sy, 9, "#ffe9a8");
  circle(g, 452, 78, 30, "#f3e7cf");
  circle(g, 438, 68, 26, "#101c3d");
  // Wall gears: tooth count is a difference
  gear(g, 518, 92, 30, alt("obs-gear") ? 8 : 10, "#c9a227");
  gear(g, 462, 140, 20, 8, "#8a6d1f");
  gear(g, 158, 216, 22, 9, "#c9a227");
  // Bookshelf bottom left: spine symbol is a difference
  fillRR(g, 22, 138, 104, 72, 7, "#5b3a1e");
  bookRow(g, 32, 174, 4, ["#b33951", "#37505e", "#5d9153", "#c98a4b"], 1, alt("obs-book") ? "☾" : "★");
  // Left desk: ruler + dial (early-only, telescope covers it late)
  fillRR(g, 132, 348, 128, 16, 5, "#8a5a33");
  line(g, 146, 364, 146, 404, INK, 6); line(g, 246, 364, 246, 404, INK, 6);
  fillRR(g, 106, 322, 84, 20, 4, "#f2c14e");
  const ticks = alt("obs-ruler") ? 5 : 8;
  for (let i = 0; i < ticks; i++) line(g, 114 + i * 9, 322, 114 + i * 9, 334, INK, 2.5);
  circle(g, 218, 298, 30, "#f3e7cf");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(g, 218 + Math.cos(a) * 22, 298 + Math.sin(a) * 22, 218 + Math.cos(a) * 27, 298 + Math.sin(a) * 27, INK, 2.5);
  }
  const needle = alt("obs-dial") ? 0.6 : -2.2;
  line(g, 218, 298, 218 + Math.cos(needle) * 22, 298 + Math.sin(needle) * 22, "#b33951", 4);
  text(g, "BAROMETER", 218, 340, 11, "#bfe3ea");
  // Right desk: moon chart + brass box (late-only)
  fillRR(g, 404, 348, 140, 16, 5, "#8a5a33");
  line(g, 418, 364, 418, 404, INK, 6); line(g, 530, 364, 530, 404, INK, 6);
  fillRR(g, 414, 300, 76, 50, 5, "#f3e7cf");
  const phases = alt("obs-moon") ? [0, 1, 2] : [0, 1, 2, 3];
  phases.forEach((p, i) => {
    circle(g, 430 + i * 17, 330, 8, "#37505e");
    if (p > 0) circle(g, 430 + i * 17 - p * 2, 330, 7, "#f3e7cf");
  });
  text(g, "MOON", 452, 312, 11, "#37505e");
  fillRR(g, 500, 282, 54, 40, 6, "#c9a227");
  if (!alt("obs-screw")) {
    circle(g, 526, 300, 9, "#8a6d1f");
    line(g, 520, 300, 532, 300, INK, 3);
  }
  // Centre table with compass: needle direction is a difference
  fillRR(g, 238, 414, 114, 14, 5, "#5b3a1e");
  circle(g, 295, 388, 30, "#f3e7cf");
  text(g, "N", 295, 366, 14, "#b33951");
  const cdir = alt("obs-compass") ? Math.PI / 2 : -Math.PI / 2;
  poly(g, [[295 + Math.cos(cdir) * 24, 388 + Math.sin(cdir) * 24],
           [295 + Math.cos(cdir + 2.6) * 10, 388 + Math.sin(cdir + 2.6) * 10],
           [295 + Math.cos(cdir - 2.6) * 10, 388 + Math.sin(cdir - 2.6) * 10]], "#b33951");
  // Brass telescope stands centre; the star-chart screen slides on rails
  // and occludes one desk or the other as time shifts.
  g.save();
  g.translate(295, 330);
  line(g, 0, 0, -42, 78, "#8a5a33", 9);
  line(g, 0, 0, 42, 78, "#8a5a33", 9);
  g.rotate(0.5);
  fillRR(g, -26, -190, 52, 206, 16, "#b98a2e");
  fillRR(g, -34, -208, 68, 30, 11, "#8a6d1f");
  fillRR(g, -30, -116, 60, 16, 7, "#37505e");
  circle(g, 0, -192, 21, "#bfe3ea");
  g.restore();
  circle(g, 295, 330, 15, "#c9a227");
  const screenX = 356 - shift * 336;
  fillRR(g, screenX, 200, 224, 204, 12, "#274156");
  fillRR(g, screenX + 12, 212, 200, 156, 8, "#16263f");
  for (let i = 0; i < 18; i++) star(g, screenX + 30 + ((i * 61) % 160), 228 + ((i * 41) % 120), 5, "#ffe9a8");
  circle(g, screenX + 158, 244, 20, "#f3e7cf");
  circle(g, screenX + 148, 236, 17, "#16263f");
  line(g, screenX + 36, 330, screenX + 84, 292, "#bfe3ea", 3);
  line(g, screenX + 84, 292, screenX + 128, 322, "#bfe3ea", 3);
  text(g, "STAR CHART SCREEN", screenX + 112, 386, 14, "#ffe9a8");
  circle(g, screenX + 40, 416, 11, "#c9a227");
  circle(g, screenX + 184, 416, 11, "#c9a227");
  lamp(g, 140, 220, "#ffe9a8"); lamp(g, 452, 220, "#ffe9a8");
}

export const SCENE_PAINTERS = [drawBakery, drawExpress, drawTheatre, drawObservatory];
