// gunnery.js — cannon fire with weight: the curved arc, the target rings,
// the muzzle flash, the splashes and the damage numbers. An arc is a sampled
// quadratic bezier; every sample is kept so the shot can be measured later
// (gap between the two arcs, clearance from the sloop, bend of the arc).

import { CORAL, EMBER, LANTERN, PARCHMENT } from './sea.js';

export function sampleQuad(p0, c, p2, n = 48) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const d = t * t;
    pts.push([a * p0[0] + b * c[0] + d * p2[0], a * p0[1] + b * c[1] + d * p2[1]]);
  }
  return pts;
}

function strokeSamples(ctx, pts, style, width, dashed) {
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.setLineDash(dashed ? [14, 10] : []);
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const [x, y] of pts.slice(1)) ctx.lineTo(x, y);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawArc(ctx, p0, c, p2, opts = {}) {
  const pts = sampleQuad(p0, c, p2);
  strokeSamples(ctx, pts, opts.style || EMBER, opts.width || 5, opts.dashed !== false);
  if (opts.mark) {
    // Red ringed X where the shot is aimed.
    ctx.strokeStyle = CORAL;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(p2[0], p2[1], 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p2[0] - 9, p2[1] - 9); ctx.lineTo(p2[0] + 9, p2[1] + 9);
    ctx.moveTo(p2[0] + 9, p2[1] - 9); ctx.lineTo(p2[0] - 9, p2[1] + 9);
    ctx.stroke();
  }
  return pts;
}

// Three concentric white rings around the aim point — a bullseye.
export function drawRings(ctx, cx, cy, radii = [28, 52, 76]) {
  ctx.strokeStyle = 'rgba(246,235,207,0.95)';
  ctx.lineWidth = 4;
  for (const r of radii) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
  return { cx, cy, radii };
}

export function drawFlash(ctx, x, y, big = false) {
  const r = big ? 34 : 24;
  ctx.fillStyle = LANTERN;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.arc(x, y, r * 0.32, 0, Math.PI * 2); ctx.fill();
}

export function drawDamage(ctx, x, y, text, color = CORAL, size = 30) {
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function drawSplash(ctx, x, y) {
  ctx.strokeStyle = 'rgba(246,235,207,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, 22, 7, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 4); ctx.lineTo(x - 18, y - 22);
  ctx.moveTo(x, y - 6); ctx.lineTo(x + 2, y - 28);
  ctx.moveTo(x + 12, y - 4); ctx.lineTo(x + 18, y - 20);
  ctx.stroke();
}

// How far the curve's belly sits from its chord — the visible bend.
export function arcBend(p0, c, p2) {
  const mid = sampleQuad(p0, c, p2, 2)[1];
  const chordMid = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
  return Math.hypot(mid[0] - chordMid[0], mid[1] - chordMid[1]);
}

// Smallest distance between two sampled arcs over their middle half — the
// arcs share a muzzle and an aim point, so the ends always meet; what
// matters is that they run apart through the middle of the shot.
export function arcGap(aPts, bPts) {
  const lo = Math.floor(aPts.length * 0.25);
  const hi = Math.ceil(aPts.length * 0.75);
  let best = Infinity;
  for (let i = lo; i < hi; i++) {
    for (let j = lo; j < hi; j++) {
      const d = Math.hypot(aPts[i][0] - bPts[j][0], aPts[i][1] - bPts[j][1]);
      if (d < best) best = d;
    }
  }
  return best;
}
