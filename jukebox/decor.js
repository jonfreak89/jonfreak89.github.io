/* Jukebox: het decor. Waar "ben" je terwijl je speelt? Op het gekozen festival (met het podium van de band),
   of in een zaal die past bij het pakket. Meerdere pakketten of alles door elkaar: een café, en pas na het antwoord
   de tijd van het nummer, want anders verklapt het decor het jaar. */
'use strict';
/* de tekeningen en teksten per zaal staan in /hitster/zalen.js */

/* ---------- waar zijn we? ---------- */
/* vast decor voor de gekozen muziek, of null als het per nummer verschilt */
function homeVen() { if (cfg.fest) return 'fest'; const s = new Set(cfg.packs.map((p) => PACK_VEN[p] || 'jukebox')); return s.size === 1 ? [...s][0] : null; }
const actOf = (s) => cfg.fest && s ? festOf(cfg.fest, cfg.festYear).act.get(s.key) : null;
let DV = { id: 'jukebox', open: false };
function venNow() {
  const R = G.R; if (R && R.k === 'film' || R && R.k === 'scene') return 'bios'; if (R && R.k === 'esc') return 'arena';
  const h = homeVen(); if (h) return h; const s = R && R.shown; return DV.open && s && s.year ? DECV(s.year) : 'jukebox';
}
const V = () => VEN[venNow()];
const venAt = () => cfg.fest && venNow() === 'fest' ? 'op ' + festMeta(cfg.fest)[2] + ' ' + cfg.festYear : V()[2];
/* hoever is het spel? op een festival wordt het zo middag, avond en nacht */
function gameQ() {
  if (G.over) return 1; const m = (f) => Math.max(0, ...G.P.map(f)); let q = 0;
  if (G.game === 'mix' || G.game === 'face') q = cfg.len ? (G.n - 1) / Math.max(1, cfg.len * G.P.length - 1) : G.n / 20;
  if (G.game === 'tijdlijn') q = (m((p) => p.line.length) - 1) / Math.max(1, cfg.goal - 1);
  if (G.game === 'snd') q = m((p) => p.s) / cfg.win;
  if (G.game === 'bom') q = 1 - G.P.reduce((a, p) => a + Math.max(0, p.lives), 0) / (G.P.length * cfg.lives);
  if (G.game === 'battle' && G.B) q = 1 - (G.B.now.length + G.B.win.length - G.B.i / 2 - 1) / cfg.size;
  return Math.max(0, Math.min(1, q || 0));
}
let dK = '';
function decor() {
  const e = $('#decor'); if (!e || !G.on) return; const id = venNow(), v = VEN[id], fm = id === 'fest' ? festMeta(cfg.fest) : null, a = fm ? fm[4] : v[3], b = fm ? fm[5] : v[4], q = gameQ(), sk = q < .25 ? 0 : q < .5 ? 1 : q < .8 ? 2 : 3;
  const S = document.documentElement.style, k = id + (fm ? fm[0] + sk : ''); 
  if (k !== dK) { dK = k; S.setProperty('--va', a); S.setProperty('--vb', b); e.querySelector('.dsc').innerHTML = `<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DR[id](a, b, sk)}</svg>`; e.classList.remove('new'); void e.offsetWidth; e.classList.add('new'); }
  const R = G.R, act = fm ? actOf(DV.song) : null; let s = '';
  /* het grote scherm: eerst het podium, na het antwoord de band */
  if (fm) { const g = e.querySelector('svg'), w = act ? (DV.open ? act.band : act.stage) : ''; let x = g.querySelector('.led'); if (!x) { x = document.createElementNS('http://www.w3.org/2000/svg', 'text'); x.setAttribute('class', 'led'); x.setAttribute('x', 200); x.setAttribute('y', 60); g.querySelector('.scr').after(x); } x.textContent = w; x.setAttribute('font-size', Math.max(7, Math.min(15, 205 / Math.max(1, w.length)))); }
  if (act) s = '📍 ' + (act.stage || 'Op de affiche') + (DV.open ? ' · ' + act.band : ''); else if (fm) s = '📍 ' + fm[3] + ' · ' + ['middag', 'namiddag', 'avond', 'nacht'][sk];
  else if (!homeVen() && DV.open && R && R.shown && R.shown.year && id !== 'bios' && id !== 'arena') s = 'Terug naar ' + R.shown.year;
  if (DV.mood && !act) s = DV.mood; e.dataset.mood = DV.good == null ? '' : DV.good ? 'yes' : 'no';
  e.querySelector('.dtx').innerHTML = `<b>${fm ? fm[1] + ' ' + esc(fm[2]) + ' ' + cfg.festYear : v[0] + ' ' + v[1]}</b>${s ? `<small>${esc(s)}</small>` : ''}`;
}
/* nieuwe beurt, nummer dat speelt, antwoord */
const decTurn = () => { DV = { song: null, open: false }; decor(); };
function decPlay(s) { if (DV.song !== s) DV.song = s; if (cfg.fest && s && actOf(s) && G.seen) G.seen.add(s.key); decor(); }
function decShow(s, good) { DV.song = s; DV.open = true; DV.good = good; decor(); DV.mood = good == null ? '' : V()[good ? 6 : 7]; decor(); }
/* onder elk antwoord op een festival: waar stond die band? */
function actLine(s) { const a = actOf(s); return a ? `<div class="st">🎪 ${esc(a.stage || 'Op de affiche')} · ${esc(festMeta(cfg.fest)[2])} ${cfg.festYear}</div>` : ''; }
/* de affiche bij de ingang */
function poster() {
  const f = festMeta(cfg.fest), E = festOf(cfg.fest, cfg.festYear), st = E.stages.filter((x) => x.bands.length);
  return `<div class="post" style="--va:${f[4]};--vb:${f[5]}"><p class="pw">Je polsbandje is om. Welkom op</p><h2>${esc(f[2])} ${cfg.festYear}</h2><p class="pw">📍 ${esc(f[3])}</p>${st.slice(0, 5).map((x, i) => `<div class="ps">${x.name ? `<h4>${esc(x.name)}</h4>` : i ? '<h4>En ook</h4>' : ''}<p>${x.bands.slice(0, i ? 5 : 9).map((b, j) => `<span class="${j < (i ? 1 : 3) ? 'h' : ''}">${esc(b.n)}</span>`).join(' · ')}</p></div>`).join('')}</div>`;
}
/* bij de eindstand: wat heb je gezien? */
function seenList() {
  if (!cfg.fest || !G.seen || !G.seen.size) return ''; const M = new Map(), E = festOf(cfg.fest, cfg.festYear); G.seen.forEach((k) => { const a = E.act.get(k); if (a) M.set(a.band, a.stage); });
  const by = new Map(); M.forEach((s, b) => { const k = s || 'Op de affiche'; if (!by.has(k)) by.set(k, []); by.get(k).push(b); });
  return `<div class="seen"><h4>🎟️ ${M.size === 1 ? 'Deze band zag je' : 'Deze ' + M.size + ' bands zag je'} op ${esc(festMeta(cfg.fest)[2])} ${cfg.festYear}</h4>${[...by].map(([s, L]) => `<p><b>${esc(s)}</b> ${L.map(esc).join(', ')}</p>`).join('')}</div>`;
}
