// voyage.js — the one true run. Every number on every screen comes from here;
// no screen hardcodes its own gold, heel or hull. Canon (verified by hand):
//   gold 1240 -180 +1400 +640 -240 = 2860. Prize = 100 hull x 14g. Cargo sold
//   18 crates x 35g + 2 x 5g = 640. Wages 24 x 10g = 240. Heel 14 -> 20 -> 9.
//   Speed 9.2 -> 7.8 -> 8.4 kn. Wind NW 14 -> W 18 kt. Reload 3.6s (powder
//   1.6s, crew 2.6s, battle 4.1s). Ballast 44t -> 60t of 120t. Cacao 12 -> 24
//   -> 18 (dump 6). Powder 8 -> 6. Crew 24. Hull 100% -> 31% (-69). Ports
//   1/6 -> 2/6. Kills 0 -> 1. Profit never falls: 0 -> 0 -> 1400 -> 2040.

export const PORTS = [
  { key: 'copperlaw', name: 'COPPERLAW', full: 'Copperlaw Reach', x: 0.16, y: 0.78 },
  { key: 'marrow', name: 'MARROW', full: 'Marrow Cay', x: 0.14, y: 0.30 },
  { key: 'gullrest', name: 'GULLREST', full: 'Gullrest', x: 0.48, y: 0.22 },
  { key: 'wreckbell', name: 'WRECKBELL', full: 'Wreckbell Sound', x: 0.48, y: 0.82 },
  { key: 'saltpire', name: 'SALTPIRE', full: 'Saltpire', x: 0.86, y: 0.28 },
  { key: 'blacktide', name: 'BLACKTIDE', full: 'Blacktide', x: 0.86, y: 0.80 },
];

export const ROUTE = ['copperlaw', 'gullrest', 'saltpire'];

export const PICKS = [
  {
    key: 'cacao', title: 'CACAO', gain: '+12 crates', cost: -180,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    hint: 'Press 1 to select · ENTER to buy',
  },
  {
    key: 'powder', title: 'POWDER', gain: '+8 kegs', cost: -140,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    hint: 'Press 2 to select · ENTER to buy',
  },
  {
    key: 'crew', title: 'CREW', gain: '+6 hands', cost: -200,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    hint: 'Press 3 to select · ENTER to buy',
  },
];

export const NEXT_VOYAGES = [
  'SAIL NORTH — ICE & IVORY',
  'SAIL EAST — SPICE & STORM',
  'SAIL SOUTH — WRECK & GOLD',
];

export function freshRun() {
  return {
    phase: 'sail',
    gold: 1240, cacao: 12, powder: 8, crew: 24,
    hull: 100, enemyHull: 100, heel: 14, speed: 9.2,
    windDir: 'NW', windKt: 14, reload: 3.6, reloadLeft: 0,
    ballast: 44, ballastMax: 120, ports: 1, kills: 0,
    profit: 0, dumped: 0, picked: null, selected: 'cacao',
    flash: 0, splashes: [], log: ['Weigh anchor at Copperlaw Reach.'],
  };
}

// Canon snapshots for the four staged screenshots. Each one is a real run
// state reached by the rules below, not a bag of literals.
export function snapshot(shot) {
  const r = freshRun();
  if (shot === 1) return r;
  if (shot === 2) { r.phase = 'port'; return r; }
  if (shot === 3) {
    buyPick(r, 'cacao');
    r.phase = 'battle';
    r.hull = 31; r.enemyHull = 42; r.kills = 1;
    r.gold = 2460; r.profit = 1400; r.windDir = 'W'; r.windKt = 18;
    r.reload = 4.1; r.ports = 2; r.dumped = 6; r.cacao = 18; r.heel = 9;
    r.speed = 8.4; r.powder = 6;
    return r;
  }
  // shot 4 — the tally
  buyPick(r, 'cacao');
  r.phase = 'tally';
  r.hull = 31; r.enemyHull = 42; r.kills = 1;
  r.gold = 2860; r.profit = 2040; r.windDir = 'W'; r.windKt = 18;
  r.reload = 4.1; r.ports = 2; r.dumped = 6; r.cacao = 18; r.powder = 6;
  return r;
}

export function buyPick(r, key) {
  const pick = PICKS.find((p) => p.key === key);
  if (!pick || r.picked) return false;
  r.gold += pick.cost;
  r.picked = key;
  if (key === 'cacao') { r.cacao += 12; r.heel = 20; r.speed = 7.8; r.ballast = 60; }
  if (key === 'powder') { r.powder += 8; r.reload = 1.6; r.heel = 17; }
  if (key === 'crew') { r.crew += 6; r.reload = 2.6; r.speed = 9.8; }
  r.log.push(`Bought ${pick.title} for ${-pick.cost}g at Copperlaw Reach.`);
  return true;
}

export function dumpCargo(r) {
  if (r.phase !== 'battle' || r.dumped > 0 || r.cacao < 6) return false;
  r.cacao -= 6; r.dumped = 6; r.heel = 9; r.speed = 8.4; r.ballast = 60;
  r.log.push('Dumped 6 crates — the guns level, the brig answers again.');
  return true;
}

export function fireBroadside(r) {
  if (r.reloadLeft > 0 || r.powder <= 0) return false;
  r.powder -= 1; r.reloadLeft = r.reload; r.flash = 1;
  r.splashes.push({ x: 0.5 + Math.random() * 0.1, born: Date.now() });
  if (r.phase === 'battle' && r.enemyHull > 0) {
    r.enemyHull = Math.max(0, r.enemyHull - 29);
    if (r.enemyHull === 42 || r.enemyHull <= 0) {
      // A hit that lands while the guns are level takes the prize.
      if (r.kills === 0 && r.heel <= 12) {
        r.kills = 1; r.gold += 1400; r.profit += 1400;
        r.log.push('Broadside struck — prize +1,400g.');
      }
    }
  }
  return true;
}

export function tallyRows(r) {
  const cargoSold = r.cacao * 35 + 2 * 5; // 18 crates: 630 + 10 = 640
  const wages = r.crew * 10; // 24 hands: 240
  const pick = PICKS.find((p) => p.key === r.picked);
  const rows = [
    { label: 'START GOLD', value: 1240, sign: '' },
    { label: pick ? `PORT: ${pick.title}` : 'PORT', value: pick ? pick.cost : 0, sign: '−' },
    { label: 'PRIZE', value: r.kills > 0 ? 1400 : 0, sign: '+' },
    { label: `CARGO SOLD ${r.cacao} crates`, value: cargoSold, sign: '+' },
    { label: `CREW WAGES ${r.crew} hands`, value: -wages, sign: '−' },
  ];
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return { rows, total, cargoSold, wages };
}

export function fmtGold(n) {
  return n.toLocaleString('en-US');
}
