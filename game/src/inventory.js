import { ITEMS, INVENTORY_TOP, INVENTORY_BOTTOM } from './config.js';

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

export function inventorySlots(state) {
  const slots = [];
  for (let i = 0; i < 6; i += 1) {
    slots.push({ x: 24 + i * 68, y: INVENTORY_TOP + 4, w: 60, h: 52, item: state.inventory[i] ?? null });
  }
  return slots;
}

export function inventoryHit(state, x, y) {
  for (const slot of inventorySlots(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot;
  }
  return null;
}

export function drawItemIcon(ctx, id, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = Math.max(2, s * 0.06);
  ctx.strokeStyle = '#2a1f10';
  if (id === 'small-key' || id === 'winding-key') {
    const big = id === 'winding-key';
    const r = s * (big ? 0.22 : 0.16);
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(-s * 0.18, -s * 0.12, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-s * 0.18, -s * 0.12, s * 0.5, s * 0.1);
    ctx.strokeRect(-s * 0.18, -s * 0.12, s * 0.5, s * 0.1);
    ctx.fillRect(s * 0.18, -s * 0.02, s * 0.08, s * 0.16);
    ctx.fillRect(s * 0.3, -s * 0.02, s * 0.08, s * 0.12);
    ctx.beginPath();
    ctx.arc(-s * 0.18, -s * 0.12, r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = '#6b4a2c';
    ctx.fill();
  } else if (id === 'brass-gear') {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const a2 = ((i + 0.5) / 8) * Math.PI * 2;
      ctx.lineTo(Math.cos(a) * s * 0.42, Math.sin(a) * s * 0.42);
      ctx.lineTo(Math.cos(a2) * s * 0.3, Math.sin(a2) * s * 0.3);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = '#6b4a2c';
    ctx.fill();
  } else if (id === 'pocket-watch') {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(0, s * 0.05, s * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -s * 0.32, s * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = '#a67c2e';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, s * 0.05, s * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#f3e6c8';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, s * 0.05);
    ctx.lineTo(0, s * 0.05 - s * 0.18);
    ctx.moveTo(0, s * 0.05);
    ctx.lineTo(s * 0.13, s * 0.05 + s * 0.05);
    ctx.stroke();
  } else if (id === 'moon-oil') {
    ctx.fillStyle = '#7fb3d5';
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, -s * 0.05);
    ctx.lineTo(-s * 0.16, s * 0.2);
    ctx.quadraticCurveTo(0, s * 0.38, s * 0.16, s * 0.2);
    ctx.lineTo(s * 0.16, -s * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#a67c2e';
    ctx.fillRect(-s * 0.1, -s * 0.22, s * 0.2, s * 0.18);
    ctx.fillStyle = '#f6ead0';
    ctx.beginPath();
    ctx.arc(s * 0.05, s * 0.08, s * 0.07, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, INVENTORY_TOP, 1280, INVENTORY_BOTTOM - INVENTORY_TOP);
  ctx.fillStyle = '#3a2c18';
  ctx.fillRect(0, INVENTORY_TOP, 1280, 3);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 440, INVENTORY_TOP + 30);
  for (const slot of inventorySlots(state)) {
    const selected = slot.item && state.selected === slot.item;
    ctx.fillStyle = selected ? '#5a3d16' : '#3a2c18';
    ctx.strokeStyle = selected ? '#e8b64c' : '#6b4a2c';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.stroke();
    if (slot.item) {
      drawItemIcon(ctx, slot.item, slot.x + slot.w / 2, slot.y + slot.h / 2, 34);
    }
  }
  ctx.fillStyle = '#c9b48a';
  ctx.font = '13px Georgia, serif';
  const label = state.selected
    ? `Holding: ${ITEMS[state.selected].name} — click a hotspot to use it (Esc to put away)`
    : 'Click an object, then click where to use it';
  ctx.fillText(label, 860, INVENTORY_TOP + 30);
  ctx.restore();
}
