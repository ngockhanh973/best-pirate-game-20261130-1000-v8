// market.js — the Copperlaw Reach market: pick 1 of 3, every tradeoff priced
// in numbers before you buy. The picked card wears the lantern border and
// the PICKED tag; the other two stay plain parchment.

import { PICKS, fmtGold } from './voyage.js';
import { EMBER, LANTERN } from './sea.js';
import { parchmentPanel } from './hud.js';

export function drawMarket(ctx, r) {
  ctx.fillStyle = '#0a2626';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 46px Georgia, serif';
  ctx.fillStyle = '#f6ebcf';
  ctx.fillText('COPPERLAW REACH', 640, 72);
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillStyle = 'rgba(246,235,207,0.85)';
  ctx.fillText('Cheap cacao here — load deep, sell far.', 640, 108);
  ctx.font = '700 30px Verdana, sans-serif';
  ctx.fillStyle = LANTERN;
  ctx.fillText(`PICK 1 OF 3 — GOLD ${fmtGold(r.gold)}`, 640, 156);
  const cardW = 300, cardH = 330, cardY = 192;
  const xs = [130, 490, 850];
  PICKS.forEach((pick, i) => {
    const x = xs[i];
    const chosen = r.selected === pick.key;
    const bought = r.picked === pick.key;
    parchmentPanel(ctx, x, cardY, cardW, cardH);
    if (chosen) {
      ctx.strokeStyle = LANTERN;
      ctx.lineWidth = 5;
      ctx.strokeRect(x - 4, cardY - 4, cardW + 8, cardH + 8);
      ctx.fillStyle = LANTERN;
      ctx.fillRect(x + cardW - 118, cardY - 16, 112, 32);
      ctx.fillStyle = '#0a2626';
      ctx.font = '700 18px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bought ? '✓ BOUGHT' : '✓ PICKED', x + cardW - 62, cardY + 1);
    }
    ctx.fillStyle = '#0a2626';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 31px Georgia, serif';
    ctx.fillText(pick.title, x + cardW / 2, cardY + 62);
    ctx.fillStyle = '#b02a1e';
    ctx.font = '700 25px Verdana, sans-serif';
    ctx.fillText(pick.gain, x + cardW / 2, cardY + 108);
    ctx.fillStyle = '#0a2626';
    ctx.font = '700 30px Verdana, sans-serif';
    ctx.fillText(`${pick.cost}g`, x + cardW / 2, cardY + 152);
    ctx.font = '400 20px Verdana, sans-serif';
    pick.lines.forEach((line, j) => {
      ctx.fillText(line, x + cardW / 2, cardY + 198 + j * 32);
    });
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillStyle = '#6b5a35';
    ctx.fillText(pick.hint, x + cardW / 2, cardY + cardH - 18);
  });
  // Ballast strip: what the hold looks like after the pick.
  const bx = 390, by = 556, bw = 500, bh = 66;
  parchmentPanel(ctx, bx, by, bw, bh);
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 24px Verdana, sans-serif';
  ctx.fillText('BALLAST 14° → 20°', 640, by + 30);
  ctx.font = '400 18px Verdana, sans-serif';
  const holdLine = 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24';
  const holdLineW = ctx.measureText(holdLine).width;
  ctx.fillText(holdLine, 640, by + 56);
  // Sail on.
  ctx.fillStyle = '#f6ebcf';
  ctx.fillRect(540, 648, 200, 56);
  ctx.strokeStyle = '#0a2626';
  ctx.lineWidth = 3;
  ctx.strokeRect(544, 652, 192, 48);
  ctx.fillStyle = '#0a2626';
  ctx.font = '700 26px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAIL ON', 640, 677);
  ctx.textBaseline = 'alphabetic';
  return { cards: xs.map((x, i) => ({ key: PICKS[i].key, x, y: cardY, w: cardW, h: cardH })), holdLineW, holdInnerW: bw - 28 };
}
