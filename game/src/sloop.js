// sloop.js — the CRIMSON SLOOP, a one-mast raider with a black-and-red
// lateen sail. Deliberately a different silhouette from the brig: one mast,
// one triangular sail, a low black hull — you tell friend from foe at a
// glance, even at 300 px.

import { PARCHMENT } from './sea.js';

export const SLOOP_W = 150;
export const SLOOP_H = 160;

export function drawSloop(ctx, cx, cy, scale = 1) {
  // cx, cy = centre of the hull. Returns the bounding box in page pixels.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  // Lateen yard + triangular sail, black above red.
  ctx.strokeStyle = '#1d0f05';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(-14, -118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -118); ctx.lineTo(58, 6); ctx.stroke();
  ctx.fillStyle = '#191919';
  ctx.beginPath(); ctx.moveTo(-14, -112); ctx.lineTo(52, 2); ctx.lineTo(-14, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d64541';
  ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(52, 2); ctx.lineTo(-14, -52); ctx.closePath(); ctx.fill();
  // Low black hull with a red stripe.
  ctx.fillStyle = '#141414';
  ctx.beginPath();
  ctx.moveTo(-72, 2); ctx.lineTo(72, 2); ctx.lineTo(58, 26); ctx.lineTo(-58, 26); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d64541';
  ctx.fillRect(-70, 8, 140, 5);
  ctx.restore();
  return {
    x: cx - 75 * scale, y: cy - 122 * scale,
    w: 150 * scale, h: 150 * scale,
  };
}

// The enemy's name, set clear of rings and compass by the caller.
export function drawFoeName(ctx, cx, baselineY, size = 26) {
  ctx.save();
  ctx.fillStyle = PARCHMENT;
  ctx.font = `700 ${size}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CRIMSON SLOOP', cx, baselineY);
  const w = ctx.measureText('CRIMSON SLOOP').width;
  ctx.restore();
  return { x: cx - w / 2, y: baselineY - size, w, h: size + 6 };
}

export function drawPill(ctx, cx, cy, text, opts = {}) {
  ctx.save();
  ctx.font = `700 ${opts.size || 20}px ${opts.font || 'Verdana, sans-serif'}`;
  const w = ctx.measureText(text).width + (opts.pad || 36);
  const h = opts.h || 38;
  ctx.fillStyle = opts.bg || 'rgba(10,20,20,0.72)';
  ctx.strokeStyle = opts.edge || 'rgba(246,235,207,0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = opts.fg || PARCHMENT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}
