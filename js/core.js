// TANGAN — game shell: boot, calibration, lobby, room runner, timer, hints, deaths, checkpoints, result card.
import { input, initMouse, initHands, inputFrame, endFrame, drawOverlay, bindStage } from './input.js';
import * as A from './audio.js';
import { el, svgFrag, hoverHold, rotator } from './widgets.js';
import ROOMS from './rooms/index.js';
import STORY from './rooms/story.js';
import { ART } from './rooms/common.js';
import { materialDefs, wrapMat, paintedPart, paintedWheel } from './materials.js';

// art files that exist (filled by art/manifest.json if present)
let ARTSET = new Set();
fetch('art/manifest.json').then(r => r.ok ? r.json() : []).then(a => { ARTSET = new Set(a); if (!run && scene) lobbyArt(); }).catch(() => {});
const artUrl = k => ARTSET.has(k) ? `art/${k}.jpg` : null;

const $ = id => document.getElementById(id);
const stage = $('stage'), overlay = $('overlay'), modal = $('modal'), hud = $('hud');
bindStage(stage); initMouse(); A.bindSubs($('subs'));

const LOBBY_VOICE = { label: 'The Shopkeeper', pitch: 0.75, rate: 0.88, lang: 'en-GB' };
const LOBBY_LINES = {
  'LB-01': { text: 'Ah. A visitor, at this hour. Show me your hands. Both of them.' },
  'LB-02': { text: 'Good hands. Steady. Now close them, like you are holding something precious.' },
  'LB-03': { text: 'Every object on this shelf is a locked room. Pick one up, if you dare.' },
  'LB-04': { text: 'Now turn the little dial. As if you were opening a jar.' },
};
const sayLobby = id => A.say('lobby', id, LOBBY_LINES[id], LOBBY_VOICE);

let scene = null;          // { ctx, update(dt) }
let accent = '#f2b84b';
let paused = false;

/* ---------- context: a layer of SVG + its widgets ---------- */
let curTheme = null;
function makeCtx(bg) {
  stage.innerHTML = materialDefs(curTheme?.light, curTheme?.glow);
  if (bg) el('image', { href: bg, x: 0, y: 0, width: 1600, height: 900, preserveAspectRatio: 'xMidYMid slice' }, stage);
  const layer = el('g', {}, stage);
  const ctx = {
    layer, widgets: [], timers: [], busy: null,
    add(w) { ctx.widgets.push(w); return w; },
    after(sec, fn) { ctx.timers.push({ t: sec, fn }); },
    svg: html => svgFrag(layer, html),
    lockAll() { ctx.widgets.forEach(w => w.locked = true); },
    bg,
    mat: (e, m) => wrapMat(e, m),
    painted: shape => paintedPart(layer, bg, shape),
    wheel: (cx, cy, r) => paintedWheel(layer, bg, cx, cy, r),
  };
  return ctx;
}
function tickCtx(ctx, dt) {
  for (const w of ctx.widgets) w.update(dt);
  for (const t of ctx.timers) { t.t -= dt; if (t.t <= 0 && !t.done) { t.done = true; t.fn(); } }
  ctx.timers = ctx.timers.filter(t => !t.done);
}

const LOBBY_THEME = { light: '#ffdcae', glow: '#ffb050', head: "'Cinzel', serif", body: "'Spectral', serif", mono: "'Share Tech Mono', monospace" };
function setTheme(r) {
  curTheme = (r && r.theme) || LOBBY_THEME;
  const rs = document.documentElement.style;
  rs.setProperty('--fh', curTheme.head); rs.setProperty('--fb', curTheme.body); rs.setProperty('--fm', curTheme.mono);
  document.body.dataset.room = r ? r.id : 'lobby';
  accent = r ? r.accent : '#f2b84b';
  document.documentElement.style.setProperty('--accent', accent);
  document.documentElement.style.setProperty('--bg', r ? r.bg : '#0c0a09');
}

/* ---------- modal with hand-dwell buttons ---------- */
function showModal(html, handlers = {}) {
  modal.innerHTML = `<div class="card">${html}</div>`;
  modal.hidden = false; paused = true;
  modal.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => { A.unlock(); handlers[b.dataset.act]?.(b); }));
}
function hideModal() {
  if (!run) endInterlude(); modal.hidden = true; modal.innerHTML = ''; paused = false; }

