/* Jukebox: de muziekquiz van Draaitafel op één gsm die rondgaat (geen tv, geen verbinding tussen toestellen).
   Muziek, pakketten, festivals en Deezer komen uit /hitster/muziek.js. Hier staan alleen het startscherm en de spellen. */
'use strict';
if (window.JONB && JONB.style) JONB.style();
let LANG = 'vl';
const TX = { escWinYes: '🏆 Ja, gewonnen', escWinNo: '❌ Nee, niet gewonnen' };
const t = (k) => TX[k] || k;
const FE = window.JONB && JONB.feel ? JONB.feel.on({ sound: false }) : { ok() {}, bad() {}, pick() {}, win() {}, hello() {}, toast() {}, burst() {} };

/* ---------- spellen ---------- */
const GAMES = [
  ['tijdlijn', '🃏', 'Tijdlijn', 'Leg elk nummer op de juiste plek in je tijdlijn. Zoals Hitster.', 0],
  ['mix', '🎲', 'Door elkaar', 'Elke beurt iets anders. Je kiest zelf welke soorten meedoen.', 0],
  ['face', '📸', 'Wie zingt dit?', 'Je hoort een liedje en ziet foto’s. Tik op wie het zingt.', 0],
  ['bom', '💣', 'Hete aardappel', 'Juist? Geef de gsm snel door. Wie hem vasthoudt bij de knal, verliest een leven.', 2],
  ['snd', '🎭', 'Soundtrack van…', 'Een gekke stelling. Iedereen kiest stiekem een nummer, de jury kiest het beste.', 3],
  ['battle', '🥊', 'Hitbattle', 'Nummers tegen elkaar in een knock-out. De tafel stemt met de handen.', 0],
];
/* soorten voor "Door elkaar": id, teken, naam, uitleg, kleur, minstens zoveel spelers, uitleg op de kaart */
const KINDS = [
  ['year', '📅', 'Jaartal raden', 'Hoe dichter, hoe meer punten.', '#ffc53d', 0, 'Luister en raad het jaar. Exact = <b>5</b> punten, 1 jaar ernaast = <b>3</b>.'],
  ['hl', '↕️', 'Ouder of nieuwer', 'Vergelijk met het vorige nummer.', '#42d9e8', 0, 'Is het nieuwe nummer ouder of nieuwer? Goed = <b>2</b> punten.'],
  ['snip', '✂️', 'Kortste fragment', 'Eerst maar 1 seconde.', '#ff8f5a', 0, 'Je hoort <b>1 seconde</b>. Hoe minder je nodig hebt, hoe meer punten. Je mag één keer kiezen.'],
  ['chip', '🐿️', 'Chipmunk en slow-mo', 'Veel te snel of te traag.', '#a5e65a', 0, 'Het nummer wordt langzaam normaal. Hoe sneller je het weet, hoe meer punten.'],
  ['zeg', '🎙️', 'Zeg het!', 'Geen keuzes: titel en artiest.', '#ff7fb8', 0, 'Zeg de titel (<b>3</b>) en de artiest (<b>2</b>) luidop. De tafel beslist.'],
  ['cover', '🖼️', 'Platenhoes', 'De hoes wordt langzaam scherp.', '#b79bff', 0, 'Welk nummer hoort bij deze hoes? Je hoort de muziek pas na je antwoord.'],
  ['order', '🔢', 'Op een rij', 'Vier nummers van oud naar nieuw.', '#5fd6a5', 0, 'Tik de nummers aan van <b>oudste</b> naar <b>nieuwste</b>. Luisteren mag.'],
  ['tm', '⏳', 'Tijdmachine', 'Drie hits uit hetzelfde jaar.', '#f0b27a', 0, 'Drie nummers uit <b>één jaar</b>. Raad je het al bij het eerste, dan krijg je <b>6</b> punten.'],
  ['film', '🎞️', 'Raad de film', 'Uit welke film of serie?', '#ff9d6e', 0, 'Uit welke film, serie of tekenfilm komt dit nummer? Goed = <b>3</b> punten.'],
  ['scene', '🍿', 'Zoek de soundtrack', 'Welk nummer hoort bij de film?', '#ffd36b', 0, 'Drie nummers, één hoort bij de film of serie. Goed = <b>3</b> punten.'],
  ['esc', '🎤', 'Songfestival', 'Land, jaar of winnaar.', '#7fb4ff', 0, 'Een nummer van het Songfestival. Goed = <b>3</b> punten.'],
  ['face', '📸', 'Wie zingt dit?', 'Tik op de juiste foto.', '#ffb0a0', 0, 'Tik op de foto van wie dit zingt. Hoe sneller, hoe meer punten. Na 10 seconden valt de helft van de foute foto’s weg.'],
  ['buzz', '🔔', 'Buzzer', 'Gsm in het midden, tik als eerste.', '#ff6b6b', 2, 'Leg de gsm <b>in het midden</b>. Ken je het? Tik op je kleur. Goed = <b>3</b>, fout = <b>−1</b>.'],
  ['who', '👉', 'Wie van ons?', 'Op drie wijst iedereen.', '#ffb35c', 3, 'Luister naar het nummer en lees de vraag voor. Op drie wijst iedereen naar iemand.'],
  ['herd', '🐑', 'Kuddegeest', 'Kies wat de meesten kiezen.', '#9fe0c0', 3, 'Vier nummers en een vraag. Op drie steekt iedereen 1 tot 4 vingers op.'],
  ['vibe', '🎚️', 'Sfeermeter', 'De dj kiest, een ander raadt.', '#c59bff', 2, 'Jij bent de <b>dj</b> en ziet een geheime plek. Laat niemand meekijken!'],
  ['bluf', '🎭', 'Bluf de titel', 'Echt of verzonnen?', '#ff86d0', 2, 'Jij krijgt de titel te zien. Laat niemand meekijken! Daarna zeg je de echte titel, of je verzint er een.'],
];
const KIND = {}; KINDS.forEach((k) => (KIND[k[0]] = { id: k[0], e: k[1], n: k[2], d: k[3], c: k[4], need: k[5], how: k[6] }));
const OWN = ['film', 'scene', 'esc'];
const PAL = ['#ff6b8f', '#ffc53d', '#42d9e8', '#3ddc97', '#b79bff', '#ff9d5c', '#8fb8ff', '#d7ea5a', '#ff8fe0', '#7fe5d0', '#e0b18a', '#cfd3e6'];
const AV = ['🦊', '🐸', '🐼', '🦄', '🐙', '🐯', '🦖', '🐧', '🤖', '👽', '🐝', '🦉', '🐵', '🦁', '🐷', '🐢', '🐻', '🐔', '🦀', '👻', '🎃', '🧙', '🐌', '🥨', '🍄', '🌵', '🐳', '🐶', '🐱', '🐨', '🍟', '🍩'];
const SNIP = [1, 2, 4, 8, 15];

/* ---------- instellingen (onthouden op deze gsm) ---------- */
const cfg = Object.assign({ players: [], game: 'tijdlijn', kinds: ['year', 'hl', 'snip', 'zeg', 'order', 'buzz', 'who'], packs: [], fest: '', festYear: 2008, fame: 'hits', goal: 7, len: 5, lives: 2, size: 8, win: 3, spice: 'family', face: 'mix', faceN: 6, faceNm: 0 }, store.get('jukebox_cfg', {}) || {});
cfg.kinds = cfg.kinds.filter((k) => KIND[k]); cfg.packs = cfg.packs.filter((k) => JT.packs[k]);
if (!GAMES.some((g) => g[0] === cfg.game)) cfg.game = 'tijdlijn';
if (cfg.fest && !FEST[cfg.fest]) cfg.fest = '';
const save = () => store.set('jukebox_cfg', cfg);

/* T bestaat omdat muziek.js ermee rekent */
const T = { settings: { src: 'mix', fame: 'hits' }, used: new Set(), festLast: [] };
function toT() { const f = { fest: cfg.fest || 'gmm', festYear: cfg.festYear }; if (cfg.fest) { festFix(f); cfg.festYear = f.festYear; } T.settings = { src: cfg.fest ? 'fest' : 'mix', fest: f.fest, festYear: f.festYear, fame: cfg.fame }; }

/* ---------- welke nummers ---------- */
let poolC = null, poolK = '';
function pool() {
  const k = cfg.fest + cfg.festYear + cfg.packs.join(); if (poolC && poolK === k) return poolC;
  let L;
  if (cfg.fest) L = festOf(cfg.fest, cfg.festYear).songs;
  else if (cfg.packs.length) { const S = new Set(); cfg.packs.forEach((p) => packSongs(p).forEach((s) => S.add(s))); L = [...S]; }
  else L = SONGS.filter((s) => [...s.tags].some((c) => 'prPdxhsinblf'.includes(c)));
  const b = repBlocked(), q = L.filter((s) => !b.has(s.key));
  poolC = q.length >= 20 ? q : L; poolK = k; return poolC;
}
const musicName = () => cfg.fest ? festMeta(cfg.fest)[1] + ' ' + festMeta(cfg.fest)[2] + ' ' + cfg.festYear : !cfg.packs.length ? '🎵 Alles door elkaar' : cfg.packs.length <= 2 ? cfg.packs.map((p) => (PACKS.find((x) => x[0] === p) || [])[1] + ' ' + JT.packs[p]).join(' + ') : '🎵 ' + cfg.packs.length + ' pakketten';

/* al gehoorde nummers komen pas later terug (gedeeld met Draaitafel op dit toestel) */
const played = store.get('dt_played', {}) || {}; let pT = 0;
{ const cut = Date.now() - 120 * 864e5; for (const k in played) if (!(played[k] > cut)) delete played[k]; }
const heard = (s) => { if (!s) return; played[s.key] = Date.now(); clearTimeout(pT); pT = setTimeout(() => store.set('dt_played', played), 1200); };
function drawFrom(L) {
  let c = L.filter((s) => !T.used.has(s.key)); if (!c.length) { L.forEach((s) => T.used.delete(s.key)); c = L; } if (!c.length) return null;
  const f = c.filter((s) => !played[s.key]); if (f.length >= Math.min(6, c.length)) c = f; else c = c.slice().sort((a, b) => (played[a.key] || 0) - (played[b.key] || 0)).slice(0, Math.max(6, Math.ceil(c.length * .3)));
  const s = cfg.fest && L === pool() ? festPick(c) : rnd(c); T.used.add(s.key); return s;
}
const THR = { hits: 500000, mix: 150000, all: 0 };
const famous = (d) => { const th = THR[cfg.fame] * (cfg.fest ? .6 : 1); return !th || d.rank == null || d.rank >= th; };
function ready(s, d) { const o = Object.assign({}, s, { preview: d.preview, cover: d.cover || '', link: d.link, rank: d.rank }); urlSong.set(baseUrl(o.preview), o); return o; }
async function lookup(s) { const d = await resolveTrack(s); return d && d.preview ? ready(s, d) : null; }

