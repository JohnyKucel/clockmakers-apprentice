export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawStars(ctx, seed, count, w, h) {
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
  ctx.save();
  for (let i = 0; i < count; i += 1) {
    const x = rnd() * w;
    const y = rnd() * h * 0.55;
    const r = 0.8 + rnd() * 1.6;
    ctx.fillStyle = `rgba(246, 234, 208, ${0.35 + rnd() * 0.55})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawMoon(ctx, x, y, r) {
  ctx.save();
  ctx.fillStyle = '#f6ead0';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190, 175, 140, 0.6)';
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.15, r * 0.18, 0, Math.PI * 2);
  ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawClockFace(ctx, x, y, r, hour, minute, stopped) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = r * 0.09;
  ctx.strokeStyle = '#2a1f10';
  ctx.stroke();
  ctx.fillStyle = '#1c1710';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, r * 0.045, 0, Math.PI * 2);
    ctx.fill();
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.lineWidth = r * 0.07;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(ha) * r * 0.5, Math.sin(ha) * r * 0.5);
  ctx.stroke();
  ctx.lineWidth = r * 0.045;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(ma) * r * 0.75, Math.sin(ma) * r * 0.75);
  ctx.stroke();
  ctx.fillStyle = stopped ? '#b8442e' : '#2a1f10';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGearShape(ctx, x, y, r, teeth, color, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth; i += 1) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a2) * r * 0.78, Math.sin(a2) * r * 0.78);
  }
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#2a1f10';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = '#2a1f10';
  ctx.fill();
  ctx.restore();
}

function drawHead(ctx, x, y, r, skin, hair) {
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(x, y - r * 0.35, r * 0.95, Math.PI, 0);
  ctx.fill();
}

export function drawMilo(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#3a2c18';
  ctx.beginPath();
  ctx.moveTo(-14, 60);
  ctx.lineTo(14, 60);
  ctx.lineTo(10, 10);
  ctx.lineTo(-10, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e7f7a';
  ctx.beginPath();
  ctx.moveTo(-20, -58);
  ctx.quadraticCurveTo(0, -72, 20, -58);
  ctx.lineTo(16, 12);
  ctx.lineTo(-16, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1c1710';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-16, -14, 32, 5);
  drawHead(ctx, 0, -86, 17, '#e8b88a', '#5a3d22');
  ctx.fillStyle = '#2e7f7a';
  ctx.beginPath();
  ctx.arc(0, -96, 18, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-19, -98, 38, 6);
  ctx.fillStyle = '#1c1710';
  ctx.beginPath();
  ctx.arc(-6, -86, 2, 0, Math.PI * 2);
  ctx.arc(6, -86, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBram(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#3a2c18';
  ctx.beginPath();
  ctx.moveTo(-15, 62);
  ctx.lineTo(15, 62);
  ctx.lineTo(10, 12);
  ctx.lineTo(-10, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6d4a8a';
  ctx.beginPath();
  ctx.moveTo(-22, -56);
  ctx.quadraticCurveTo(0, -72, 22, -56);
  ctx.lineTo(17, 14);
  ctx.lineTo(-17, 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1c1710';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawHead(ctx, 0, -86, 18, '#e8b88a', '#e8e4da');
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.moveTo(-14, -76);
  ctx.quadraticCurveTo(0, -30, 14, -76);
  ctx.quadraticCurveTo(0, -58, -14, -76);
  ctx.fill();
  ctx.fillStyle = '#1c1710';
  ctx.beginPath();
  ctx.arc(-6, -88, 2, 0, Math.PI * 2);
  ctx.arc(6, -88, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMaren(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#3a2c18';
  ctx.beginPath();
  ctx.moveTo(-15, 62);
  ctx.lineTo(15, 62);
  ctx.lineTo(10, 12);
  ctx.lineTo(-10, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b8442e';
  ctx.beginPath();
  ctx.moveTo(-24, -56);
  ctx.quadraticCurveTo(0, -74, 24, -56);
  ctx.lineTo(18, 14);
  ctx.lineTo(-18, 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1c1710';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawHead(ctx, 0, -86, 17, '#e8b88a', '#2a1a12');
  ctx.fillStyle = '#b8442e';
  ctx.beginPath();
  ctx.arc(0, -98, 18, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.fillStyle = '#1c1710';
  ctx.beginPath();
  ctx.arc(-6, -86, 2, 0, Math.PI * 2);
  ctx.arc(6, -86, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawLantern(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const flicker = 0.75 + 0.25 * Math.sin(t * 3 + x);
  ctx.fillStyle = `rgba(232, 182, 76, ${0.25 * flicker})`;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-12, -22);
  ctx.lineTo(12, -22);
  ctx.lineTo(9, 22);
  ctx.lineTo(-9, 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2a1f10';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = `rgba(246, 234, 208, ${flicker})`;
  ctx.fillRect(-7, -14, 14, 28);
  ctx.restore();
}
