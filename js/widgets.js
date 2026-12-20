// TANGAN — reusable puzzle mechanisms. Each reads the shared `input` and drives SVG elements.
import { input } from './input.js';
import { sfx } from './audio.js';
import { wrapMat } from './materials.js';

export const NS = 'http://www.w3.org/2000/svg';
export function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
export function svgFrag(parent, html) {
  const g = el('g', {}, parent); g.innerHTML = html; return g;
}
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const DEG = 180 / Math.PI;

/* Hover/grasp highlight helper */
function near(x, y, r) { return dist(input.x, input.y, x, y) < r; }

/* ROTATOR — grab + twist (hand) / drag in a circle (mouse). value in degrees, accumulates. */
export function rotator(ctx, o) {
  const w = { value: o.start || 0, active: false, locked: false, speed: 0, lastA: null };
  const apply = () => {
    let shown = w.value;
    if (o.steps && !w.active) shown = Math.round(w.value / (360 / o.steps)) * (360 / o.steps);
    o.el && o.el.setAttribute('transform', `rotate(${shown} ${o.cx} ${o.cy})`);
  };
  w.snapped = () => o.steps ? ((Math.round(w.value / (360 / o.steps)) % o.steps) + o.steps) % o.steps : null;
  w.angle = () => ((w.value % 360) + 360) % 360;
  w.set = v => { w.value = v; apply(); };
  if (o.mat && o.el && o.el.parentNode) wrapMat(o.el, o.mat);
  w.update = dt => {
    if (w.locked) { w.active = false; return; }
    const d = dist(input.x, input.y, o.cx, o.cy);
    const inside = d < o.r && d >= (o.r0 || 0);
    if (input.justGrasped && inside && !ctx.busy) { w.active = true; w.lastA = null; ctx.busy = w; }
    if (w.active && !input.grasp) {
      w.active = false; if (ctx.busy === w) ctx.busy = null;
      if (o.steps) { const st = 360 / o.steps; w.value = Math.round(w.value / st) * st; }
      apply(); o.onRelease && o.onRelease(w); return;
    }
    let delta = 0;
    if (w.active) {
      if (input.mode === 'hand') delta = input.twistDelta * DEG;
      else {
        const a = Math.atan2(input.y - o.cy, input.x - o.cx) * DEG;
        if (w.lastA != null) { delta = a - w.lastA; if (delta > 180) delta -= 360; if (delta < -180) delta += 360; }
        w.lastA = a;
      }
      delta *= (o.gain || 1) * (o.resist || 1);
      if (o.min != null && w.value + delta < o.min) delta = o.min - w.value;
      if (o.max != null && w.value + delta > o.max) delta = o.max - w.value;
      const before = w.value; w.value += delta;
      if (o.steps) { const st = 360 / o.steps; if (Math.floor(before / st) !== Math.floor(w.value / st)) sfx.tick(); }
      if (delta) o.onChange && o.onChange(w, delta);
      apply();
    }
    w.speed += ((dt ? delta / dt : 0) - w.speed) * 0.15;
    if (o.ring) o.ring.setAttribute('opacity', w.active ? 1 : inside ? 0.6 : 0.15);
  };
  apply();
  return ctx.add(w);
}

/* DRAGGABLE — pinch/grab an item and drop it on a target. */
export function draggable(ctx, o) {
  const w = { x: o.x, y: o.y, home: [o.x, o.y], held: false, placed: null, locked: false };
  const apply = () => o.el.setAttribute('transform', `translate(${w.x} ${w.y}) scale(${w.scale || 1})`);
  w.moveTo = (x, y) => { w.x = x; w.y = y; apply(); };
  w.update = () => {
    if (w.locked) return;
    if (input.justGrasped && !ctx.busy && near(w.x, w.y, o.r || 60)) { w.held = true; ctx.busy = w; w.placed = null; sfx.click(); o.onPick && o.onPick(w); }
    if (w.held) {
      w.x += (input.x - w.x) * 0.5; w.y += (input.y - w.y) * 0.5;
      if (o.scaleWithDepth) w.scale = Math.max(0.5, Math.min(1.6, input.depth));
      o.onMove && o.onMove(w);
      if (!input.grasp) {
        w.held = false; if (ctx.busy === w) ctx.busy = null;
        const t = (o.targets || []).find(t => dist(w.x, w.y, t.x, t.y) < (t.r || 70));
        if (t && (!o.onDrop || o.onDrop(w, t) !== false)) { w.x = t.x; w.y = t.y; w.placed = t; sfx.clank(); }
        else if (o.returnHome !== false) { [w.x, w.y] = w.home; }
        else if (o.onDrop) o.onDrop(w, null);
      }
      apply();
    }
    o.el.style.filter = w.held ? 'drop-shadow(0 0 14px rgba(255,255,255,.7))' : near(w.x, w.y, o.r || 60) ? 'drop-shadow(0 0 8px rgba(255,255,255,.4))' : '';
  };
  apply();
  return ctx.add(w);
}