/* voorraad: er staan altijd een paar nummers klaar, zodat een beurt meteen kan beginnen */
let BUF = [], spare = [], pumping = 0, bufK = '', netBad = 0, want = 4;
function pump() {
  const k = poolK + cfg.fame; if (bufK !== k) { bufK = k; BUF = []; spare = []; netBad = 0; }
  while (pumping < 3 && BUF.length + pumping < want + 2) {
    const s = drawFrom(pool()); if (!s) return; pumping++;
    lookup(s).then((o) => {
      netBad = 0; if (bufK !== k || !o) return;
      if (famous(o)) BUF.push(o); else { spare.push(o); spare.sort((a, b) => (b.rank || 0) - (a.rank || 0)); if (spare.length > 14) BUF.push(spare.shift()); }
    }).catch(() => { netBad++; }).then(() => { pumping--; if (netBad < 6 && BUF.length < want) setTimeout(pump, netBad ? 600 : 0); });
  }
}
async function take(ok, max) {   // één nummer uit de voorraad dat aan de voorwaarde voldoet
  const t0 = Date.now(); pool(); if (netBad >= 6) netBad = 0;
  for (;;) {
    const i = BUF.findIndex((s) => !ok || ok(s)); if (i >= 0) { const s = BUF.splice(i, 1)[0]; pump(); return s; }
    if (ok && BUF.length >= want) BUF.shift();
    if (Date.now() - t0 > 7000 && spare.length) { const j = spare.findIndex((s) => !ok || ok(s)); if (j >= 0) return spare.splice(j, 1)[0]; }
    if (netBad >= 6 || Date.now() - t0 > (max || 22000)) throw new Error('net');
    pump(); await wait(80);
  }
}
async function takeN(n, ok) { const out = []; while (out.length < n) out.push(await take((s) => !out.some((o) => o.key === s.key) && (!ok || ok(s, out)))); return out; }
async function from(L, tries) { let bad = 0; for (let i = 0; i < (tries || 10); i++) { const s = drawFrom(L); if (!s) break; try { const o = await lookup(s); if (o) return o; } catch (e) { if (++bad >= 3) throw e; } } return null; }

/* ---------- geluid ---------- */
const audio = new Audio(); audio.preload = 'auto';
const GAIN = new Map(); let songNorm = 1;
const normOf = (k) => { const g = GAIN.get(k); return g == null || !isFinite(g) ? .85 : Math.max(.32, Math.min(1, Math.pow(10, (g + 7) / 20))); };
function setVol() { try { audio.volume = songNorm; } catch (e) {} }
let stopT = 0, cur = null, rateT = 0;
function hush() { clearTimeout(stopT); clearInterval(rateT); try { audio.pause(); } catch (e) {} }
function play(s, o) {   // o: {at: start, len: stop na zoveel seconden, rate: snelheid, loop}
  o = o || {}; hush(); if (!s) return; cur = s; decPlay(s); heard(s); songNorm = normOf(s.key);
  const go = (url) => {
    try { audio.loop = !o.len; audio.src = url + (o.at ? '#t=' + o.at : ''); audio.preservesPitch = audio.webkitPreservesPitch = audio.mozPreservesPitch = !o.rate; audio.playbackRate = o.rate || 1; } catch (e) {}
    setVol(); const p = audio.play(); if (p && p.catch) p.catch((e) => { if (e && e.name === 'NotAllowedError') FE.toast('Tik op ▶ om te luisteren'); });
    if (o.len) audio.addEventListener('playing', () => { clearTimeout(stopT); stopT = setTimeout(hush, o.len * 1000); }, { once: true });
  };
  const ex = urlExp(s.preview); if (ex && ex < Date.now() + 15000) refreshSong(s).then((u) => { if (cur === s) go(u || s.preview); }); else go(s.preview);
}
['play', 'pause', 'playing', 'ended'].forEach((e) => audio.addEventListener(e, () => document.body.classList.toggle('playing', !audio.paused)));
audio.addEventListener('error', () => {   // eerst een verse link proberen, daarna melden en overslaan
  const s = cur; if (!s || !audio.src || !G.on) return;
  if (!s._re) { s._re = 1; refreshSong(s).then((u) => { if (u && cur === s) play(s); else dead(s); }); } else dead(s);
});
function dead(s) { if (s._dead || cur !== s) return; s._dead = 1; if (navigator.onLine === false) return FE.toast('📡 Geen internet'); addReport(s, 'noplay', true); FE.toast('⚠️ Dit nummer speelt niet. Tik op Ander nummer.'); }
/* de bom tikt met een eigen geluidje */
let AC = null;
function blip(f, d, v, type) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); const n = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, n); if (type === 'sawtooth') o.frequency.exponentialRampToValueAtTime(30, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(g); g.connect(AC.destination); o.start(n); o.stop(n + d + .02); } catch (e) {} }
let wl = null; const awake = () => { try { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then((l) => (wl = l)).catch(() => {}); } catch (e) {} };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.on && G.game !== 'bom' && !pzOn) hush(); } else if (G.on) awake(); });

/* ================= START ================= */
const np = () => cfg.players.length;
const okKind = (id) => np() >= KIND[id].need;
const actKinds = () => cfg.kinds.filter(okKind);
const seg = (k, L) => `<div class="seg">${L.map(([v, n]) => `<button class="${cfg[k] === v ? 'on' : ''}" data-a="set" data-k="${k}" data-v="${v}">${n}</button>`).join('')}</div>`;
function drawSetup() {
  toT(); const n = np();
  $('#players').innerHTML = cfg.players.map((p, i) => `<span class="chip"><i>${p.av}</i>${esc(p.n)}<button data-a="del" data-i="${i}" aria-label="Verwijder ${esc(p.n)}">✕</button></span>`).join('');
  $('#pnote').textContent = !n ? 'Zonder namen speel je samen als één team.' : n === 1 ? 'Nog iemand erbij? Met meer spelers kan er meer.' : n + ' spelers. De beurt gaat rond in deze volgorde.';
  $('#games').innerHTML = GAMES.map(([id, e, nm, d, need]) => { const lock = n < need; return `<button class="gm${cfg.game === id && !lock ? ' on' : ''}${lock ? ' lock' : ''}" data-a="game" data-v="${id}"><span class="e">${e}</span><span><b>${nm}</b><small>${lock ? 'Vanaf ' + need + ' spelers. Voeg eerst namen toe.' : d}</small></span></button>`; }).join('');
  const g = cfg.game; let o = '';
  if (g === 'tijdlijn') o = `<h2>Hoeveel kaarten om te winnen?</h2>${seg('goal', [[5, '5'], [7, '7'], [10, '10']])}`;
  if (g === 'bom') o = `<h2>Hoeveel levens?</h2>${seg('lives', [[1, '❤️'], [2, '❤️❤️'], [3, '❤️❤️❤️']])}`;
  if (g === 'battle') o = `<h2>Hoeveel nummers?</h2>${seg('size', [[4, '4'], [8, '8'], [16, '16']])}`;
  if (g === 'snd') o = `<h2>Spelen tot</h2>${seg('win', [[3, '3 punten'], [5, '5 punten']])}`;
  if (g === 'mix') { const a = actKinds(); o = `<h2>Wat doet er mee? <small>${a.length} gekozen</small></h2><div class="tiles" style="margin-top:0">${KINDS.map(([id, e, nm, d, , need]) => { const l = !okKind(id); return `<button class="tl${!l && cfg.kinds.includes(id) ? ' on' : ''}${l ? ' lock' : ''}" data-a="kind" data-v="${id}" aria-pressed="${!l && cfg.kinds.includes(id)}"><span class="e">${e}</span><b>${nm}</b><small>${l ? 'Vanaf ' + need + ' spelers.' : d}</small></button>`; }).join('')}</div>
    <h2>Hoe lang?</h2>${seg('len', [[3, 'Kort'], [5, 'Normaal'], [0, 'Doorgaan']])}<p class="note">${cfg.len ? cfg.len + ' beurten per speler, dan de eindstand.' : 'Je stopt zelf via pauze.'}</p>`; }
  if (g === 'face' || (g === 'mix' && actKinds().includes('face'))) o += `<h2>${g === 'mix' ? '📸 ' : ''}Welke foto’s?</h2>${seg('face', [['film', '🎬 Films'], ['art', '🎤 Artiesten'], ['mix', '🔀 Allebei']])}<p class="note">${{ film: 'Meer dan 100 personages. Elsa tussen de andere prinsessen, Ursula tussen de schurken. Met eigen liedjes. De foto’s zijn echte mensen in kostuum.', art: 'Artiesten uit dezelfde stijl en tijd, uit de muziek die je kiest.', mix: 'De ene keer een personage uit een film, de andere keer een artiest.' }[cfg.face]}</p><h2>Hoeveel foto’s?</h2>${seg('faceN', [[4, '4'], [6, '6'], [9, '9'], [12, '12']])}<h2>Namen onder de foto’s?</h2>${seg('faceNm', [[0, 'Nee'], [1, 'Ja, makkelijker']])}`;
  if (g === 'face') o += `<h2>Hoe lang?</h2>${seg('len', [[3, 'Kort'], [5, 'Normaal'], [0, 'Doorgaan']])}<p class="note">${cfg.len ? cfg.len + ' beurten per speler, dan de eindstand.' : 'Je stopt zelf via pauze.'}</p>`;
  if (g === 'snd' || (g === 'mix' && actKinds().includes('who'))) o += `<h2>Welke vragen?</h2>${seg('spice', [['family', '😇 Voor iedereen'], ['18', '🌶️ 18+']])}`;
  $('#gopts').innerHTML = o;
  const p = pool().length, nm = musicName(), sp = nm.indexOf(' ');
  $('#musbtn').innerHTML = `<span class="e">${nm.slice(0, sp)}</span><span><b>${esc(nm.slice(sp + 1))}</b><small>${p.toLocaleString('nl-BE')} nummers · ${{ hits: 'grote hits', mix: 'hits en minder bekend', all: 'alles' }[cfg.fame]}</small></span><em>›</em>`;
  const own = g === 'mix' ? actKinds().filter((k) => OWN.includes(k)).map((k) => KIND[k].n) : [];
  if (g === 'face' && cfg.face !== 'art') own.push('Personages');
  $('#mnote').textContent = own.length ? own.join(', ') + (own.length > 1 || g === 'face' ? ' gebruiken' : ' gebruikt') + ' eigen nummers.' : '';
  const gm = GAMES.find((x) => x[0] === g); $('#start').disabled = n < gm[4] || (g === 'mix' && !actKinds().length);
}
$('#addf').addEventListener('submit', (e) => {
  e.preventDefault(); const v = $('#name').value.trim(); if (!v) return; if (np() >= 12) return FE.toast('Maximum 12 spelers');
  if (cfg.players.some((p) => p.n.toLowerCase() === v.toLowerCase())) return FE.toast(v + ' speelt al mee');
  cfg.players.push({ n: v, av: rnd(AV.filter((a) => !cfg.players.some((p) => p.av === a))) }); $('#name').value = ''; save(); drawSetup();
});
function musicSheet(pos) {
  const b = (on, a, v, l) => `<button class="${on ? 'on' : ''}" aria-pressed="${!!on}" data-a="${a}" data-v="${v}">${l}</button>`;
  sheet(`<h3>Welke muziek?</h3><p class="note" style="margin:0">Je mag meerdere pakketten kiezen, of één festival.</p>
    <h4>Hoe bekend?</h4>${seg('fame', [['hits', 'Grote hits'], ['mix', 'Mix'], ['all', 'Alles']])}
    <h4>Alles</h4><div class="pk">${b(!cfg.packs.length && !cfg.fest, 'pack', '', '🎵 Alles door elkaar')}</div>
    ${PACK_GROUPS.map(([g, ids]) => `<h4>${{ pgTop: 'Meest gekozen', pgTime: 'Per tijd', pgStyle: 'Per stijl', pgOcc: 'Per gelegenheid', pgScreen: 'Van het scherm' }[g] || ''}</h4><div class="pk">${ids.filter((i) => JT.packs[i]).map((i) => b(!cfg.fest && cfg.packs.includes(i), 'pack', i, (PACKS.find((x) => x[0] === i) || [])[1] + ' ' + JT.packs[i])).join('')}</div>`).join('')}
    ${FEST_OK ? `<h4>Op een festival</h4><div class="pk">${FESTS.filter((f) => FEST[f[0]]).map((f) => b(cfg.fest === f[0], 'fest', f[0], f[1] + ' ' + f[2])).join('')}</div>${cfg.fest ? `<h4>${festMeta(cfg.fest)[2]}: welk jaar?</h4><div class="pk">${festYears(cfg.fest).map((y) => b(cfg.festYear === y, 'fy', y, y)).join('')}</div>` : ''}` : ''}
    <button class="act close" data-a="close">Klaar · ${pool().length.toLocaleString('nl-BE')} nummers</button>`, pos);
}
function sheet(h, pos) { const s = $('#sheet'); s.innerHTML = '<div class="box">' + h + '</div>'; s.classList.remove('hidden'); if (pos != null) { s.firstChild.style.animation = 'none'; s.firstChild.scrollTop = pos; } }
const shut = () => $('#sheet').classList.add('hidden');