let dwellEl = null, dwellT = 0;
function dwell(dt) {
  if (input.mode !== 'hand' || !input.present) { if (dwellEl) dwellEl.style.setProperty('--p', 0); dwellEl = null; return; }
  const t = document.elementFromPoint(input.px, input.py)?.closest('button');
  if (t !== dwellEl) { if (dwellEl) dwellEl.style.setProperty('--p', 0); dwellEl = t; dwellT = 0; }
  if (!t) return;
  const need = t.id === 'hint-btn' ? 2 : 1.2;
  dwellT += dt;
  t.style.setProperty('--p', Math.min(1, dwellT / need));
  if (dwellT >= need) { dwellT = -1.5; t.click(); }
}

/* ---------- boot ---------- */
function boot() {
  setTheme(null);
  drawShop(true);
  showModal(`<h1>TANGAN</h1>
    <p>Five rooms. Two hands. No controller.</p>
    <p>Twist dials, pull levers, pinch, push and hold still — your webcam reads your hands. Video never leaves your device.</p>
    <div class="row"><button class="primary" data-act="cam">Play with my hands</button><button data-act="mouse">Play with the mouse</button></div>
    <small>Best on a laptop, seated about an arm's length from the camera, with your face and hands lit from the front.</small>`, {
    cam: async b => {
      b.disabled = true;
      try {
        await initHands($('cam'), s => b.textContent = s);
        document.body.classList.add('hand');
        hideModal(); calibrate();
      } catch (e) {
        console.error(e);
        showModal(`<h2>The camera didn't start</h2><p>${location.protocol === 'https:' || location.hostname === 'localhost' ? 'Check that this site is allowed to use your camera, then reload.' : 'Browsers only allow the camera on https:// or localhost.'}</p><div class="row"><button class="primary" data-act="mouse">Play with the mouse</button></div>`, { mouse: () => { hideModal(); mouseIntro(); } });
      }
    },
    mouse: () => { hideModal(); mouseIntro(); },
  });
}
function mouseIntro() {
  showModal(`<h2>Mouse controls</h2>
    <p><b>Grab / pinch</b>: hold the button · <b>Twist</b>: hold and drag in a circle · <b>Pull</b>: hold and drag down<br>
    <b>Swipe</b>: fast drag or ← → · <b>Push</b>: double-click · <b>Fingers</b>: number keys · <b>Hand distance</b>: scroll wheel<br>
    <b>Hold still</b>: keep the mouse still</p>
    <div class="row"><button class="primary" data-act="go">Enter the shop</button></div>`, { go: () => { hideModal(); lobby(); } });
}

/* ---------- calibration (hand mode) ---------- */
function calibrate() {
  setTheme(null);
  const ctx = makeCtx();
  ctx.svg(shopBackdrop());
  const txt = el('text', { x: 800, y: 300, 'text-anchor': 'middle', 'font-size': 44, fill: '#f3ece2', class: 'title' }, ctx.layer);
  const sub = el('text', { x: 800, y: 350, 'text-anchor': 'middle', 'font-size': 22, fill: '#f3ece2', opacity: .7 }, ctx.layer);
  let step = 0, t = 0, sizes = [];
  const steps = [
    { title: 'Show me your open palm', sub: 'Fingers spread, facing the camera', ok: () => input.open, line: 'LB-01' },
    { title: 'Now make a fist', sub: 'Or pinch thumb and finger together — both count as a grab', ok: () => input.grasp, line: 'LB-02' },
    { title: 'Grab the dial and twist', sub: 'Close your hand over it, then turn your wrist', line: 'LB-04' },
  ];
  let dial = null;
  const begin = () => {
    const s = steps[step]; txt.textContent = s.title; sub.textContent = s.sub; t = 0; sayLobby(s.line);
    if (step === 2) {
      const g = ctx.svg(`<g><circle cx="800" cy="560" r="110" fill="#2a1d14" stroke="#f2b84b" stroke-width="4"/><g id="cdial"><circle cx="800" cy="560" r="80" fill="#4a3424"/><rect x="792" y="470" width="16" height="70" rx="6" fill="#f2b84b"/></g></g>`);
      dial = rotator(ctx, { cx: 800, cy: 560, r: 160, el: g.querySelector('#cdial'), onChange: w => {
        if (Math.abs(w.value) > 200 && !dial.done) { dial.done = true; A.sfx.solve(); ctx.after(1, lobby); }
      } });
    }
  };
  scene = { ctx, update(dt) {
    if (step < 2) {
      if (input.present && steps[step].ok()) { t += dt; if (step === 0) sizes.push(input.depth * input.calibSize); } else t = Math.max(0, t - dt);
      sub.textContent = t > 0 ? '●'.repeat(Math.ceil(t * 6)) : steps[step].sub;
      if (t > 1) {
        if (step === 0 && sizes.length) input.calibSize = sizes.sort((a, b) => a - b)[sizes.length >> 1];
        A.sfx.click(); step++; begin();
      }
    }
  } };
  begin();
}

