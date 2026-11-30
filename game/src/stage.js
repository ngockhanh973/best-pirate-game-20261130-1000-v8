// stage.js — the staging: which scene each shot is, laid out so the three
// legibility fixes from v7 are built into the geometry, not patched after.
//   Fix 1 (rings vs name vs compass): the aim point sits LEFT of the sloop's
//     bow, the name sits BELOW the rings with a 20+ px gap, the compass sits
//     low-right, far from both.
//   Fix 2 (hint vs ballast): the hint is measured; the ballast panel starts
//     90 px right of the hint's last letter.
//   Fix 3 (before-arc vs sloop): both arcs end at the aim point, whose x is
//     left of the sloop's bounding box — no red pixel can enter it.

import { snapshot } from './voyage.js';
import { drawSky, drawSea, drawSeaIslands } from './sea.js';
import { drawBrig, drawCrate, drawWake } from './brig.js';
import { drawFoeName, drawPill, drawSloop } from './sloop.js';
import { arcBend, arcGap, drawArc, drawDamage, drawFlash, drawRings, sampleQuad } from './gunnery.js';
import { drawChart, drawCompass } from './chartpanel.js';
import { drawBanner, drawBottomStrip, drawFooter, drawShipPanel, drawWindPanel } from './hud.js';
import { drawMarket } from './market.js';
import { drawTally } from './ledger.js';
import { LANTERN, EMBER } from './sea.js';

// The chart frame: a double-rule gold border around every shot, like the
// edge of a printed sea chart. Drawn last so it caps every scene.
function drawFrame(ctx) {
  ctx.strokeStyle = LANTERN;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 1272, 792);
  ctx.strokeStyle = EMBER;
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 10, 1260, 780);
}

const MUZZLE = [565, 425];
const AIM = [880, 320];

function rectGap(a, b) {
  const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), 0);
  const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h), 0);
  return Math.hypot(dx, dy);
}

function pointsInRect(pts, r) {
  return pts.filter(([x, y]) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h).length;
}

function baseSea(ctx, r, exceptIslands = [], skyOpts = {}) {
  drawSky(ctx, skyOpts);
  drawSea(ctx);
  drawSeaIslands(ctx, exceptIslands);
}

function sailScene(ctx, r, metrics) {
  baseSea(ctx, r);
  drawShipPanel(ctx, r);
  drawWindPanel(ctx, r);
  // Wake trails the stern, three white curls.
  drawWake(ctx, 330, 470);
  drawBrig(ctx, 455, 445, r.heel);
  // The arc bends with the heel — and misses, high over the sloop.
  const arcPts = drawArc(ctx, MUZZLE, [700, 180], [855, 205], { mark: true });
  metrics.shot1ArcBend = arcBend(MUZZLE, [700, 180], [855, 205]);
  metrics.shot1ArcPts = arcPts;
  drawPill(ctx, 330, 305, 'ARC BENDS WITH HEEL — MISS', { size: 19 });
  const foe = drawSloop(ctx, 830, 320, 0.9);
  drawFoeName(ctx, 835, 382, 24);
  drawPill(ctx, 835, 416, 'ENEMY 2.1 nm', { size: 19 });
  metrics.shot1Compass = drawCompass(ctx, 1150, 360, 62, r.windDir);
  drawChart(ctx, 830, 565, 420, 160);
  metrics.strip = drawBottomStrip(ctx, r);
  drawFooter(ctx);
  return foe;
}