/* ================= SPEL: gedeeld ================= */
const G = { on: false, game: '', P: [], turn: 0, n: 0, tok: 0, next: null, R: null };
const isMix = () => G.game === 'mix' || G.game === 'face';
const who = (i) => G.P[(i == null ? G.turn : i) % G.P.length];
const team = () => np() < 1;
const bar = (label, right) => { if (!cur) decTurn(); else decor(); $('#turn').innerHTML = label; $('#num').textContent = right || ''; };
const pl = (p) => p.av + ' ' + esc(p.n);
function scores(val, me) { $('#scores').innerHTML = G.P.length < 2 && !isMix() ? '' : G.P.map((p) => `<span class="sc${p === (me || who()) ? ' me' : ''}">${p.av} ${esc(p.n)} <b>${val ? val(p) : p.s}</b></span>`).join(''); const m = $('#scores .me'); if (m && m.offsetLeft > innerWidth - 110) $('#scores').scrollLeft = m.offsetLeft - 60; }
function card(h, c, anim) { const e = $('#card'); if (c) { document.documentElement.style.setProperty('--c', c); } e.innerHTML = h; if (anim !== false) { e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); if (scrollY > 40) scrollTo(0, 0); } }
const disc = (sm) => `<div class="disc${sm ? ' sm' : ''}"></div>`;
const songBox = (s) => `<div class="song"><div class="cv" style="${s.cover ? `background-image:url('${esc(s.cover)}')` : ''}">${s.cover ? '' : '🎵'}</div><div><div class="y">${s.year || ''}</div><div class="t">${esc(s.title)}</div><div class="a">${esc(s.artist)}</div>${actLine(s)}</div></div>`;
const links = (s) => `<div class="links"><button data-a="replay">⏯ Muziek</button><a href="${spot(s)}" target="_blank" rel="noopener">Spotify</a><button data-a="flag">🚩 Klopt niet</button></div>`;
const loading = (c) => card(`<div class="mid"><span class="wait"></span><p class="how">Nummers opzoeken…</p></div>`, c);
const noNet = () => card(`<div class="mid"><div class="big">📡</div><p class="q">Geen nummers gevonden</p><p class="how">Kijk je internet na, of kies andere muziek.</p></div><div class="area"><button class="act" data-a="retry">Opnieuw proberen</button></div>`);
const give = (p, extra) => np() > 1 ? `Geef de gsm aan <b>${pl(p)}</b>.${extra || ''}` : extra || '';
function addPts(p, n) { p.s = Math.max(0, p.s + n); if (n > 0) { FE.ok(''); if (window.PODIUM) PODIUM.kick(5); } else FE.bad(''); }
const after = (ms, f) => { const k = G.tok; setTimeout(() => { if (k === G.tok && G.on) f(); }, ms); };
function every(ms, f) { const k = G.tok, R = G.R, iv = setInterval(() => { if (k !== G.tok || R !== G.R || !G.on || f() === false) clearInterval(iv); }, ms); }
const plus = (n) => n > 0 ? '+' + n + (n === 1 ? ' punt' : ' punten') : n < 0 ? '−' + -n + ' punt' : 'Geen punten';
/* juist of fout, met het nummer erbij */
function result(o) {   // o: {song, good, txt, pts, extra, next}
  G.R.done = true; G.R.shown = o.song; if (!o.keep) play(o.song, { at: 0 }); decShow(o.song, o.good);
  card(`<span class="badge">${G.R.badge || ''}</span><div class="mid"><div class="res ${o.good == null ? '' : o.good ? 'g' : 'b'}">${o.txt}</div>${o.pts == null ? '' : `<div class="pts">${o.pts}</div>`}${songBox(o.song)}${o.extra || ''}${links(o.song)}</div><div class="area"><button class="act huge" data-a="next">${o.next || 'Volgende ▶'}</button></div>`);
}
/* vier titels waarvan één juist */
function options(song, field) {
  const L = pool().length >= 12 ? pool() : SONGS, val = (s) => field === 'artist' ? s.artist : field === 'both' ? s.title + ' · ' + s.artist : s.title, k = (s) => norm(field === 'artist' ? s.artist : s.title);
  const seen = new Set([k(song)]), out = [val(song)];
  for (const s of shuffle(L.filter((x) => Math.abs(x.year - song.year) <= 12)).concat(shuffle(L), shuffle(SONGS).slice(0, 60))) { if (out.length >= 4) break; if (seen.has(k(s))) continue; seen.add(k(s)); out.push(val(s)); }
  return { options: shuffle(out), answer: val(song) };
}
const optBtns = (L) => L.map((o, i) => `<button class="opt" data-a="ans" data-i="${i}">${esc(o)}</button>`).join('');
/* jaar kiezen: eerst het decennium, dan het jaar */
let decSel = 0;
function yearPick() { const D = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]; return `<div class="decs">${D.map((d) => `<button class="${decSel === d ? 'on' : ''}" data-a="dec" data-v="${d}">${d === 1950 ? '’50' : d < 2000 ? '’' + String(d).slice(2) : d}</button>`).join('')}</div>${decSel ? `<div class="yrs">${Array.from({ length: 10 }, (_, i) => decSel + i).filter((y) => y <= CURY).map((y) => `<button data-a="year" data-v="${y}">${y}</button>`).join('')}</div>` : '<p class="how" style="text-align:center">Tik eerst op de jaren, dan op het jaar.</p>'}`; }
function count3(f) { let i = 3; const e = document.createElement('div'); e.className = 'count'; document.body.appendChild(e); const k = G.tok, tick = () => { if (k !== G.tok) return e.remove(); if (!i) { e.remove(); return f(); } e.innerHTML = '<span>' + i + '</span>'; try { navigator.vibrate && navigator.vibrate(30); } catch (x) {} i--; setTimeout(tick, 750); }; tick(); }
const trk = (s, i, o) => { o = o || {}; return `<div class="trk${cur === s && !audio.paused ? ' now' : ''}" data-t="${i}"><button class="p" data-a="trk" data-i="${i}" aria-label="Speel ${o.hide ? 'nummer ' + (i + 1) : esc(s.title)}">▶</button><span class="tx">${o.hide ? `<b>Nummer ${i + 1}</b>` : `<b>${esc(s.title)}</b><small>${esc(s.artist)}</small>`}</span>${o.right || ''}</div>`; };
function markTrk() { document.querySelectorAll('.trk').forEach((e) => e.classList.toggle('now', G.R && G.R.songs && G.R.songs[+e.dataset.t] === cur && !audio.paused)); }
['playing', 'pause'].forEach((e) => audio.addEventListener(e, markTrk));

const wipe = () => { if (window.PODIUM) PODIUM.wipe(); };
function begin() {
  wipe();  save(); toT(); G.on = true; G.tok++; G.game = cfg.game; G.turn = 0; G.n = 0; G.next = null; G.R = null; decSel = 0;
  G.P = (team() ? [{ n: 'Samen', av: '🎧' }] : cfg.players).map((p, i) => ({ n: p.n, av: p.av, c: PAL[i % PAL.length], s: 0, line: [], star: 2, lives: cfg.lives, row: 0 }));
  want = { bom: 9, battle: 6, tijdlijn: 4 }[G.game] || 5;
  $('#setup').classList.add('hidden'); $('#game').classList.remove('hidden'); scrollTo(0, 0); history.pushState({ jb: 1 }, ''); awake(); pool(); pump();
  G.over = false; G.B = null; G.seen = new Set(); decTurn();
  if (cfg.fest) { bar('Aan de ingang', ''); $('#scores').innerHTML = ''; return card(poster() + '<div class="area"><button class="act huge" data-a="enter">Naar binnen ▶</button></div>', festMeta(cfg.fest)[5]); }
  MAIN[G.game].start();
}
const ENTER = () => { if (G.in === G.tok) return; G.in = G.tok; MAIN[G.game].start(); };
function quit() { wipe(); pzOn = null; G.on = false; dK = ''; G.tok++; hush(); cur = null; shut(); document.querySelectorAll('.count').forEach((e) => e.remove()); $('#game').classList.add('hidden'); $('#setup').classList.remove('hidden'); document.documentElement.style.setProperty('--c', '#ff4fa3'); try { wl && wl.release(); } catch (e) {} poolC = null; drawSetup(); scrollTo(0, 0); }
const cnt = (n, u) => n + ' ' + (n === 1 ? { punten: 'punt', kaarten: 'kaart', levens: 'leven' }[u] || u : u);
function podium(val, unit, title) {
  G.over = true; hush(); const L = G.P.slice().sort((a, b) => val(b) - val(a)), top = val(L[0]), win = L.filter((p) => val(p) === top);
  FE.win(''); try { FE.burst({ n: 40 }); } catch (e) {}
  G.R = null; cur = null; bar('Einde', ''); $('#scores').innerHTML = '';
  card(`<div class="mid" style="flex:none"><div class="big">🏆</div><p class="q" style="margin:0">${title || (team() ? 'Samen ' + cnt(top, unit) : win.length > 1 ? 'Gelijkspel: ' + win.map((p) => esc(p.n)).join(', ').replace(/, ([^,]*)$/, ' en $1') : esc(win[0].n) + ' wint ' + esc(venAt()) + '!')}</p></div>
    ${team() ? '' : L.map((p) => { const r = 1 + L.filter((x) => val(x) > val(p)).length; return `<div class="rank"><span class="m">${['🥇', '🥈', '🥉'][r - 1] || r}</span>${pl(p)}<b>${cnt(val(p), unit)}</b></div>`; }).join('')}
    ${seenList()}<div class="area"><button class="act huge" data-a="again">Nog een keer</button><button class="gh" data-a="quit">Ander spel of andere muziek</button></div>`, '#ffc53d');
}
const MAIN = {}, A = { enter: ENTER };   // A: acties van knoppen

