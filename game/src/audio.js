// Procedural WebAudio sounds: no audio files, no network.
let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain || 0.08, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function playFind() {
  tone(880, 0, 0.16, "sine", 0.09);
  tone(1318, 0.09, 0.24, "sine", 0.09);
}
export function playWrong() {
  tone(164, 0, 0.22, "triangle", 0.1);
}
export function playShift() {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime;
  osc.type = "sine";
  osc.frequency.setValueAtTime(392, t0);
  osc.frequency.exponentialRampToValueAtTime(784, t0 + 0.32);
  amp.gain.setValueAtTime(0.06, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + 0.4);
}
export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, "sine", 0.09));
}
export function playHint() {
  tone(1046, 0, 0.14, "sine", 0.07);
  tone(1046, 0.18, 0.14, "sine", 0.07);
}