function battleScene(ctx, r, metrics) {
  baseSea(ctx, r, ['gullrest', 'saltpire']);
  drawShipPanel(ctx, r);
  drawWindPanel(ctx, r);
  drawBanner(ctx, 'DUMP CARGO TO LEVEL GUNS',
    'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt');
  drawBrig(ctx, 430, 440, r.heel);
  drawWake(ctx, 305, 465);
  drawFlash(ctx, 582, 418, true);
  drawDamage(ctx, 258, 348, '−69');
  drawPill(ctx, 400, 296, 'BEFORE — HEEL 20° · WIDE', { size: 18, bg: '#b02a1e', fg: '#fff6d8' });
  // BEFORE: the wide dashed arc, high over the water, ending at the aim
  // point LEFT of the sloop — it never crosses the sloop's box.
  const before = drawArc(ctx, MUZZLE, [660, 170], AIM, { style: '#e4572e', width: 5 });
  // AFTER: the level amber arc, nearly straight, same aim point.
  const after = drawArc(ctx, MUZZLE, [720, 395], AIM, { style: '#f2b705', width: 6, dashed: false });
  const rings = drawRings(ctx, AIM[0], AIM[1]);
  metrics.rings = rings;
  metrics.beforePts = before;
  metrics.afterPts = after;
  metrics.arcGap = arcGap(before, after);
  // Six crates overboard, clear of the islands and the chart.
  const crates = [[320, 595], [420, 588], [520, 596], [620, 590], [720, 596], [800, 590]];
  for (const [x, y] of crates) drawCrate(ctx, x, y);
  drawDamage(ctx, 775, 320, '−29');
  // The sloop: hull starts at x 975, well right of the rings (edge 956).
  const foe = drawSloop(ctx, 1035, 325, 1);
  metrics.sloopBox = foe;
  metrics.beforeInSloop = pointsInRect(before, foe);
  metrics.afterInSloop = pointsInRect(after, foe);
  // Name BELOW the rings: rings end y 396, name top ~420.
  const nameBox = drawFoeName(ctx, AIM[0], 448, 26);
  metrics.foeNameBox = nameBox;
  metrics.ringToNameGap = nameBox.y - (AIM[1] + 76);
  drawPill(ctx, 930, 490, 'ENEMY HULL 42%', { size: 20 });
  drawPill(ctx, 930, 535, '−29 ×2', { size: 20, bg: '#b02a1e', fg: '#fff6d8' });
  drawPill(ctx, 620, 500, 'AFTER DUMP — HEEL 9° · ON TARGET', { size: 18, bg: '#f2b705', fg: '#0a2626' });
  drawPill(ctx, 200, 700, 'STRUCK — PRIZE +1,400g', { size: 18, bg: '#f2b705', fg: '#0a2626' });
  metrics.shot3Compass = drawCompass(ctx, 1150, 480, 56, r.windDir);
  metrics.nameToCompassGap = rectGap(nameBox, metrics.shot3Compass);
  drawChart(ctx, 830, 565, 420, 160);
  metrics.strip = drawBottomStrip(ctx, r);
  drawFooter(ctx);
  return foe;
}

export function renderShot(ctx, shot) {
  const r = snapshot(shot);
  const metrics = { shot, gold: r.gold, hull: r.hull, heel: r.heel, speed: r.speed, cacao: r.cacao };
  ctx.clearRect(0, 0, 1280, 800);
  if (shot === 1) sailScene(ctx, r, metrics);
  else if (shot === 2) {
    // Sun moves left so it never sits behind the port title; Gullrest is
    // hidden here so its island never crosses the PICK headline.
    baseSea(ctx, r, ['copperlaw', 'wreckbell', 'gullrest'], { sun: [300, 50], clouds: false });
    metrics.market = drawMarket(ctx, r);
    drawBrig(ctx, 210, 690, 14, 0.55);
    const foe = drawSloop(ctx, 1085, 105, 0.62);
    drawFoeName(ctx, 1085, 168, 20);
    drawPill(ctx, 1085, 196, 'ENEMY 4.5 nm', { size: 17 });
    drawFooter(ctx);
    metrics.foeBox = foe;
  } else if (shot === 3) battleScene(ctx, r, metrics);
  else {
    baseSea(ctx, r);
    drawTally(ctx, r);
    drawFooter(ctx);
  }
  drawFrame(ctx);
  return { run: r, metrics };
}

export function renderLive(ctx, run) {
  const metrics = { shot: 0 };
  ctx.clearRect(0, 0, 1280, 800);
  if (run.phase === 'port') {
    baseSea(ctx, run, ['copperlaw', 'wreckbell', 'gullrest'], { sun: [300, 50], clouds: false });
    drawMarket(ctx, run);
    drawBrig(ctx, 210, 690, 14, 0.55);
    drawSloop(ctx, 1085, 105, 0.62);
    drawFoeName(ctx, 1085, 168, 20);
    drawPill(ctx, 1085, 196, 'ENEMY 4.5 nm', { size: 17 });
    drawFooter(ctx);
  } else if (run.phase === 'battle') {
    battleScene(ctx, run, metrics);
  } else if (run.phase === 'tally') {
    baseSea(ctx, run);
    drawTally(ctx, run);
    drawFooter(ctx);
  } else {
    sailScene(ctx, run, metrics);
  }
  drawFrame(ctx);
  return metrics;
}
