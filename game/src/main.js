import { freshState } from './config.js';
import { createInput } from './input.js';
import { drawFrame } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 1280;
canvas.height = 720;

const state = freshState();
window.__game = { state };
createInput(canvas, state);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const SHOT_TIME = 1.2;

function paintFrame(t) {
  drawFrame(ctx, state, t);
}

if (shot && stageShot(state, shot)) {
  paintFrame(SHOT_TIME);
  paintFrame(SHOT_TIME);
  window.__shotReady = true;
} else {
  const start = performance.now();
  const loop = (now) => {
    paintFrame((now - start) / 1000);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

const status = document.getElementById('status');
if (status) status.textContent = 'The Clockmaker\'s Apprentice: fix the town clock before midnight.';
