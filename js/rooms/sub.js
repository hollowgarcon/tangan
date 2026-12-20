// Room 2 — Depth 300. A flooding 1962 submarine, and something outside the hull.
import { el, rotator, draggable, puller, pager, stillness, tapper, fingerEntry } from '../widgets.js';
import { backdrop, txt, vignette, ART } from './common.js';

const RED = '#ff3b2f', AMB = '#ffb347', WATER = '#0e3440', STEEL = '#2b3236';
const MORSE = { S: '...', O: '---', B: '-...', L: '.-..', W: '.--', E: '.', A: '.-', R: '.-.', T: '-', I: '..', H: '....', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....' };

const hullBg = (id, lit = AMB) => ART.on ? backdrop(id) : backdrop(id, '#121619', '#050708') +
  `<g stroke="#000" stroke-width="10" opacity=".55">${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 260 - 40} 0 Q${i * 260 + 60} 450 ${i * 260 - 40} 900" fill="none"/>`).join('')}</g>
   <g fill="#3a4246">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i % 8) * 220 + 60}" cy="${Math.floor(i / 8) * 200 + 40}" r="5"/>`).join('')}</g>
   <circle cx="800" cy="40" r="26" fill="${lit}" opacity=".9"/><circle cx="800" cy="40" r="220" fill="${lit}" opacity=".07"/>`;
const water = (h, id = 'wl') => `<rect id="${id}" x="0" y="${900 - h}" width="1600" height="${h}" fill="${WATER}" opacity=".75"/>`;

export default {
  id: 'sub', title: 'Depth 300', genre: 'Survival horror', total: 1500,
  accent: AMB, bg: '#07090a', iconMat: 'brass',
  theme: { light: '#cfe2e6', glow: '#ffb347', head: "'Stardos Stencil', sans-serif", body: "'Special Elite', monospace", mono: "'Special Elite', monospace" },
  intro: 'October 1962. You wake alone in the engine room of the submarine Kestrel, three hundred metres down and sinking. The crew is gone. Something is tapping on the hull — from the outside.',
  warning: 'Properly scary: loud sudden scares. Wrong moves can kill you.',
  icon: `<g><circle cx="0" cy="-110" r="80" fill="#1d2326" stroke="#8a7a5a" stroke-width="10"/><circle cx="0" cy="-110" r="64" fill="#e9dfc4"/>${Array.from({ length: 9 }, (_, i) => { const a = (-210 + i * 30) * Math.PI / 180; return `<line x1="${Math.cos(a) * 50}" y1="${-110 + Math.sin(a) * 50}" x2="${Math.cos(a) * 58}" y2="${-110 + Math.sin(a) * 58}" stroke="#222" stroke-width="3"/>`; }).join('')}<line x1="0" y1="-110" x2="38" y2="-140" stroke="${RED}" stroke-width="5"/><circle cx="0" cy="-110" r="6" fill="#222"/><rect x="-14" y="-32" width="28" height="32" fill="#8a7a5a"/></g>`,
  voices: { hale: { label: 'Lt. Hale — surface radio', pitch: 0.9, rate: 1.0, lang: 'en-GB' } },
  hintVoice: 'hale',
  lines: {
    'DS-00': { v: 'hale', text: 'Kestrel, if you can hear me: seal the leak, get your power back, level the boat, then blow your ballast. In that order.' },
    'DS-01': { v: 'hale', text: 'Kestrel, Kestrel, this is Seahawk. Do you read? We have you at three hundred metres.' },
    'DS-02': { v: 'hale', text: 'Get that hatch sealed. Every turn buys you time.' },
    'DS-03': { v: 'hale', text: 'That tapping isn\u2019t us, Kestrel. We have nothing in the water near you.' },
    'DS-04': { v: 'hale', text: 'Whatever you heard, don\u2019t move until the sonar\u2019s quiet.' },
    'DS-05': { v: 'hale', text: 'Blow the tanks! Blow everything you\u2019ve got!' },
    'DS-06': { v: 'hale', text: 'Kestrel? Kestrel, respond\u2026' },
  },
  failLine: 'DS-06',
  ambient: { drones: [41, 61.7, 82.2], wave: 'sine', vol: 0.12, noise: 260, pulse: () => {}, pulseEvery: 9000 },
  clock: run => `DEPTH ${Math.round(300 + 100 * (1 - Math.max(0, run.t) / (run.total + run.bonus)))} m · CRUSH 400 m`,
  escape: { title: 'Surface', text: 'Sunlight pours down the conning tower. Over the radio, Hale asks how many survivors. Before you can answer, three slow knocks come from below deck.' },
  fail: { title: 'Crush depth', text: 'The gauge touches four hundred. The hull screams once — and then there is only black water and silence.' },

  puzzles: [
    /* 1 — The Watertight Door */
    {
      name: 'The Watertight Door', objective: 'Seal the hatch. Grab the wheel and turn it clockwise — four full turns.',
      hints: ['The wheel is heavy. Keep turning; the spray weakens with every turn.', 'Clockwise. Grab it, twist your wrist, release, re-grab, twist again.', 'Four full clockwise turns. With the mouse, hold and drag around the wheel in big circles.'],
      build(ctx) {
        const WX = ART.on ? 804 : 800, WY = ART.on ? 364 : 460, K = ART.on ? 0.82 : 1;
        ctx.svg(hullBg('sb1') + `
          ${ART.on ? '' : '<rect x="560" y="140" width="480" height="620" rx="200" fill="#1c2226" stroke="#3a4246" stroke-width="16"/>'}
          <g id="spray" opacity=".8">${Array.from({ length: 14 }, (_, i) => `<line x1="${WX + (i - 7) * 18}" y1="${WY - 200 * K}" x2="${WX + (i - 7) * 60}" y2="${WY + 60}" stroke="#9fd4e0" stroke-width="4" stroke-dasharray="10 18"/>`).join('')}</g>
          ${water(90)}
          ${vignette(.85)}`);
        let g;
        if (ctx.bg) g = ctx.wheel(WX, WY, 74);
        else { g = el('g', {}, ctx.layer);
        g.innerHTML = `<g><g transform="translate(${WX} ${WY}) scale(${K}) translate(-800 -460)"><circle cx="800" cy="460" r="170" fill="none" stroke="#8a2a20" stroke-width="26"/>${[0, 60, 120].map(a => `<rect x="790" y="290" width="20" height="340" fill="#6a2a20" transform="rotate(${a} 800 460)"/>`).join('')}<circle cx="800" cy="460" r="40" fill="#4a2a20"/>${[0, 90, 180, 270].map(a => `<circle cx="800" cy="290" r="16" fill="#a33a2c" transform="rotate(${a} 800 460)"/>`).join('')}</g></g>`; }
        const ring = el('circle', { cx: WX, cy: WY, r: ctx.bg ? 92 : 190 * K, fill: 'none', stroke: AMB, 'stroke-width': 6, opacity: .15 }, ctx.layer);
        const prog = el('text', { x: 800, y: 820, 'text-anchor': 'middle', 'font-size': 26, fill: AMB, class: 'mono' }, ctx.layer);
        const spray = ctx.layer.querySelector('#spray'), wl = ctx.layer.querySelector('#wl');
        let lvl = 90, groan = 0;
        const w = rotator(ctx, { cx: WX, cy: WY, r: 210 * K, r0: 0, el: g, ring, resist: 0.55, min: 0, mat: ctx.bg ? null : 'rust', onChange: (w, d) => { groan += Math.abs(d); if (groan > 70) { groan = 0; ctx.sfx.grind(); } } });
        ctx.say('DS-01'); ctx.after(6, () => ctx.say('DS-02'));
        let spr = 0;
        return { update(dt) {
          const p = Math.min(1, w.value / 1440);
          prog.textContent = `${'■'.repeat(Math.floor(p * 4))}${'□'.repeat(4 - Math.floor(p * 4))}  ${Math.floor(w.value / 360)}/4 turns`;
          spray.setAttribute('opacity', .8 * (1 - p));
          lvl += dt * 6 * (1 - p); wl.setAttribute('y', 900 - lvl); wl.setAttribute('height', lvl);
          spr += dt; if (spr > 1.2 && p < 1) { spr = 0; ctx.sfx.hiss(1.1 * (1 - p) + .1); }
          if (p >= 1 && !ctx.solvedOnce) { ctx.sfx.clank(); ctx.objective('The hatch seals. The water stops rising. Amber emergency lights flicker on.'); ctx.solve(); }
        } };
      },
    },

    /* 2 — The Fuse Panel */
    {
      name: 'The Fuse Panel', objective: 'Restore power. Read the wiring page in the manual and seat the right fuse in each slot.',
      hints: ['Swipe through the manual. Page 2 is the wiring diagram — one value is smudged.', 'Every fuse is used once and one slot stays empty. Work out the smudged value from the fuses that remain.', 'PUMP 30A, LIGHTS 5A, SONAR 10A, RADIO 15A, BLOWER 20A. GYRO stays empty.'],
      build(ctx) {
        const SLOTS = [['PUMP', 30], ['LIGHTS', 5], ['SONAR', 10], ['RADIO', 15], ['BLOWER', 20], ['GYRO', 0]];
        const FUSES = [20, 5, 30, 15, 10];
        const page = (title, body) => `<g filter="url(#m-paper)"><rect x="80" y="160" width="520" height="620" rx="3" fill="#dcc699" transform="rotate(-2 340 470)"/></g><path d="M90 700 Q200 660 330 720 T590 690 L600 780 L80 780 Z" fill="#5a4a2a" opacity=".22" transform="rotate(-2 340 470)"/><g transform="rotate(-2 340 470)"><text x="340" y="220" text-anchor="middle" font-size="28" fill="#2a2418" class="title">${title}</text>${body}</g>`;
        ctx.svg(hullBg('sb2') + water(70) + `
          <g filter="url(#m-iron)"><rect x="760" y="140" width="740" height="620" rx="10" fill="#4a5256"/></g><rect x="784" y="164" width="692" height="572" rx="6" fill="#151a1c"/>${Array.from({ length: 16 }, (_, k) => `<circle cx="${772 + (k % 8) * 102}" cy="${k < 8 ? 152 : 748}" r="5" fill="#7a8286" filter="url(#m-iron)"/>`).join('')}
          ${txt(1130, 190, 'MAIN DISTRIBUTION — AFT', { size: 22, cls: 'mono', fill: AMB })}
          <g id="sparks" opacity="0">${Array.from({ length: 30 }, () => `<line x1="${Math.random() * 1600}" y1="${840 + Math.random() * 50}" x2="${Math.random() * 1600}" y2="${840 + Math.random() * 50}" stroke="#bff" stroke-width="2"/>`).join('')}</g>
          ${vignette(.8)}`);
        pager(ctx, { arrows: { l: 130, r: 550, y: 830 }, pages: [
          page('KESTREL — ELEC. MANUAL', `${txt(340, 300, 'Section 7', { size: 22, fill: '#2a2418', cls: 'mono' })}${txt(340, 360, 'Emergency distribution', { size: 20, fill: '#2a2418' })}${txt(340, 420, 'swipe for wiring diagram →', { size: 18, fill: '#5a4a38' })}${txt(340, 700, '— water damaged —', { size: 16, fill: '#7a6a58' })}`),
          page('AFT PANEL — RATINGS', SLOTS.map(([n, a], i) => `<text x="140" y="${300 + i * 70}" font-size="24" fill="#2a2418" class="mono">${n}</text><text x="520" y="${300 + i * 70}" text-anchor="end" font-size="24" fill="#2a2418" class="mono">${n === 'RADIO' ? '' : a ? a + ' A' : 'DISCONNECTED'}</text>${n === 'RADIO' ? `<ellipse cx="470" cy="${292 + i * 70}" rx="70" ry="24" fill="#6a5a40" opacity=".8"/>` : ''}`).join('')),
          page('NOTE (pencil)', `${txt(340, 320, 'Five fuses in the spares box.', { size: 20, fill: '#2a2418' })}${txt(340, 360, 'Every one of them goes in.', { size: 20, fill: '#2a2418' })}${txt(340, 420, 'DO NOT force a fuse while', { size: 20, fill: '#7a1a10' })}${txt(340, 450, 'standing in water.', { size: 20, fill: '#7a1a10' })}`),
        ] });
        const targets = SLOTS.map(([n, a], i) => {
          const x = 860 + (i % 3) * 220, y = 300 + Math.floor(i / 3) * 200;
          ctx.svg(`<g filter="url(#m-brass)"><rect x="${x - 56}" y="${y - 56}" width="112" height="112" rx="8" fill="#6a5a3a"/></g><rect x="${x - 40}" y="${y - 48}" width="80" height="96" rx="4" fill="#0a0c0c"/><rect x="${x - 30}" y="${y - 52}" width="60" height="12" fill="#8a8478" filter="url(#m-iron)"/><rect x="${x - 30}" y="${y + 40}" width="60" height="12" fill="#8a8478" filter="url(#m-iron)"/><g filter="url(#m-paper)"><rect x="${x - 48}" y="${y + 62}" width="96" height="28" fill="#c8bea0"/></g>${txt(x, y + 82, n, { size: 17, cls: 'mono', fill: '#2a2418' })}<circle cx="${x + 70}" cy="${y - 40}" r="13" fill="#3a3630" filter="url(#m-brass)"/><circle class="lamp" data-n="${n}" cx="${x + 70}" cy="${y - 40}" r="8" fill="#333"/><circle cx="${x + 67}" cy="${y - 43}" r="3" fill="#fff" opacity=".5"/>`);
          return { x, y, r: 70, n, a, held: null };
        });
        let wrong = 0;
        FUSES.forEach((a, i) => {
          const g = el('g', {}, ctx.layer);
          g.innerHTML = `<g filter="url(#m-ivory)"><rect x="-21" y="-38" width="42" height="76" rx="8" fill="#d8cfb8"/></g><g filter="url(#m-brass)"><rect x="-25" y="-46" width="50" height="16" rx="3" fill="#a88a4a"/><rect x="-25" y="30" width="50" height="16" rx="3" fill="#a88a4a"/></g><text x="0" y="8" text-anchor="middle" font-size="19" class="mono" fill="#3a2a18">${a}A</text>`;
          draggable(ctx, { el: g, x: 830 + i * 150, y: 700, r: 55, targets, onPick: w => targets.forEach(t => { if (t.held === w) t.held = null; }), onDrop: (w, t) => {
            if (t.held) return false;
            if (t.a !== a) {
              wrong++; ctx.sfx.spark(); ctx.shake(10); ctx.flash();
              const sp = ctx.layer.querySelector('#sparks'); sp.setAttribute('opacity', 1); ctx.after(0.6, () => sp.setAttribute('opacity', 0));
              if (wrong >= 2) ctx.die('The fuse arcs. Blue fire crawls across the water and up your legs.');
              else ctx.objective('Sparks crawl across the water toward your boots. That was a warning.');
              return false;
            }
            t.held = w; w.locked = true;
            ctx.layer.querySelector(`.lamp[data-n="${t.n}"]`).setAttribute('fill', '#7dff8a');
            if (targets.filter(t => t.held).length === 5) {
              ctx.sfx.hum(); ctx.after(.4, () => ctx.sfx.ping());
              ctx.objective('Gauges jump. Pumps thump on. The sonar paints its first green sweep — and shows a shape.');
              ctx.say('DS-03'); ctx.room.puzzles[1].holdAfter = 5; ctx.solve();
            }
          } });
        });
      },
    },

    /* 3 — The Trim Valves */
    {
      name: 'The Trim Valves', objective: 'Level the boat. Set the three trim valves so every gauge reads its target.',
      hints: ['Each valve moves two gauges. FWD reads valves A+B, MID reads B+C, AFT reads A+C.', 'Targets: FWD 5, MID 4, AFT 5. Add FWD and AFT, subtract MID, and halve it to get valve A.', 'A = 3, B = 2, C = 2. Each valve click is one step.'],
      build(ctx) {
        ctx.svg(hullBg('sb3') + water(60) + `
          <g filter="url(#m-iron)"><rect x="150" y="130" width="1300" height="300" rx="10" fill="#3e464a"/></g><rect x="170" y="150" width="1260" height="260" rx="6" fill="#1a1f21" opacity=".55"/>
          ${txt(800, 760, 'PLACARD:  TRIM TARGET —  FWD 5  ·  MID 4  ·  AFT 5', { size: 24, cls: 'mono', fill: AMB })}
          ${txt(800, 800, 'FWD = A + B     MID = B + C     AFT = A + C', { size: 20, cls: 'mono', fill: '#9aa4a8' })}
          ${vignette(.8)}`);
        const TG = [5, 4, 5], names = ['FWD', 'MID', 'AFT'];
        const needles = names.map((n, i) => {
          const cx = 350 + i * 450, cy = 330;
          ctx.svg(`<circle cx="${cx}" cy="${cy}" r="122" fill="#8a6a3a" filter="url(#m-brass)"/><g filter="url(#m-paper)"><circle cx="${cx}" cy="${cy}" r="106" fill="#dcd2b4"/></g>
            ${Array.from({ length: 9 }, (_, k) => { const a = (-210 + k * 30) * Math.PI / 180; return `<text x="${cx + Math.cos(a) * 82}" y="${cy + Math.sin(a) * 82 + 7}" text-anchor="middle" font-size="18" fill="#222" class="mono">${k}</text>`; }).join('')}
            <path d="M${cx} ${cy} L${cx + Math.cos((-210 + TG[i] * 30) * Math.PI / 180) * 100} ${cy + Math.sin((-210 + TG[i] * 30) * Math.PI / 180) * 100}" stroke="#2a9a3a" stroke-width="16" opacity=".35"/>
            ${txt(cx, cy + 60, n, { size: 20, cls: 'mono', fill: '#222' })}`);
          ctx.svg(`<circle cx="${cx}" cy="${cy}" r="106" fill="url(#glass)"/>`);
          return el('line', { x1: cx, y1: cy, x2: cx, y2: cy - 90, stroke: RED, 'stroke-width': 5, style: 'transition:transform .4s' }, ctx.layer);
        });
        const valves = ['A', 'B', 'C'].map((n, i) => {
          const cx = 400 + i * 400, cy = 590;
          const g = el('g', {}, ctx.layer);
          g.innerHTML = `<circle cx="${cx}" cy="${cy}" r="90" fill="none" stroke="#2c5468" stroke-width="20"/>${[0, 72, 144, 216, 288].map(a => `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 88}" stroke="#2c5468" stroke-width="13" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="24" fill="#3a3a36"/><circle cx="${cx}" cy="${cy - 90}" r="13" fill="#b89040"/>`;
          ctx.svg(`${txt(cx, cy + 130, 'VALVE ' + n, { size: 20, cls: 'mono' })}`);
          const ring = el('circle', { cx, cy, r: 105, fill: 'none', stroke: AMB, 'stroke-width': 5, opacity: .15 }, ctx.layer);
          return rotator(ctx, { cx, cy, r: 115, steps: 8, el: g, ring, min: 0, max: 7 * 45, start: 0, gain: 1.1, onRelease: check, mat: 'iron' });
        });
        const vals = () => valves.map(v => Math.max(0, Math.min(7, v.snapped())));
        function show() {
          const [a, b, c] = vals(), g = [a + b, b + c, a + c];
          needles.forEach((n, i) => { const cx = 350 + i * 450; n.setAttribute('transform', `rotate(${-120 + Math.min(8, g[i]) * 30} ${cx} 330)`); });
          return g;
        }
        function check() {
          const g = show();
          ctx.sfx.grind();
          if (g.every((v, i) => v === TG[i])) {
            ctx.sfx.rumble(); ctx.addTime(120);
            ctx.objective('A long metal groan. The deck levels and the descent slows. (+2:00)'); ctx.solve();
          }
        }
        show();
        return { update() { show(); } };
      },
    },

    /* 4 — The Morse Reply */
    {
      name: 'The Morse Reply', objective: 'The radio is dead, but the tapping is Morse. Tap S-O-S on the hull: a quick grab is a dot, a longer grab is a dash.',
      hints: ['S is three dots, O is three dashes. A dot is a quick close-and-open of your hand; a dash is a held one.', 'After the reply comes, decode the three digits with the card and log them by holding up that many fingers.', 'The reply is the ballast blow order: 2, then 3, then 1.'],
      build(ctx) {
        ctx.svg(hullBg('sb4', RED) + `
          <g filter="url(#m-paper)"><rect x="120" y="150" width="520" height="620" rx="3" fill="#dcc699"/></g>
          ${txt(380, 200, 'MORSE CARD', { size: 26, cls: 'mono', fill: '#2a2418' })}
          ${Object.entries(MORSE).map(([k, v], i) => `<text x="${170 + Math.floor(i / 8) * 240}" y="${250 + (i % 8) * 60}" font-size="24" class="mono" fill="#2a2418">${k}  ${v.replace(/\./g, '•').replace(/-/g, '—')}</text>`).join('')}
          <g filter="url(#m-iron)"><rect x="748" y="138" width="744" height="284" rx="10" fill="#3e464a"/></g><rect x="770" y="160" width="700" height="240" rx="6" fill="#061008"/><rect x="770" y="160" width="700" height="240" rx="6" fill="url(#glass)"/>
          ${txt(1120, 200, 'YOUR TAPS', { size: 20, cls: 'mono', fill: '#9aa4a8' })}
          <g filter="url(#m-iron)"><rect x="748" y="438" width="744" height="344" rx="10" fill="#3e464a"/></g><rect x="770" y="460" width="700" height="300" rx="6" fill="#061008"/><rect x="770" y="460" width="700" height="300" rx="6" fill="url(#glass)"/>
          ${txt(1120, 500, 'REPLY THROUGH THE HULL', { size: 20, cls: 'mono', fill: '#9aa4a8' })}
          ${vignette(.85)}`);
        const mine = el('text', { x: 1120, y: 300, 'text-anchor': 'middle', 'font-size': 52, fill: AMB, class: 'mono' }, ctx.layer);
        const reply = el('text', { x: 1120, y: 600, 'text-anchor': 'middle', 'font-size': 40, fill: '#7dff8a', class: 'mono' }, ctx.layer);
        const reply2 = el('text', { x: 1120, y: 680, 'text-anchor': 'middle', 'font-size': 26, fill: RED, class: 'mono' }, ctx.layer);
        const want = '...---...';
        let seq = '', phase = 'tap', lastTap = 0, logged = [];
        const show = s => s.replace(/\./g, '•').replace(/-/g, '—');
        const tp = tapper(ctx, { onTap: s => {
          if (phase !== 'tap') return;
          seq += s; lastTap = performance.now(); mine.textContent = show(seq);
          if (!want.startsWith(seq)) { ctx.sfx.wrong(); ctx.after(.6, () => { seq = ''; mine.textContent = ''; }); }
          else if (seq === want) { phase = 'listen'; tp.locked = true; playReply(); }
        } });
        function playReply() {
          const msg = ['2', '3', '1']; let t = 1.5;
          msg.forEach((d, i) => {
            const code = MORSE[d];
            [...code].forEach(ch => { ctx.after(t, () => { ctx.sfx.tap(); reply.textContent += ch === '.' ? '•' : '—'; }); t += ch === '.' ? 0.3 : 0.6; });
            ctx.after(t, () => { reply.textContent += i < 2 ? '   ' : ''; }); t += 0.7;
          });
          ctx.after(t + 1, () => {
            ctx.objective('Decode the three digits. Log each one by holding up that many fingers.');
            phase = 'log';
            fingerEntry(ctx, { x: 1120, y: 395, color: AMB, onDigit: n => {
              logged.push(n); ctx.sfx.beep();
              mine.textContent = 'LOG: ' + logged.join(' - ');
              if (logged.length === 3) {
                if (logged.join('') === '231') {
                  ctx.state.order = [2, 3, 1];
                  ctx.after(1.2, () => {
                    reply2.textContent = 'W E   A R E   S T I L L   H E R E';
                    ctx.sfx.tap(); ctx.after(.3, ctx.sfx.tap); ctx.after(.6, ctx.sfx.tap); ctx.flash(true);
                    ctx.objective('The last message came from inside the boat. From the bow.');
                  });
                  ctx.room.puzzles[3].holdAfter = 5; ctx.solve();
                } else { ctx.sfx.wrong(); logged = []; mine.textContent = 'LOG: — wrong, try again'; }
              }
            } });
          });
        }
        return { update() { if (phase === 'tap' && seq && performance.now() - lastTap > 3500) { seq = ''; mine.textContent = ''; } } };
      },
    },

    /* 5 — The Pass */
    {
      name: 'The Pass', objective: 'Something is coming past the porthole. Do not move.',
      hints: ['The sonar ping gets faster as it comes closer.', 'Keep your open hand completely still, in view of the camera, until the sonar goes quiet.', 'Freeze for the whole pass — about twelve seconds. Even small movements count.'],
      build(ctx) {
        ctx.svg(hullBg('sb5', RED) + water(40) + `
          <defs><clipPath id="port"><circle cx="${ART.on ? 801 : 800}" cy="${ART.on ? 422 : 400}" r="${ART.on ? 215 : 200}"/></clipPath></defs>
          ${ART.on ? '' : '<circle cx="800" cy="400" r="200" fill="#020405" stroke="#5a5a4a" stroke-width="30"/>'}
          <g clip-path="url(#port)"><g id="shape" opacity="0"><path d="M-160 0 Q-60 -90 80 -40 Q160 -10 200 40 Q60 60 -40 50 Q-120 40 -160 0 Z" fill="#0b1416"/><circle cx="110" cy="-6" r="8" fill="#c9f2ff" opacity=".5"/></g></g>
          <g id="slap" opacity="0"><path d="M760 330 l10 -70 l14 0 l-2 70 l16 -80 l14 2 l-6 80 l18 -66 l14 4 l-12 76 l20 -40 l12 8 l-30 80 q-20 40 -60 30 q-40 -10 -30 -50 z" fill="#c9d6d0" opacity=".85"/></g>
          <g filter="url(#m-iron)"><rect x="1168" y="548" width="324" height="244" rx="10" fill="#3e464a"/></g><rect x="1180" y="560" width="300" height="220" rx="6" fill="#041008"/><circle cx="1330" cy="670" r="100" fill="none" stroke="#7dff8a" stroke-opacity=".18"/><circle cx="1330" cy="670" r="60" fill="none" stroke="#7dff8a" stroke-opacity=".18"/><rect x="1180" y="560" width="300" height="220" rx="6" fill="url(#glass)"/>
          <circle id="blip" cx="1330" cy="670" r="8" fill="#7dff8a" filter="url(#m-glow)"/>
          ${txt(1330, 810, 'SONAR', { size: 18, cls: 'mono', fill: '#7dff8a' })}
          ${vignette(.9)}`);
        const shape = ctx.layer.querySelector('#shape'), blip = ctx.layer.querySelector('#blip');
        const still = stillness(ctx, { threshold: 120 });
        let t = -3, ping = 0, done = false;
        ctx.say('DS-04');
        return { update(dt) {
          t += dt; ping += dt;
          const near = Math.max(0, 1 - Math.abs(t - 6) / 6);
          if (ping > 1.6 - near * 1.2) { ping = 0; ctx.sfx.ping(); }
          blip.setAttribute('cx', 1330 + Math.cos(t) * (90 - near * 80)); blip.setAttribute('cy', 670 + Math.sin(t) * (60 - near * 55));
          if (t > 0 && t < 12) { shape.setAttribute('opacity', 1); shape.setAttribute('transform', `translate(${450 + t * 60} ${400 + Math.sin(t * 2) * 30})`); }
          else shape.setAttribute('opacity', 0);
          if (t > 0 && t < 12) {
            if (still.moving || (ctx.input.mode === 'hand' && !ctx.input.present)) ctx.die('It hears you. The porthole cracks, then bursts, and the sea comes in all at once.');
            if (Math.random() < dt * 0.8) ctx.sfx.heartbeat();
          }
          if (t >= 12.6 && !done) {
            done = true; ctx.sfx.scare(); ctx.flash(); ctx.shake(16);
            ctx.layer.querySelector('#slap').setAttribute('opacity', 1);
            ctx.objective('A hand slaps the glass from the outside as it goes. Then nothing.');
            ctx.room.puzzles[4].holdAfter = 4; ctx.solve();
          }
        } };
      },
    },

    /* 6 — The Emergency Blow */
    {
      name: 'The Emergency Blow', objective: 'Pull the three ballast levers in the captain\u2019s order, then wrench the main blow valve open.',
      hints: ['The order came through the hull in Morse.', 'Lever order 2, 3, 1. Then grab the big valve and turn it — two hands work fastest.', 'Pull lever 2, lever 3, lever 1, then turn the main valve clockwise two full turns.'],
      holdAfter: 3,
      build(ctx) {
        const order = ctx.state.order || [2, 3, 1];
        const LX = ART.on ? [579, 667, 760] : [270, 490, 710], LY = ART.on ? 330 : 220, VX = ART.on ? 1142 : 1180, VY = ART.on ? 486 : 560, VK = ART.on ? 1.25 : 1;
        ctx.svg(backdrop('sb6', '#050606', '#000') + `
          <circle id="torch" cx="800" cy="450" r="520" fill="url(#tg)"/>
          <defs><radialGradient id="tg"><stop offset="0" stop-color="#3a3a30" stop-opacity=".9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
          ${[1, 2, 3].map((n, i) => `${ART.on ? '' : `<rect x="${LX[i] - 20}" y="${LY + 30}" width="40" height="300" rx="14" fill="#111"/>`}<rect class="lz" x="${LX[i] - 45}" y="${LY - 20}" width="90" height="380" fill="${AMB}" opacity="0"/><g class="lv"><g filter="url(#m-rust)"><rect x="${LX[i] - 6}" y="${LY + 20}" width="12" height="70" fill="#4a4440"/><rect x="${LX[i] - 26}" y="${LY - 6}" width="52" height="34" rx="16" fill="#7a1a12"/></g></g>${txt(LX[i], ART.on ? 700 : 620, String(n), { size: 26, cls: 'mono', fill: AMB })}`).join('')}
          ${txt(VX, ART.on ? 740 : 820, 'MAIN BLOW', { size: 22, cls: 'mono', fill: AMB })}
          <g id="hatchS" opacity="0">${txt(800, 120, '', {})}<rect x="0" y="0" width="1600" height="900" fill="#000" opacity=".4"/></g>`);
        const lzs = [...ctx.layer.querySelectorAll('.lz')], lvs = [...ctx.layer.querySelectorAll('.lv')];
        let pulled = [], fails = 0, valveOn = false;
        lzs.forEach((z, i) => puller(ctx, { x: LX[i] - 45, y: LY - 20, w: 90, h: 400, dist: 150, el: lvs[i], hl: z, onPull: () => {
          if (valveOn) return;
          pulled.push(i + 1); ctx.sfx.hiss(0.6);
          if (pulled[pulled.length - 1] !== order[pulled.length - 1]) {
            fails++; pulled = []; ctx.sfx.wrong(); ctx.shake(12);
            if (fails >= 2) ctx.die('The air vents uselessly into the sea. The Kestrel sinks past four hundred metres.');
            else ctx.objective('Air vents uselessly — wrong order! The tanks reset. One more chance.');
          } else if (pulled.length === 3) { valveOn = true; valve.locked = false; ctx.say('DS-05'); ctx.objective('Tanks primed. Turn the main blow valve — two full turns, fast!'); }
        } }));
        let g;
        if (ctx.bg) g = ctx.wheel(VX, VY, 212);
        else { g = el('g', {}, ctx.layer);
        g.innerHTML = `<g transform="translate(${VX} ${VY}) scale(${VK}) translate(-1180 -560)"><circle cx="1180" cy="560" r="150" fill="none" stroke="#7a1a14" stroke-width="30"/>${[0, 45, 90, 135].map(a => `<rect x="1170" y="410" width="20" height="300" fill="#5a1410" transform="rotate(${a} 1180 560)"/>`).join('')}<circle cx="1180" cy="560" r="36" fill="#3a1410"/></g>`; ctx.mat(g, 'rust'); }
        const ring = el('circle', { cx: VX, cy: VY, r: ctx.bg ? 222 : 165 * VK, fill: 'none', stroke: AMB, 'stroke-width': 6, opacity: .15 }, ctx.layer);
        const valve = rotator(ctx, { cx: VX, cy: VY, r: 190 * VK, el: g, ring, resist: 0.8, min: 0 });
        valve.locked = true;
        const torch = ctx.layer.querySelector('#torch');
        return { update() {
          torch.setAttribute('cx', ctx.input.x); torch.setAttribute('cy', ctx.input.y);
          if (valveOn && valve.value >= 720 && !ctx.solvedOnce) {
            ctx.sfx.rumble(); ctx.shake(14);
            ctx.objective('Air roars through the tanks. The needle swings back. You are rising —');
            ctx.after(2, () => { ctx.sfx.scare(); ctx.flash(true); ctx.objective('— and behind you, the bow hatch swings open.'); });
            ctx.solve();
          }
        } };
      },
    },
  ],
};