/* ---------- lobby: Toko Tangan ---------- */
function shopBackdrop() {
  return `<defs><radialGradient id="lamp" cx="50%" cy="10%" r="80%"><stop offset="0" stop-color="#6b4a2b"/><stop offset=".5" stop-color="#2a1b12"/><stop offset="1" stop-color="#0c0806"/></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#lamp)"/>
  <g opacity=".35" stroke="#000" stroke-width="2">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 120}" y1="0" x2="${i * 120 + 40}" y2="900"/>`).join('')}</g>
  <path d="M760 0 L760 60" stroke="#222" stroke-width="3"/><ellipse cx="760" cy="80" rx="46" ry="26" fill="#f2b84b" opacity=".85"/><circle cx="760" cy="80" r="160" fill="#f2b84b" opacity=".06"/>
  <rect x="120" y="600" width="1360" height="34" fill="#3b2617"/><rect x="120" y="634" width="1360" height="14" fill="#1a0f08"/>
  <rect x="120" y="270" width="1360" height="24" fill="#3b2617" opacity=".6"/>`;
}
function drawShop(dim) {
  const bg = artUrl('lobby');
  const ctx = makeCtx(bg);
  if (!bg) ctx.svg(shopBackdrop()); else ctx.svg('<rect width="1600" height="900" fill="#000" opacity=".15"/>');
  ROOMS.forEach((r, i) => ctx.svg(`<g transform="translate(${260 + i * 270} ${bg ? 572 : 600})" opacity="${dim ? .5 : 1}"><g filter="url(#m-${r.iconMat || 'drop'})">${r.icon}</g></g>`));
  return ctx;
}
function lobbyArt() { if (modal.hidden && !run) lobby(); }
function lsDel(k) { try { localStorage.removeItem(k); } catch {} }
function best(id) { try { return JSON.parse(localStorage.getItem('tangan:best:' + id)); } catch { return null; } }
function loadSave(id) { try { return JSON.parse(localStorage.getItem('tangan:save:' + id)); } catch { return null; } }
function lobby() {
  endInterlude(); $('route').innerHTML = '';
  setTheme(null); hud.hidden = true; $('objective').hidden = true; A.stopAmbient();
  A.ambient({ drones: [110, 164.8, 220.5], vol: 0.05, noise: 400 });
  const ctx = drawShop(false);
  el('text', { x: 800, y: 170, 'text-anchor': 'middle', 'font-size': 64, fill: '#f2b84b', class: 'title' }, ctx.layer).textContent = 'TANGAN';
  el('text', { x: 800, y: 215, 'text-anchor': 'middle', 'font-size': 22, fill: '#f3ece2', opacity: .7 }, ctx.layer).textContent = input.mode === 'hand' ? 'Reach for an object and hold your hand over it' : 'Hold the mouse over an object, or click it';
  ROOMS.forEach((r, i) => {
    const x = 260 + i * 270;
    if (artUrl('lobby')) el('rect', { x: x - 125, y: 660, width: 250, height: 76, rx: 10, fill: '#000', opacity: .55 }, ctx.layer);
    el('text', { x, y: 690, 'text-anchor': 'middle', 'font-size': 22, fill: '#f3ece2', class: 'title' }, ctx.layer).textContent = r.title;
    const b = best(r.id);
    el('text', { x, y: 720, 'text-anchor': 'middle', 'font-size': 16, fill: r.accent }, ctx.layer).textContent = b ? `best ${fmt(b.used)} · ${b.rank}` : r.genre;
    const open = () => roomCard(r);
    hoverHold(ctx, { x, y: 520, r: 100, time: 1.3, color: r.accent, onDone: open });
    ctx.add({ update() { if (input.justGrasped && Math.hypot(input.x - x, input.y - 520) < 100 && !modal.hidden === false) open(); } });
  });
  scene = { ctx, update() {} };
  if (input.mode === 'hand') setTimeout(() => sayLobby('LB-03'), 600);
}
function roomCard(r) {
  if (!modal.hidden) return;
  A.sfx.whoosh();
  const s = loadSave(r.id);
  showModal(`<h2>${r.title}</h2><p><i>${r.genre}</i></p><p>${r.intro}</p>${STORY[r.id] ? `<p><b>Your goal:</b> ${STORY[r.id].goal}</p>` : ''}
    <div class="row">${s ? `<button class="primary" data-act="cont">Continue (${fmt(s.t)} left)</button><button data-act="new">Start over</button>` : `<button class="primary" data-act="new">Begin</button>`}<button data-act="back">Back</button></div>
    <small>${r.warning || ''}</small>`, {
    new: () => { lsDel('tangan:save:' + r.id); hideModal(); startRoom(r, null); },
    cont: () => { hideModal(); startRoom(r, s); },
    back: () => { hideModal(); lobby(); },
  });
}

/* ---------- room runner ---------- */
let run = null;
const fmt = s => { s = Math.max(0, Math.round(s)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

function startRoom(room, save) {
  setTheme(room); A.unlock();
  run = { room, total: room.total || 1500, i: 0, t: room.total || 1500, deaths: 0, hints: 0, hintTier: {}, retried: false, state: {}, ended: false, bonus: 0 };
  if (save) Object.assign(run, { i: save.i, t: save.t, deaths: save.deaths, hints: save.hints, hintTier: save.hintTier || {}, state: save.state || {}, retried: save.retried || false, bonus: save.bonus || 0 });
  hud.hidden = false; $('hud-room').textContent = room.title;
  A.ambient(room.ambient);
  loadPuzzle(run.i);
}

function say(id) { const r = run.room, line = r.lines[id]; if (line) A.say(r.id, id, line, r.voices[line.v] || {}); }

function loadPuzzle(i) {
  const room = run.room, p = room.puzzles[i];
  const step = STORY[room.id]?.steps[i] || {};
  const bg = step.art ? artUrl(`${room.id}/${step.art}`) : null;
  ART.on = !!bg;
  const ctx = makeCtx(bg);
  Object.assign(ctx, {
    room, run, state: run.state, input, sfx: A.sfx, say,
    solve: () => solved(ctx),
    die: text => died(text),
    objective: t => { $('objective').textContent = t; $('objective').hidden = !t; },
    flash: (red) => { const f = $('flash'); f.className = ''; void f.offsetWidth; f.className = red ? 'go red' : 'go'; },
    shake: (amt = 8) => { stage.animate([{ transform: `translate(${amt}px,0)` }, { transform: `translate(-${amt}px,${amt / 2}px)` }, { transform: 'none' }], { duration: 260, iterations: 2 }); },
    addTime: s => { run.t += s; run.bonus += s; },
  });
  ctx.objective(p.objective);
  const api = p.build(ctx) || {};
  scene = { ctx, update: dt => api.update && api.update(dt) };
  ART.on = false;
  saveCheckpoint();
  drawRoute(i);
  showInterlude(i, step);
}

/* ---------- interludes: why you are here, before each puzzle ---------- */
let interlude = null;
function showInterlude(i, step) {
  const room = run.room, st = STORY[room.id];
  if (!step.story) return;
  const el2 = $('interlude');
  const first = i === 0;
  el2.innerHTML = `<div class="il"><small>${room.title} · ${i + 1} / ${room.puzzles.length}</small><h2>${step.scene}</h2>${first ? `<p class="goal">${st.goal}</p>` : ''}<p>${step.story}</p><em>${input.mode === 'hand' ? 'Close your hand or push toward the camera to continue' : 'Click to continue'}</em></div>`;
  el2.hidden = false; void el2.offsetWidth; el2.classList.add('on');
  interlude = { t: 0, min: 1.2, max: Math.max(9, step.story.length * 0.07 + 4) };
  A.sfx.whoosh();
  if (first && st.introLine) setTimeout(() => say(st.introLine), 500);
}
let grace = 0;
function endInterlude() {
  if (!interlude) return;
  interlude = null; grace = 0.3;
  const el2 = $('interlude'); el2.classList.remove('on');
  setTimeout(() => { if (!interlude) el2.hidden = true; }, 500);
}
addEventListener('pointerdown', e => { if (interlude && interlude.t > interlude.min && !e.target.closest('#hud')) endInterlude(); });
addEventListener('keydown', e => { if (interlude && interlude.t > interlude.min && (e.key === ' ' || e.key === 'Enter')) endInterlude(); });
function drawRoute(i) {
  const st = STORY[run.room.id]; const r = $('route');
  if (!st) { r.innerHTML = ''; return; }
  const names = []; st.steps.forEach(s => { if (names[names.length - 1] !== s.scene) names.push(s.scene); });
  const cur = st.steps[i].scene; let reached = true;
  r.innerHTML = names.map(n => { const c = n === cur; const html = `<span class="${c ? 'cur' : reached ? 'done' : ''}">${n}</span>`; if (c) reached = false; return html; }).join('<i>›</i>');
}
function saveCheckpoint() {
  if (!run || run.ended) return;
  try { localStorage.setItem('tangan:save:' + run.room.id, JSON.stringify({ i: run.i, t: run.t, deaths: run.deaths, hints: run.hints, hintTier: run.hintTier, state: run.state, retried: run.retried, bonus: run.bonus })); } catch {}
}
function solved(ctx) {
  if (ctx.solvedOnce || run.ended) return; ctx.solvedOnce = true;
  ctx.lockAll(); A.sfx.solve();
  ctx.after(ctx.room.puzzles[run.i].holdAfter || 2.2, () => {
    run.i++;
    if (run.i >= run.room.puzzles.length) escaped(); else loadPuzzle(run.i);
  });
}
function died(text) {
  if (run.ended || !modal.hidden || scene.ctx.dead) return;
  scene.ctx.dead = true;
  run.deaths++; run.t -= 60; A.sfx.death(); A.stopVoice();
  const f = $('flash'); f.className = ''; void f.offsetWidth; f.className = 'go red';
  scene.ctx.lockAll();
  setTimeout(() => {
    showModal(`<h2>You died</h2><p>${text}</p><p class="mono">−1:00</p><div class="row"><button class="primary" data-act="again">Try again from the checkpoint</button></div>`,
      { again: () => { hideModal(); loadPuzzle(run.i); } });
  }, 900);
}
function failed() {
  run.ended = true; A.stopAmbient(); A.sfx.death();
  scene.ctx.lockAll();
  const r = run.room;
  if (r.failLine) say(r.failLine);
  showModal(`<h2>${r.fail.title}</h2><p>${r.fail.text}</p><div class="row"><button class="primary" data-act="cp">Retry from last checkpoint</button><button data-act="new">Start over</button><button data-act="shop">Back to the shop</button></div>`, {
    cp: () => { hideModal(); const s = loadSave(r.id); startRoom(r, s ? { ...s, t: Math.max(s.t, 300), retried: true } : null); },
    new: () => { hideModal(); lsDel('tangan:save:' + r.id); startRoom(r, null); },
    shop: () => { hideModal(); lobby(); },
  });
}
function hint() {
  if (!run || run.ended || paused) return;
  const p = run.room.puzzles[run.i], tier = run.hintTier[run.i] || 0;
  if (tier >= 3) { A.say(run.room.id, 'hint', { text: p.hints[2] }, run.room.voices[run.room.hintVoice] || {}); return; }
  const cost = [30, 60, 120][tier];
  run.t -= cost; run.hints++; run.hintTier[run.i] = tier + 1;
  A.say(run.room.id, `hint-${run.i}-${tier}`, { text: p.hints[tier] }, run.room.voices[run.room.hintVoice] || {});
  $('objective').textContent = `Hint ${tier + 1}/3 (−${cost}s): ${p.hints[tier]}`; $('objective').hidden = false;
}
$('hint-btn').addEventListener('click', hint);
$('quit-btn').addEventListener('click', () => {
  if (!run) return;
  showModal(`<h2>Leave the room?</h2><p>Your progress is saved at the last checkpoint.</p><div class="row"><button class="primary" data-act="stay">Keep playing</button><button data-act="leave">Back to the shop</button></div>`,
    { stay: hideModal, leave: () => { hideModal(); saveCheckpoint(); run = null; A.stopVoice(); lobby(); } });
});

function rankOf(used) {
  if (run.retried) return 'C';
  if (used < 900 && run.hints === 0 && run.deaths === 0) return 'S';
  if (used < 1200) return 'A';
  return 'B';
}
function escaped() {
  run.ended = true; A.stopAmbient();
  const r = run.room, used = run.total + run.bonus - run.t, rank = rankOf(used);
  lsDel('tangan:save:' + r.id);
  const b = best(r.id);
  if (!b || used < b.used) { try { localStorage.setItem('tangan:best:' + r.id, JSON.stringify({ used, rank })); } catch {} }
  if (r.escapeLine) say(r.escapeLine);
  const text = `I escaped ${r.title} in ${fmt(used)} (rank ${rank}) using nothing but my hands. TANGAN — five webcam-controlled escape rooms. ${location.origin}${location.pathname}`;
  showModal(`<h2>${r.escape.title}</h2><p>${r.escape.text}</p>
    <div class="stat"><span>time <b>${fmt(used)}</b></span><span>hints <b>${run.hints}</b></span><span>deaths <b>${run.deaths}</b></span><span>rank <b>${rank}</b></span></div>
    <canvas id="card" width="1200" height="630"></canvas>
    <div class="row"><button class="primary" data-act="dl">Download result card</button><button data-act="copy">Copy post text</button><button data-act="shop">Back to the shop</button></div>`, {
    dl: () => $('card').toBlob(bl => { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = `tangan-${r.id}.png`; a.click(); }),
    copy: b => navigator.clipboard.writeText(text).then(() => b.textContent = 'Copied ✓').catch(() => b.textContent = 'Copy failed'),
    shop: () => { hideModal(); run = null; lobby(); },
  });
  drawCard($('card'), r, used, rank);
}
function drawCard(cv, r, used, rank) {
  const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, r.bg); g.addColorStop(1, '#000');
  c.fillStyle = g; c.fillRect(0, 0, 1200, 630);
  c.globalAlpha = .18; c.fillStyle = r.accent; c.beginPath(); c.arc(980, 300, 330, 0, 7); c.fill(); c.globalAlpha = 1;
  const img = new Image();
  img.onload = () => { c.drawImage(img, 820, 120, 330, 330); text(); };
  img.onerror = text;
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -230 260 260">${r.icon}</svg>`);
  function text() {
    c.fillStyle = r.accent; c.font = `700 34px ${r.theme?.head || 'Cinzel'}`; c.fillText('TANGAN', 70, 100);
    c.fillStyle = '#f3ece2'; c.font = `58px ${r.theme?.head || 'Cinzel'}`; c.fillText(r.title, 70, 210);
    c.font = '28px Spectral, serif'; c.globalAlpha = .7; c.fillText('Escaped with my bare hands', 70, 260); c.globalAlpha = 1;
    c.font = '120px "Share Tech Mono", monospace'; c.fillStyle = r.accent; c.fillText(fmt(used), 66, 420);
    c.font = '30px "Share Tech Mono", monospace'; c.fillStyle = '#f3ece2';
    c.fillText(`RANK ${rank}   ·   HINTS ${run?.hints ?? 0}   ·   DEATHS ${run?.deaths ?? 0}`, 70, 480);
    c.font = '24px Spectral, serif'; c.globalAlpha = .7; c.fillText('Five rooms. Two hands. No controller.', 70, 570); c.globalAlpha = 1;
  }
}

/* ---------- main loop ---------- */
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  inputFrame(now, dt);
  dwell(dt);
  if (interlude) {
    interlude.t += dt;
    if (interlude.t > interlude.min && (input.justGrasped || input.events.includes('push'))) endInterlude();
    else if (interlude.t > interlude.max) endInterlude();
  }
  if (grace > 0) grace -= dt;
  if (scene && !paused && !interlude && grace <= 0) {
    if (!scene.ctx.dead) { tickCtx(scene.ctx, dt); scene.update(dt); }
    if (run && !run.ended) {
      run.t -= dt;
      const label = run.room.clock ? run.room.clock(run) : '';
      $('clock-label').textContent = label; $('clock-time').textContent = fmt(run.t);
      $('hud-clock').classList.toggle('low', run.t < 120);
      $('hud-deaths').textContent = run.deaths ? `☠ ${run.deaths}` : '';
      if (run.t <= 0) failed();
    }
  }
  $('noHand').hidden = !(input.mode === 'hand' && !input.present);
  drawOverlay(overlay, accent);
  endFrame();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
boot();

// debug hook for testing in a browser console
window.TANGAN = { input, get run() { return run; }, skip: () => scene?.ctx?.solve?.() };
