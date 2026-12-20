// Room 4 — Halcyon Station. A station AI that might be lying. (It isn't.)
import { el, rotator, draggable, puller, pager, fingerEntry, hoverHold, tracer } from '../widgets.js';
import { backdrop, txt, vignette, rotMask, pipePath, flood, ART } from './common.js';

const CY = '#4ff0ff', CORAL = '#ff6b5e', DEEP = '#05070d';
const space = id => ART.on ? backdrop(id) + `<rect width="1600" height="900" fill="${DEEP}" opacity=".25"/>` : backdrop(id, '#0a1020', DEEP) +
  `<g fill="#fff">${Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 197) % 1600}" cy="${(i * 113) % 900}" r="${(i % 3) * .6 + .4}" opacity="${.3 + (i % 5) / 8}"/>`).join('')}</g>
   <g stroke="${CY}" stroke-opacity=".12" fill="none">${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="900"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1600" y2="${i * 100}"/>`).join('')}</g>`;
// Holograms are light, not objects: additive, glowing, scan-lined, corner-bracketed, with a projector emitter below.
const holo = (x, y, w, h, title) => `<g style="mix-blend-mode:screen">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${CY}" fill-opacity=".05"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#scan)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${CY}" stroke-opacity=".28" stroke-width="1"/>
  <g filter="url(#m-holo)" stroke="${CY}" stroke-width="3" fill="none">
    <path d="M${x} ${y + 26} V${y} H${x + 26} M${x + w - 26} ${y} H${x + w} V${y + 26} M${x + w} ${y + h - 26} V${y + h} H${x + w - 26} M${x + 26} ${y + h} H${x} V${y + h - 26}"/></g>
  <path d="M${x + w / 2 - 60} ${y + h + 40} L${x} ${y + h} L${x + w} ${y + h} L${x + w / 2 + 60} ${y + h + 40} Z" fill="${CY}" opacity=".05"/>
  <rect x="${x + w / 2 - 60}" y="${y + h + 36}" width="120" height="6" rx="3" fill="${CY}" filter="url(#m-holo)" opacity=".8"/>
  ${title ? `<g filter="url(#m-holo)">${txt(x + 16, y + 30, title, { size: 18, anchor: 'start', cls: 'mono', fill: CY })}</g>` : ''}
  <animate attributeName="opacity" values="1;.92;1;1;.85;1" dur="3.7s" repeatCount="indefinite"/></g>`;

export default {
  id: 'halcyon', title: 'Halcyon Station', genre: 'Sci-fi thriller', total: 1500,
  accent: CY, bg: DEEP, iconMat: 'iron',
  theme: { light: '#d8f4ff', glow: '#4ff0ff', head: "'Orbitron', sans-serif", body: "'Rajdhani', sans-serif", mono: "'Share Tech Mono', monospace" },
  intro: 'Year 2189, orbiting Europa. You are Tech-3 Ada Rook, and you wake in a sealed maintenance bay. The station AI, MERIDIAN, says it locked the doors to keep you alive. Commander Vos, on the comm, says MERIDIAN has gone rogue. One of them is lying.',
  warning: 'One wrong choice can kill you.',
  icon: `<g><rect x="-80" y="-170" width="160" height="110" rx="10" fill="#0a1a24" stroke="${CY}" stroke-width="5"/><path d="M-50 -60 L50 -60 L40 -20 L-40 -20 Z" fill="#12303c"/><circle cx="0" cy="-115" r="30" fill="none" stroke="${CORAL}" stroke-width="6"/><circle cx="0" cy="-115" r="10" fill="${CORAL}"/><path d="M-60 -150 L-30 -140" stroke="${CY}" stroke-width="3"/></g>`,
  voices: { meridian: { label: 'MERIDIAN', pitch: 0.7, rate: 0.92, lang: 'en-US' }, vos: { label: 'Cmdr. Vos — comm', pitch: 0.85, rate: 1.08, lang: 'en-US' } },
  hintVoice: 'meridian',
  lines: {
    'HS-00': { v: 'meridian', text: 'Ada. You are the last one. Stay where you are. Whatever is outside that door wants to come in.' },
    'HS-01': { v: 'meridian', text: 'You\u2019re awake. Good. Please don\u2019t open any doors. I\u2019m keeping you alive.' },
    'HS-02': { v: 'vos', text: 'Rook? Rook, thank God. MERIDIAN\u2019s gone rogue. Open Airlock 2, the shuttle\u2019s here.' },
    'HS-03': { v: 'meridian', text: 'Check his telemetry, Ada. Then decide who\u2019s lying.' },
    'HS-04': { v: 'vos', text: 'Why won\u2019t you open the door, Ada? I\u2019m right here. I\u2019m right here. I\u2019m right here.' },
    'HS-05': { v: 'meridian', text: 'I could not save them. I am glad I saved you.' },
    'HS-06': { v: 'meridian', text: 'Oxygen at four percent. I am sorry, Ada.' },
  },
  failLine: 'HS-06', escapeLine: 'HS-05',
  ambient: { drones: [65.4, 98, 130.8, 196], wave: 'sine', vol: 0.05, noise: 900 },
  clock: run => `LIFE SUPPORT ${Math.max(0, Math.round(100 * run.t / (run.total + run.bonus)))}%`,
  escape: { title: 'Pod away', text: 'Halcyon shrinks in the viewport. MERIDIAN\u2019s last message scrolls across the console: \u201cI could not save them. I am glad I saved you.\u201d Behind you, the station\u2019s lights go dark one deck at a time.' },
  fail: { title: 'Life support failure', text: 'The air thins. MERIDIAN counts down your oxygen in a level, gentle voice until there is nothing left to count.' },

  puzzles: [
    /* 1 — The Biometric Door */
    {
      name: 'The Biometric Door', objective: 'Get out of the maintenance bay. Try the palm scanner.',
      hints: ['Your access is revoked, but maintenance doors have a manual override.', 'The bunk tag shows the override as groups of dots. Hold up that many fingers for each group.', 'The override is 3, 1, 4, 2.'],
      build(ctx) {
        const PX = ART.on ? 820 : 670, PY = ART.on ? 383 : 460, DX = ART.on ? 1355 : 1110;
        ctx.svg(space('hb1') + `
          ${ART.on ? '' : `<rect x="900" y="150" width="420" height="600" rx="20" fill="#0b1420" stroke="#2a3a4a" stroke-width="10"/>
          <path d="M1110 150 L1110 750" stroke="#2a3a4a" stroke-width="6"/>`}
          <g filter="url(#m-iron)"><rect x="${PX - 110}" y="${PY - 130}" width="220" height="260" rx="22" fill="#3a444c"/></g><rect x="${PX - 90}" y="${PY - 110}" width="180" height="220" rx="14" fill="#06121a"/><rect x="${PX - 90}" y="${PY - 110}" width="180" height="220" rx="14" fill="url(#glass)"/>
          ${holo(PX - 130, PY - 160, 260, 300, 'PALM ID')}
          <path transform="translate(${PX - 670} ${PY - 460})" d="M630 520 l0 -110 q0 -14 14 -14 q14 0 14 14 l0 90 l0 -120 q0 -14 14 -14 q14 0 14 14 l0 120 l0 -110 q0 -14 14 -14 q14 0 14 14 l0 120 l0 -90 q0 -14 14 -14 q14 0 14 14 l0 120 q0 60 -60 60 q-50 0 -70 -60 z" fill="none" stroke="${CY}" stroke-width="3" opacity=".6"/>
          <g transform="translate(200 600) rotate(-8)"><g filter="url(#m-iron)"><rect x="-120" y="-60" width="240" height="140" rx="18" fill="#9aa4aa"/></g><circle cx="-100" cy="-40" r="7" fill="#0a0f14"/>${txt(0, -24, 'ROOK, A. — TECH-3', { size: 18, cls: 'mono', fill: '#222' })}${txt(0, 6, 'MAINT. OVERRIDE', { size: 14, cls: 'mono', fill: '#555' })}
            ${[3, 1, 4, 2].map((n, i) => Array.from({ length: n }, (_, k) => `<circle cx="${-84 + i * 56 + (k % 2) * 14}" cy="${34 + Math.floor(k / 2) * 14}" r="5" fill="#222"/>`).join('')).join('')}</g>
          ${txt(200, 720, 'bunk tag', { size: 16, op: .5 })}
          ${vignette(.7)}`);
        const status = el('text', { x: PX, y: PY + 190, 'text-anchor': 'middle', 'font-size': 22, fill: CY, class: 'mono' }, ctx.layer);
        const code = el('text', { x: DX, y: 470, 'text-anchor': 'middle', 'font-size': 40, fill: CY, class: 'mono' }, ctx.layer);
        status.textContent = 'PLACE OPEN PALM';
        let entry = [];
        hoverHold(ctx, { x: PX, y: PY, r: 120, time: 1.5, needOpen: true, color: CY, onDone: () => {
          ctx.sfx.wrong(); status.textContent = 'ACCESS REVOKED'; status.setAttribute('fill', CORAL);
          ctx.say('HS-01');
          ctx.objective('Access revoked. Find the manual override and enter it with your fingers.');
          code.textContent = '_ _ _ _';
          fingerEntry(ctx, { x: DX, y: 540, color: CY, onDigit: n => {
            entry.push(n); code.textContent = entry.join(' ') + ' _'.repeat(4 - entry.length);
            if (entry.length === 4) {
              if (entry.join('') === '3142') { ctx.sfx.hiss(1); ctx.objective('The door irises open with a hiss.'); ctx.after(1, () => ctx.say('HS-02')); ctx.room.puzzles[0].holdAfter = 6; ctx.solve(); }
              else { ctx.sfx.wrong(); entry = []; code.textContent = '_ _ _ _'; }
            }
          } });
        } });
      },
    },

    /* 2 — Power Reroute */
    {
      name: 'Power Reroute', objective: 'Route reactor power to the Observatory and Quarters. Never through the overloaded red node.',
      hints: ['Grab a tile and twist to rotate it (mouse: hold and drag around it).', 'Power enters on the left. Both exits on the right must light, and the red tile must stay dark.', 'Straight across the second row, split up at the third column toward the Observatory, and down the third column to the bottom row for Quarters.'],
      build(ctx) {
        const S = 140, OX = 520, OY = 170;
        const base = [[6, 5, 6, 10], [10, 10, 13, 9], [3, 10, 5, 12], [10, 14, 3, 10]];
        const RED = [2, 1];
        let rots;
        const grid = rs => base.map((row, r) => row.map((m, c) => rotMask(m, rs[r][c])));
        const ok = rs => { const f = flood(grid(rs), 1, 0, 8); const ex = f.exits; return ex.some(([r, c, b]) => r === 0 && c === 3 && b === 2) && ex.some(([r, c, b]) => r === 3 && c === 3 && b === 2) && !f.seen.has(RED.join(',')); };
        do { rots = base.map(r => r.map(() => Math.floor(Math.random() * 4))); } while (ok(rots));
        ctx.svg(space('hb2') + holo(OX - 30, OY - 60, 4 * S + 60, 4 * S + 90, 'POWER GRID — DECK 3') + `
          ${txt(OX - 120, OY + 1.5 * S + 8, 'REACTOR', { size: 18, cls: 'mono', fill: '#ffd36b' })}<rect x="${OX - 60}" y="${OY + 1.5 * S - 12}" width="60" height="24" fill="#ffd36b"/>
          ${txt(OX + 4 * S + 150, OY + 0.5 * S + 8, 'OBSERVATORY', { size: 18, cls: 'mono', fill: CY })}<rect id="oA" x="${OX + 4 * S}" y="${OY + 0.5 * S - 12}" width="50" height="24" fill="#123"/>
          ${txt(OX + 4 * S + 130, OY + 3.5 * S + 8, 'QUARTERS', { size: 18, cls: 'mono', fill: CY })}<rect id="oB" x="${OX + 4 * S}" y="${OY + 3.5 * S - 12}" width="50" height="24" fill="#123"/>
          ${vignette(.7)}`);
        const tiles = [];
        base.forEach((row, r) => row.forEach((m, c) => {
          const x = OX + c * S, y = OY + r * S, red = r === RED[0] && c === RED[1];
          el('rect', { x: x + 5, y: y + 5, width: S - 10, height: S - 10, rx: 8, fill: red ? '#2a0a0a' : '#0a1620', stroke: red ? CORAL : '#1d3a4a', 'stroke-width': 3 }, ctx.layer);
          const g = el('g', {}, ctx.layer);
          g.innerHTML = `<g transform="translate(${x} ${y})">${pipePath(m, S, '#1d3a4a', 26)}<g class="on" opacity="0">${pipePath(m, S, red ? CORAL : CY, 12)}</g>${red ? `<circle cx="${S / 2}" cy="${S / 2}" r="16" fill="${CORAL}"/>` : ''}</g>`;
          const ring = el('rect', { x: x + 5, y: y + 5, width: S - 10, height: S - 10, rx: 8, fill: 'none', stroke: CY, 'stroke-width': 3, opacity: .15 }, ctx.layer);
          tiles.push({ r, c, g, w: rotator(ctx, { cx: x + S / 2, cy: y + S / 2, r: S / 2 - 6, steps: 4, start: rots[r][c] * 90, el: g, ring, gain: 1.4, onRelease: check }) });
        }));
        const cur = () => { const rs = base.map(r => r.map(() => 0)); tiles.forEach(t => rs[t.r][t.c] = ((t.w.snapped() % 4) + 4) % 4); return rs; };
        let overloads = 0;
        function check() {
          const rs = cur(), f = flood(grid(rs), 1, 0, 8);
          tiles.forEach(t => t.g.querySelector('.on').setAttribute('opacity', f.seen.has(t.r + ',' + t.c) ? 1 : 0));
          const a = f.exits.some(([r, c, b]) => r === 0 && c === 3 && b === 2), b = f.exits.some(([r, c, bb]) => r === 3 && c === 3 && bb === 2);
          ctx.layer.querySelector('#oA').setAttribute('fill', a ? CY : '#123'); ctx.layer.querySelector('#oB').setAttribute('fill', b ? CY : '#123');
          if (f.seen.has(RED.join(','))) { overloads++; ctx.sfx.spark(); ctx.flash(true); ctx.objective('OVERLOAD — the red node surges and the grid trips. Route around it.'); return; }
          if (ok(rs)) { ctx.sfx.hum(); ctx.after(.3, () => ctx.sfx.ping()); ctx.objective('Power floods the station map. Distant doors open with a hiss.'); ctx.solve(); }
        }
        check();
      },
    },

    /* 3 — The Star Map */
    {
      name: 'The Star Map', objective: 'Rotate the star sphere until the docking beacon lies on the bearing printed in the shuttle manifest.',
      hints: ['The manifest gives a bearing in degrees. The beacon is the coral star.', 'Grab the sphere and twist. When the beacon sits on the bearing line, hold still.', 'Bearing 135°: down and to the right of centre.'],
      build(ctx) {
        const CX = 760, CYY = 470, R = 300;
        ctx.svg(space('hb3') + `
          <circle cx="${CX}" cy="${CYY}" r="${R + 30}" fill="none" stroke="${CY}" stroke-opacity=".35" stroke-width="2"/>
          ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; return `${txt(CX + Math.cos(a) * (R + 60), CYY + Math.sin(a) * (R + 60) + 6, i * 30 + '°', { size: 16, cls: 'mono', fill: CY, op: .7 })}`; }).join('')}
          <line x1="${CX}" y1="${CYY}" x2="${CX + Math.cos(45 * Math.PI / 180) * (R + 30)}" y2="${CYY + Math.sin(45 * Math.PI / 180) * (R + 30)}" stroke="${CY}" stroke-dasharray="10 8" stroke-width="3"/>
          ${holo(1180, 200, 340, 300, 'SHUTTLE MANIFEST')}
          ${txt(1200, 270, 'VESSEL  ICV-ARDENT', { size: 18, cls: 'mono', anchor: 'start' })}${txt(1200, 310, 'DOCKING BEARING  135°', { size: 18, cls: 'mono', anchor: 'start', fill: '#ffd36b' })}${txt(1200, 350, 'ETA  — REDACTED —', { size: 18, cls: 'mono', anchor: 'start' })}
          <text id="eta" x="1200" y="430" font-size="22" fill="${CORAL}" class="mono"></text>
          ${vignette(.7)}`);
        const stars = Array.from({ length: 40 }, (_, i) => [Math.cos(i * 2.4) * (40 + (i * 37) % 250), Math.sin(i * 2.4) * (40 + (i * 37) % 250)]);
        const g = el('g', {}, ctx.layer);
        g.innerHTML = `<circle cx="${CX}" cy="${CYY}" r="${R}" fill="${CY}" fill-opacity=".04"/>
          <polyline points="${stars.slice(0, 6).map(([x, y]) => `${CX + x},${CYY + y}`).join(' ')}" fill="none" stroke="${CY}" stroke-opacity=".4"/>
          <polyline points="${stars.slice(10, 15).map(([x, y]) => `${CX + x},${CYY + y}`).join(' ')}" fill="none" stroke="${CY}" stroke-opacity=".4"/>
          ${stars.map(([x, y], i) => `<circle cx="${CX + x}" cy="${CYY + y}" r="${2 + (i % 3)}" fill="#cfefff"/>`).join('')}
          <circle cx="${CX + 230}" cy="${CYY}" r="12" fill="${CORAL}"/><circle cx="${CX + 230}" cy="${CYY}" r="24" fill="none" stroke="${CORAL}"/>
          <circle cx="${CX - 120}" cy="${CYY - 90}" r="26" fill="#d9a066"/><circle cx="${CX - 70}" cy="${CYY - 120}" r="7" fill="#e8d86a"/>`;
        const ring = el('circle', { cx: CX, cy: CYY, r: R, fill: 'none', stroke: CY, 'stroke-width': 4, opacity: .15 }, ctx.layer);
        let start; do { start = Math.random() * 360; } while (Math.abs(((start - 45 + 540) % 360) - 180) < 40);
        const w = rotator(ctx, { cx: CX, cy: CYY, r: R, el: g, ring, start, gain: 1 });
        let hold = 0;
        return { update(dt) {
          for (const e of ctx.input.events) if (e === 'swipeL' || e === 'swipeR') w.set(w.value + (e === 'swipeR' ? 40 : -40));
          // beacon starts at bearing 90° (east) => bearing = 90 + rotation
          const bearing = ((90 + w.value) % 360 + 360) % 360;
          const off = Math.abs(((bearing - 135 + 540) % 360) - 180);
          if (off < 6 && !w.active) hold += dt; else hold = 0;
          ring.setAttribute('stroke', off < 6 ? '#7dff8a' : CY);
          if (hold > 1 && !ctx.solvedOnce) {
            ctx.layer.querySelector('#eta').textContent = 'TRUE ETA  +04:00:00';
            ctx.sfx.beep(); ctx.objective('The real shuttle is four hours out. So what is docked at Airlock 2?');
            ctx.room.puzzles[2].holdAfter = 4; ctx.solve();
          }
        } };
      },
    },

    /* 4 — The Crew Logs */
    {
      name: 'The Crew Logs', objective: 'Swipe through the crew logs. Find proof of who is lying.',
      hints: ['One log has an airlock camera still. Grab over it to zoom in.', 'Look at Vos\u2019s visor in the photo, and his heart rate in the telemetry log.', 'Zoom on the photo (hold a grab over it), and open the telemetry page. Both clues are needed.'],
      build(ctx) {
        ctx.svg(space('hb4') + holo(300, 120, 1000, 640, 'CREW LOGS — 4 ENTRIES'));
        const P = [
          `${txt(800, 260, 'LOG 1 — DR. OKAFOR', { size: 26, cls: 'mono', fill: CY })}<foreignObject x="380" y="300" width="840" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#cfefff;font:20px 'Share Tech Mono';line-height:1.5">Ice core 14 is warm. It should not be warm. Commander Vos insisted on handling it himself, without a sealed glovebox.</div></foreignObject>`,
          `${txt(800, 260, 'LOG 2 — AIRLOCK 2 CAMERA', { size: 26, cls: 'mono', fill: CY })}<rect id="photo" x="580" y="300" width="440" height="330" fill="#0b141c" stroke="${CY}"/><path d="M800 360 q-70 0 -70 80 q0 90 70 120 q70 -30 70 -120 q0 -80 -70 -80 z" fill="#2a3a44"/><path d="M745 410 q55 -30 110 0 l0 50 q-55 24 -110 0 z" fill="#4a7a8a"/><path id="crack" d="M790 410 l14 20 l-10 14 l18 18" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>${txt(800, 660, 'grab over the photo to zoom', { size: 16, op: .6 })}`,
          `${txt(800, 260, 'LOG 3 — TELEMETRY: VOS, H.', { size: 26, cls: 'mono', fill: CY })}${txt(800, 360, 'SUIT PRESSURE   0.0 kPa', { size: 28, cls: 'mono', fill: CORAL })}${txt(800, 420, 'HEART RATE      0 bpm', { size: 28, cls: 'mono', fill: CORAL })}${txt(800, 480, 'VOICE PRINT     MATCH 61%', { size: 28, cls: 'mono', fill: '#ffd36b' })}${txt(800, 560, 'last updated: 31 hours ago', { size: 18, cls: 'mono', op: .6 })}`,
          `${txt(800, 260, 'LOG 4 — MERIDIAN', { size: 26, cls: 'mono', fill: CY })}<foreignObject x="380" y="300" width="840" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#cfefff;font:20px 'Share Tech Mono';line-height:1.5">Contamination event, Deck 2. Crew losses: 11. Survivors: 1 (Rook, A.). Sealing all doors. I will not open Airlock 2. Whatever is speaking on the commander\u2019s channel is not the commander.</div></foreignObject>`,
        ];
        let sawTel = false, sawZoom = false, zoomT = 0, page = 0;
        const lens = el('g', { opacity: 0 }, ctx.layer);
        lens.innerHTML = `<circle cx="0" cy="0" r="120" fill="#0b141c" stroke="${CY}" stroke-width="4"/><path d="M-60 -30 l40 50 l-30 30 l46 42" stroke="#fff" stroke-width="4" fill="none"/><path d="M-100 -60 q100 -60 200 0" stroke="#4a7a8a" stroke-width="40" fill="none" opacity=".6"/>${txt(0, 100, 'VISOR CRACKED', { size: 16, cls: 'mono', fill: CORAL })}`;
        pager(ctx, { arrows: { l: 360, r: 1240, y: 720 }, pages: P, onPage: i => { page = i; if (i === 2) sawTel = true; } });
        const pr = el('text', { x: 800, y: 820, 'text-anchor': 'middle', 'font-size': 20, fill: CY, class: 'mono' }, ctx.layer);
        return { update(dt) {
          const inPhoto = page === 1 && ctx.input.x > 580 && ctx.input.x < 1020 && ctx.input.y > 300 && ctx.input.y < 630;
          if (inPhoto && ctx.input.grasp) { lens.setAttribute('opacity', 1); lens.setAttribute('transform', `translate(${ctx.input.x} ${ctx.input.y - 40})`); zoomT += dt; if (zoomT > 1.2) sawZoom = true; }
          else { lens.setAttribute('opacity', 0); zoomT = 0; }
          pr.textContent = `EVIDENCE  [${sawZoom ? 'x' : ' '}] camera   [${sawTel ? 'x' : ' '}] telemetry`;
          if (sawZoom && sawTel && !ctx.solvedOnce) { ctx.say('HS-03'); ctx.objective('Vos\u2019s visor is cracked and his heart stopped 31 hours ago.'); ctx.room.puzzles[3].holdAfter = 5; ctx.solve(); }
        } };
      },
    },

    /* 5 — The Glyph Lock */
    {
      name: 'The Glyph Lock', objective: 'MERIDIAN offers you its trust glyph. Keep your hand closed and trace it through the nodes in order.',
      hints: ['Grab and keep your hand closed the whole time. Opening it resets the trace.', 'Follow the numbered nodes: 1 to 6.', 'Trace slowly; each node chimes when you pass through it.'],
      build(ctx) {
        const N = [[800, 220], [1020, 360], [960, 620], [640, 620], [580, 360], [800, 470]];
        const ORDER = [0, 2, 4, 1, 3, 5];
        ctx.svg(space('hb5') + `<circle cx="800" cy="440" r="300" fill="none" stroke="${CY}" stroke-opacity=".2" stroke-width="2"/>
          <polyline points="${ORDER.map(i => N[i].join(',')).join(' ')}" fill="none" stroke="${CY}" stroke-opacity=".15" stroke-width="10"/>
          ${N.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="26" fill="#0a1620" stroke="${CY}" stroke-width="3"/>${txt(x, y + 8, String(ORDER.indexOf(i) + 1), { size: 22, cls: 'mono', fill: CY })}`).join('')}
          <circle id="eye" cx="800" cy="440" r="60" fill="${CORAL}" opacity=".25"/>`);
        const eye = ctx.layer.querySelector('#eye');
        tracer(ctx, { nodes: N, order: ORDER, color: CY, r: 50, onNode: () => {}, onDone: () => {
          eye.setAttribute('fill', CY); eye.setAttribute('opacity', .6); ctx.sfx.ping();
          ctx.objective('The core opens. MERIDIAN\u2019s eye turns from coral to calm cyan.');
          ctx.solve();
        } });
      },
    },

    /* 6 — The Choice */
    {
      name: 'The Choice', objective: 'Vos is pounding on Airlock 2. Open it for him — or launch the pod: push, twist, pull.',
      hints: ['Everything you found says Vos is dead.', 'The pod launch is three gestures: push the button, twist the key, pull the release.', 'Do not touch Airlock 2. Push the pod button (double-click with a mouse), twist the arming key, pull the launch lever.'],
      holdAfter: 3,
      build(ctx) {
        ctx.svg(space('hb6') + `
          <rect x="120" y="150" width="440" height="620" rx="20" fill="none" stroke="${CORAL}" stroke-width="3" filter="url(#m-holo)" stroke-dasharray="30 12"/>
          ${txt(340, 200, 'AIRLOCK 2', { size: 26, cls: 'mono', fill: CORAL })}
          ${ART.on ? '' : '<circle cx="340" cy="380" r="110" fill="#0a0505" stroke="#3a1a1a" stroke-width="10"/>'}
          <g id="face" opacity=".0" transform="translate(${ART.on ? -18 : 0} ${ART.on ? -107 : 0})"><ellipse cx="340" cy="380" rx="60" ry="76" fill="#2a3a44"/><path d="M300 360 q40 -24 80 0" stroke="#000" stroke-width="10"/></g>
          <rect class="az" x="290" y="540" width="100" height="220" fill="${CORAL}" opacity="0"/><g filter="url(#m-iron)"><rect x="312" y="548" width="56" height="204" rx="14" fill="#3a3a40"/></g><rect x="326" y="562" width="28" height="176" rx="8" fill="#050506"/><g id="alever"><g filter="url(#m-iron)"><rect x="305" y="540" width="70" height="56" rx="12" fill="#a8302a"/></g><path d="M312 548 l56 40 M312 588 l56 -40" stroke="#ffd04a" stroke-width="6" opacity=".7"/></g>${txt(340, 800, 'OPEN', { size: 18, cls: 'mono', fill: CORAL })}
          ${holo(760, 150, 720, 620, 'ESCAPE POD 1 — LAUNCH SEQUENCE')}
          <circle cx="900" cy="420" r="84" fill="#2a343c" filter="url(#m-iron)"/><circle id="btn" cx="900" cy="420" r="62" fill="#0e3a48" stroke="${CY}" stroke-width="4"/><circle cx="900" cy="420" r="62" fill="url(#glass)"/>${txt(900, 530, '1  PUSH', { size: 20, cls: 'mono', fill: CY })}
          ${txt(1120, 530, '2  TWIST', { size: 20, cls: 'mono', fill: CY })}
          <rect class="pz" x="1290" y="300" width="120" height="260" fill="${CY}" opacity="0"/><g filter="url(#m-iron)"><rect x="1322" y="318" width="56" height="224" rx="14" fill="#3a444c"/></g><rect x="1336" y="330" width="28" height="200" rx="8" fill="#050a0e"/><g id="plever"><g filter="url(#m-iron)"><rect x="1315" y="310" width="70" height="56" rx="12" fill="#5a6a74"/></g><rect x="1322" y="332" width="56" height="6" rx="3" fill="${CY}" filter="url(#m-holo)"/></g>${txt(1350, 600, '3  PULL', { size: 20, cls: 'mono', fill: CY })}
          <text id="seq" x="1120" y="700" text-anchor="middle" font-size="22" fill="${CY}" class="mono">ARMED: ─ ─ ─</text>`);
        const g = el('g', {}, ctx.layer); g.innerHTML = `<circle cx="1120" cy="420" r="62" fill="#4a5660"/><circle cx="1120" cy="420" r="46" fill="#2a343c"/><rect x="1108" y="366" width="24" height="108" rx="10" fill="#7a8a94"/><rect x="1116" y="372" width="8" height="22" rx="4" fill="${CY}"/>`;
        const ring = el('circle', { cx: 1120, cy: 420, r: 75, fill: 'none', stroke: CY, 'stroke-width': 4, opacity: .15 }, ctx.layer);
        let step = 0;
        const seq = ctx.layer.querySelector('#seq');
        const showSeq = () => seq.textContent = 'ARMED: ' + ['PUSH', 'TWIST', 'PULL'].map((s, i) => i < step ? s : '─').join(' ');
        const key = rotator(ctx, { cx: 1120, cy: 420, r: 80, el: g, ring, min: 0, max: 90, mat: 'iron', onChange: w => { if (step === 1 && w.value >= 88) { step = 2; ctx.sfx.beep(); showSeq(); } } });
        puller(ctx, { x: 1290, y: 300, w: 120, h: 280, dist: 130, el: ctx.layer.querySelector('#plever'), hl: ctx.layer.querySelector('.pz'), onPull: () => {
          if (step !== 2) { ctx.sfx.wrong(); return; }
          step = 3; showSeq(); ctx.sfx.rumble(); ctx.shake(14); key.locked = true;
          ctx.objective('Clamps release. The pod falls away from Halcyon.'); ctx.solve();
        } });
        puller(ctx, { x: 290, y: 540, w: 100, h: 230, dist: 120, el: ctx.layer.querySelector('#alever'), hl: ctx.layer.querySelector('.az'), onPull: () => {
          ctx.layer.querySelector('#face').setAttribute('opacity', 1); ctx.sfx.scare(); ctx.flash();
          ctx.after(.8, () => ctx.die('Airlock 2 cycles open. The air leaves first. Then the thing that was Commander Vos steps inside, smiling with too many teeth.'));
        } });
        let pound = 0, spoke = false;
        return { update(dt) {
          if (step === 0 && ctx.input.events.includes('push') && Math.hypot(ctx.input.x - 900, ctx.input.y - 420) < 160) { step = 1; ctx.sfx.beep(); showSeq(); ctx.layer.querySelector('#btn').setAttribute('fill', CY); }
          pound += dt; if (pound > 1.6 && !ctx.solvedOnce) { pound = 0; ctx.sfx.thud(); }
          if (!spoke) { spoke = true; ctx.say('HS-04'); }
        } };
      },
    },
  ],
};
