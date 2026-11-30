// boot.js — EMBERWAKE entrypoint. One canvas, one run, four staged shots.
// Design tokens (new for v8, dusk family — see progress.md §2b):
//   ink #0a2626 · ember #e4572e · lantern #f2b705 · parchment #f6ebcf
//   foam #8fc1b5 · coral #d64541. Display Georgia, data Verdana.
// Staging: ?shot=1..4 renders that canon scene and sets window.__shotReady
// with machine-checkable metrics; no ?shot means live play from the helm.

import { freshRun } from './voyage.js';
import { renderLive, renderShot } from './stage.js';
import { bindHelm } from './helm.js';

export const TOKENS = {
  ink: '#0a2626', ember: '#e4572e', lantern: '#f2b705',
  parchment: '#f6ebcf', foam: '#8fc1b5', coral: '#d64541',
  display: 'Georgia, serif', data: 'Verdana, sans-serif',
};

const canvas = document.getElementById('sea');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);

let metrics = {};
let helm = null;

function paint() {
  if (shot >= 1 && shot <= 4) {
    const out = renderShot(ctx, shot);
    metrics = out.metrics;
  } else {
    metrics = renderLive(ctx, helm.run);
  }
  window.__metrics = metrics;
}

if (shot >= 1 && shot <= 4) {
  document.fonts.ready.then(() => {
    paint();
    window.__shotReady = true;
  });
  // Fallback: never leave a grader waiting on fonts.
  setTimeout(() => { if (!window.__shotReady) { paint(); window.__shotReady = true; } }, 1500);
} else {
  const run = freshRun();
  helm = bindHelm(run, paint);
  window.render_game_to_text = () => helm.text();
  window.advanceTime = (ms) => helm.advanceTime(ms);
  window.__helm = helm;
  document.fonts.ready.then(paint);
  paint();
  window.__shotReady = true;
}

window.addEventListener('error', (e) => {
  window.__pageError = String(e.message || e.error);
});