/* ================= 🎲 DOOR ELKAAR ================= */
const BUILD = {
  async year() { return { song: await take() }; },
  async hl() { const L = G.hl ? null : await take(); const p = G.hl || L; return { prev: p, song: await take((s) => s.year !== p.year && s.key !== p.key) }; },
  async snip() { const s = await take(); return Object.assign({ song: s, i: 0 }, options(s, 'title')); },
  async chip() { const s = await take(); return Object.assign({ song: s, rate: Math.random() < .6 ? 1.9 : .55 }, options(s, 'title')); },
  async zeg() { return { song: await take() }; },
  async cover() { let s; try { s = await take((x) => x.cover, 8000); } catch (e) { return null; } try { new Image().src = s.cover; } catch (e) {} return Object.assign({ song: s }, options(s, 'both')); },
  async order() { return { songs: await takeN(4, (s, o) => !o.some((x) => x.year === s.year)), pick: [] }; },
  async tm() { for (let k = 0; k < 6; k++) { const a = await take(), L = pool().filter((s) => s.year === a.year && s.key !== a.key); if (L.length < 4) continue; const o = [a]; for (let j = 0; j < 6 && o.length < 3; j++) { const s = await from(L, 3); if (s && !o.some((x) => x.key === s.key)) o.push(s); } if (o.length === 3) return { songs: o, year: a.year, i: 0 }; } return null; },
  async film() { const s = await from(srcPool()); return s ? Object.assign({ song: s }, makeSrcQ(s)) : null; },
  async scene() { const s = await from(srcPool()); if (!s) return null; const k = srcKind(s), o = [s], L = SRC_SONGS.filter((x) => x.src !== s.src && srcKind(x) === k); for (let j = 0; j < 8 && o.length < 3; j++) { const x = await from(L.filter((y) => !o.some((z) => z.src === y.src)), 3); if (x) o.push(x); } return o.length < 3 ? null : { songs: shuffle(o), song: s, name: srcName(s) }; },
  async esc() { const s = await from(escPool()); if (!s) return null; const q = makeEscQ(s); return Object.assign({ song: s, q: { win: 'Heeft dit nummer gewonnen?', year: 'In welk jaar was dit?', country: 'Voor welk land was dit?' }[q.type] }, q); },
  async face() {   // liedje en foto's samen (hitster/gezichten.js)
    const get = async (L) => { let b = null; for (let i = 0; i < 8; i++) { const s = await from(L, 4); if (!s) break; if (s.ch || famous(s)) return s; if (!b || (s.rank || 0) > (b.rank || 0)) b = s; } return b; };
    const F = await makeFace({ kind: cfg.face, n: cfg.faceN, pool: pool(), fest: !!cfg.fest, get }); return F ? Object.assign(F, { gone: [], drop: faceDrop(F) }) : null;
  },
  async buzz() { return { song: await take() }; },
  async who() { const all = cfg.spice === '18' ? JT.who18.concat(JT.who18, JT.who) : JT.who; return { song: await take(), q: fresh('who', all) }; },
  async herd() { return { songs: await takeN(4), q: fresh('herd', JT.herd), yes: new Set() }; },
  async vibe() { return { songs: await takeN(4), scale: fresh('vibe', JT.vibe).split('/'), goal: Math.round(10 + Math.random() * 80), at: 50 }; },
  async bluf() { return { song: await take(), votes: {} }; },
};
/* vragen herhalen pas als de lijst op is */
function fresh(k, L) { const h = store.get('jb_' + k, []) || []; let c = L.filter((x) => !h.includes(hashKey(x))); if (!c.length) { h.length = 0; c = L; } const x = rnd(c); h.push(hashKey(x)); store.set('jb_' + k, h.slice(-400)); return x; }
function nextKind() { if (G.game === 'face') return 'face'; const a = actKinds(); let o = a.filter((k) => k !== G.last); if (!o.length) o = a; if (!G.bag || !G.bag.some((k) => o.includes(k))) G.bag = shuffle(a); const i = G.bag.findIndex((k) => o.includes(k)); const k = G.bag.splice(i < 0 ? 0 : i, 1)[0] || rnd(o); G.last = k; return k; }
async function buildRound() { for (let j = 0; j < 4; j++) { const k = nextKind(), r = await BUILD[k](); if (r) { r.k = k; return r; } } if (G.game === 'face') throw new Error('net'); return { k: 'year', song: await take() }; }
MAIN.mix = {
  start() { G.last = ''; G.bag = null; G.hl = null; G.over = false; this.go(); },
  async go() {
    hush(); cur = null; if (cfg.len && G.n >= cfg.len * G.P.length) return podium((p) => p.s, 'punten');
    const tok = ++G.tok; G.R = null; scores(); bar(pl(who()), cfg.len ? G.n + 1 + '/' + cfg.len * G.P.length : '#' + (G.n + 1)); let R;
    const nx = G.next; G.next = null; const lt = setTimeout(() => { if (tok === G.tok) loading(); }, 120);
    try { R = await (nx || buildRound()); } catch (e) { clearTimeout(lt); if (tok === G.tok) noNet(); return; }
    clearTimeout(lt); if (tok !== G.tok) return; G.R = R; G.n++; decTurn(); const K = KIND[R.k]; R.badge = K.e + ' ' + K.n; decSel = 0; if (R.k === 'hl' && G.hl && G.hl.year !== R.song.year) R.prev = G.hl;
    const all = ['buzz', 'who', 'herd'].includes(R.k), P = who(); if (all) { $('#turn').textContent = 'Iedereen'; scores(null, {}); }
    card(`<span class="badge">${R.badge}</span><div class="mid"><div class="big">${all || team() ? K.e : P.av}</div><p class="q" style="margin:0">${all ? 'Iedereen speelt mee' : team() ? K.n : esc(P.n) + ' ' + V()[5]}</p><p class="how">${K.how}</p></div><div class="area"><button class="act huge" data-a="go">${['vibe', 'bluf'].includes(R.k) ? 'Ik ben ' + esc(P.n) + ', toon' : '▶ Start'}</button></div>`, K.c);
    if (!cfg.len || G.n < cfg.len * G.P.length) { G.next = buildRound(); G.next.catch(() => {}); }
  },
  next() { if (G.R && G.R.k === 'hl') G.hl = G.R.song; G.turn++; this.go(); },
};
const SHOW = {
  year(R) { play(R.song); this.yr(R, 'In welk jaar kwam dit uit?'); },
  yr(R, q, sub) { card(`<span class="badge">${R.badge}</span><p class="q">${q}</p>${sub || `<div class="mid">${disc()}</div>`}<div class="area" id="yp">${yearPick()}</div>`, null, !decSel); },
  hl(R) { play(R.song); card(`<span class="badge">${R.badge}</span><p class="q">Ouder of nieuwer dan dit nummer?</p><div class="mid">${songBox(R.prev)}${disc(1)}</div><div class="area two"><button class="opt" data-a="hl" data-v="-1">⏪ Ouder</button><button class="opt" data-a="hl" data-v="1">Nieuwer ⏩</button></div>`); },
  opts(R, q, mid, extra) { card(`<span class="badge">${R.badge}</span><p class="q">${q}</p><div class="mid">${mid}</div><div class="area">${extra || ''}${optBtns(R.options)}</div>`); },
  snip(R) { play(R.song, { len: SNIP[R.i] }); const n = SNIP[R.i + 1]; card(`<span class="badge">${R.badge}</span><p class="q">Welk nummer is dit?</p><div class="mid">${disc(1)}<p class="how" style="margin:0">Fragment van <b>${SNIP[R.i]} ${SNIP[R.i] === 1 ? 'seconde' : 'seconden'}</b> · nu goed = <b>${5 - R.i}</b> ${5 - R.i === 1 ? 'punt' : 'punten'}</p></div><div class="area"><div class="two"><button class="gh" data-a="snipre">🔁 Opnieuw</button><button class="gh" data-a="snipup" ${n ? '' : 'disabled'}>${n ? '➕ ' + n + ' seconden' : 'Langste'}</button></div>${optBtns(R.options)}</div>`, null, !R.i); },
  timed(R, f) { R.t0 = now(); every(250, () => { if (R.done) return false; if (pzOn) return; const s = (now() - R.t0) / 1000; R.p = Math.max(1, 5 - Math.floor(s / 4)); const e = $('#tp'); if (e) e.innerHTML = 'Nu goed = <b>' + R.p + '</b> ' + (R.p === 1 ? 'punt' : 'punten'); f(Math.min(1, s / 18)); }); R.p = 5; },
  chip(R) { play(R.song, { rate: R.rate }); this.opts(R, 'Welk nummer is dit?', disc(1) + '<p class="how" id="tp" style="margin:0"></p>'); this.timed(R, (x) => { try { audio.playbackRate = R.rate + (1 - R.rate) * x; } catch (e) {} }); },
  cover(R) { audio.muted = true; play(R.song); hush(); audio.muted = false; this.opts(R, 'Welk nummer hoort hierbij?', `<div class="cover"><i id="cv" style="background-image:url('${esc(R.song.cover)}')"></i></div><p class="how" id="tp" style="margin:0"></p>`); this.timed(R, (x) => { const e = $('#cv'); if (e) e.style.setProperty('--b', 28 * (1 - x) + 'px'); }); },
  zeg(R) { play(R.song); card(`<span class="badge">${R.badge}</span><p class="q">Welk nummer is dit, en van wie?</p><div class="mid">${disc()}</div><div class="area"><button class="act" data-a="zegshow">Toon het antwoord</button></div>`); },
  order(R) { if (!R.st) { R.st = 1; play(R.songs[0], { at: 5 }); } card(`<span class="badge">${R.badge}</span><p class="q">Van oud naar nieuw</p><p class="how">Tik op ▶ om te luisteren en op het vakje om te kiezen.</p><div class="area">${R.songs.map((s, i) => { const k = R.pick.indexOf(i); return trk(s, i, { right: `<button class="k${k >= 0 ? ' on' : ''}" data-a="ordpick" data-i="${i}" aria-label="Kies ${esc(s.title)}">${k >= 0 ? k + 1 : '–'}</button>` }); }).join('')}<button class="act" data-a="ordok" ${R.pick.length < 4 ? 'disabled' : ''}>Vastleggen</button></div>`, null, !R.an); R.an = 1; },
  tm(R) { play(R.songs[R.i], { at: 3 }); this.yr(R, 'Uit welk jaar komen deze hits?', `<div class="mid">${disc(1)}<p class="how" style="margin:0">Fragment <b>${R.i + 1} van 3</b> · nu juist = <b>${[6, 4, 3][R.i]}</b> punten</p>${R.i < 2 ? '<button class="gh" data-a="tmup">➕ Volgende nummer</button>' : ''}</div>`); },
  film(R) { play(R.song); this.opts(R, 'Waar komt dit nummer uit?', disc(1)); },
  esc(R) { play(R.song); this.opts(R, R.q, disc(1) + (R.type === 'country' ? '' : `<p class="how" style="margin:0"><b>${esc(R.song.title)}</b><br>${esc(R.song.artist)}</p>`)); },
  face(R) { play(R.song); R.t0 = now(); this.faces(R);
    every(250, () => { if (R.done) return false; if (pzOn) return; const s = (now() - R.t0) / 1000; R.p = R.gone.length ? (s < 18 ? 2 : 1) : Math.max(3, 5 - Math.floor(s / 4)); if (s >= 10 && !R.gone.length && R.drop.length) { R.gone = R.drop; R.p = 2; R.gone.forEach((i) => { const e = $('.fcb[data-i="' + i + '"]'); if (e) { e.classList.add('gone'); e.disabled = true; } }); FE.pick(''); } const e = $('#tp'); if (e) e.innerHTML = 'Nu goed = <b>' + R.p + '</b> ' + (R.p === 1 ? 'punt' : 'punten'); }); R.p = 5; },
  faces(R) { card(`<span class="badge">${R.badge}</span><p class="q" style="margin-bottom:4px">${R.kind === 'film' ? 'Welk personage zingt dit?' : 'Wie zingt dit?'}</p><p class="how" id="tp" style="margin:0 0 8px">Nu goed = <b>5</b> punten</p><div class="fcph k${R.faces.length}">${R.faces.map((f, i) => fcBtn(f, i, 'face', cfg.faceNm)).join('')}</div>`); },
  scene(R) { play(R.songs[0], { at: 6 }); card(`<span class="badge">${R.badge}</span><p class="how" style="margin-top:16px">Welk nummer hoort bij</p><p class="q" style="margin-top:2px">${esc(R.name)}?</p><div class="area">${R.songs.map((s, i) => trk(s, i, { hide: 1, right: `<button class="k" data-a="scpick" data-i="${i}">Deze</button>` })).join('')}</div>`); },
  buzz(R) { play(R.song); card(`<span class="badge">${R.badge}</span><div class="zones">${G.P.map((p, i) => `<button style="background:${p.c}" data-a="buzz" data-i="${i}"><span>${p.av}</span>${esc(p.n)}</button>`).join('')}</div><div class="area"><button class="gh" data-a="nobuzz">Niemand weet het</button></div>`); },
  who(R) { play(R.song); card(`<span class="badge">${R.badge}</span><p class="q">${esc(R.q)}</p><div class="mid">${songBox(R.song)}</div><div class="area"><button class="act huge" data-a="whocount">3, 2, 1… wijs!</button></div>`); },
  herd(R) { play(R.songs[0], { at: 8 }); card(`<span class="badge">${R.badge}</span><p class="q">${esc(R.q)}</p><div class="area">${R.songs.map((s, i) => trk(s, i, { right: `<span class="k">${i + 1}</span>` })).join('')}<button class="act huge" data-a="herdcount">3, 2, 1… vingers!</button></div>`); },
  vibe(R) { card(`<span class="badge">${R.badge}</span><p class="q">Kies het nummer dat op de 🎯 past</p><div class="scale"><i style="left:${R.goal}%" data-e="🎯"></i></div><div class="ends"><span>${esc(R.scale[0])}</span><span>${esc(R.scale[1])}</span></div><div class="area">${R.songs.map((s, i) => `<button class="opt" data-a="vbpick" data-i="${i}">${esc(s.title)}<br><small style="color:var(--muted)">${esc(s.artist)}</small></button>`).join('')}</div>`); },
  bluf(R) { card(`<span class="badge">${R.badge}</span><p class="how" style="margin-top:14px">De echte titel is</p><p class="q" style="margin-top:2px">${esc(R.song.title)}</p><p class="how">${esc(R.song.artist)} · ${R.song.year}</p><p class="how">Zeg straks luidop: “Dit nummer heet…”. Eerlijk of verzonnen?</p><div class="area"><button class="act" data-a="blset" data-v="1">😇 Ik zeg de echte titel</button><button class="act" data-a="blset" data-v="0">😈 Ik verzin er een</button></div>`); },
};
const fcBtn = (f, i, a, nm, cls) => `<button class="fcb ${cls || ''}" data-a="${a}" data-i="${i}" aria-label="${nm ? esc(f.n) : 'Foto ' + (i + 1)}"><img src="${esc(f.u)}" alt="" onerror="this.style.visibility='hidden'">${nm ? `<b>${esc(f.n)}</b>` : ''}</button>`;
A.face = (e) => {
  const R = G.R, i = +e.dataset.i; if (R.done || R.gone.includes(i)) return; R.done = true; const ok = i === R.me, p = ok ? R.p : 0, me = R.faces[R.me];
  document.querySelectorAll('.fcb').forEach((b) => b.classList.add(+b.dataset.i === R.me ? 'right' : b === e ? 'wrong' : 'gone')); addPts(who(), p); scores();
  after(750, () => result({ song: R.song, good: ok, txt: ok ? 'Juist!' : 'Helaas', pts: plus(p), extra: `<div class="fcwas"><img src="${esc(faceBig(me.u))}" alt="" onerror="this.onerror=null;this.src='${esc(me.u)}'"><div><b>${esc(me.n)}</b><small>${esc(me.sub)}</small>${ok ? '' : `<small>Jij koos ${esc(R.faces[i].n)}</small>`}<button class="gh" data-a="facelist">📸 Alle foto’s</button></div></div>` }));
};
/* wie stond erop, van wie is de foto, en foute foto's weghalen */
A.facelist = () => sheet(`<h3>📸 Wie stond erop?</h3><p class="note" style="margin:0">Klopt een foto niet? Tik op 🚩, dan komt hij niet meer terug.</p>${G.R.faces.map((f, i) => `<div class="fcrow"><img src="${esc(f.u)}" alt=""><div><b>${esc(f.n)}</b><small>${f.p ? `<a href="${esc(f.p)}" target="_blank" rel="noopener">${esc(faceBy(f) || 'bron')}</a>` : esc(faceBy(f))}</small></div><button class="gh" data-a="facebad" data-i="${i}" aria-label="Foto klopt niet">🚩</button></div>`).join('')}<button class="act close" data-a="close">Klaar</button>`);
A.facebad = (e) => { faceReport(G.R.faces[+e.dataset.i]); e.disabled = true; e.textContent = '✔'; FE.toast('🚩 Die foto komt niet meer terug.'); };
A.go = () => { const R = G.R; if (R && !R.on) { R.on = 1; SHOW[R.k](R); } };
A.next = () => { if (G.lock) return; G.lock = 1; setTimeout(() => (G.lock = 0), 350); MAIN[G.game].next(); };
A.dec = (e) => { decSel = +e.dataset.v; $('#yp').innerHTML = yearPick(); };
A.year = (e) => {
  const R = G.R, y = +e.dataset.v; if (R.done) return; const P = who();
  if (R.k === 'tm') { const d = Math.abs(y - R.year), b = [6, 4, 3][R.i], p = d === 0 ? b : d === 1 ? Math.ceil(b / 2) : 0; addPts(P, p); scores(); return result({ song: R.songs[R.i], good: p > 0, txt: d === 0 ? 'Juist, ' + R.year + '!' : 'Het was ' + R.year, pts: 'Jij zei ' + y + '. ' + plus(p), extra: `<p class="how">${R.songs.map((s) => esc(s.title)).join(' · ')}</p>` }); }
  const d = Math.abs(y - R.song.year), p = d === 0 ? 5 : d === 1 ? 3 : d <= 3 ? 2 : d <= 5 ? 1 : 0; addPts(P, p); scores();
  result({ song: R.song, good: p > 0, txt: d === 0 ? 'Precies juist!' : d + ' jaar ernaast', pts: 'Jij zei ' + y + '. ' + plus(p) });
};
A.hl = (e) => { const R = G.R; if (R.done) return; const ok = Math.sign(R.song.year - R.prev.year) === +e.dataset.v, P = who(); P.row = ok ? P.row + 1 : 0; const b = ok && P.row % 3 === 0 ? 1 : 0; addPts(P, ok ? 2 + b : 0); scores(); result({ song: R.song, good: ok, txt: ok ? 'Juist!' : 'Nee, ' + (R.song.year < R.prev.year ? 'ouder' : 'nieuwer'), pts: plus(ok ? 2 + b : 0) + (b ? ' · 3 op rij 🔥' : ''), extra: `<p class="how">Vorige nummer: ${R.prev.year}</p>` }); };
A.ans = (e) => {
  const R = G.R; if (G.game === 'bom') return MAIN.bom.ans(e); if (R.done) return; R.done = true; const ok = R.options[+e.dataset.i] === R.answer, p = !ok ? 0 : R.k === 'snip' ? 5 - R.i : R.k === 'chip' || R.k === 'cover' ? R.p : 3;
  document.querySelectorAll('[data-a="ans"]').forEach((b) => { if (R.options[+b.dataset.i] === R.answer) b.classList.add('right'); else if (b === e) b.classList.add('wrong'); });
  addPts(who(), p); scores(); after(650, () => result({ song: R.song, good: ok, txt: ok ? 'Juist!' : 'Helaas', pts: plus(p), extra: R.k === 'film' ? `<p class="how">🎞️ <b>${esc(R.answer)}</b></p>` : R.k === 'esc' ? `<p class="how">${escCountry(R.song.cc)}${R.song.win ? ' · 🏆 winnaar' : ''}</p>` : '' }));
};
A.snipre = () => play(G.R.song, { len: SNIP[G.R.i] });
A.snipup = () => { if (G.R.i < SNIP.length - 1) { G.R.i++; SHOW.snip(G.R); } };
A.zegshow = () => { const R = G.R; R.z = { t: 0, a: 0 }; zeg(); };
function zeg() { const R = G.R; R.done = true; R.shown = R.song; if (!DV.open) decShow(R.song); card(`<span class="badge">${R.badge}</span><div class="mid">${songBox(R.song)}${links(R.song)}<p class="how">Wat was juist?</p></div><div class="area"><div class="two"><button class="opt${R.z.t ? ' right' : ''}" data-a="zegt" data-v="t">${R.z.t ? '✅' : '⬜'} Titel (3)</button><button class="opt${R.z.a ? ' right' : ''}" data-a="zegt" data-v="a">${R.z.a ? '✅' : '⬜'} Artiest (2)</button></div><button class="act huge" data-a="zegok">${R.z.t || R.z.a ? plus(R.z.t * 3 + R.z.a * 2) : 'Niets juist'} ▶</button></div>`, null, false); }
A.zegt = (e) => { G.R.z[e.dataset.v] ^= 1; zeg(); };
A.zegok = () => { const z = G.R.z; if (!z) return; G.R.z = null; addPts(who(), z.t * 3 + z.a * 2); A.next(); };
A.trk = (e) => { const s = G.R.songs[+e.dataset.i]; if (cur === s && !audio.paused) hush(); else play(s, { at: isMix() ? 5 : 0 }); };
A.ordpick = (e) => { const R = G.R, i = +e.dataset.i, k = R.pick.indexOf(i); if (k >= 0) R.pick.splice(k, 1); else R.pick.push(i); SHOW.order(R); };
A.ordok = () => { const R = G.R; if (R.done || R.pick.length < 4) return; R.done = true; const good = R.songs.map((_, i) => i).sort((a, b) => R.songs[a].year - R.songs[b].year); let n = 0; R.pick.forEach((x, i) => { if (good[i] === x) n++; }); const p = n === 4 ? 5 : n; addPts(who(), p); scores(); R.shown = null; decShow(cur, n >= 2);
  card(`<span class="badge">${R.badge}</span><div class="mid" style="flex:none"><div class="res ${n >= 2 ? 'g' : 'b'}">${n === 4 ? 'Alles juist!' : n + ' op de juiste plaats'}</div><div class="pts">${plus(p)}</div></div><div class="area">${good.map((x, i) => trk(R.songs[x], x, { right: `<span class="k${R.pick[i] === x ? ' on' : ''}">${R.songs[x].year}</span>` })).join('')}<button class="act huge" data-a="next">Volgende ▶</button></div>`); };
