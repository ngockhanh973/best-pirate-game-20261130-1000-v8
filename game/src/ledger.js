// ledger.js — the tally: every gold piece accounted for, the heel and wind
// drawn as three-point graphs, and three voyages to choose next. The ledger
// is computed from the run (tallyRows), never typed twice.

import { NEXT_VOYAGES, fmtGold, tallyRows } from './voyage.js';
import { LANTERN } from './sea.js';
import { drawChart } from './chartpanel.js';
import { parchmentPanel } from './hud.js';

function drawGraph(ctx, x, y, w, h, title, unit, points, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(7,26,26,0.08)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`${title} ${unit}`, x + 10, y + 22);
  const lo = Math.min(...points.map((p) => p[1]));
  const hi = Math.max(...points.map((p) => p[1]));
  const span = Math.max(1, hi - lo);
  const px = (i) => x + 18 + (i * (w - 36)) / (points.length - 1);
  const py = (v) => y + h - 16 - ((v - lo) / span) * (h - 44);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(px(i), py(p[1])); else ctx.lineTo(px(i), py(p[1]));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(px(i), py(p[1]), 5, 0, Math.PI * 2); ctx.fill();
    if (p[2]) ctx.fillText(String(p[1]), px(i), py(p[1]) - 10);
  });
  ctx.restore();
}

export function drawTally(ctx, r) {
  const px = 90, py = 58, pw = 1100, ph = 684;
  parchmentPanel(ctx, px, py, pw, ph);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 46px Georgia, serif';
  ctx.fillText('THE TALLY', 640, py + 58);
  ctx.fillStyle = '#7a4a12';
  ctx.font = '700 38px Georgia, serif';
  ctx.fillText(`GOLD ${fmtGold(r.gold)}`, 640, py + 108);
  // NEW BEST badge.
  ctx.fillStyle = LANTERN;
  ctx.beginPath(); ctx.roundRect(520, py + 126, 240, 44, 22); ctx.fill();
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 24px Verdana, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ NEW BEST', 640, py + 149);
  ctx.textBaseline = 'alphabetic';
  // Left: the voyage chart + two graphs.
  ctx.textAlign = 'left';
  ctx.font = '700 24px Georgia, serif';
  ctx.fillStyle = '#0a2626';
  ctx.fillText('THE VOYAGE', 140, py + 216);
  drawChart(ctx, 140, py + 228, 420, 168);
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillStyle = '#4a3a22';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, py + 420);
  drawGraph(ctx, 140, py + 440, 195, 112, 'HEEL', '°',
    [[0, 14, true], [1, 20, true], [2, 9, true]], '#d64541');
  drawGraph(ctx, 365, py + 440, 195, 112, 'WIND', 'kt',
    [[0, 14, true], [1, 14, false], [2, 18, true]], '#0e6b5c');
  // Right: the ledger.
  const lx = 600;
  ctx.font = '700 24px Georgia, serif';
  ctx.fillStyle = '#0a2626';
  ctx.fillText('LEDGER', lx, py + 216);
  const { rows, total } = tallyRows(r);
  ctx.font = '700 22px Verdana, sans-serif';
  rows.forEach((row, i) => {
    const y = py + 256 + i * 42;
    ctx.textAlign = 'left';
    ctx.fillText(row.label, lx, y);
    ctx.textAlign = 'right';
    const shown = row.value >= 0 ? `+${fmtGold(row.value)}` : `−${fmtGold(-row.value)}`;
    ctx.fillText(row.label === 'START GOLD' ? fmtGold(row.value) : shown, 1140, y);
  });
  ctx.textAlign = 'left';
  const ruleY = py + 256 + rows.length * 42 - 8;
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(lx, ruleY); ctx.lineTo(1140, ruleY); ctx.stroke();
  ctx.font = '700 26px Verdana, sans-serif';
  ctx.fillText('FINAL GOLD', lx, ruleY + 38);
  ctx.textAlign = 'right';
  ctx.fillText(fmtGold(total), 1140, ruleY + 38);
  ctx.textAlign = 'left';
  ctx.font = '400 20px Verdana, sans-serif';
  ctx.fillStyle = '#4a3a22';
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', lx, ruleY + 72);
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 25px Georgia, serif';
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', lx, ruleY + 112);
  ctx.font = '400 20px Verdana, sans-serif';
  NEXT_VOYAGES.forEach((v, i) => {
    ctx.fillText(`${i + 1} · ${v}`, lx, ruleY + 142 + i * 28);
  });
  return { total, rows: rows.length };
}
