// Mouse and keyboard input, mapped through the renderer's layout.
export function attachInput(canvas, api) {
  const { state, LAYOUT } = api;

  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }
  function inside(p, b) {
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    const p = toCanvas(event);
    const now = performance.now();
    if (state.phase !== "playing") {
      if (inside(p, LAYOUT.nextBtn)) api.advance();
      return;
    }
    if (inside(p, LAYOUT.shiftBtn)) return api.shiftTime(now);
    if (inside(p, LAYOUT.hintBtn)) return api.useHint(now);
    if (inside(p, LAYOUT.restartBtn)) return api.restartCampaign();
    const ly = p.y - LAYOUT.panelY;
    if (ly < 0 || ly > LAYOUT.panelH) return;
    if (p.x >= LAYOUT.leftX && p.x <= LAYOUT.leftX + LAYOUT.panelW) {
      api.markAt(false, p.x - LAYOUT.leftX, ly, now);
    } else if (p.x >= LAYOUT.rightX && p.x <= LAYOUT.rightX + LAYOUT.panelW) {
      api.markAt(true, p.x - LAYOUT.rightX, ly, now);
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const now = performance.now();
    if (event.code === "Space") {
      event.preventDefault();
      if (state.phase === "playing") api.shiftTime(now);
      else api.advance();
    } else if (event.code === "KeyH") {
      api.useHint(now);
    } else if (event.code === "KeyR") {
      api.restartCampaign();
    } else if (event.code === "Enter" && state.phase !== "playing") {
      api.advance();
    }
  });
}
