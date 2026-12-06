import { SCENE_BOTTOM } from './config.js';
import { drawStars, drawMoon, drawClockFace, drawGearShape, drawMilo, drawBram, drawMaren, drawLantern, roundRectPath } from './paint.js';

function woodWall(ctx, colorA, colorB) {
  for (let y = 0; y < SCENE_BOTTOM; y += 46) {
    ctx.fillStyle = y % 92 === 0 ? colorA : colorB;
    ctx.fillRect(0, y, 1280, 46);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, y + 44, 1280, 2);
  }
}

function paintWorkshop(ctx, state, t) {
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(0, 0, 1280, SCENE_BOTTOM);
  woodWall(ctx, '#6b4a2c', '#5d3f24');
  ctx.fillStyle = '#2a1a0c';
  ctx.fillRect(0, SCENE_BOTTOM - 26, 1280, 26);
  ctx.fillStyle = '#1c1710';
  ctx.fillRect(60, 60, 190, 150);
  ctx.fillStyle = '#101736';
  ctx.fillRect(70, 70, 170, 130);
  drawStars(ctx, 7, 26, 170, 130);
  ctx.save();
  ctx.translate(70, 70);
  drawMoon(ctx, 120, 45, 26);
  ctx.restore();
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(56, 56, 198, 10);
  ctx.fillRect(56, 204, 198, 10);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(980, 60, 240, 16);
  drawGearShape(ctx, 1010, 110, 26, 8, '#d9a441', t * 0.1);
  drawGearShape(ctx, 1080, 118, 18, 8, '#a67c2e', -t * 0.15);
  drawGearShape(ctx, 1150, 106, 22, 8, '#d9a441', t * 0.12);
  ctx.fillStyle = '#7fb3d5';
  ctx.fillRect(1000, 150, 26, 34);
  ctx.fillRect(1050, 150, 26, 34);
  ctx.fillStyle = '#b8442e';
  ctx.fillRect(1100, 150, 26, 34);
  drawClockFace(ctx, 640, 130, 74, 11, 47, true);
  ctx.fillStyle = '#2a1f10';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOWN CLOCK — STOPPED', 640, 228);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(300, 430, 420, 130);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(300, 430, 420, 14);
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(320, 380, 380, 52);
  ctx.fillStyle = '#3a2c18';
  ctx.fillRect(330, 392, 360, 34);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.strokeRect(330, 392, 360, 34);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(510, 409, 7, 0, Math.PI * 2);
  ctx.fill();
  if (!state.flags.gotWindingKey) {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(800, 300, 16, 0, Math.PI * 2);
    ctx.moveTo(800, 316);
    ctx.lineTo(800, 360);
    ctx.moveTo(800, 342);
    ctx.lineTo(812, 342);
    ctx.moveTo(800, 352);
    ctx.lineTo(810, 352);
    ctx.stroke();
    ctx.fillStyle = '#f3e6c8';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('WINDING KEY', 800, 268);
  } else {
    ctx.fillStyle = '#2a1f10';
    ctx.beginPath();
    ctx.arc(800, 300, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(1140, 190, 120, 370);
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(1140, 190, 120, 14);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(1170, 380, 6, 0, Math.PI * 2);
  ctx.fill();
  drawBram(ctx, 215, 400, 1.15);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('OLD BRAM', 215, 500);
  drawMilo(ctx, 640, 470, 1.05);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillText('MILO', 640, 566);
  ctx.fillStyle = 'rgba(232, 182, 76, 0.08)';
  ctx.fillRect(0, 0, 1280, SCENE_BOTTOM);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('The Clockmaker\'s Workshop', 24, 36);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#e8d9b0';
  ctx.fillText('The town clock stopped at eleven forty-seven. Fix it before midnight.', 24, 58);
}

function paintSquare(ctx, state, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#101736');
  sky.addColorStop(1, '#2c3a6e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 420);
  drawStars(ctx, 21, 90, 1280, 420);
  drawMoon(ctx, 1130, 90, 42);
  ctx.fillStyle = '#3a2c18';
  ctx.fillRect(0, 420, 1280, 172);
  ctx.fillStyle = '#4a3a24';
  for (let y = 430; y < SCENE_BOTTOM; y += 28) {
    for (let x = (y % 56 === 0 ? 0 : 24); x < 1280; x += 48) {
      ctx.fillRect(x, y, 44, 24);
    }
  }
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(520, 60, 240, 500);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(500, 40, 280, 30);
  ctx.beginPath();
  ctx.moveTo(500, 40);
  ctx.lineTo(640, 0);
  ctx.lineTo(780, 40);
  ctx.closePath();
  ctx.fillStyle = '#6b4a2c';
  ctx.fill();
  drawClockFace(ctx, 640, 170, 92, 11, 47, true);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOWN CLOCK', 640, 300);
  ctx.fillStyle = '#1c1710';
  ctx.fillRect(600, 430, 80, 130);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(600, 430, 80, 12);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(668, 500, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(60, 380, 330, 16);
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(80, 396, 14, 150);
  ctx.fillRect(356, 396, 14, 150);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(60, 396, 330, 90);
  ctx.fillStyle = '#7fb3d5';
  ctx.fillRect(100, 420, 30, 40);
  ctx.fillStyle = '#b8442e';
  ctx.fillRect(150, 420, 30, 40);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(200, 420, 30, 40);
  drawLantern(ctx, 90, 360, 1, t);
  drawLantern(ctx, 360, 360, 1, t + 2);
  drawMaren(ctx, 225, 430, 1.05);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillText('MAREN', 225, 532);
  drawMilo(ctx, 900, 470, 1.05);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillText('MILO', 900, 566);
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(1120, 420, 140, 140);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Market Square — midnight is coming', 24, 36);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#e8d9b0';
  ctx.fillText('The tower clock is stopped. Maren trades moon-oil for something shiny.', 24, 58);
}

function paintBelfry(ctx, state, t) {
  ctx.fillStyle = '#2a2438';
  ctx.fillRect(0, 0, 1280, SCENE_BOTTOM);
  for (let y = 0; y < SCENE_BOTTOM; y += 52) {
    ctx.fillStyle = y % 104 === 0 ? '#3a3248' : '#322c40';
    ctx.fillRect(0, y, 1280, 52);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(0, y + 50, 1280, 2);
  }
  ctx.fillStyle = '#101736';
  ctx.fillRect(1020, 80, 200, 220);
  drawStars(ctx, 33, 14, 200, 220);
  ctx.save();
  ctx.translate(1020, 80);
  drawMoon(ctx, 130, 60, 30);
  ctx.restore();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1010, 70, 220, 12);
  ctx.fillRect(1010, 300, 220, 12);
  drawClockFace(ctx, 640, 110, 56, state.flags.won ? 12 : 11, state.flags.won ? 0 : 47, !state.flags.won);
  ctx.fillStyle = '#4a3220';
  roundRectPath(ctx, 430, 210, 420, 300, 18);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.stroke();
  const spin = state.flags.won ? t * 0.8 : t * 0.05;
  drawGearShape(ctx, 560, 330, 62, 10, state.flags.oiled ? '#e8b64c' : '#8a7a5a', spin);
  drawGearShape(ctx, 700, 400, 48, 8, state.flags.oiled ? '#e8b64c' : '#8a7a5a', -spin * 1.3);
  if (!state.flags.gearInstalled) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.arc(700, 400, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b8442e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(672, 372);
    ctx.lineTo(728, 428);
    ctx.moveTo(728, 372);
    ctx.lineTo(672, 428);
    ctx.stroke();
    ctx.fillStyle = '#f3e6c8';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('A GEAR IS MISSING HERE', 640, 540);
  }
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(180, 200, 26, 360);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(172, 190, 42, 18);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE BELL ROPE', 193, 180);
  drawMilo(ctx, 950, 470, 1.05);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillText('MILO', 950, 566);
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(60, 470, 150, 90);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('DOWN TO', 135, 500);
  ctx.fillText('THE SQUARE', 135, 522);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('The Belfry — the great clockwork', 24, 36);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#e8d9b0';
  const status = state.flags.won ? 'Midnight strikes — the town is saved!' : state.flags.oiled ? 'Oiled and ready — wind it with the winding key.' : state.flags.gearInstalled ? 'The gear is in. The dry works need moon-oil.' : 'A gear is missing, and the works are dry as bone.';
  ctx.fillText(status, 24, 58);
}

export const SCENE_PAINT = {
  workshop: paintWorkshop,
  square: paintSquare,
  belfry: paintBelfry,
};

export const SCENE_TITLES = {
  workshop: 'The Clockmaker\'s Workshop',
  square: 'Market Square',
  belfry: 'The Belfry',
};

export function hotspotsFor(state) {
  if (state.scene === 'workshop') {
    return [
      { id: 'bram', x: 150, y: 300, w: 130, h: 200, label: 'Old Bram', verb: 'Talk' },
      { id: 'drawer', x: 320, y: 380, w: 380, h: 80, label: 'Workbench drawer', verb: state.flags.gotSmallKey && !state.flags.drawerOpen ? 'Unlock' : 'Look' },
      { id: 'hook', x: 760, y: 250, w: 90, h: 130, label: 'Winding key', verb: state.flags.gotWindingKey ? 'Look' : 'Take' },
      { id: 'wallclock', x: 560, y: 50, w: 160, h: 160, label: 'Stopped clock', verb: 'Look' },
      { id: 'door-square', x: 1140, y: 190, w: 120, h: 370, label: 'To the square', verb: 'Go' },
    ];
  }
  if (state.scene === 'square') {
    return [
      { id: 'maren', x: 160, y: 330, w: 130, h: 200, label: 'Maren the trader', verb: 'Talk' },
      { id: 'stall', x: 60, y: 380, w: 330, h: 110, label: 'Maren\'s stall', verb: 'Look' },
      { id: 'towerface', x: 540, y: 60, w: 200, h: 200, label: 'Tower clock', verb: 'Look' },
      { id: 'tower-door', x: 600, y: 430, w: 80, h: 130, label: 'Tower door', verb: state.flags.towerUnlocked ? 'Enter' : 'Unlock' },
      { id: 'lane-workshop', x: 1120, y: 420, w: 140, h: 140, label: 'Back to workshop', verb: 'Go' },
    ];
  }
  return [
    { id: 'mechanism', x: 430, y: 210, w: 420, h: 300, label: 'The great clockwork', verb: 'Use' },
    { id: 'belfry-window', x: 1020, y: 80, w: 200, h: 220, label: 'Window over the town', verb: 'Look' },
    { id: 'stairs-down', x: 60, y: 470, w: 150, h: 90, label: 'Down to the square', verb: 'Go' },
  ];
}