/* PULLER — grab inside a zone and pull down past a distance. */
export function puller(ctx, o) {
  const w = { active: false, startY: 0, dy: 0, armed: true, locked: false, count: 0 };
  const travel = o.dist || 140;
  w.update = () => {
    if (w.locked) return;
    const inside = input.x > o.x && input.x < o.x + o.w && input.y > o.y && input.y < o.y + o.h;
    if (input.justGrasped && inside && !ctx.busy) { w.active = true; w.startY = input.y; ctx.busy = w; }
    if (w.active) {
      w.dy = Math.max(0, Math.min(travel * 1.2, input.y - w.startY));
      if (w.dy > travel && w.armed) { w.armed = false; w.count++; sfx.clank(); o.onPull && o.onPull(w); }
      if (!input.grasp) { w.active = false; w.armed = true; if (ctx.busy === w) ctx.busy = null; }
    } else w.dy *= 0.8;
    o.el && o.el.setAttribute('transform', `translate(0 ${w.dy})`);
    o.hl && (o.hl.setAttribute('opacity', w.active ? 0.38 : inside ? 0.22 : 0.05), o.hl.style.mixBlendMode = 'screen', o.hl.setAttribute('rx', 30));
  };
  return ctx.add(w);
}

/* HOVER-HOLD — keep the cursor on a spot for `time` seconds. Draws a progress ring. */
export function hoverHold(ctx, o) {
  const w = { t: 0, done: false, locked: false, enabled: true };
  const ring = el('circle', { cx: o.x, cy: o.y, r: o.r, fill: 'none', stroke: o.color || '#fff', 'stroke-width': 4,
    'stroke-dasharray': `0 ${2 * Math.PI * o.r}`, transform: `rotate(-90 ${o.x} ${o.y})`, opacity: 0.9 }, o.parent || ctx.layer);
  w.ring = ring;
  w.reset = () => { w.t = 0; w.done = false; };
  w.update = dt => {
    if (w.locked || !w.enabled) { ring.setAttribute('stroke-dasharray', `0 999`); return; }
    const ok = near(o.x, o.y, o.r) && input.present && (!o.needOpen || input.mode === 'mouse' || input.open) && (!o.still || input.speed < 260);
    w.t = ok ? w.t + dt : Math.max(0, w.t - dt * 2);
    const p = Math.min(1, w.t / (o.time || 1.2));
    ring.setAttribute('stroke-dasharray', `${p * 2 * Math.PI * o.r} ${2 * Math.PI * o.r}`);
    if (p >= 1 && !w.done) { w.done = true; o.onDone && o.onDone(w); if (o.repeat) w.t = 0; }
    if (p < 1 && w.done && o.repeat) w.done = false;
  };
  return ctx.add(w);
}

/* STRIKER — strike keys with a downward hand motion (mouse: click). */
export function striker(ctx, o) {
  const w = { cd: {}, locked: false };
  w.update = () => {
    if (w.locked) return;
    for (const k of o.keys) {
      const over = input.x > k.x && input.x < k.x + k.w && input.y > k.y - 40 && input.y < k.y + k.h;
      k.hl && k.hl.setAttribute('opacity', over ? 0.5 : 0);
      if (!over || (w.cd[k.id] || 0) > performance.now()) continue;
      const hit = input.mode === 'hand' ? input.vy > 650 : input.justGrasped;
      if (hit) { w.cd[k.id] = performance.now() + 350; o.onStrike(k.id, k); }
    }
  };
  return ctx.add(w);
}

