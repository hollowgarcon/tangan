// Room 3 — Omah Dalang. A Javanese shadow-puppet master's house; the Punakawan guide you. No deaths.
import { el, rotator, draggable, striker, pager, fingerEntry, hoverHold } from '../widgets.js';
import { backdrop, txt, vignette, shuffle, ART } from './common.js';

const GOLD = '#f2b84b', INDIGO = '#0e0b1f', SOGAN = '#6b4226', KELIR = '#f6e6c4';

// Simple wayang silhouettes, drawn around (0,0) at their feet.
// Shadows are cast by carved buffalo-hide puppets: soft-edged, warm-black, pierced with tiny holes.
const TATAH = `<defs><pattern id="tatah" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#1b1209"/><circle cx="4" cy="4" r="1.1" fill="#f6e6c4" opacity=".35"/><circle cx="11" cy="10" r=".8" fill="#f6e6c4" opacity=".28"/><path d="M0 7 Q3.5 5 7 7 T14 7" stroke="#f6e6c4" stroke-width=".6" fill="none" opacity=".18"/></pattern>
  <linearGradient id="kulit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8322a"/><stop offset=".5" stop-color="#7a1e18"/><stop offset="1" stop-color="#3a1a0e"/></linearGradient>
  <linearGradient id="prada" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset=".5" stop-color="#c8902a"/><stop offset="1" stop-color="#7a5418"/></linearGradient></defs>`;
const PUPPET_RAW = {
  semar: `<path d="M-46 0 L-40 -60 Q-70 -110 -30 -150 Q-10 -175 20 -160 Q50 -150 44 -110 Q60 -60 46 0 Z M-8 -176 Q0 -200 12 -178 Z" fill="#1b1209"/><circle cx="18" cy="-140" r="4" fill="${KELIR}"/><line x1="0" y1="0" x2="0" y2="70" stroke="#1b1209" stroke-width="5"/>`,
  petruk: `<path d="M-20 0 L-16 -120 Q-24 -200 -6 -250 Q4 -272 18 -256 L70 -246 L22 -236 Q30 -180 20 -120 L22 0 Z" fill="#1b1209"/><circle cx="8" cy="-246" r="4" fill="${KELIR}"/><line x1="0" y1="0" x2="0" y2="70" stroke="#1b1209" stroke-width="5"/>`,
  bagong: `<path d="M-56 0 Q-80 -70 -50 -110 Q-20 -140 20 -130 Q66 -116 60 -60 Q58 -20 50 0 Z" fill="#1b1209"/><circle cx="20" cy="-100" r="14" fill="${KELIR}"/><circle cx="22" cy="-100" r="6" fill="#1b1209"/><line x1="0" y1="0" x2="0" y2="70" stroke="#1b1209" stroke-width="5"/>`,
  gareng: `<path d="M-30 0 L-26 -100 Q-40 -150 -10 -176 Q20 -190 34 -160 L48 -150 L30 -144 Q36 -110 24 -100 L28 0 Z" fill="#1b1209"/><circle cx="14" cy="-156" r="4" fill="${KELIR}"/>`,
};
// The kayon is held in front of the screen: painted hide, gold leaf (prada), horn rod.
const PUPPET = Object.fromEntries(Object.entries(PUPPET_RAW).map(([k, v]) => [k, `<g filter="url(#m-shadow)">${v.replace(/fill="#1b1209"/g, 'fill="url(#tatah)"')}</g>`]));
const GUNUNGAN = `<g filter="url(#m-ivory)"><path d="M0 -300 Q60 -230 90 -150 Q120 -60 100 0 L-100 0 Q-120 -60 -90 -150 Q-60 -230 0 -300 Z" fill="url(#kulit)" stroke="url(#prada)" stroke-width="9"/>
  <path d="M0 -262 Q48 -196 62 -130 Q80 -70 66 -18 L-66 -18 Q-80 -70 -62 -130 Q-48 -196 0 -262 Z" fill="none" stroke="url(#prada)" stroke-width="3"/>
  <path d="M0 -270 Q30 -200 0 -140 Q-30 -200 0 -270 Z" fill="#2a5a3a"/><path d="M0 -250 Q14 -200 0 -160 Q-14 -200 0 -250 Z" fill="url(#prada)"/>
  ${[-1, 1].map(s => `<path d="M0 -150 Q${s * 50} -170 ${s * 70} -120 Q${s * 40} -130 0 -110 Z" fill="#2a5a3a"/><path d="M0 -110 Q${s * 60} -120 ${s * 80} -70 Q${s * 40} -86 0 -76 Z" fill="url(#prada)" opacity=".9"/>`).join('')}
  <path d="M-60 -60 Q0 -130 60 -60 Z" fill="#1a3a5a"/><rect x="-40" y="-60" width="80" height="60" fill="#5a2a18" stroke="url(#prada)" stroke-width="4"/><path d="M-14 -60 L-14 0 M14 -60 L14 0" stroke="url(#prada)" stroke-width="3"/></g>
  <line x1="0" y1="0" x2="0" y2="96" stroke="#3a2a1a" stroke-width="9" stroke-linecap="round" filter="url(#m-bone)"/>`;

