import { SCENE_BOTTOM, DIALOGUE_TOP, DIALOGUE_BOTTOM, PALETTE } from './config.js';
import { SCENE_PAINT, hotspotsFor } from './scenes.js';
import { drawInventoryStrip, drawItemIcon } from './inventory.js';
import { ITEMS } from './config.js';
import { roundRectPath } from './paint.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawHotspotMarkers(ctx, state, t) {
  for (const h of hotspotsFor(state)) {
    const pulse = 0.55 + 0.3 * Math.sin(t * 2.4 + h.x);
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const hovered = state.hover && state.hover.kind === 'hotspot' && state.hover.hotspot.id === h.id;
    ctx.save();
    ctx.strokeStyle = hovered ? '#ffe9a8' : `rgba(232, 182, 76, ${pulse})`;
    ctx.lineWidth = hovered ? 4 : 2.5;
    ctx.setLineDash([8, 6]);
    roundRectPath(ctx, h.x, h.y, h.w, h.h, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = hovered ? '#ffe9a8' : `rgba(28, 23, 16, ${0.55 + pulse * 0.3})`;
    ctx.font = 'bold 13px Georgia, serif';
    const label = `${h.verb} — ${h.label}`;
    const w = ctx.measureText(label).width + 18;
    const lx = Math.max(8, Math.min(1280 - w - 8, cx - w / 2));
    const ly = Math.max(8, h.y - 30);
    roundRectPath(ctx, lx, ly, w, 24, 12);
    ctx.fill();
    ctx.fillStyle = '#f3e6c8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + w / 2, ly + 13);
    ctx.restore();
  }
}

function drawDialoguePanel(ctx, state) {
  if (!state.dialogue) return;
  ctx.save();
  ctx.fillStyle = PALETTE.panel;
  roundRectPath(ctx, 24, DIALOGUE_TOP, 1232, DIALOGUE_BOTTOM - DIALOGUE_TOP, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogue.speaker, 48, DIALOGUE_TOP + 24);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, 1160);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 48, DIALOGUE_TOP + 46 + i * 20);
  });
  ctx.restore();
}

function drawCursorLabel(ctx, state) {
  if (!state.hover || !state.mouse || state.flags.won) return;
  const { x, y } = state.mouse;
  if (x < 0 || y > SCENE_BOTTOM) return;
  ctx.save();
  ctx.font = 'bold 14px Georgia, serif';
  const text = state.hover.kind === 'item'
    ? `${state.hover.verb} ${ITEMS[state.hover.label].name}`
    : `${state.hover.verb} — ${state.hover.label}`;
  const w = ctx.measureText(text).width + 20;
  const lx = Math.max(8, Math.min(1280 - w - 8, x + 18));
  const ly = Math.max(8, y - 34);
  ctx.fillStyle = 'rgba(28, 23, 16, 0.9)';
  roundRectPath(ctx, lx, ly, w, 26, 13);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, lx + w / 2, ly + 14);
  ctx.restore();
}

function drawWinOverlay(ctx, state) {
  if (!state.flags.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(16, 14, 26, 0.55)';
  ctx.fillRect(0, 0, 1280, SCENE_BOTTOM);
  ctx.fillStyle = 'rgba(28, 23, 16, 0.92)';
  roundRectPath(ctx, 290, 130, 700, 400, 18);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MIDNIGHT SAVED', 640, 200);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = '19px Georgia, serif';
  ctx.fillText('The clock strikes twelve. The bell rings,', 640, 260);
  ctx.fillText('the festival lanterns flare, and the whole', 640, 290);
  ctx.fillText('town cheers for Milo, the clockmaker\'s apprentice.', 640, 320);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#c9b48a';
  ctx.fillText('You fixed the town clock: gear fitted, works oiled, clock wound.', 640, 370);
  ctx.fillStyle = '#2e7f7a';
  roundRectPath(ctx, 490, 470, 300, 56, 12);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('PLAY AGAIN', 640, 505);
  ctx.restore();
}

export function drawFrame(ctx, state, t) {
  ctx.clearRect(0, 0, 1280, 720);
  SCENE_PAINT[state.scene](ctx, state, t);
  drawHotspotMarkers(ctx, state, t);
  drawDialoguePanel(ctx, state);
  drawInventoryStrip(ctx, state);
  drawWinOverlay(ctx, state);
  drawCursorLabel(ctx, state);
  if (state.selected) {
    ctx.save();
    ctx.globalAlpha = 0.95;
    drawItemIcon(ctx, state.selected, state.mouse.x + 26, state.mouse.y + 26, 30);
    ctx.restore();
  }
}