A.tmup = () => { if (G.R.i < 2) { G.R.i++; SHOW.tm(G.R); } };
A.scpick = (e) => { const R = G.R; if (R.done) return; const ok = R.songs[+e.dataset.i] === R.song; addPts(who(), ok ? 3 : 0); scores(); result({ song: R.song, good: ok, txt: ok ? 'Juist!' : 'Helaas, het was dit nummer', pts: plus(ok ? 3 : 0), extra: `<p class="how">🎞️ <b>${esc(R.name)}</b></p>` }); };
A.buzz = (e) => { const R = G.R; if (R.b) return; const P = G.P[+e.dataset.i]; R.b = P; hush(); try { navigator.vibrate && navigator.vibrate(90); } catch (x) {} blip(660, .25, .2, 'triangle'); card(`<span class="badge">${R.badge}</span><div class="mid"><div class="big">${P.av}</div><p class="q" style="margin:0">${esc(P.n)} was eerst!</p><p class="how">Zeg de titel en de artiest.</p></div><div class="area"><button class="act huge" data-a="bzshow">Toon het antwoord</button></div>`, P.c); };
A.bzshow = () => { const R = G.R; play(R.song); R.done = true; R.shown = R.song; decShow(R.song); card(`<span class="badge">${R.badge}</span><div class="mid">${songBox(R.song)}${links(R.song)}<p class="how">Had <b>${esc(R.b.n)}</b> het juist?</p></div><div class="area two"><button class="opt" data-a="bzok" data-v="3">✅ Juist (+3)</button><button class="opt" data-a="bzok" data-v="-1">❌ Fout (−1)</button></div>`); };
A.bzok = (e) => { if (!G.R.b) return; addPts(G.R.b, +e.dataset.v); G.R.b = null; A.next(); };
A.nobuzz = () => result({ song: G.R.song, txt: 'Niemand!', keep: 1 });
A.whocount = () => count3(() => { const R = G.R; card(`<span class="badge">${R.badge}</span><p class="q">${esc(R.q)}</p><p class="how">Wie kreeg de meeste vingers? Die krijgt een punt en legt uit waarom.</p><div class="area"><div class="tiles">${G.P.map((p, i) => `<button class="opt" data-a="whopick" data-i="${i}">${pl(p)}</button>`).join('')}</div><button class="gh" data-a="next">Gelijk, volgende ▶</button></div>`); });
A.whopick = (e) => { if (G.R.done) return; G.R.done = true; const P = G.P[+e.dataset.i]; addPts(P, 1); scores(); card(`<span class="badge">${G.R.badge}</span><div class="mid"><div class="big">👑</div><p class="q" style="margin:0">${esc(P.n)}!</p><p class="how">${esc(G.R.q)}</p></div><div class="area"><button class="act huge" data-a="next">Volgende ▶</button></div>`); };
A.herdcount = () => count3(() => herd());
function herd() { const R = G.R; card(`<span class="badge">${R.badge}</span><p class="q">Wie koos met de meesten mee?</p><p class="how">Tik iedereen aan die hetzelfde koos als de grootste groep. Elk <b>2</b> punten. Gelijk? Dan krijgt niemand iets.</p><div class="area"><div class="tiles">${G.P.map((p, i) => `<button class="opt${R.yes.has(i) ? ' right' : ''}" data-a="herdt" data-i="${i}">${pl(p)}</button>`).join('')}</div><button class="act huge" data-a="herdok">Volgende ▶</button></div>`, null, !R.h); R.h = 1; }
A.herdt = (e) => { const i = +e.dataset.i, y = G.R.yes; y.has(i) ? y.delete(i) : y.add(i); herd(); };
A.herdok = () => { if (G.R.done) return; G.R.done = true; G.R.yes.forEach((i) => (G.P[i].s += 2)); A.next(); };
A.vbpick = (e) => { const R = G.R; R.song = R.songs[+e.dataset.i]; R.by = who(G.turn + 1); card(`<span class="badge">${R.badge}</span><div class="mid"><div class="big">🤫</div><p class="q" style="margin:0">Geef de gsm aan ${esc(R.by.n)}</p><p class="how">${esc(R.by.n)} raadt waar het nummer op de schaal staat. Meepraten mag, behalve de dj.</p></div><div class="area"><button class="act huge" data-a="vbgo">▶ Start</button></div>`); };
A.vbgo = () => { const R = G.R; play(R.song); card(`<span class="badge">${R.badge}</span><p class="q">Waar hoort dit nummer?</p><div class="mid">${songBox(R.song)}</div><div class="area"><div class="scale"><i id="vm" style="left:50%" data-e="👇"></i></div><div class="ends"><span>${esc(R.scale[0])}</span><span>${esc(R.scale[1])}</span></div><input type="range" min="0" max="100" value="50" id="vr" aria-label="Plek op de schaal"><button class="act huge" data-a="vbok">Vastleggen</button></div>`); $('#vr').addEventListener('input', (e) => { R.at = +e.target.value; $('#vm').style.left = R.at + '%'; }); };
A.vbok = () => { const R = G.R; if (R.done) return; const d = Math.abs(R.at - R.goal), p = d <= 5 ? 4 : d <= 11 ? 3 : d <= 19 ? 2 : d <= 28 ? 1 : 0; R.by.s += p; addPts(who(), p); scores(); result({ song: R.song, good: p > 0, txt: p === 4 ? 'Roos!' : p >= 2 ? 'Dichtbij!' : p ? 'Bijna' : 'Ver ernaast', pts: `${plus(p)} voor ${esc(who().n)} en ${esc(R.by.n)}`, extra: `<div style="width:100%"><div class="scale"><i style="left:${R.goal}%" data-e="🎯"></i><i style="left:${R.at}%" data-e="👇"></i></div><div class="ends"><span>${esc(R.scale[0])}</span><span>${esc(R.scale[1])}</span></div></div>`, keep: 1 }); };
A.blset = (e) => { G.R.real = +e.dataset.v; play(G.R.song); bluf(); };
function bluf() { const R = G.R, P = who(); card(`<span class="badge">${R.badge}</span><p class="q">${esc(P.n)} zegt de titel. Echt of verzonnen?</p><p class="how">Duid voor elke speler aan wat hij gelooft.</p><div class="area">${G.P.map((p, i) => p === P ? '' : `<div class="trk"><span class="tx"><b>${pl(p)}</b></span><button class="k${R.votes[i] === 1 ? ' on' : ''}" data-a="blv" data-i="${i}" data-v="1">😇 Echt</button><button class="k${R.votes[i] === 0 ? ' on' : ''}" data-a="blv" data-i="${i}" data-v="0">😈 Nep</button></div>`).join('')}<button class="act huge" data-a="blok" ${Object.keys(R.votes).length < G.P.length - 1 ? 'disabled' : ''}>Toon de titel</button></div>`, null, !R.b); R.b = 1; }
A.blv = (e) => { G.R.votes[e.dataset.i] = +e.dataset.v; bluf(); };
A.blok = () => { const R = G.R; if (R.done) return; let f = 0; const P = who(), good = []; for (const i in R.votes) { if (R.votes[i] === R.real) { G.P[i].s += 2; good.push(esc(G.P[i].n)); } else f++; } P.s += f; scores(); FE.ok(''); result({ song: R.song, txt: R.real ? '😇 Het was echt!' : '😈 Het was gelogen!', pts: (good.length ? good.join(', ') + ': +2. ' : 'Niemand had het door. ') + (f ? esc(P.n) + ': +' + f + '.' : ''), keep: 1 }); };