const pendopo = (id, extra = '') => backdrop(id, '#1a1230', INDIGO) + TATAH + `
  ${ART.on ? '' : '<rect x="0" y="720" width="1600" height="180" fill="#1a0f08"/>'}
  <g filter="url(#m-cloth)"><rect x="140" y="90" width="1320" height="600" fill="${KELIR}" opacity="${ART.on ? .7 : .95}"/></g>
  <radialGradient id="blencong" cx="50%" cy="8%" r="75%"><stop offset="0" stop-color="#fff4d0" stop-opacity=".55"/><stop offset=".45" stop-color="#ffd890" stop-opacity=".12"/><stop offset="1" stop-color="#3a1a08" stop-opacity=".5"/></radialGradient>
  <rect x="140" y="90" width="1320" height="600" fill="url(#blencong)"/>
  <rect x="140" y="90" width="1320" height="600" fill="url(#lampglow)"/>
  <defs><radialGradient id="lampglow" cx="50%" cy="20%" r="70%"><stop offset="0" stop-color="#fff6d8" stop-opacity=".0"/><stop offset="1" stop-color="#6b4226" stop-opacity=".55"/></radialGradient></defs>
  <g filter="url(#m-wood)"><rect x="120" y="66" width="1360" height="26" fill="#5a3418"/><rect x="120" y="688" width="1360" height="26" fill="#5a3418"/></g>
  <g filter="url(#m-wood)"><rect x="100" y="700" width="1400" height="54" rx="27" fill="#4a5a26"/></g><rect x="100" y="700" width="1400" height="54" rx="27" fill="#000" opacity=".25"/>${txt(800, 735, '', {})}
  <g transform="translate(800 40)"><g filter="url(#m-brass)"><path d="M-30 0 L30 0 L18 26 L-18 26 Z" fill="#a07a3a"/></g><ellipse cx="0" cy="-6" rx="10" ry="16" fill="#ffd27a" filter="url(#m-glow)"><animate attributeName="ry" values="16;19;14;16" dur="1.4s" repeatCount="indefinite"/></ellipse></g>
  ${extra}`;

