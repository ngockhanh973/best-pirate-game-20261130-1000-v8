// brig.js — the BRINE MERIDIAN, a two-mast brig with square amber sails.
// She heels to starboard: the whole ship rotates by the heel angle, so the
// heel you read in the HUD is the heel you see on the water.

import { EMBER, LANTERN, PARCHMENT } from './sea.js';

export function drawBrig(ctx, cx, cy, heelDeg, scale = 1, opts = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  // Hull: dark timber, ember stern, gold gunports.
  ctx.fillStyle = '#2a1608';
  ctx.beginPath();
  ctx.moveTo(-128, -6); ctx.lineTo(118, -14); ctx.lineTo(138, 0);
  ctx.lineTo(118, 16); ctx.lineTo(-118, 18); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = EMBER;
  ctx.fillRect(-132, -8, 12, 24);
  ctx.fillStyle = LANTERN;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.arc(-96 + i * 32, 4, 5, 0, Math.PI * 2); ctx.fill();
  }
  // Bowsprit.
  ctx.strokeStyle = '#2a1608';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(132, -4); ctx.lineTo(168, -18); ctx.stroke();
  // Two masts with square amber sails.
  for (const mx of [-58, 48]) {
    ctx.strokeStyle = '#1d0f05';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(mx, 12); ctx.lineTo(mx, -118); ctx.stroke();
    ctx.fillStyle = '#f2b705';
    ctx.fillRect(mx - 52, -112, 104, 62);
    ctx.fillStyle = 'rgba(228,87,46,0.55)';
    ctx.fillRect(mx - 52, -112, 104, 10);
    ctx.strokeStyle = 'rgba(29,15,5,0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(mx - 52, -112, 104, 62);
    ctx.beginPath(); ctx.moveTo(mx - 52, -81); ctx.lineTo(mx + 52, -81); ctx.stroke();
  }
  // Pennant.
  ctx.fillStyle = CORAL_RED;
  ctx.beginPath(); ctx.moveTo(-58, -118); ctx.lineTo(-22, -110); ctx.lineTo(-58, -102); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (opts.name !== false) {
    ctx.save();
    ctx.fillStyle = PARCHMENT;
    ctx.font = '700 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('BRINE MERIDIAN', cx, cy + 108 * scale);
    ctx.restore();
  }
}

const CORAL_RED = '#d64541';

// Three white wake streaks curling off the stern — the helm answering.
export function drawWake(ctx, sternX, sternY) {
  ctx.strokeStyle = 'rgba(246,235,207,0.85)';
  ctx.lineCap = 'round';
  const strokes = [
    { w: 5, pts: [[0, 0], [-70, 14], [-150, 6]] },
    { w: 4, pts: [[-8, 16], [-80, 34], [-140, 30]] },
    { w: 3, pts: [[-4, -12], [-66, -2], [-128, -14]] },
  ];
  for (const s of strokes) {
    ctx.lineWidth = s.w;
    ctx.beginPath();
    ctx.moveTo(sternX + s.pts[0][0], sternY + s.pts[0][1]);
    ctx.quadraticCurveTo(
      sternX + s.pts[1][0], sternY + s.pts[1][1],
      sternX + s.pts[2][0], sternY + s.pts[2][1],
    );
    ctx.stroke();
  }
}

// A crate lost overboard: timber box, rope cross, bobbing on a ring.
export function drawCrate(ctx, x, y) {
  ctx.strokeStyle = 'rgba(246,235,207,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y + 16, 26, 7, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a5a28';
  ctx.fillRect(x - 17, y - 17, 34, 34);
  ctx.strokeStyle = '#5d3a17';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 17, y - 17, 34, 34);
  ctx.beginPath();
  ctx.moveTo(x - 17, y - 17); ctx.lineTo(x + 17, y + 17);
  ctx.moveTo(x + 17, y - 17); ctx.lineTo(x - 17, y + 17);
  ctx.stroke();
}
