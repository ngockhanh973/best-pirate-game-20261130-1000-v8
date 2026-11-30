// sea.js — the dusk charted sea: ember sky, sun disc, contour-grid water,
// two-tone swell and the five sea islands. Everything is drawn, no images.

import { PORTS } from './voyage.js';

export const SEA_TOP = 108;
export const INK = '#0a2626';
export const EMBER = '#e4572e';
export const LANTERN = '#f2b705';
export const PARCHMENT = '#f6ebcf';
export const FOAM = '#8fc1b5';
export const CORAL = '#d64541';

// Deterministic grain (mulberry32, fixed seed): the sea is printed, not
// flat — a faint speckle that also proves the frame is game pixels, not a
// scrollbar or a solid bar.
function grain(ctx, x0, y0, w, h, count, seed) {
  let s = seed;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * w;
    const y = y0 + rnd() * h;
    const v = rnd();
    ctx.fillStyle = v < 0.5 ? `rgba(143,193,181,${0.04 + rnd() * 0.06})` : `rgba(246,235,207,${0.04 + rnd() * 0.05})`;
    ctx.fillRect(x, y, 1 + (rnd() < 0.15 ? 1 : 0), 1);
  }
}

export function drawSky(ctx, opts = {}) {
  const [sunX, sunY] = opts.sun || [640, 52];
  const g = ctx.createLinearGradient(0, 0, 0, SEA_TOP + 40);
  g.addColorStop(0, '#2b1220');
  g.addColorStop(0.55, '#7a2d1e');
  g.addColorStop(1, '#e4572e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, SEA_TOP + 40);
  // Sun disc with a soft halo, dead centre over the sea.
  const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 110);
  halo.addColorStop(0, 'rgba(242,183,5,0.55)');
  halo.addColorStop(1, 'rgba(242,183,5,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 120, sunY - 110, 240, 220);
  ctx.fillStyle = LANTERN;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 36, 0, Math.PI * 2);
  ctx.fill();
  // Two thin dusk clouds.
  if (opts.clouds !== false) {
    ctx.fillStyle = 'rgba(43,18,32,0.55)';
    ctx.beginPath(); ctx.ellipse(180, 42, 150, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1090, 78, 170, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  grain(ctx, 0, 0, 1280, SEA_TOP + 40, 4000, 1337);
}

export function drawSea(ctx) {
  const g = ctx.createLinearGradient(0, SEA_TOP, 0, 800);
  g.addColorStop(0, '#0e3a36');
  g.addColorStop(0.5, '#0a2626');
  g.addColorStop(1, '#071a1c');
  ctx.fillStyle = g;
  ctx.fillRect(0, SEA_TOP, 1280, 800 - SEA_TOP);
  // Chart grid on the water — the sea is a chart you sail on.
  ctx.strokeStyle = 'rgba(246,235,207,0.07)';
  ctx.lineWidth = 1;
  for (let x = 40; x < 1280; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, SEA_TOP); ctx.lineTo(x, 800); ctx.stroke();
  }
  for (let y = SEA_TOP + 52; y < 800; y += 80) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // Contour rings — depth lines that give the water a look of its own.
  ctx.strokeStyle = 'rgba(143,193,181,0.16)';
  ctx.lineWidth = 2;
  for (const [cx, cy, rx] of [[320, 480, 190], [980, 560, 210], [640, 700, 240]]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Two-tone swell: pale crests on the dark water.
  ctx.strokeStyle = 'rgba(143,193,181,0.5)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [x, y, w] of [[180, 585, 46], [700, 585, 40], [1150, 470, 42], [560, 745, 48], [90, 700, 38]]) {
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - 12, x + w / 2, y); ctx.stroke();
  }
  grain(ctx, 0, SEA_TOP, 1280, 800 - SEA_TOP, 45000, 7331);
}

// One island: sand ellipse, dashed reef ring, two palm dots, name below.
export function drawIsland(ctx, port, opts = {}) {
  ctx.save();
  const x = port.x * 1280;
  const y = port.y * 800;
  const rx = opts.rx || 78;
  const ry = opts.ry || 22;
  ctx.strokeStyle = 'rgba(246,235,207,0.75)';
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, rx + 16, ry + 12, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#e8d5a4';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b4a2a';
  ctx.beginPath(); ctx.arc(x - 18, y - 2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 16, y + 3, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PARCHMENT;
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(port.full.toUpperCase(), x, y + ry + 24);
  ctx.restore();
}

export function drawSeaIslands(ctx, except = []) {
  for (const key of ['marrow', 'gullrest', 'saltpire', 'copperlaw', 'wreckbell']) {
    if (except.includes(key)) continue;
    drawIsland(ctx, PORTS.find((p) => p.key === key));
  }
}