/* PAGER — swipe through pages (mouse: fast drag, arrow keys, or edge buttons). */
export function pager(ctx, o) {
  const w = { i: 0, locked: false };
  const g = el('g', {}, o.parent || ctx.layer);
  const show = () => { g.innerHTML = o.pages[w.i]; o.onPage && o.onPage(w.i, w); };
  w.go = d => { const n = Math.max(0, Math.min(o.pages.length - 1, w.i + d)); if (n !== w.i) { w.i = n; sfx.whoosh(); show(); } };
  w.update = () => {
    if (w.locked) return;
    for (const e of input.events) { if (e === 'swipeL') w.go(1); if (e === 'swipeR') w.go(-1); }
  };
  if (o.arrows) {
    for (const [dx, d] of [[o.arrows.l, -1], [o.arrows.r, 1]]) {
      const b = el('g', { class: 'hot' }, o.parent || ctx.layer);
      b.innerHTML = `<circle cx="${dx}" cy="${o.arrows.y}" r="34" fill="rgba(0,0,0,.4)" stroke="currentColor"/><text x="${dx}" y="${o.arrows.y + 10}" text-anchor="middle" font-size="30" fill="currentColor">${d < 0 ? '‹' : '›'}</text>`;
      hoverHold(ctx, { x: dx, y: o.arrows.y, r: 34, time: 0.9, repeat: true, onDone: () => w.go(d), parent: b });
    }
  }
  show();
  return ctx.add(w);
}

/* FINGER ENTRY — hold up N fingers for 1s to enter a digit (mouse: number keys). */
export function fingerEntry(ctx, o) {
  const w = { cur: 0, t: 0, armed: true, locked: false };
  const label = el('text', { x: o.x, y: o.y, 'text-anchor': 'middle', 'font-size': 30, fill: o.color || '#fff', class: 'mono' }, ctx.layer);
  w.update = dt => {
    if (w.locked) { label.textContent = ''; return; }
    const f = input.fingers;
    if (f !== w.cur) { w.cur = f; w.t = 0; }
    if (f === 0) w.armed = true;
    w.t += dt;
    const p = Math.min(1, w.t / (o.time || 1));
    label.textContent = f ? `${'●'.repeat(f)}  ${f}  ${p < 1 ? '·'.repeat(Math.ceil((1 - p) * 5)) : '✓'}` : (input.mode === 'hand' ? 'hold up fingers' : 'press a number key');
    if (f && p >= 1 && w.armed) { w.armed = false; sfx.beep(); o.onDigit(f); }
    // allow the same digit twice in a row: dropping hand / changing count re-arms
    if (input.mode === 'mouse' && f === 0) w.armed = true;
  };
  // re-arm whenever the count changes
  const orig = w.update;
  let prev = 0;
  w.update = dt => { if (input.fingers !== prev) { if (input.fingers !== 0) w.armed = true; prev = input.fingers; } orig(dt); };
  return ctx.add(w);
}

/* TRACER — grasp and pass through nodes in order. */
export function tracer(ctx, o) {
  const w = { idx: 0, locked: false };
  const line = el('polyline', { points: '', fill: 'none', stroke: o.color || '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.9 }, ctx.layer);
  const pts = [];
  w.update = () => {
    if (w.locked) return;
    if (!input.grasp) { if (w.idx) { w.idx = 0; pts.length = 0; line.setAttribute('points', ''); o.onReset && o.onReset(); } return; }
    const n = o.nodes[o.order[w.idx]];
    if (near(n[0], n[1], o.r || 45)) {
      pts.push(n.join(',')); w.idx++; sfx.beep(); o.onNode && o.onNode(w.idx);
      if (w.idx >= o.order.length) { w.locked = true; o.onDone(); }
    }
    line.setAttribute('points', [...pts, `${input.x},${input.y}`].join(' '));
  };
  return ctx.add(w);
}

/* STILLNESS — accumulates time the hand is kept still; reports movement. */
export function stillness(ctx, o = {}) {
  const w = { stillT: 0, moving: false, threshold: o.threshold || 140 };
  w.update = dt => {
    w.moving = input.speed > w.threshold || (input.mode === 'hand' && input.grasp);
    w.stillT = w.moving ? 0 : w.stillT + dt;
  };
  return ctx.add(w);
}

/* TAPPER — short/long grasp taps (Morse). */
export function tapper(ctx, o) {
  const w = { locked: false };
  w.update = () => {
    if (w.locked) return;
    if (input.justGrasped) sfx.tap();
    if (input.justReleased) o.onTap(input.lastGraspDur < 320 ? '.' : '-');
  };
  return ctx.add(w);
}