MAIN.face = Object.create(MAIN.mix);   // zelfde beurten, altijd dezelfde soort

/* ================= 🃏 TIJDLIJN ================= */
const row = (s, neu) => `<div class="tc${neu ? ' new' : ''}" style="--d:${decCol(s.year)}"><b>${s.year}</b><span>${esc(s.title)} · ${esc(s.artist)}</span></div>`;
MAIN.tijdlijn = {
  async start() { G.over = false; const tok = G.tok; bar('Kaarten delen', ''); $('#scores').innerHTML = ''; loading('#ff4fa3'); try { for (const p of G.P) p.line = [await take()]; } catch (e) { if (tok === G.tok) noNet(); return; } if (tok === G.tok) this.go(); },
  async go() {
    hush(); cur = null; const N = G.P.length;
    if (G.turn && G.turn % N === 0 && G.P.some((p) => p.line.length >= cfg.goal)) return podium((p) => p.line.length, 'kaarten', team() ? 'Tijdlijn vol in ' + G.turn + ' beurten!' : '');
    const tok = ++G.tok, P = who(); G.R = null; bar(pl(P), 'tot ' + cfg.goal); scores((p) => p.line.length, P); let s; const lt = setTimeout(() => { if (tok === G.tok) loading(); }, 120);
    try { s = await take(); } catch (e) { clearTimeout(lt); if (tok === G.tok) noNet(); return; }
    clearTimeout(lt); if (tok !== G.tok) return; G.R = { k: 'tl', song: s, slot: -1, badge: '🃏 Tijdlijn' };
    card(`<span class="badge">🃏 Tijdlijn</span><div class="mid"><div class="big">${P.av}</div><p class="q" style="margin:0">${team() ? 'Nieuw nummer' : esc(P.n) + ' ' + V()[5]}</p><p class="how">${give(P)}</p></div>${P.line.length > 1 ? '' : '<p class="how" style="text-align:center">Luister, en leg het nummer op de juiste plek tussen je kaarten.</p>'}<div class="area"><button class="act huge" data-a="tlgo">▶ Speel het nummer</button></div>`, P.c);
  },
  draw(a) {
    const R = G.R, L = who().line, sl = (i) => `<button class="slot${R.slot === i ? ' on' : ''}" data-a="slot" data-i="${i}">${R.slot === i ? '📍 Hier' : i === 0 ? 'Ouder' : i === L.length ? 'Nieuwer' : 'Hiertussen'}</button>`;
    card(`<span class="badge">🃏 Waar hoort dit nummer?</span><div class="line">${sl(0)}${L.map((s, i) => row(s) + sl(i + 1)).join('')}</div><div class="stick"><button class="act huge" data-a="tlok" ${R.slot < 0 ? 'disabled' : ''}>${R.slot < 0 ? 'Kies een plek' : 'Leg hier neer'}</button><div class="two"><button class="gh" style="background:#4b2c4f" data-a="replay">⏯ Muziek</button><button class="gh" style="background:#4b2c4f" data-a="tlskip" ${who().star ? '' : 'disabled'}>⭐ Ander nummer (${who().star})</button></div></div>`, null, a);
  },
  next() { G.turn++; this.go(); },
};
A.tlgo = () => { play(G.R.song); MAIN.tijdlijn.draw(); };
A.slot = (e) => { G.R.slot = +e.dataset.i; MAIN.tijdlijn.draw(false); };
A.tlskip = async () => { const P = who(), R = G.R; if (!P.star || R.busy) return; R.busy = 1; P.star--; hush(); const tok = G.tok; try { const s = await take(); if (tok !== G.tok) return; R.song = s; R.slot = -1; R.busy = 0; play(s); MAIN.tijdlijn.draw(false); } catch (e) { if (tok === G.tok) noNet(); } };
A.tlok = () => {
  const R = G.R, P = who(), L = P.line, i = R.slot; if (R.done || i < 0) return; R.done = true; R.shown = R.song; const y = R.song.year, ok = (!L[i - 1] || L[i - 1].year <= y) && (!L[i] || L[i].year >= y);
  if (ok) { L.splice(i, 0, R.song); FE.ok(''); } else FE.bad(''); scores((p) => p.line.length, P); decShow(R.song, ok);
  card(`<span class="badge">🃏 Tijdlijn</span><div class="mid" style="flex:none"><div class="res ${ok ? 'g' : 'b'}">${ok ? 'Juist, kaart erbij!' : 'Helaas, geen kaart'}</div>${songBox(R.song)}${links(R.song)}</div><div class="line">${L.map((s) => row(s, s === R.song)).join('')}</div><div class="stick"><button class="gh" style="background:#4b2c4f" data-a="tlstar">🎙️ Titel en artiest gezegd: +1 ⭐</button><button class="act huge" data-a="next">Volgende ▶</button></div>`);
};
A.tlstar = (e) => { if (G.R.st) return; G.R.st = 1; who().star++; e.disabled = true; e.textContent = '⭐ Ster verdiend (' + who().star + ')'; FE.pick(''); };

