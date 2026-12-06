import { hotspotsFor } from './scenes.js';
import { inventoryHit } from './inventory.js';
import { DIALOGUE_TOP, DIALOGUE_BOTTOM } from './config.js';
import { inspectHotspot, useItemOn, resetGame } from './puzzles.js';
import { clearDialogue } from './dialogue.js';
import { initAudio, playClick, playPickup, playDenied, playUse, playUnlock, playWin, startTicking } from './audio.js';

function playSound(name) {
  if (name === 'pickup') playPickup();
  else if (name === 'denied') playDenied();
  else if (name === 'use') playUse();
  else if (name === 'unlock') playUnlock();
  else if (name === 'win') playWin();
  else if (name === 'talk' || name === 'travel') playClick();
}

export function createInput(canvas, state) {
  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (1280 / rect.width),
      y: (event.clientY - rect.top) * (720 / rect.height),
    };
  }

  function hotspotAt(x, y) {
    for (const h of hotspotsFor(state)) {
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  }

  canvas.addEventListener('pointermove', (event) => {
    const p = toGameCoords(event);
    state.mouse = p;
    const slot = inventoryHit(state, p.x, p.y);
    if (slot && slot.item) {
      state.hover = { kind: 'item', label: slot.item, verb: state.selected === slot.item ? 'Put away' : 'Take' };
      canvas.style.cursor = 'pointer';
      return;
    }
    const h = hotspotAt(p.x, p.y);
    if (h) {
      state.hover = { kind: 'hotspot', label: h.label, verb: state.selected ? `Use ${state.selected}` : h.verb, hotspot: h };
      canvas.style.cursor = 'pointer';
    } else {
      state.hover = null;
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('pointerdown', (event) => {
    initAudio();
    startTicking();
    const p = toGameCoords(event);
    state.mouse = p;
    if (state.flags.won) {
      const btn = { x: 490, y: 470, w: 300, h: 56 };
      if (p.x >= btn.x && p.x <= btn.x + btn.w && p.y >= btn.y && p.y <= btn.y + btn.h) {
        resetGame(state);
        playClick();
        return;
      }
    }
    const slot = inventoryHit(state, p.x, p.y);
    if (slot && slot.item) {
      state.selected = state.selected === slot.item ? null : slot.item;
      playClick();
      return;
    }
    if (state.dialogue && !state.shot) {
      if (p.y >= DIALOGUE_TOP && p.y <= DIALOGUE_BOTTOM) {
        clearDialogue(state);
        playClick();
        return;
      }
      clearDialogue(state);
    }
    const h = hotspotAt(p.x, p.y);
    if (!h) return;
    let result;
    if (state.selected) {
      const used = state.selected;
      result = useItemOn(state, h, used);
      if (result.sound !== 'denied') state.selected = null;
    } else {
      result = inspectHotspot(state, h);
    }
    if (result && result.sound === 'restart') {
      resetGame(state);
      playClick();
      return;
    }
    if (result) playSound(result.sound);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      clearDialogue(state);
    }
    const n = Number.parseInt(event.key, 10);
    if (n >= 1 && n <= state.inventory.length) {
      const id = state.inventory[n - 1];
      state.selected = state.selected === id ? null : id;
      playClick();
    }
  });
}