export default {
  id: 'dalang', title: 'Omah Dalang', genre: 'Javanese myth · no deaths', total: 1500,
  accent: GOLD, bg: INDIGO, iconMat: 'drop',
  theme: { light: '#e8c08a', glow: '#ffc15a', head: "'Amarante', serif", body: "'Cormorant Garamond', serif", mono: "'Cormorant Garamond', serif" },
  intro: 'Ki Sastro Wiguno, an old dalang of Surakarta, vanished halfway through an all-night wayang. The guests have fled. The lamp still burns, the screen still glows — and the four Punakawan puppets have started talking. The house will not let you leave until the story is finished before dawn.',
  warning: 'Characters speak Javanese and Indonesian, with English subtitles.',
  icon: `${TATAH}<g transform="translate(0 -10) scale(.62)">${GUNUNGAN}</g>`,
  voices: {
    semar: { label: 'Semar', pitch: 0.55, rate: 0.82, lang: 'id-ID' },
    gareng: { label: 'Gareng', pitch: 1.2, rate: 0.95, lang: 'id-ID' },
    petruk: { label: 'Petruk', pitch: 1.3, rate: 1.15, lang: 'id-ID' },
    bagong: { label: 'Bagong', pitch: 1.6, rate: 1.05, lang: 'id-ID' },
    sastro: { label: 'Ki Sastro', pitch: 0.8, rate: 0.85, lang: 'id-ID' },
  },
  hintVoice: 'semar',
  lines: {
    'OD-00': { v: 'semar', text: 'Lakone kudu rampung sadurunge subuh, Le. Gamelan, wayang, sesaji, kabeh kudu bali.', sub: 'The story must be finished before dawn, child. The gamelan, the puppets, the offerings: all of it must come back.' },
    'OD-01': { v: 'semar', text: 'Lha, ana tamu. Mrene, Le, mrene. Lakone durung rampung.', sub: 'Ah, a guest. Come here, child. The story isn\u2019t finished.' },
    'OD-02': { v: 'bagong', text: 'Waduh! Gendhinge ilang! Aku lali nadane!', sub: 'Oh no! The song is gone! I forgot the notes!' },
    'OD-03': { v: 'petruk', text: 'Delengen bayanganku. Ngganteng ta? Saiki gawe sing padha.', sub: 'Look at my shadow. Handsome, right? Now make one the same.' },
    'OD-04': { v: 'gareng', text: 'S-s-sing ati-ati, Mas. Cape kuwi gampang rusak.', sub: 'C-c-careful. The stamps break easily.' },
    'OD-05': { v: 'semar', text: 'Sumangga, kula aturi ngrampungaken lampahan punika.', sub: 'Please, I ask you to complete this story.' },
    'OD-06': { v: 'sastro', text: 'Matur nuwun sanget. Panjenengan sampun ngluwari kula.', sub: 'Thank you so much. You have set me free.' },
    'OD-07': { v: 'semar', text: 'Ora apa-apa, Le. Bengi isih bakal teka maneh.', sub: 'It\u2019s alright, child. Night will come again.' },
    'OD-08': { v: 'semar', text: 'Kembang telon dhisik, banjur kemenyan. Pisang raja, jajan pasar, kopi pait pungkasan.', sub: 'First the three flowers, then the incense. Plantains, market sweets, and bitter coffee last.' },
    'OD-09': { v: 'bagong', text: 'Salah, salah! Baleni maneh!', sub: 'Wrong, wrong! Again!' },
  },
  failLine: 'OD-07', escapeLine: 'OD-06',
  ambient: { drones: [146.8, 220, 293.7], wave: 'triangle', vol: 0.04, noise: 300, pulse: () => {}, pulseEvery: 12000 },
  clock: run => { const h = 23 + (1 - Math.max(0, run.t) / (run.total + run.bonus)) * 5.6; const hh = Math.floor(h) % 24, mm = Math.floor((h % 1) * 60); return `NIGHT ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} · SUBUH 04:36`; },
  escape: { title: 'Tancep kayon', text: 'Ki Sastro steps out of the screen as a man and bows. The Punakawan wave from the kelir as the call to dawn prayer drifts over the rooftops, and the sky turns gold.' },
  fail: { title: 'Subuh', text: 'The call to dawn prayer rises. The blencong gutters out and the story stays unfinished. Semar, softly: \u201cOra apa-apa, Le. Bengi isih bakal teka maneh.\u201d It\u2019s alright, child. Night will come again.' },

  puzzles: [
    /* 1 — Opening the Kayon */
    {
      name: 'Opening the Kayon', objective: 'Lift the gunungan and sweep it through the three glowing marks, left to right, then plant it on the right.',
      hints: ['Grab the gunungan by its stick, low on the screen.', 'Pass it through each mark in order — left, top, right — without letting go.', 'Grab it, sweep through the three marks, then release it over the planting spot on the far right.'],
      build(ctx) {
        ctx.svg(pendopo('db1'));
        const marks = [[400, 380], [800, 240], [1200, 380]];
        const mk = marks.map(([x, y]) => el('circle', { cx: x, cy: y, r: 40, fill: 'none', stroke: GOLD, 'stroke-width': 4, 'stroke-dasharray': '8 8' }, ctx.layer));
        ctx.svg(`<rect x="1330" y="640" width="80" height="60" fill="${GOLD}" opacity=".25" rx="8"/>${txt(1370, 630, 'plant here', { size: 16, fill: '#3a2410' })}`);
        const g = el('g', {}, ctx.layer); g.innerHTML = GUNUNGAN;
        let idx = 0;
        const reset = () => { idx = 0; mk.forEach(m => m.setAttribute('fill', 'none')); };
        draggable(ctx, { el: g, x: 800, y: 690, r: 110, targets: [{ x: 1370, y: 690, r: 90 }],
          onPick: reset,
          onMove: w => { const m = marks[idx]; if (m && Math.hypot(w.x - m[0], w.y - 150 - m[1]) < 70) { mk[idx].setAttribute('fill', GOLD); idx++; ctx.sfx.saron([294, 330, 392][idx - 1]); } },
          onDrop: () => {
            if (idx < 3) { ctx.sfx.wrong(); ctx.objective('Not yet — the kayon must pass through all three marks first.'); return false; }
            ctx.sfx.gong();
            ctx.svg(`<g opacity=".9">${['semar', 'gareng', 'petruk', 'bagong'].map((p, i) => `<g transform="translate(${360 + i * 230} 640) scale(.9)">${PUPPET[p]}</g>`).join('')}</g>`);
            ctx.objective('The kelir comes alive. Four shadows step onto the screen.');
            ctx.say('OD-01'); ctx.room.puzzles[0].holdAfter = 5; ctx.solve();
          } });
      },
    },

    /* 2 — Bagong Lost the Tune */
    {
      name: 'Bagong Lost the Tune', objective: 'Put Ki Sastro\u2019s script pages in order, then strike the gendhing on the saron.',
      hints: ['Each page is marked with gong circles. They tell you the order.', 'One gong first, then two, then three. Read the numbers in that order.', 'Strike: 3 5 6, 6 5 3, 2 1 2. Bring your hand down sharply onto each key.'],
      build(ctx) {
        const page = (g, notes) => `<rect x="160" y="130" width="440" height="440" rx="6" fill="#efe0bc"/>${Array.from({ length: g }, (_, i) => `<circle cx="${210 + i * 44}" cy="180" r="14" fill="none" stroke="#3a2410" stroke-width="4"/>`).join('')}
          <text x="380" y="360" text-anchor="middle" font-size="64" fill="#3a2410" class="mono">${notes}</text>${txt(380, 520, 'Ki Sastro\u2019s gendhing script', { size: 18, fill: '#6b4a2a' })}`;
        ctx.svg(ART.on ? backdrop('db2') : pendopo('db2'));
        pager(ctx, { arrows: { l: 200, r: 560, y: 610 }, pages: [page(2, '6 5 3'), page(3, '2 1 2'), page(1, '3 5 6')] });
        const F = { 1: 262, 2: 300, 3: 344, 5: 396, 6: 452 };
        const keys = [1, 2, 3, 5, 6].map((n, i) => {
          const x = 700 + i * 140, y = 470;
          ctx.svg(`<g filter="url(#m-brass)"><rect x="${x}" y="${y}" width="120" height="170" rx="16" fill="#9a7230"/></g><circle cx="${x + 60}" cy="${y + 16}" r="6" fill="#2a1a0a"/><circle cx="${x + 60}" cy="${y + 154}" r="6" fill="#2a1a0a"/><text x="${x + 60}" y="${y + 108}" text-anchor="middle" font-size="46" fill="#3a2410" class="title" filter="url(#m-engrave)">${n}</text>`);
          const hl = el('rect', { x, y, width: 120, height: 170, rx: 14, fill: '#fff', opacity: 0 }, ctx.layer);
          return { id: n, x, y, w: 120, h: 170, hl };
        });
        ctx.svg(`<g filter="url(#m-wood)"><rect x="664" y="626" width="752" height="64" rx="10" fill="#6a2a14"/></g><path d="M700 658 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="url(#prada)" stroke-width="3" opacity=".8"/>${TATAH}`);
        const want = [3, 5, 6, 6, 5, 3, 2, 1, 2];
        const dots = el('text', { x: 1050, y: 420, 'text-anchor': 'middle', 'font-size': 40, fill: '#3a2410', class: 'mono' }, ctx.layer);
        let pos = 0;
        striker(ctx, { keys, onStrike: id => {
          ctx.sfx.saron(F[id]);
          const k = keys.find(k => k.id === id); k.hl.setAttribute('opacity', .8); ctx.after(.15, () => k.hl.setAttribute('opacity', 0));
          if (id === want[pos]) { pos++; if (pos === want.length) { ctx.sfx.gong(); ctx.objective('The gamelan plays itself again. A hidden drawer slides open.'); ctx.solve(); } }
          else { pos = 0; ctx.say('OD-09'); }
          dots.textContent = '●'.repeat(pos) + '○'.repeat(want.length - pos);
        } });
        dots.textContent = '○'.repeat(want.length);
        ctx.say('OD-02');
      },
    },

    /* 3 — Petruk's Scene */
    {
      name: 'Petruk\u2019s Scene', objective: 'Place each puppet over its faint outline at the right size. Closer to the camera makes the shadow bigger.',
      hints: ['The outlines differ in shape and in size. Tall nose is Petruk, round eyes is Bagong, the tuft is Semar.', 'Hold a puppet and move your hand toward or away from the camera to resize its shadow (mouse: scroll wheel). Release over its outline.', 'Petruk is large (move closer), Bagong is small (move back), Semar is normal size.'],
      build(ctx) {
        const T = [{ id: 'semar', x: 460, y: 640, s: 1.0 }, { id: 'petruk', x: 800, y: 640, s: 1.35 }, { id: 'bagong', x: 1140, y: 640, s: 0.7 }];
        ctx.svg(pendopo('db3', T.map(t => `<g transform="translate(${t.x} ${t.y}) scale(${t.s})" opacity=".25">${PUPPET_RAW[t.id].replace(/fill="#1b1209"/g, 'fill="none" stroke="#1b1209" stroke-width="3" stroke-dasharray="6 6"')}</g>`).join('')));
        const meter = el('text', { x: 800, y: 140, 'text-anchor': 'middle', 'font-size': 22, fill: '#3a2410', class: 'mono' }, ctx.layer);
        let placed = 0;
        const order = shuffle(T);
        order.forEach((t, i) => {
          const g = el('g', {}, ctx.layer); g.innerHTML = PUPPET[t.id];
          draggable(ctx, { el: g, x: 300 + i * 500, y: 860, r: 90, scaleWithDepth: true, targets: T.map(o => ({ ...o, r: 110 })),
            onMove: w => { meter.textContent = `shadow size ${Math.round((w.scale || 1) * 100)}%`; },
            onDrop: (w, tg) => {
              meter.textContent = '';
              if (tg.id !== t.id) { ctx.sfx.wrong(); ctx.objective('That is not this puppet\u2019s shadow.'); return false; }
              if (Math.abs((w.scale || 1) - tg.s) > 0.16) { ctx.sfx.wrong(); ctx.objective((w.scale || 1) < tg.s ? 'Too small — bring your hand closer to the camera.' : 'Too big — move your hand back from the camera.'); return false; }
              w.scale = tg.s; w.locked = true; placed++;
              if (placed === 3) { ctx.sfx.gong(); ctx.objective('The shadows lock in and act out a scene: Ki Sastro hiding copper stamps in the batik room.'); ctx.room.puzzles[2].holdAfter = 4; ctx.solve(); }
            } });
        });
        ctx.say('OD-03');
      },
    },

    /* 4 — The Batik Cap */
    {
      name: 'The Batik Cap', objective: 'Turn the three copper stamps until the parang pattern runs unbroken across the cloth.',
      hints: ['Parang is a diagonal pattern. All three stamps must slope the same way.', 'The first stamp is fixed. Match the other two to it.', 'Turn each stamp so its stripes run from bottom-left to top-right, like the first.'],
      build(ctx) {
        ctx.svg(backdrop('db4', '#2a1a10', '#120a06') + `
          ${TATAH}<g filter="url(#m-paper)"><path d="M140 566 Q800 548 1460 570 L1460 820 Q800 834 140 816 Z" fill="#e8e0cc"/></g>${Array.from({ length: 9 }, (_, i) => `<path d="M${200 + i * 150} 560 q10 130 -4 262" stroke="#000" stroke-opacity=".06" stroke-width="18" fill="none"/>`).join('')}
          <g id="cloth" opacity="0" filter="url(#m-cloth)" style="mix-blend-mode:multiply"><clipPath id="clc"><path d="M140 566 Q800 548 1460 570 L1460 820 Q800 834 140 816 Z"/></clipPath><g clip-path="url(#clc)">${Array.from({ length: 24 }, (_, i) => `<path d="M${100 + i * 60} 830 L${240 + i * 60} 550" stroke="${SOGAN}" stroke-width="22"/><path d="M${126 + i * 60} 830 L${266 + i * 60} 550" stroke="#3a1a0a" stroke-width="4" stroke-dasharray="6 10"/>`).join('')}</g></g>
          <g id="aks" opacity="0"><rect x="560" y="610" width="480" height="160" rx="16" fill="#f2e6cc" stroke="${SOGAN}" stroke-width="4"/><text x="800" y="725" text-anchor="middle" font-size="84" fill="#3a2410" class="jav">ꦱꦼꦩꦂ</text></g>
          ${txt(800, 860, 'mori cloth', { size: 16, op: .5 })}`);
        // a batik cap: a copper stamping block — thin copper strips soldered edge-on, set in a wooden handle frame
        const stripe = `<defs><clipPath id="capclip"><rect x="-100" y="-100" width="200" height="200" rx="6"/></clipPath></defs><rect x="-112" y="-112" width="224" height="224" rx="10" fill="#4a2a14"/><rect x="-100" y="-100" width="200" height="200" rx="6" fill="#2a1408"/><g clip-path="url(#capclip)">${[-140, -80, -20, 40, 100].map(o => `<path d="M${o - 90} 90 L${o + 30} -90" stroke="#c87a3a" stroke-width="9" stroke-linecap="round"/><path d="M${o - 74} 90 L${o + 46} -90" stroke="#c87a3a" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}</g>`;
        const st = [0, 1, 2].map(i => {
          const cx = 400 + i * 400, cy = 300;
          const g = el('g', {}, ctx.layer); g.innerHTML = `<g transform="translate(${cx} ${cy})">${stripe}</g>`;
          const ring = el('rect', { x: cx - 120, y: cy - 120, width: 240, height: 240, rx: 20, fill: 'none', stroke: GOLD, 'stroke-width': 5, opacity: .15 }, ctx.layer);
          const start = i === 0 ? 0 : [1, 3][Math.floor(Math.random() * 2)];
          const r = rotator(ctx, { cx, cy, r: 130, steps: 4, start: start * 90, el: g, ring, gain: 1.3, onRelease: check, mat: 'copper' });
          if (i === 0) r.locked = true;
          return r;
        });
        ctx.say('OD-04');
        function check() {
          if (st.every(s => ((s.snapped() % 2) + 2) % 2 === 0)) {
            ctx.sfx.whoosh();
            ctx.layer.querySelector('#cloth').setAttribute('opacity', 1);
            ctx.after(1.2, () => { ctx.layer.querySelector('#aks').setAttribute('opacity', 1); ctx.sfx.gong(); ctx.objective('Aksara glow on the cloth: ꦱꦼꦩꦂ — \u201cSemar\u201d. He has something to sing to you.'); });
            ctx.room.puzzles[3].holdAfter = 5; ctx.solve();
          }
        }
      },
    },

    /* 5 — The Sesajen */
    {
      name: 'The Sesajen', objective: 'Listen to Semar\u2019s tembang. Lay the offerings on the tray in the order he sings, then light the kemenyan.',
      hints: ['Hold your hand over Semar to hear the song again.', 'Flowers first, coffee last.', 'Kembang telon, kemenyan, pisang raja, jajan pasar, kopi pait. Then hold your hand still over the brazier.'],
      build(ctx) {
        const ITEMS = [
          ['kembang', 'kembang telon', `<circle cx="-18" cy="0" r="16" fill="#e8455a"/><circle cx="0" cy="-14" r="16" fill="#fff"/><circle cx="18" cy="0" r="16" fill="#f2d14b"/>`],
          ['kemenyan', 'kemenyan', `<path d="M-20 10 L-12 -16 L12 -16 L20 10 Z" fill="#8a6a4a"/><circle cx="0" cy="-20" r="10" fill="#c8a878"/>`],
          ['pisang', 'pisang raja', `<path d="M-34 0 Q0 30 34 -10 Q0 10 -34 0 Z" fill="#f2d14b" stroke="#8a6a1a" stroke-width="3"/><path d="M-30 -10 Q0 18 30 -22" fill="none" stroke="#e2b42b" stroke-width="10"/>`],
          ['jajan', 'jajan pasar', `<rect x="-28" y="-14" width="22" height="22" fill="#3aa86a"/><rect x="-4" y="-14" width="22" height="22" fill="#e86a9a"/><circle cx="26" cy="-4" r="11" fill="#f2f2e6"/>`],
          ['kopi', 'kopi pait', `<path d="M-18 -20 L18 -20 L14 18 L-14 18 Z" fill="#f2f2e6"/><ellipse cx="0" cy="-20" rx="18" ry="6" fill="#3a1a0a"/>`],
        ];
        ctx.svg(backdrop('db5', '#1a1230', '#0a0614') + `
          ${TATAH}<g filter="url(#m-brass)"><rect x="280" y="${ART.on ? 600 : 420}" width="1040" height="160" rx="80" fill="#8a6428"/></g>
          ${[0, 1, 2, 3, 4].map(i => `<g filter="url(#m-wood)"><circle cx="${380 + i * 210}" cy="${ART.on ? 680 : 500}" r="62" fill="#26401a"/></g><circle cx="${380 + i * 210}" cy="${ART.on ? 680 : 500}" r="50" fill="none" stroke="#1a3a10" stroke-width="2" stroke-dasharray="4 5"/>${txt(380 + i * 210, ART.on ? 790 : 610, String(i + 1), { size: 18, op: .7 })}`).join('')}
          ${ART.on ? txt(470, 480, 'Semar — hold your hand here to hear the song', { size: 16, op: .8 }) : `<g transform="translate(160 330) scale(.9)">${PUPPET.semar}</g>${txt(160, 420, 'Semar', { size: 16, op: .6 })}`}
          ${ART.on ? '' : `<g id="brazier"><path d="M1380 700 L1480 700 L1460 780 L1400 780 Z" fill="#5a3a20" stroke="${GOLD}" stroke-width="3"/></g>`}
          <g id="smoke" opacity="0">${[0, 1, 2].map(i => `<path d="M${(ART.on ? 1165 : 1420) + i * 10} ${ART.on ? 495 : 690} q-30 -60 0 -120 q30 -60 0 -140" stroke="#ddd" stroke-width="8" fill="none" opacity=".5"><animate attributeName="opacity" values=".1;.6;.1" dur="${2 + i}s" repeatCount="indefinite"/></path>`).join('')}</g>`);
        const slots = [0, 1, 2, 3, 4].map(i => ({ x: 380 + i * 210, y: ART.on ? 680 : 500, r: 70, i }));
        let next = 0, lit = null;
        shuffle(ITEMS).forEach(([id, label, art], k) => {
          const g = el('g', {}, ctx.layer); g.innerHTML = `<g filter="url(#m-ivory)">${art}</g><text x="0" y="52" text-anchor="middle" font-size="19" fill="#f3ece2" style="paint-order:stroke;stroke:#120a06;stroke-width:4px">${label}</text>`;
          draggable(ctx, { el: g, x: 300 + k * 250, y: ART.on ? 850 : 800, r: 60, targets: slots, onDrop: (w, t) => {
            const want = ITEMS[next][0];
            if (t.i !== next || id !== want) { ctx.sfx.wrong(); ctx.objective('Gareng winces. That is not the order Semar sang.'); return false; }
            w.locked = true; next++; ctx.sfx.saron(300 + next * 40);
            if (next === 5) {
              ctx.objective('Now light the kemenyan: hold your hand still over the brazier.');
              lit = hoverHold(ctx, { x: ART.on ? 1175 : 1430, y: ART.on ? 505 : 740, r: 70, time: 3, still: true, color: GOLD, onDone: () => {
                ctx.layer.querySelector('#smoke').setAttribute('opacity', 1); ctx.sfx.gong();
                ctx.objective('Incense smoke curls up and drifts toward Ki Sastro\u2019s room, drawing a path in the air.');
                ctx.room.puzzles[4].holdAfter = 4; ctx.solve();
              } });
            }
          } });
        });
        hoverHold(ctx, { x: ART.on ? 470 : 160, y: ART.on ? 260 : 250, r: ART.on ? 120 : 80, time: 1.2, repeat: true, color: GOLD, onDone: () => ctx.say('OD-08') });
        ctx.after(1, () => ctx.say('OD-08'));
        void lit;
      },
    },

    /* 6 — Tancep Kayon */
    {
      name: 'Tancep Kayon', objective: 'Finish Ki Sastro\u2019s story. Answer each beat with the number Semar calls, then plant the kayon in the centre.',
      hints: ['The numbers are in Javanese. Ki Sastro\u2019s note on the left lists them.', 'Hold up that many fingers and keep them still for a second.', 'Telu = 3, loro = 2, papat = 4, siji = 1. Then grab the kayon and plant it at the centre.'],
      build(ctx) {
        const BEATS = [['telu', 3, 'Semar descends from Kahyangan'], ['loro', 2, 'The knights doubt him'], ['papat', 4, 'The Punakawan stand together'], ['siji', 1, 'One truth remains']];
        ctx.svg(pendopo('db6', `<g transform="translate(250 520)"><rect x="-90" y="-200" width="180" height="250" fill="#efe0bc" stroke="${SOGAN}" stroke-width="3"/>${['siji 1', 'loro 2', 'telu 3', 'papat 4', 'lima 5'].map((s, i) => txt(0, -160 + i * 44, s, { size: 24, fill: '#3a2410', cls: 'mono' })).join('')}</g>
          <g transform="translate(1250 690) scale(1.1)" id="sastro" opacity=".35"><path d="M-40 0 L-30 -140 Q-50 -200 -10 -230 Q30 -240 40 -200 L36 -140 L44 0 Z" fill="#1b1209"/></g>`));
        const beatTxt = el('text', { x: 800, y: 260, 'text-anchor': 'middle', 'font-size': 60, fill: '#3a2410', class: 'title' }, ctx.layer);
        const beatSub = el('text', { x: 800, y: 310, 'text-anchor': 'middle', 'font-size': 24, fill: '#6b4a2a' }, ctx.layer);
        let b = 0;
        const showBeat = () => { beatTxt.textContent = BEATS[b][0]; beatSub.textContent = BEATS[b][2]; ctx.sfx.saron(262 + b * 40); };
        showBeat();
        const fe = fingerEntry(ctx, { x: 800, y: 380, color: '#3a2410', onDigit: n => {
          if (n !== BEATS[b][1]) { ctx.say('OD-09'); return; }
          ctx.sfx.gong(); b++;
          if (b < BEATS.length) showBeat();
          else {
            fe.locked = true; beatTxt.textContent = 'Tancep kayon'; beatSub.textContent = 'Plant the gunungan at the centre of the screen';
            const g = el('g', {}, ctx.layer); g.innerHTML = GUNUNGAN;
            ctx.svg(`<circle cx="800" cy="690" r="60" fill="${GOLD}" opacity=".3"/>`);
            draggable(ctx, { el: g, x: 1400, y: 690, r: 110, targets: [{ x: 800, y: 690, r: 90 }], onDrop: (w) => {
              w.locked = true; ctx.sfx.gong(); ctx.flash();
              ctx.layer.querySelector('#sastro').setAttribute('opacity', 1);
              ctx.objective('The blencong flares. Ki Sastro steps out of the screen.');
              ctx.solve();
            } });
          }
        } });
        ctx.say('OD-05');
      },
    },
  ],
};
