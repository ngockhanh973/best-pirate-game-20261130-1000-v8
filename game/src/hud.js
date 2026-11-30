// hud.js — the parchment HUD: ship panel, wind panel, ballast gauge and the
// key hint strip. The hint strip and the ballast panel are laid out on one
// baseline with a measured gap, so no bar ever eats a letter again.

import { fmtGold } from './voyage.js';
import { EMBER, LANTERN, PARCHMENT } from './sea.js';

export function parchmentPanel(ctx, x, y, w, h) {
  ctx.fillStyle = '#f6ebcf';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
  ctx.strokeStyle = 'rgba(228,87,46,0.7)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
}

function hullBar(ctx, x, y, w, pct) {
  ctx.fillStyle = '#e5d9b8';
  ctx.fillRect(x, y, w, 20);
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, 20);
  ctx.fillStyle = pct > 50 ? '#2e7d5b' : '#d64541';
  ctx.fillRect(x + 2, y + 2, Math.max(0, (w - 4) * pct) / 100, 16);
}

export function drawShipPanel(ctx, r) {
  const x = 24, y = 24, w = 368, h = 132;
  parchmentPanel(ctx, x, y, w, h);
  ctx.fillStyle = '#0a2626';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 33px Georgia, serif';
  ctx.fillText('BRINE MERIDIAN', x + 16, y + 40);
  ctx.font = '700 25px Verdana, sans-serif';
  ctx.fillText(`GOLD ${fmtGold(r.gold)}`, x + 16, y + 72);
  ctx.font = '700 24px Verdana, sans-serif';
  ctx.fillText(`HULL ${r.hull}%`, x + 16, y + 102);
  hullBar(ctx, x + 150, y + 86, 200, r.hull);
  ctx.font = '400 19px Verdana, sans-serif';
  ctx.fillText(`CREW ${r.crew} · CACAO ${r.cacao} · POWDER ${r.powder}`, x + 16, y + 124);
  return { x, y, w, h };
}

export function drawWindPanel(ctx, r) {
  const x = 888, y = 24, w = 368, h = 132;
  parchmentPanel(ctx, x, y, w, h);
  ctx.fillStyle = '#0a2626';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 29px Verdana, sans-serif';
  ctx.fillText(`HEEL ${r.heel}°`, x + 16, y + 36);
  ctx.fillText(`SPEED ${r.speed.toFixed(1)} kn`, x + 16, y + 68);
  ctx.fillText(`WIND ${r.windDir} ${r.windKt} kt`, x + 16, y + 100);
  ctx.font = '400 18px Verdana, sans-serif';
  ctx.fillStyle = '#4a3a22';
  ctx.fillText(`Reload ${r.reload.toFixed(1)}s · Kills ${r.kills} · Ports ${r.ports}/6`, x + 16, y + 126);
  return { x, y, w, h };
}

// Bottom strip: hint on the left, ballast on the right, gap measured.
export function drawBottomStrip(ctx, r) {
  const hint = 'WASD HELM · SPACE FIRE · C DUMP';
  ctx.font = '700 20px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PARCHMENT;
  ctx.fillText(hint, 24, 774);
  const hintW = ctx.measureText(hint).width;
  const hintBox = { x: 24, y: 774 - 20, w: hintW, h: 26 };
  // Ballast starts well right of the hint's last letter — never under it.
  const bx = Math.max(470, 24 + hintW + 90);
  const by = 738, bw = 392, bh = 46;
  parchmentPanel(ctx, bx, by, bw, bh);
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 19px Verdana, sans-serif';
  ctx.fillText(`BALLAST ${r.ballast}t / 120t · HEEL ${r.heel}°`, bx + 14, by + 22);
  const frac = r.ballast / 120;
  const gx = bx + 14, gw = bw - 28;
  ctx.fillStyle = '#e5d9b8';
  ctx.fillRect(gx, by + 30, gw, 10);
  ctx.fillStyle = EMBER;
  ctx.fillRect(gx, by + 30, gw * frac, 10);
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(gx, by + 30, gw, 10);
  const ballastBox = { x: bx, y: by, w: bw, h: bh };
  return { hintBox, ballastBox, hint, gap: bx - (24 + hintW) };
}

export function drawBanner(ctx, text, sub, color = '#d64541') {
  ctx.font = '700 34px Georgia, serif';
  const titleW = ctx.measureText(text).width;
  let subW = 0;
  if (sub) {
    ctx.font = '700 19px Verdana, sans-serif';
    subW = ctx.measureText(sub).width;
  }
  const w = Math.max(titleW, subW) + 72;
  const x = (1280 - w) / 2, y = 158, h = sub ? 88 : 52;
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = '#fff6d8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 640, y + (sub ? 30 : 28));
  if (sub) {
    ctx.font = '700 19px Verdana, sans-serif';
    ctx.fillStyle = '#ffe9c9';
    ctx.fillText(sub, 640, y + 66);
  }
  ctx.textBaseline = 'alphabetic';
  return { x, y, w, h };
}

export function drawFooter(ctx) {
  ctx.fillStyle = 'rgba(246,235,207,0.75)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART OF THE SIX PORTS — EMBERWAKE', 24, 786);
}
