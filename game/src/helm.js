// helm.js — the helm: keyboard and mouse, live. A/D work the heel, W/S the
// sheets, SPACE fires, C dumps cargo, 1/2/3 choose a market card, ENTER sails
// on. Every key answers at once; the swell never takes the wheel away.

import { buyPick, dumpCargo, fireBroadside, freshRun, tallyRows } from './voyage.js';

export function bindHelm(run, rerender) {
  const api = {
    run,
    advanceTime(ms) {
      if (run.reloadLeft > 0) run.reloadLeft = Math.max(0, run.reloadLeft - ms / 1000);
      if (run.flash > 0) run.flash = Math.max(0, run.flash - ms / 250);
      rerender();
    },
    text() {
      const r = run;
      return [
        `phase ${r.phase}`, `gold ${r.gold}`, `hull ${r.hull}%`,
        `enemy ${r.enemyHull}%`, `heel ${r.heel}°`, `speed ${r.speed.toFixed(1)} kn`,
        `wind ${r.windDir} ${r.windKt} kt`, `cacao ${r.cacao}`, `powder ${r.powder}`,
        `crew ${r.crew}`, `ports ${r.ports}/6`, `kills ${r.kills}`,
        `profit ${r.profit}`, `reload ${r.reloadLeft.toFixed(1)}s`,
      ].join(' · ');
    },
  };

  function trimHeel(delta) {
    run.heel = Math.max(5, Math.min(25, run.heel + delta));
    run.speed = Math.max(4, 9.2 - (run.heel - 14) * 0.23);
    rerender();
  }

  function sailOn() {
    if (run.phase === 'sail') { run.phase = 'port'; run.log.push('Made Copperlaw Reach.'); }
    else if (run.phase === 'port') {
      buyPick(run, run.selected);
      run.phase = 'battle';
      if (run.dumped === 0) { run.heel = 20; run.speed = 7.8; }
      run.ports = 2; run.reload = 4.1; // battle guns run slower
      run.log.push('The Crimson Sloop opens fire — hull −69.');
      run.hull = 31;
    } else if (run.phase === 'battle') {
      if (run.kills > 0) {
        run.phase = 'tally';
        const t = tallyRows(run);
        run.gold += t.cargoSold - t.wages;
        run.profit += t.cargoSold; // profit counts gains (prize + cargo), not wages
      }
    } else if (run.phase === 'tally') {
      Object.assign(run, freshRun());
    }
    rerender();
  }

  function onKey(e) {
    const k = e.key.toLowerCase();
    if (k === 'a' || k === 'arrowleft') { trimHeel(-1); e.preventDefault(); }
    else if (k === 'd' || k === 'arrowright') { trimHeel(1); e.preventDefault(); }
    else if (k === ' ') { fireBroadside(run); rerender(); e.preventDefault(); }
    else if (k === 'c') { dumpCargo(run); rerender(); }
    else if (k === 'enter') { sailOn(); e.preventDefault(); }
    else if (k === '1' || k === '2' || k === '3') {
      if (run.phase === 'port') {
        run.selected = ['cacao', 'powder', 'crew'][Number(k) - 1];
        rerender();
      }
    }
  }

  window.addEventListener('keydown', onKey);
  window.addEventListener('pointerdown', (e) => {
    // Clicking a market card selects it; clicking SAIL ON sails on.
    if (run.phase !== 'port') return;
    const rect = document.getElementById('sea').getBoundingClientRect();
    const x = (e.clientX - rect.left) * (1280 / rect.width);
    const y = (e.clientY - rect.top) * (800 / rect.height);
    const cards = [[130, 'cacao'], [490, 'powder'], [850, 'crew']];
    for (const [cx, key] of cards) {
      if (x >= cx && x <= cx + 300 && y >= 192 && y <= 522) { run.selected = key; rerender(); return; }
    }
    if (x >= 540 && x <= 740 && y >= 648 && y <= 704) sailOn();
  });
  return api;
}
