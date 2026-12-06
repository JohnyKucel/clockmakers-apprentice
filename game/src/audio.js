let audioCtx = null;
let tickTimer = null;

export function initAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    audioCtx = null;
  }
}

function tone(freq, startAt, dur, type, vol, slideTo) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const t0 = audioCtx.currentTime + startAt;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playClick() {
  initAudio();
  tone(620, 0, 0.07, 'triangle', 0.12);
}

export function playPickup() {
  tone(523, 0, 0.12, 'sine', 0.16);
  tone(659, 0.08, 0.12, 'sine', 0.16);
  tone(784, 0.16, 0.2, 'sine', 0.16);
}

export function playDenied() {
  tone(180, 0, 0.18, 'square', 0.07, 120);
}

export function playUse() {
  tone(392, 0, 0.1, 'triangle', 0.14);
  tone(523, 0.09, 0.16, 'triangle', 0.14);
}

export function playUnlock() {
  tone(220, 0, 0.1, 'triangle', 0.14, 330);
  tone(440, 0.12, 0.14, 'triangle', 0.14);
  tone(660, 0.26, 0.2, 'triangle', 0.12);
}

export function playWin() {
  const notes = [523, 659, 784, 1047, 784, 1047, 1319];
  notes.forEach((n, i) => tone(n, i * 0.16, 0.5, 'sine', 0.15));
  tone(1047, 1.15, 1.4, 'sine', 0.1);
  tone(1319, 1.15, 1.4, 'sine', 0.08);
}

export function startTicking() {
  if (tickTimer || !audioCtx) return;
  tickTimer = window.setInterval(() => {
    tone(880, 0, 0.03, 'square', 0.015);
  }, 1000);
}
