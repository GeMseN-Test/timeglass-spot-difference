// Small canvas drawing helpers shared by every scene illustration.
export const INK = "#2b1d33";

export function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}
export function fillRR(g, x, y, w, h, r, color) {
  rr(g, x, y, w, h, r);
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 2.5;
  g.strokeStyle = INK;
  g.stroke();
}
export function circle(g, x, y, r, color) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 2.5;
  g.strokeStyle = INK;
  g.stroke();
}
export function line(g, x1, y1, x2, y2, color, width) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineWidth = width || 3;
  g.strokeStyle = color || INK;
  g.lineCap = "round";
  g.stroke();
}
export function poly(g, points, color) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 2.5;
  g.strokeStyle = INK;
  g.stroke();
}
export function text(g, str, x, y, size, color, align, weight) {
  g.font = (weight || "700") + " " + size + "px Georgia, serif";
  g.textAlign = align || "center";
  g.textBaseline = "middle";
  g.fillStyle = color;
  g.fillText(str, x, y);
}
export function star(g, x, y, r, color) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 2;
  g.strokeStyle = INK;
  g.stroke();
}
export function flower(g, x, y, petals, color) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    circle(g, x + Math.cos(a) * 13, y + Math.sin(a) * 13, 10, color);
  }
  circle(g, x, y, 8, "#ffd34d");
}
export function gear(g, x, y, r, teeth, color) {
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    g.save();
    g.translate(x, y);
    g.rotate(a);
    fillRR(g, r - 4, -6, 14, 12, 3, color);
    g.restore();
  }
  circle(g, x, y, r, color);
  circle(g, x, y, r * 0.38, "#f3e7cf");
}
export function jar(g, x, y, w, h, body, label) {
  fillRR(g, x - w / 2, y - h / 2, w, h, 8, body);
  fillRR(g, x - w / 2 - 3, y - h / 2 - 10, w + 6, 12, 4, "#8a5a33");
  if (label) fillRR(g, x - w / 2 + 6, y - 9, w - 12, 20, 3, "#fff6df");
}
export function loaf(g, x, y, w, scores) {
  g.beginPath();
  g.ellipse(x, y, w / 2, w / 4.4, 0, 0, Math.PI * 2);
  g.fillStyle = "#d98e3b";
  g.fill();
  g.lineWidth = 2.5;
  g.strokeStyle = INK;
  g.stroke();
  for (let i = 0; i < scores; i++) {
    const sx = x - w / 4 + (i * w) / (2 * Math.max(1, scores - 1 || 1));
    line(g, sx - 7, y - 9, sx + 7, y + 5, "#8a4d16", 3.5);
  }
}
export function bookRow(g, x, y, count, palette, symbolAt, symbol) {
  for (let i = 0; i < count; i++) {
    const bx = x + i * 24;
    fillRR(g, bx, y - 34, 20, 68, 3, palette[i % palette.length]);
    line(g, bx + 3, y - 24, bx + 17, y - 24, "#f3e7cf", 2.5);
    if (i === symbolAt) text(g, symbol, bx + 10, y + 8, 17, "#ffe9a8");
  }
}
export function lamp(g, x, y, glow) {
  line(g, x, y - 46, x, y - 12, INK, 3);
  poly(g, [[x - 24, y + 8], [x + 24, y + 8], [x + 11, y - 14], [x - 11, y - 14]], "#37505e");
  circle(g, x, y + 14, 9, glow || "#ffd34d");
}