/* ================= 💣 HETE AARDAPPEL ================= */
const alive = () => G.P.filter((p) => p.lives > 0);
MAIN.bom = {
  start() { G.over = false; G.turn = Math.floor(Math.random() * G.P.length); this.go(); },
  async go() {
    hush(); cur = null; clearTimeout(G.bt); const a = alive(); if (a.length < 2) return podium((p) => p.lives, 'levens', esc(a[0].n) + ' overleeft ' + esc(venAt()) + '!');
    while (who().lives < 1) G.turn++; const tok = ++G.tok, P = who(); G.R = null; bar(pl(P), ''); this.sc(); loading('#ff6b4a'); const t0 = Date.now();
    pump(); while (BUF.length < 6 && Date.now() - t0 < 15000 && netBad < 6) { pump(); await wait(120); if (tok !== G.tok) return; }
    if (BUF.length < 2) return noNet();
    card(`<span class="badge">💣 Hete aardappel</span><div class="mid"><div class="bomb">${V()[8][0]}</div><p class="q" style="margin:0">${esc(P.n)} begint</p><p class="how">Deze gsm is nu een <b>${V()[8][1]}</b>. Beantwoord de vraag en geef hem <b>snel</b> door. Niemand weet wanneer hij ontploft.</p></div><div class="area"><button class="act huge" data-a="bomgo">Steek aan 🔥</button></div>`);
  },
  sc() { scores((p) => p.lives > 0 ? '❤️'.repeat(p.lives) : '💀'); },
  async ask() {
    const tok = G.tok, P = who(); bar(pl(P), '💣'); this.sc(); let s; try { s = BUF.length ? BUF.shift() : await take(); } catch (e) { clearTimeout(G.bt); if (tok === G.tok) { G.tok++; noNet(); } return; } pump(); if (tok !== G.tok || G.boom) return;
    const f = Math.random() < .3 ? 'artist' : 'title'; G.R = Object.assign({ song: s, badge: '💣' }, options(s, f)); play(s);
    card(`<p class="q" style="margin-top:0">${f === 'artist' ? 'Wie zingt dit?' : 'Welk nummer is dit?'}</p><div class="mid"><div class="bomb">${V()[8][0]}</div></div><div class="area">${optBtns(G.R.options)}</div>`);
  },
  ans(e) {
    const R = G.R; if (!R || R.done || G.boom) return; R.done = true; const ok = R.options[+e.dataset.i] === R.answer; e.classList.add(ok ? 'right' : 'wrong'); const tok = G.tok;
    if (ok) { let k = G.turn; do { k++; } while (who(k).lives < 1); G.to = k; const P = who(k);   // tot de ander "Ik heb hem" tikt, houdt de gever de bom vast
      try { navigator.vibrate && navigator.vibrate(40); } catch (x) {} card(`<div class="mid"><div class="bomb">${V()[8][0]}</div><p class="q" style="margin:0">Geef door aan ${esc(P.n)}!</p></div><div class="area"><button class="act huge" style="padding:34px" data-a="bomhave">${P.av} Ik heb hem!</button></div>`, P.c); }
    else { document.querySelectorAll('[data-a="ans"]').forEach((b) => { if (R.options[+b.dataset.i] === R.answer) b.classList.add('right'); }); try { navigator.vibrate && navigator.vibrate([60, 40, 60]); } catch (x) {} setTimeout(() => { if (tok === G.tok && !G.boom && G.on) this.ask(); }, 1500); }
  },
  light() {
    G.boom = false; const tok = G.tok; let end = Date.now() + 28000 + Math.random() * 42000 + alive().length * 1500; const tick = () => { if (tok !== G.tok || !G.on) return; if (pzOn) { end += 200; G.bt = setTimeout(tick, 200); return; } const l = end - Date.now(); if (l <= 0) return this.bang(); blip(l < 6000 ? 1050 : 820, .05, .12); G.bt = setTimeout(tick, l < 6000 ? 330 : l < 15000 ? 620 : 1000); }; tick(); this.ask();
  },
  bang() { G.boom = true; hush(); const P = who(); P.lives--; blip(180, 1.1, .7, 'sawtooth'); blip(70, .9, .6, 'square'); try { navigator.vibrate && navigator.vibrate([300, 60, 400]); } catch (e) {} FE.bad(''); this.sc();
    card(`<div class="mid"><div class="big" style="font-size:110px">💥</div><p class="q" style="margin:0">Boem! ${esc(P.n)} had hem vast</p><p class="how">${P.lives > 0 ? 'Nog ' + P.lives + (P.lives === 1 ? ' leven.' : ' levens.') : 'Geen levens meer: ' + esc(P.n) + ' ligt eruit.'}</p>${G.R && G.R.song ? `<p class="how">Dit was <b>${esc(G.R.song.title)}</b> van ${esc(G.R.song.artist)}.</p>` : ''}</div><div class="area"><button class="act huge" data-a="next">Verder ▶</button></div>`, '#ff6b4a'); },
  next() { G.turn++; this.go(); },
};
A.bomgo = () => MAIN.bom.light();
A.bomhave = () => { if (G.boom || G.to == null) return; G.turn = G.to; G.to = null; MAIN.bom.ask(); };

/* ================= 🥊 HITBATTLE ================= */
MAIN.battle = {
  async start() { G.over = false; const tok = G.tok; bar('Hitbattle', ''); $('#scores').innerHTML = ''; loading('#ff8f5a'); let L; try { L = await takeN(cfg.size, (s, o) => !o.some((x) => norm(x.artist) === norm(s.artist) && pool().length > 60)); } catch (e) { if (tok === G.tok) noNet(); return; } if (tok !== G.tok) return; G.B = { now: L, win: [], i: 0 }; this.go(); },
  go() {
    hush(); cur = null; const B = G.B; if (B.i >= B.now.length) { B.now = B.win; B.win = []; B.i = 0; }
    if (B.now.length === 1) { const s = B.now[0]; G.over = true; G.R = { songs: [s], shown: s, badge: '🏆' }; play(s); decShow(s); FE.win(''); try { FE.burst({ n: 40 }); } catch (e) {} bar('Winnaar', ''); return card(`<div class="mid"><div class="big">🏆</div><p class="q" style="margin:0">Het beste nummer ${esc(venAt())}</p>${songBox(s)}${links(s)}</div><div class="area"><button class="act huge" data-a="again">Nog een battle</button><button class="gh" data-a="quit">Ander spel of andere muziek</button></div>`, '#ffc53d'); }
    const n = B.now.length, nm = { 2: 'Finale', 4: 'Halve finale', 8: 'Kwartfinale', 16: 'Eerste ronde' }[n]; G.R = { songs: [B.now[B.i], B.now[B.i + 1]] }; bar('🥊 ' + nm, n > 2 ? B.i / 2 + 1 + '/' + n / 2 : '');
    card(`<p class="q" style="margin-top:0">Welk nummer is het beste?</p><p class="how">Luister naar allebei. Steek dan je hand op voor je favoriet.</p><div class="area">${G.R.songs.map((s, i) => trk(s, i) + `<button class="act" data-a="btwin" data-i="${i}" style="${i ? 'background:var(--cyan)' : ''}">${i ? '👇' : '👆'} Deze wint</button>`).join('<div style="text-align:center;font-weight:800;padding:6px">tegen</div>')}</div>`, '#ff8f5a');
  },
};
A.btwin = (e) => { if (G.lock) return; G.lock = 1; setTimeout(() => (G.lock = 0), 350); G.B.win.push(G.R.songs[+e.dataset.i]); G.B.i += 2; FE.pick(''); MAIN.battle.go(); };

