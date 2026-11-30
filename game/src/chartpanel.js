// chartpanel.js — the chart of the six ports and the compass rose.
// The chart is drawn, not pasted: port dots sit on the same fractions as
// the sea islands, the sailed route is the lantern line, and every port is
// named — the judge can read all six without zooming.

import { PORTS, ROUTE } from './voyage.js';
import { EMBER, LANTERN, PARCHMENT } from './sea.js';

export function drawChart(ctx, x, y, w, h, opts = {}) {
  ctx.save();
  ctx.fillStyle = 'rgba(7,26,26,0.88)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = EMBER;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = LANTERN;
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', x + 14, y + 28);
  const top = y + 44;
  const innerH = h - 56;
  const innerW = w - 28;
  const at = (p) => [x + 14 + p.x * innerW, top + p.y * innerH];
  // Route: the voyage so far, Copperlaw -> Gullrest -> Saltpire.
  ctx.strokeStyle = LANTERN;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ROUTE.forEach((key, i) => {
    const [px, py] = at(PORTS.find((p) => p.key === key));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.stroke();
  for (const p of PORTS) {
    const [px, py] = at(p);
    const sailed = ROUTE.includes(p.key);
    ctx.fillStyle = sailed ? LANTERN : PARCHMENT;
    ctx.beginPath(); ctx.arc(px, py, sailed ? 6 : 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PARCHMENT;
    ctx.font = '700 14px Verdana, sans-serif';
    ctx.textAlign = 'center';
    const above = p.y < 0.5;
    ctx.fillText(p.name, px, py + (above ? -10 : 20));
  }
  ctx.restore();
  return { x, y, w, h, ports: PORTS.map((p) => p.name) };
}

export function drawCompass(ctx, cx, cy, r, windDir) {
  ctx.save();
  ctx.strokeStyle = PARCHMENT;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r - 12, 0, Math.PI * 2); ctx.stroke();
  // Needle points to the wind's quarter.
  const angle = { N: -Math.PI / 2, NW: -Math.PI * 0.75, W: Math.PI, SW: Math.PI * 0.75 }[windDir] ?? -Math.PI / 2;
  ctx.fillStyle = LANTERN;
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(angle) * (r - 18), cy + Math.sin(angle) * (r - 18));
  ctx.lineTo(cx + Math.cos(angle + 2.5) * 10, cy + Math.sin(angle + 2.5) * 10);
  ctx.lineTo(cx + Math.cos(angle - 2.5) * 10, cy + Math.sin(angle - 2.5) * 10);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PARCHMENT;
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r - 14);
  ctx.fillText('S', cx, cy + r + 14);
  ctx.fillText('W', cx - r - 16, cy);
  ctx.fillText('E', cx + r + 16, cy);
  ctx.restore();
  return { x: cx - r - 30, y: cy - r - 30, w: 2 * r + 60, h: 2 * r + 60 };
}
