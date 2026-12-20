// Room 5 — The Ashgrove Séance. Victorian horror paced like Pengabdi Setan: the bell is the heartbeat.
import { el, rotator, draggable, pager, stillness, hoverHold, striker } from '../widgets.js';
import { backdrop, txt, vignette, ART } from './common.js';

const AMB = '#ffb35c', VIO = '#4a2a4f', SOOT = '#0b0709';
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const parlour = id => ART.on ? backdrop(id) : backdrop(id, '#1c1216', SOOT) + `
  <g opacity=".35">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 100 + 50} 0 v600" stroke="${VIO}" stroke-width="30"/><circle cx="${i * 100 + 50}" cy="${(i % 3) * 180 + 90}" r="14" fill="none" stroke="#6a4a5a" stroke-width="3"/>`).join('')}</g>
  <rect x="0" y="600" width="1600" height="300" fill="#140c0e"/>`;
function board(ctx) {
  // ouija-style board; returns letter positions
  ctx.svg(`${ART.on ? '' : '<ellipse cx="800" cy="560" rx="700" ry="300" fill="#2a1a12"/>'}<g filter="url(#m-wood)"><rect x="200" y="300" width="1200" height="520" rx="60" fill="#8a6440"/></g><rect x="222" y="322" width="1156" height="476" rx="46" fill="none" stroke="#c8a050" stroke-width="2" opacity=".55"/><rect x="200" y="300" width="1200" height="520" rx="60" fill="url(#bvig)"/><defs><radialGradient id="bvig" cx="50%" cy="10%" r="95%"><stop offset="0" stop-color="#2a1208" stop-opacity=".05"/><stop offset=".55" stop-color="#140804" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".82"/></radialGradient></defs>
    <g filter="url(#m-engrave)">${txt(380, 380, 'YES', { size: 44, fill: '#1e0e06', cls: 'title' })}${txt(1220, 380, 'NO', { size: 44, fill: '#1e0e06', cls: 'title' })}
    ${txt(800, 790, 'Good Bye', { size: 34, fill: '#1e0e06', cls: 'title' })}
    <circle cx="800" cy="360" r="34" fill="none" stroke="#1e0e06" stroke-width="3"/><path d="M782 352 q18 -22 36 0 q-18 18 -36 0" fill="#1e0e06"/></g>`);
  const pos = {};
  LETTERS.forEach((L, i) => {
    const row = i < 13 ? 0 : 1, k = row ? i - 13 : i;
    const a = (-150 + k * (120 / 12)) * Math.PI / 180, r = row ? 330 : 460;
    const x = 800 + Math.cos(a) * r, y = 900 + Math.sin(a) * r;
    pos[L] = [x, y];
    ctx.svg(`<text x="${x}" y="${y + 13}" text-anchor="middle" font-size="${row ? 36 : 42}" fill="#1e0e06" class="title" filter="url(#m-engrave)">${L}</text>`);
  });
  pos.YES = [380, 368]; pos.NO = [1220, 368];
  return pos;
}
function planchette(ctx) {
  const g = el('g', {}, ctx.layer);
  g.innerHTML = `<g filter="url(#m-ivory)"><path fill-rule="evenodd" d="M0 -70 Q60 -10 50 50 Q0 80 -50 50 Q-60 -10 0 -70 Z M22 0 a22 22 0 1 0 -44 0 a22 22 0 1 0 44 0 Z" fill="#d8c8a2"/></g><circle cx="0" cy="0" r="22" fill="none" stroke="#c8a050" stroke-width="2"/><circle cx="0" cy="0" r="20" fill="url(#glass)"/>`;
  const p = { x: 800, y: 560, el: g, set(x, y) { p.x = x; p.y = y; g.setAttribute('transform', `translate(${x} ${y})`); } };
  p.set(800, 560);
  return p;
}
const candles = (n, lit) => Array.from({ length: n }, (_, i) => { const x = 560 + i * 80; return `<g filter="url(#m-ivory)"><path d="M${x - 10} 196 q5 -6 10 -2 q6 4 10 0 L${x + 10} 260 L${x - 10} 260 Z" fill="#e6dcc0"/></g><line x1="${x}" y1="196" x2="${x}" y2="186" stroke="#1a1008" stroke-width="2"/>${i < lit ? `<ellipse cx="${x}" cy="190" rx="7" ry="14" fill="${AMB}" filter="url(#m-glow)"><animate attributeName="ry" values="14;17;12;14" dur="${1 + i * .13}s" repeatCount="indefinite"/></ellipse>` : ''}`; }).join('');

export default {
  id: 'seance', title: 'The Ashgrove S\u00e9ance', genre: 'Victorian horror', total: 1500,
  accent: AMB, bg: SOOT, iconMat: 'ivory',
  theme: { light: '#b8875a', glow: '#ffb35c', head: "'IM Fell English SC', serif", body: "'IM Fell English', serif", mono: "'IM Fell DW Pica SC', serif" },
  intro: 'Yorkshire, 1893. You came to Ashgrove House for Madame Varga\u2019s s\u00e9ance. The candles guttered, the medium screamed, and when the light returned you were alone. The parlour door is locked. Upstairs, a small brass bell is ringing.',
  warning: 'Properly scary. Play with sound on, ideally in the dark.',
  icon: `<g><rect x="-22" y="-150" width="44" height="130" fill="#e9dcc0"/><ellipse cx="0" cy="-170" rx="16" ry="30" fill="${AMB}"/><path d="M-60 -20 L60 -20 L50 0 L-50 0 Z" fill="#6a4a3a"/><path d="M40 -100 q30 -10 34 20 q-14 10 -34 0 z" fill="#c8a24a"/></g>`,
  voices: { varga: { label: 'Madame Varga\u2019s diary', pitch: 1.1, rate: 0.85, lang: 'en-GB' }, margaret: { label: '\u2026', pitch: 0.3, rate: 0.6, lang: 'en-GB' } },
  hintVoice: 'varga',
  lines: {
    'AS-00': { v: 'varga', text: 'If the door will not open, she is not finished with you. Find out what she wants, and give it to her.' },
    'AS-01': { v: 'varga', text: 'If you are reading this, she has taken the others. Do not answer the bell.' },
    'AS-02': { v: 'varga', text: 'The music box remembers what the family forgot.' },
    'AS-03': { v: 'varga', text: 'When she comes down the stairs, be still. Be still as the dead.' },
    'AS-04': { v: 'margaret', text: 'They stopped coming when I rang.' },
    'AS-05': { v: 'margaret', text: 'Say my name.' },
    'AS-06': { v: 'margaret', text: 'Em\u2026' },
  },
  ambient: { drones: [55, 58.3, 110], wave: 'sine', vol: 0.06, noise: 220, pulse: () => {}, pulseEvery: 15000 },
  clock: run => `CANDLES ${Math.max(0, Math.ceil(7 * run.t / (run.total + run.bonus)))} / 7`,
  escape: { title: 'Grey dawn', text: 'The door creaks open onto grey dawn and wet heather. You do not look back. If you had, you would have seen an old woman in the upstairs window set down her bell, and smile.' },
  fail: { title: 'The last candle', text: 'The final flame dies. In the total dark, a small brass bell rings once — right beside your ear.' },

  puzzles: [
    /* 1 — The Planchette */
    {
      name: 'The Planchette', objective: 'Rest your hand over the planchette. Hold it on YES to begin the s\u00e9ance again.',
      hints: ['The planchette follows your hand. Keep it over the word YES.', 'Hold it there, steady, for two seconds.', 'Move to YES at the top left of the board and hold still.'],
      build(ctx) {
        ctx.svg(parlour('sp1') + candles(7, 7));
        const pos = board(ctx);
        const pl = planchette(ctx);
        ctx.svg(vignette(.9));
        let spirit = null, began = false;
        hoverHold(ctx, { x: pos.YES[0], y: pos.YES[1], r: 70, time: 2, color: AMB, onDone: () => {
          if (began) return; began = true; ctx.sfx.bell(0.1);
          ctx.objective('The planchette pulls against your hand\u2026');
          const word = ['B', 'E', 'L', 'L']; spirit = { i: 0, t: 0 };
          spirit.word = word;
        } });
        ctx.after(2, () => ctx.say('AS-01'));
        return { update(dt) {
          if (!spirit) { pl.set(pl.x + (ctx.input.x - pl.x) * 0.12, pl.y + (ctx.input.y - pl.y) * 0.12); return; }
          const [tx, ty] = pos[spirit.word[spirit.i]] || [800, 560];
          pl.set(pl.x + (tx - pl.x) * 0.05, pl.y + (ty - pl.y) * 0.05);
          spirit.t += dt;
          if (spirit.t > 2.2) {
            spirit.t = 0; ctx.sfx.tap(); spirit.i++;
            ctx.objective('B E L L'.slice(0, spirit.i * 2));
            if (spirit.i >= spirit.word.length && !ctx.solvedOnce) {
              ctx.sfx.bell(0.15); ctx.objective('B-E-L-L. On the mantel, the music box begins to play by itself — and stops.');
              ctx.room.puzzles[0].holdAfter = 4; ctx.solve();
            }
          }
        } };
      },
    },

    /* 2 — The Music Box */
    {
      name: 'The Music Box', objective: 'Crank the music box at a steady speed. Then play its melody on the painted piano keys.',
      hints: ['Too fast and it shrieks; too slow and it sags. Find a steady, medium speed.', 'Watch the pins light up as it plays. Each pin colour matches a painted key.', 'Crank steadily until it plays through, then strike the keys in the order the pins lit.'],
      build(ctx) {
        const COLS = ['#c84a4a', '#4a8ac8', '#d8c84a', '#4ac87a', '#a04ac8'];
        const NOTES = [330, 392, 440, 523, 587];
        const MEL = [2, 0, 3, 1, 4];
        ctx.svg(parlour('sp2') + `
          <g filter="url(#m-wood)"><rect x="160" y="420" width="560" height="300" rx="10" fill="#5a2e18"/></g><path d="M180 440 h520 M180 700 h520" stroke="#c8a050" stroke-width="2" opacity=".5"/>
          <g filter="url(#m-brass)"><rect x="220" y="470" width="320" height="120" rx="60" fill="#a88440"/></g>${Array.from({ length: 30 }, (_, k) => `<circle cx="${236 + (k * 37) % 290}" cy="${484 + (k * 23) % 92}" r="2.2" fill="#3a2a10"/>`).join('')}
          ${MEL.map((m, i) => `<circle class="pin" cx="${260 + i * 60}" cy="530" r="16" fill="${COLS[m]}" opacity=".3"/>`).join('')}
          ${txt(440, 770, 'music box', { size: 18, op: .5 })}
          <g filter="url(#m-wood)"><rect x="860" y="452" width="620" height="276" rx="6" fill="#2a1410"/></g>
          ${txt(1170, 770, 'parlour piano', { size: 18, op: .5 })}
          <text id="spd" x="440" y="400" text-anchor="middle" font-size="22" fill="${AMB}" class="mono"></text>`);
        const keys = COLS.map((c, i) => {
          const x = 890 + i * 116;
          ctx.svg(`<g filter="url(#m-ivory)"><rect x="${x}" y="480" width="100" height="220" rx="5" fill="#e6dcc4"/></g><circle cx="${x + 50}" cy="660" r="16" fill="${c}" opacity=".75" filter="url(#m-ivory)"/><rect x="${x}" y="480" width="100" height="220" rx="5" fill="url(#kdim)"/><defs><linearGradient id="kdim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a04" stop-opacity=".55"/><stop offset="1" stop-color="#1a0a04" stop-opacity=".15"/></linearGradient></defs>`);
          return { id: i, x, y: 480, w: 100, h: 220, hl: el('rect', { x, y: 480, width: 100, height: 220, rx: 6, fill: '#fff', opacity: 0 }, ctx.layer) };
        });
        const g = el('g', {}, ctx.layer);
        g.innerHTML = `<circle cx="640" cy="574" r="14" fill="#a88440"/><rect x="636" y="566" width="80" height="16" rx="6" fill="#a88440"/><rect x="702" y="558" width="18" height="34" rx="8" fill="#3a1a0e"/>`;
        const crank = rotator(ctx, { cx: 640, cy: 574, r: 130, el: g, gain: 1, mat: 'brass' });
        ctx.svg(vignette(.9));
        const pins = [...ctx.layer.querySelectorAll('.pin')], spd = ctx.layer.querySelector('#spd');
        let good = 0, noteT = 0, played = 0, phase = 'crank', pos = 0, shriek = 0;
        const st = striker(ctx, { keys, onStrike: id => {
          if (phase !== 'piano') return;
          ctx.sfx.note(NOTES[id]); keys[id].hl.setAttribute('opacity', .6); ctx.after(.15, () => keys[id].hl.setAttribute('opacity', 0));
          if (id === MEL[pos]) { pos++; if (pos === MEL.length) { ctx.sfx.clank(); ctx.objective('A hidden drawer beneath the keys clicks open.'); ctx.solve(); } }
          else { pos = 0; ctx.sfx.wrong(); }
        } });
        ctx.say('AS-02');
        return { update(dt) {
          if (phase !== 'crank') return;
          const s = Math.abs(crank.speed);
          spd.textContent = crank.active ? (s > 420 ? 'too fast' : s < 120 ? 'too slow' : 'steady\u2026') : '';
          if (crank.active && s >= 120 && s <= 420) {
            good += dt; noteT += dt;
            if (noteT > 0.7) { noteT = 0; const m = MEL[played % MEL.length]; ctx.sfx.note(NOTES[m]); pins.forEach((p, i) => p.setAttribute('opacity', i === played % MEL.length ? 1 : .3)); played++; }
          } else if (crank.active && s > 420) { shriek += dt; if (shriek > .4) { shriek = 0; ctx.sfx.wrong(); } }
          if (played >= MEL.length * 2) { phase = 'piano'; pins.forEach(p => p.setAttribute('opacity', 1)); spd.textContent = ''; ctx.objective('The tune is complete. Now strike the piano keys in the order the pins lit.'); }
          void st;
        } };
      },
    },

    /* 3 — The Gas Lamp */
    {
      name: 'The Gas Lamp', objective: 'The drawer held a note: \u201cShe is written where the light is wrong.\u201d Turn the gas lamp until the flame changes colour.',
      hints: ['Turn the lamp\u2019s valve slowly and watch the flame and the wallpaper.', 'A blue-white flame reveals invisible ink. Too far open and the gas hisses — back off.', 'About half-open: the flame goes blue-white. Hold it there for two seconds.'],
      build(ctx) {
        const LX = ART.on ? 112 : 370, LY = ART.on ? 66 : 270, VX = ART.on ? 160 : 370, VY = ART.on ? 300 : 560;
        ctx.svg(parlour('sp3') + `
          <g id="ink" opacity="0">${txt(1100, 260, 'MAR', { size: 90, fill: '#9ad0ff', cls: 'title' })}${txt(1100, 340, '14 November \u00b7 she rang three times', { size: 30, fill: '#9ad0ff' })}${txt(1100, 400, 'pages under the rug, behind the clock, in the hearth', { size: 24, fill: '#9ad0ff' })}</g>
          ${ART.on ? `<path d="M${LX} ${LY + 40} Q${LX + 20} ${LY + 150} ${VX} ${VY - 60}" stroke="#8a6a3a" stroke-width="6" fill="none"/>` : `<rect x="360" y="180" width="20" height="300" fill="#5a4a3a"/><path d="M320 200 L420 200 L400 300 L340 300 Z" fill="#e9dcc0" opacity=".25" stroke="#8a6a3a" stroke-width="4"/>`}
          <ellipse id="flame" cx="${LX}" cy="${LY}" rx="14" ry="26" fill="${AMB}" style="mix-blend-mode:screen" filter="url(#m-glow)"/>
          <circle id="glow" cx="${LX}" cy="${LY}" r="260" fill="${AMB}" opacity=".08" style="mix-blend-mode:screen"/>`);
        const g = el('g', {}, ctx.layer); g.innerHTML = `<circle cx="${VX}" cy="${VY}" r="58" fill="none" stroke="#a88440" stroke-width="14"/>${[0, 120, 240].map(a => `<rect x="${VX - 6}" y="${VY - 56}" width="12" height="56" fill="#a88440" transform="rotate(${a} ${VX} ${VY})"/>`).join('')}<circle cx="${VX}" cy="${VY}" r="14" fill="#6a5020"/><circle cx="${VX}" cy="${VY - 58}" r="10" fill="#d8b860"/>`;
        const ring = el('circle', { cx: VX, cy: VY, r: 75, fill: 'none', stroke: AMB, 'stroke-width': 4, opacity: .15 }, ctx.layer);
        const valve = rotator(ctx, { cx: VX, cy: VY, r: 110, el: g, ring, min: 0, max: 280, mat: 'brass' });
        ctx.svg(vignette(.9) + txt(VX, VY + 120, 'gas valve', { size: 18, op: .7 }));
        const flame = ctx.layer.querySelector('#flame'), glow = ctx.layer.querySelector('#glow'), ink = ctx.layer.querySelector('#ink');
        let hold = 0, hissT = 0, danger = 0;
        return { update(dt) {
          const v = valve.value, p = v / 280;
          const blue = v >= 140 && v <= 195;
          flame.setAttribute('ry', 18 + p * 40); flame.setAttribute('fill', blue ? '#cfe8ff' : v > 240 ? '#ff6a3a' : AMB);
          glow.setAttribute('fill', blue ? '#9ad0ff' : AMB); glow.setAttribute('opacity', 0.05 + p * 0.15);
          ink.setAttribute('opacity', blue ? Math.min(1, hold / 1.5) : 0);
          if (blue) hold += dt; else hold = 0;
          if (v > 240) { hissT += dt; danger += dt; if (hissT > .8) { hissT = 0; ctx.sfx.hiss(.8); ctx.objective('Gas is hissing from the lamp — turn it back!'); } } else danger = 0;
          if (danger > 1.6) ctx.die('The gas flares into a sheet of white fire that fills the parlour.');
          if (hold > 2 && !ctx.solvedOnce) { ctx.objective('Words bleed out of the wallpaper. MAR\u2026 and where three torn pages are hidden.'); ctx.room.puzzles[2].holdAfter = 5; ctx.solve(); }
        } };
      },
    },

    /* 4 — The Diary */
    {
      name: 'The Diary', objective: 'Edmund Ashgrove\u2019s diary is missing three pages. Find them around the room and slip them back in.',
      hints: ['The wallpaper said: under the rug, behind the clock, in the hearth.', 'Grab each torn page and drop it on the open diary.', 'Bottom-left rug corner, the clock on the right, the hearth in the middle. Then swipe to the last page.'],
      build(ctx) {
        ctx.svg(parlour('sp4') + (ART.on ? '' : `
          <path d="M80 760 L460 760 L420 880 L40 880 Z" fill="#5a1a1a"/>${txt(250, 840, 'rug', { size: 16, op: .5 })}
          <rect x="1340" y="180" width="140" height="420" rx="20" fill="#3a2418"/><circle cx="1410" cy="270" r="50" fill="#e9dcc0"/>${txt(1410, 640, 'clock', { size: 16, op: .5 })}
          <path d="M700 620 L900 620 L900 520 Q800 440 700 520 Z" fill="#1a0c08" stroke="#5a3a2a" stroke-width="10"/>${txt(800, 660, 'hearth', { size: 16, op: .5 })}`) + `
          <g filter="url(#m-wood)"><rect x="508" y="128" width="584" height="384" rx="12" fill="#3a1410"/></g>
          <g filter="url(#m-paper)"><path d="M524 146 Q660 132 796 150 L796 494 Q660 478 524 494 Z" fill="#cdbd96"/><path d="M804 150 Q940 132 1076 146 L1076 494 Q940 478 804 494 Z" fill="#cdbd96"/></g>
          ${Array.from({ length: 12 }, (_, k) => `<path d="M548 ${190 + k * 24} q60 -4 110 0 t110 0" stroke="#3a2a1a" stroke-width="1.3" fill="none" opacity=".45"/>`).join('')}
          <path d="M800 146 L800 496" stroke="#2a1a0a" stroke-width="5" opacity=".6"/>${[860, 960, 1040].map(x => `<path d="M${x} 150 l-8 40 l10 40 l-6 30" stroke="#5a3a20" stroke-width="2" fill="none" opacity=".6"/>`).join('')}`);
        let found = 0, pg = null;
        const torn = ART.on ? [[760, 820], [1164, 560], [776, 600]] : [[160, 820], [1410, 520], [800, 590]];
        const counter = el('text', { x: 800, y: 540, 'text-anchor': 'middle', 'font-size': 22, fill: AMB, class: 'mono' }, ctx.layer);
        counter.textContent = 'pages 0 / 3';
        torn.forEach(([x, y]) => {
          const g = el('g', {}, ctx.layer); g.innerHTML = `<g filter="url(#m-paper)"><path d="M-40 -50 L40 -50 L34 -10 L42 20 L30 50 L-40 50 Z" fill="#d8c8a0"/></g>${[-30, -18, -6, 6, 18, 30].map(y => `<path d="M-30 ${y} q16 -3 30 0 t26 0" stroke="#3a2a1a" stroke-width="1.4" fill="none" opacity=".55"/>`).join('')}<path d="M34 -10 L42 20 L30 50" stroke="#8a6a3a" stroke-width="2" fill="none"/>`;
          draggable(ctx, { el: g, x, y, r: 60, targets: [{ x: 800, y: 320, r: 220 }], onDrop: w => {
            w.locked = true; g.setAttribute('opacity', 0); found++; counter.textContent = `pages ${found} / 3`; ctx.sfx.whoosh();
            if (found === 3) {
              ctx.objective('The diary is whole. Swipe through it.');
              pg = pager(ctx, { arrows: { l: 560, r: 1040, y: 470 }, pages: [
                `<foreignObject x="540" y="160" width="520" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 22px Spectral,serif;color:#2a1408;padding:10px">11 Nov. Mother rang all night again. Father says we must not indulge her.</div></foreignObject>`,
                `<foreignObject x="540" y="160" width="520" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 22px Spectral,serif;color:#2a1408;padding:10px">14 Nov. Three rings, then none. Nobody went up. God forgive us, nobody went up.</div></foreignObject>`,
                `<foreignObject x="540" y="160" width="520" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 22px Spectral,serif;color:#2a1408;padding:10px">2 Dec. Father burned her name out of the family Bible. He says the house will forget her. The house does not forget. MARGARET. I write it so someone will.</div></foreignObject>`,
              ], onPage: i => { if (i === 2 && !ctx.solvedOnce) { ctx.sfx.bell(.08); ctx.room.puzzles[3].holdAfter = 6; ctx.solve(); } } });
            }
          } });
        });
        ctx.svg(vignette(.9));
        void pg;
      },
    },

    /* 5 — She Comes Down */
    {
      name: 'She Comes Down', objective: 'The bell is on the stairs. Do not move.',
      hints: ['Every ring is one step closer.', 'Keep your hand open, in view, and perfectly still until the ringing stops.', 'About twelve seconds. Do not move even when you think she has gone.'],
      build(ctx) {
        ctx.svg(parlour('sp5') + `
          ${ART.on ? `<rect width="1600" height="900" fill="#05020a" opacity=".72"/><radialGradient id="dw"><stop offset="0" stop-color="#ffb35c" stop-opacity=".18"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient><ellipse cx="800" cy="330" rx="520" ry="300" fill="url(#dw)"/>` : Array.from({ length: 9 }, (_, i) => `<rect x="${1000 + i * 50}" y="${180 + i * 50}" width="400" height="30" fill="#24161a"/>`).join('')}
          <g id="shadow" opacity="0" filter="url(#m-shadow)"><ellipse cx="800" cy="380" rx="80" ry="100" fill="#000"/><path d="M700 470 Q800 420 900 470 L960 900 L640 900 Z" fill="#000"/><path d="M720 300 Q690 420 660 560 M880 300 Q910 420 940 560" stroke="#000" stroke-width="18" fill="none"/></g>
          <g id="face" opacity="0"><ellipse cx="800" cy="450" rx="260" ry="330" fill="#b8b0a8" filter="url(#m-bone)"/><ellipse cx="710" cy="400" rx="50" ry="34" fill="#000"/><ellipse cx="890" cy="400" rx="50" ry="34" fill="#000"/><path d="M700 600 q100 60 200 0" stroke="#000" stroke-width="14" fill="none"/></g>
          ${candles(7, 4)}`);
        ctx.svg(vignette(.95));
        const shadow = ctx.layer.querySelector('#shadow'), face = ctx.layer.querySelector('#face');
        const still = stillness(ctx, { threshold: 110 });
        let t = -2.5, rings = 0, done = false, scared = false;
        ctx.say('AS-03');
        return { update(dt) {
          t += dt;
          if (t > 0 && rings < 9 && t > rings * 1.35) { rings++; ctx.sfx.bell(0.04 + rings * 0.03); }
          const p = Math.max(0, Math.min(1, t / 12));
          shadow.setAttribute('opacity', p * 0.9); shadow.setAttribute('transform', `translate(${800 - 800 * (1 + p * .8)} ${-100 * p}) scale(${1 + p * .8})`);
          if (t > 0 && t < 14.5) {
            if (still.moving || (ctx.input.mode === 'hand' && !ctx.input.present)) {
              face.setAttribute('opacity', 1); ctx.sfx.scare(); ctx.die('You moved. She is in front of you now, close enough to touch.');
            }
          }
          if (t > 12.5 && !scared) { scared = true; ctx.say('AS-04'); }
          if (t > 14.5 && !done) {
            done = true; ctx.sfx.bell(0.6); ctx.flash(); ctx.shake(12);
            ctx.after(.8, () => ctx.say('AS-06'));
            ctx.objective('One last ring, right at your ear. Then a whisper: \u201cEm\u2026\u201d');
            ctx.room.puzzles[4].holdAfter = 4; ctx.solve();
          }
        } };
      },
    },

    /* 6 — Her True Name */
    {
      name: 'Her True Name', objective: 'The candles are dying. Spell her name on the board — hold the planchette on each letter.',
      hints: ['Her name was written on the wallpaper, in the diary, and whispered.', 'Hold the planchette on each letter for about a second. Wrong letters snuff two candles.', 'M - A - R - G - A - R - E - T.'],
      holdAfter: 3,
      build(ctx) {
        const NAME = 'MARGARET';
        ctx.svg(parlour('sp6'));
        const cg = el('g', {}, ctx.layer);
        const pos = board(ctx);
        const pl = planchette(ctx);
        const spelled = el('text', { x: 800, y: 130, 'text-anchor': 'middle', 'font-size': 56, fill: AMB, class: 'title' }, ctx.layer);
        ctx.svg(vignette(.92));
        let lit = 7, die = 0, i = 0, wrong = 0, onL = null, onT = 0;
        const draw = () => cg.innerHTML = candles(7, lit);
        draw();
        ctx.say('AS-05');
        return { update(dt) {
          pl.set(pl.x + (ctx.input.x - pl.x) * 0.14, pl.y + (ctx.input.y - pl.y) * 0.14);
          die += dt;
          if (die > 6) { die = 0; lit--; draw(); ctx.sfx.whoosh(); if (lit <= 0) ctx.die('The last candle goes out. In the dark, the bell rings once, right beside you.'); }
          let cur = null;
          for (const L of LETTERS) { const [x, y] = pos[L]; if (Math.hypot(pl.x - x, pl.y - y) < 27) { cur = L; break; } }
          if (cur !== onL) { onL = cur; onT = 0; }
          if (cur) onT += dt;
          if (cur && onT > 1.2) {
            onT = -1;
            if (cur === NAME[i]) {
              i++; spelled.textContent = NAME.slice(0, i); ctx.sfx.bell(0.06); lit = Math.min(7, lit + 1); die = 0; draw();
              if (i === NAME.length && !ctx.solvedOnce) { ctx.sfx.bell(0.3); ctx.objective('The bell falls silent. Somewhere behind you, the parlour door creaks open.'); ctx.solve(); }
            } else {
              wrong++; lit = Math.max(0, lit - 2); draw(); ctx.sfx.whoosh(); ctx.shake(8);
              if (wrong >= 3 || lit <= 0) ctx.die('Wrong. Every flame goes out at once, and cold fingers close over your hand on the planchette.');
              else ctx.objective(`Not her name. Two candles die. (${wrong}/3)`);
            }
          }
        } };
      },
    },
  ],
};