/* ================= 🎭 SOUNDTRACK VAN… ================= */
MAIN.snd = {
  start() { G.over = false; this.go(); },
  go() {
    hush(); cur = null; if (G.P.some((p) => p.s >= cfg.win)) return podium((p) => p.s, 'punten'); ++G.tok; const J = who(); let q = cfg.spice === '18' ? fresh('snd18', JT.snd18) : Math.random() < .25 ? fresh('sndme', JT.me).replace(/\{n\}/g, rnd(G.P).n) : fresh('snd', JT.snd);
    G.R = { q, J, L: G.P.filter((p) => p !== J), i: 0, cards: [], badge: '🎭 Soundtrack van…' }; bar('Jury: ' + pl(J), 'tot ' + cfg.win); scores(null, J);
    card(`<span class="badge">🎭 Soundtrack van…</span><p class="q">${esc(q)}</p><p class="how">Lees luidop voor. <b>${esc(J.n)}</b> is de jury, de rest kiest stiekem een nummer.</p><div class="mid"><div class="big">🤫</div></div><div class="area"><button class="act huge" data-a="sdhand">Geef aan ${pl(G.R.L[0])}</button></div>`, '#ff86d0');
  },
  hand() { const R = G.R, P = R.L[R.i]; R.hand = R.hand || Array.from({ length: 4 }, () => drawFrom(pool())); bar(pl(P), R.i + 1 + '/' + R.L.length); card(`<span class="badge">🤫 Alleen ${esc(P.n)} kijkt</span><p class="q">${esc(R.q)}</p><div class="area">${R.hand.map((s, i) => `<button class="opt" data-a="sdpick" data-i="${i}">${esc(s.title)}<br><small style="color:var(--muted)">${esc(s.artist)} · ${s.year}${actOf(s) && actOf(s).stage ? ' · 🎪 ' + esc(actOf(s).stage) : ''}</small></button>`).join('')}<button class="gh" data-a="sdnew" ${R.re ? 'disabled' : ''}>🔄 Vier andere (één keer)</button></div>`, P.c); },
  jury() { const R = G.R; if (!R.songs) { R.cards = shuffle(R.cards); R.songs = R.cards.map((c) => c.s); } bar('Jury: ' + pl(R.J), ''); card(`<span class="badge">🎭 ${esc(R.J.n)} kiest</span><p class="q">${esc(R.q)}</p><p class="how">Laat elk nummer horen en kies het beste.</p><div class="area">${R.songs.map((s, i) => trk(s, i, { right: `<button class="k" data-a="sdwin" data-i="${i}">🏆 Kies</button>` })).join('')}</div>`, '#ff86d0'); },
  next() { G.turn++; this.go(); },
};
A.sdhand = () => MAIN.snd.hand();
A.sdnew = () => { G.R.re = 1; G.R.hand = null; MAIN.snd.hand(); };
A.sdpick = async (e) => {
  const R = G.R, tok = G.tok; if (R.busy) return; R.busy = 1; const s = R.hand[+e.dataset.i]; e.classList.add('sel'); e.insertAdjacentHTML('beforeend', ' …'); let o = null; try { o = await lookup(s); } catch (x) {} if (tok !== G.tok) return; R.busy = 0;
  if (!o) { FE.toast('Dit nummer speelt niet, kies een ander'); e.disabled = true; e.style.opacity = .4; return; }
  R.cards.push({ p: R.L[R.i], s: o }); R.i++; R.hand = null; R.re = 0; const N = R.L[R.i] || R.J;
  card(`<div class="mid"><div class="big">🔒</div><p class="q" style="margin:0">Gekozen!</p><p class="how">Geef de gsm aan <b>${pl(N)}</b>.</p></div><div class="area"><button class="act huge" data-a="${R.L[R.i] ? 'sdhand' : 'sdjury'}">Ik ben ${esc(N.n)}</button></div>`, N.c);
};
A.sdjury = () => MAIN.snd.jury();
A.sdwin = (e) => { const R = G.R; if (R.done) return; const c = R.cards[+e.dataset.i]; addPts(c.p, 1); scores(null, c.p); result({ song: c.s, good: true, txt: esc(c.p.n) + ' wint!', pts: '+1 punt', extra: `<p class="how">${esc(R.q)}</p><p class="how">${R.cards.filter((x) => x !== c).map((x) => esc(x.p.n) + ': ' + esc(x.s.title)).join('<br>')}</p>`, keep: cur === c.s && !audio.paused }); };

/* ================= knoppen ================= */
A.del = (e) => { cfg.players.splice(+e.dataset.i, 1); save(); drawSetup(); };
A.game = (e) => { const g = GAMES.find((x) => x[0] === e.dataset.v); if (np() < g[4]) { FE.toast('Voeg eerst ' + g[4] + ' namen toe'); return $('#name').focus(); } cfg.game = g[0]; save(); drawSetup(); };
A.kind = (e) => { const k = e.dataset.v; if (!okKind(k)) return FE.toast('Vanaf ' + KIND[k].need + ' spelers'); const i = cfg.kinds.indexOf(k); if (i >= 0) cfg.kinds.splice(i, 1); else cfg.kinds.push(k); save(); drawSetup(); };
const inSheet = () => !$('#sheet').classList.contains('hidden');
const redo = () => { save(); toT(); poolC = null; pool(); drawSetup(); if (inSheet()) musicSheet($('#sheet .box').scrollTop); };
A.set = (e) => { const v = e.dataset.v; cfg[e.dataset.k] = /^\d+$/.test(v) && e.dataset.k !== 'spice' ? +v : v; redo(); };
A.music = () => musicSheet();
A.close = shut;
A.pack = (e) => { const v = e.dataset.v; cfg.fest = ''; if (!v) cfg.packs = []; else { const i = cfg.packs.indexOf(v); if (i >= 0) cfg.packs.splice(i, 1); else cfg.packs.push(v); } redo(); };
A.fest = (e) => { cfg.fest = cfg.fest === e.dataset.v ? '' : e.dataset.v; redo(); };
A.fy = (e) => { cfg.festYear = +e.dataset.v; redo(); };
A.start = () => { audio.play().catch(() => {}); hush(); begin(); };
A.again = () => { G.tok++; G.over = false; G.B = null; G.seen = new Set(); cur = null; const g = MAIN[G.game]; G.turn = 0; G.n = 0; G.next = null; G.P.forEach((p) => { p.s = 0; p.line = []; p.star = 2; p.lives = cfg.lives; p.row = 0; }); G.P.push(G.P.shift()); g.start(); };
A.retry = () => { netBad = 0; if (G.game === 'tijdlijn' && G.P.some((p) => !p.line.length) || G.game === 'battle') return MAIN[G.game].start(); MAIN[G.game].go(); };
A.replay = () => { const s = (G.R && (G.R.shown || G.R.song)) || cur; if (cur === s && !audio.paused) hush(); else if (cur === s && audio.src && !audio.ended) audio.play().catch(() => {}); else play(s); };
A.flag = () => { const s = G.R.shown || G.R.song; if (!s) return; sheet(`<h3>Wat klopt er niet?</h3><p class="note" style="margin:0 0 12px">${esc(s.title)} · ${esc(s.artist)} · ${s.year}</p><div class="area" style="padding:0">${[['year', '📅 Jaartal klopt niet'], ['wrong', '🎵 Verkeerd nummer of versie'], ['noplay', '🔇 Speelt niet af'], ['other', '❓ Iets anders']].map(([k, n]) => `<button class="opt" data-a="flagit" data-v="${k}">${n}</button>`).join('')}<button class="gh" data-a="close">Annuleren</button></div>`); };
A.flagit = (e) => { addReport(G.R.shown || G.R.song, e.dataset.v, false); poolC = null; shut(); FE.toast('🚩 Gemeld. Dit nummer komt hier niet meer.'); };
/* pauze: hetzelfde menu als in de andere spellen (jonb.js). Muziek, bom en tijd staan stil. */
let pzOn = null;
const pzVal = () => ({ mix: (p) => p.s, face: (p) => p.s, snd: (p) => p.s, tijdlijn: (p) => p.line.length, bom: (p) => p.lives }[G.game]);
function unpause(keep) { const p = pzOn; if (!p) return; pzOn = null; if (G.R && G.R.t0) G.R.t0 += now() - p.at; if (p.play && !keep && cur && G.on) audio.play().catch(() => {}); }
A.stop = () => {
  if (G.over || !window.JONB) return A.quit(); const v = pzVal(), some = v && G.P.length > 1 && G.P.some((p) => p.line.length || v(p));
  if (!pzOn) { pzOn = { at: now(), play: !audio.paused && !(G.R && G.R.k === 'snip' && !G.R.done) }; try { audio.pause(); } catch (e) {} }
  const again = () => A.stop();
  JONB.pauze({ phone: true, resume: () => unpause(),
    score: some && $('#scores').innerHTML ? { act: () => JONB.menu({ title: 'Stand', phone: true, items: G.P.slice().sort((a, b) => v(b) - v(a)).map((p) => ({ emoji: p.av, label: p.n, note: cnt(v(p), { tijdlijn: 'kaarten', bom: 'levens' }[G.game] || 'punten'), act: again })).concat({ emoji: '✕', label: 'Terug', main: true, act: again }), onDismiss: again }) } : null,
    stop: some && G.game !== 'bom' ? { act: () => { unpause(true); A.endit(); }, sure: 'Jullie gaan naar de eindstand.' } : { act: () => { unpause(true); A.quit(); }, sure: 'Je gaat terug naar het startscherm.' },
    home: { act: () => { unpause(true); hush(); JONB.leave(); }, sure: 'Dit spel stopt dan.' } });
};
A.endit = () => { shut(); G.tok++; const g = G.game; podium((p) => g === 'tijdlijn' ? p.line.length : p.s, g === 'tijdlijn' ? 'kaarten' : 'punten'); };
A.quit = () => { shut(); if (history.state && history.state.jb) { leaving = true; history.back(); } else quit(); };
/* terug-knop: venster dicht, of pauze; op het startscherm gewoon terug */
let leaving = false;
window.addEventListener('popstate', () => {
  if (leaving) { leaving = false; if (G.on) quit(); return; }
  if (!G.on) return; history.pushState({ jb: 1 }, '');
  if (!$('#sheet').classList.contains('hidden')) return shut();
  if (window.JONB && JONB.isOpen()) { JONB.close(); return unpause(); } A.stop();
});
document.addEventListener('click', (e) => { const s = $('#sheet'); if (e.target === s) return shut(); const b = e.target.closest('[data-a]'); if (b && !b.disabled && A[b.dataset.a]) A[b.dataset.a](b); });
drawSetup();
