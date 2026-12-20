// Room 1 — The Deepforge Vault. Epic dwarven heist, Grymforge-inspired.
import { el, rotator, draggable, puller, stillness } from '../widgets.js';
import { backdrop, txt, vignette, shuffle, rotMask, pipePath, flood, ART } from './common.js';

const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹ'.split('');
const MAG = '#ff8a2a', RUNE = '#6fe0c0', STONE = '#2a2522';

const hall = (id = 'vbg') => ART.on ? backdrop(id) : backdrop(id, '#1d1612', '#080605') +
  `<g opacity=".5">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 190 - 40}" y="0" width="120" height="900" fill="#14100d"/>`).join('')}</g>
   <g stroke="#000" stroke-width="3" opacity=".5">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="1600" y2="${i * 80 + 10}"/>`).join('')}</g>`;

export default {
  id: 'vault', title: 'The Deepforge Vault', genre: 'Epic fantasy heist', total: 1500,
  accent: MAG, bg: '#120d0b', iconMat: 'iron',
  theme: { light: '#d9a27a', glow: '#ff8a2a', head: "'Uncial Antiqua', serif", body: "'IM Fell English', serif", mono: "'IM Fell English SC', serif" },
  intro: 'Clan Deepforge sealed its treasury three hundred years ago and left an iron Warden to guard it. You found the way in. The Warden wakes in twenty-five minutes.',
  warning: 'Contains traps. Wrong moves can kill you.',
  icon: `<g><rect x="-26" y="-200" width="52" height="150" rx="8" fill="#5a4a3c"/><circle cx="0" cy="-205" r="48" fill="none" stroke="${MAG}" stroke-width="12"/><circle cx="0" cy="-205" r="20" fill="${RUNE}" opacity=".8"/><rect x="-8" y="-60" width="40" height="18" fill="#5a4a3c"/><rect x="-8" y="-30" width="30" height="16" fill="#5a4a3c"/><text x="0" y="-110" text-anchor="middle" font-size="34" fill="${RUNE}" class="rune">ᚱ</text></g>`,
  voices: { stone: { label: 'The Rune-Stone', pitch: 0.5, rate: 0.8 }, warden: { label: 'The Warden', pitch: 0.1, rate: 0.6 } },
  hintVoice: 'stone',
  lines: {
    'DV-00': { v: 'stone', text: 'The Vault Heart lies at the bottom of this hold, thief. It opens only to a Deepforge key, and none survived. So you will forge one.' },
    'DV-01': { v: 'stone', text: 'Three hundred years this hold has slept, thief. The Warden sleeps lighter.' },
    'DV-02': { v: 'stone', text: 'The clan\u2019s mark is broken, not lost. Read the shield. Turn the stone.' },
    'DV-03': { v: 'stone', text: 'Feed the fire slow. Deepforge steel was never rushed.' },
    'DV-04': { v: 'stone', text: 'Listen to the wheel. Iron tells you when it is pleased.' },
    'DV-05': { v: 'warden', text: 'IN. TRU. DER.' },
  },
  failLine: 'DV-05',
  ambient: { drones: [55, 82.4, 110.3], wave: 'sawtooth', vol: 0.05, noise: 180 },
  clock: run => `THE WARDEN WAKES IN`,
  escape: { title: 'The hoard of Deepforge', text: 'Gold to the ceiling, mithril in the cracks. Behind you, the Warden\u2019s eyes ignite — one heartbeat too late. You are already gone.' },
  fail: { title: 'The Warden wakes', text: 'Iron feet strike stone. Molten metal floods the gate channels and the vault seals for another three hundred years — with you inside.' },

  puzzles: [
    /* 1 — The Rune Gate */
    {
      name: 'The Rune Gate', objective: 'Turn the three stone rings so the right rune of each sits under the marker.',
      hints: ['The broken shield on the floor shows the clan sigil.', 'The shield has three rings too — outer, middle, inner. Its top rune of each ring is the one you need at the marker.', 'Outer ring: ᚱ. Middle ring: ᚷ. Inner ring: ᚠ. Grab a ring and twist.'],
      build(ctx) {
        const target = [4, 6, 0];
        const CX = ART.on ? 1000 : 900, CY = ART.on ? 338 : 470, K = ART.on ? 0.68 : 1;
        ctx.svg(hall() + `
          ${ART.on ? '' : '<rect x="560" y="120" width="680" height="720" rx="20" fill="#191411" stroke="#3a2f27" stroke-width="10"/>'}
          <g id="chan" stroke="${RUNE}" stroke-width="6" fill="none" opacity=".12"><path d="M900 120 V60 H1580"/><path d="M900 820 V880 H20"/><path d="M560 470 H20"/><path d="M1240 470 H1580"/></g>
          <path d="M${CX - 20} ${CY - 370 * K} L${CX + 20} ${CY - 370 * K} L${CX} ${CY - 338 * K} Z" fill="${RUNE}" filter="url(#m-glow)"/>
          <g transform="translate(250 470)"><g filter="url(#m-stone)"><path d="M-130 -150 L130 -150 L120 40 Q0 190 -120 40 Z" fill="#5a4e44" stroke="#3a3029" stroke-width="6"/>
            <path d="M40 -150 L10 -40 L60 30 L20 160" stroke="#120d0b" stroke-width="10" fill="none"/></g>
            ${[110, 78, 46].map((r, i) => `<circle cx="0" cy="-10" r="${r}" fill="none" stroke="${RUNE}" stroke-width="2" opacity=".5"/><text x="0" y="${-10 - r + 12}" text-anchor="middle" font-size="22" fill="${RUNE}" class="rune" filter="url(#m-glow)">${RUNES[target[i]]}</text>`).join('')}
            ${txt(0, 215, 'a broken clan shield', { size: 18, op: .5 })}</g>
          ${vignette()}`);
        const radii = [[260, 330], [190, 258], [120, 188]].map(r => r.map(v => v * K));
        const rings = radii.map(([r0, r1], i) => {
          const g = el('g', { style: 'transition:transform .2s' }, ctx.layer);
          const mid = (r0 + r1) / 2;
          const clip = `vr${i}`;
          g.innerHTML = `<defs><clipPath id="${clip}"><path fill-rule="evenodd" d="M${CX - r1} ${CY} a${r1} ${r1} 0 1 0 ${2 * r1} 0 a${r1} ${r1} 0 1 0 ${-2 * r1} 0 Z M${CX - r0} ${CY} a${r0} ${r0} 0 1 0 ${2 * r0} 0 a${r0} ${r0} 0 1 0 ${-2 * r0} 0 Z"/></clipPath></defs>
            ${ctx.bg ? `<g clip-path="url(#${clip})"><image href="${ctx.bg}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/><rect x="0" y="0" width="1600" height="900" fill="#000" opacity="${.1 + i * .08}"/></g>` : `<circle cx="${CX}" cy="${CY}" r="${mid}" fill="none" stroke="${['#5a4e44', '#62554a', '#6b5d50'][i]}" stroke-width="${r1 - r0 - 4}"/>`}
            <circle cx="${CX}" cy="${CY}" r="${r1 - 1}" fill="none" stroke="#0a0705" stroke-width="3" opacity=".9"/>
            <g filter="url(#m-engrave)">${RUNES.map((rn, k) => { const a = (-90 + k * 45) * Math.PI / 180; return `<text x="${CX + Math.cos(a) * mid}" y="${CY + Math.sin(a) * mid + 13 * K}" text-anchor="middle" font-size="${36 * K}" fill="#2a221c" class="rune">${rn}</text>`; }).join('')}</g>`;
          const ring = el('circle', { cx: CX, cy: CY, r: mid, fill: 'none', stroke: MAG, 'stroke-width': r1 - r0 - 4, opacity: .15, 'pointer-events': 'none' }, ctx.layer);
          let start; do { start = Math.floor(Math.random() * 8); } while ((8 - start) % 8 === target[i]);
          return rotator(ctx, { cx: CX, cy: CY, r0, r: r1, steps: 8, start: start * 45, el: g, ring, gain: 1.2, onRelease: check, mat: ctx.bg ? 'drop' : 'stone' });
        });
        el('circle', { cx: CX, cy: CY, r: 112 * K, fill: '#4a4038', stroke: '#1a1410', 'stroke-width': 6, filter: 'url(#m-stone)' }, ctx.layer);
        ctx.say('DV-01');
        function check() {
          if (rings.every((w, i) => (8 - w.snapped()) % 8 === target[i])) {
            ctx.sfx.rumble(); ctx.shake(6);
            ctx.layer.querySelector('#chan').setAttribute('opacity', 1);
            ctx.layer.querySelector('#chan').style.filter = `drop-shadow(0 0 10px ${RUNE})`;
            ctx.solve();
          }
        }
      },
    },

    /* 2 — The Bellows */
    {
      name: 'The Bellows', objective: 'Pump the bellows chain to bring the forge to white heat — and hold it there.',
      hints: ['Watch the gauge. The pale band is white heat.', 'Each pull adds heat; the forge cools slowly. Too far into red and the forge erupts.', 'Pull about once every two seconds once you reach the pale band, and stop pulling if the forge starts bubbling.'],
      build(ctx) {
        if (!ctx.state.mold) ctx.state.mold = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 3);
        ctx.svg(hall('vbg2') + `
          ${ART.on ? '' : `<path d="M650 820 L700 420 L1100 420 L1150 820 Z" fill="#2c241f" stroke="#4a3d33" stroke-width="8"/>
          <path d="M760 420 Q900 300 1040 420" fill="#1a1411"/>`}
          <ellipse id="fire" cx="${ART.on ? 866 : 900}" cy="${ART.on ? 440 : 540}" rx="${ART.on ? 110 : 170}" ry="70" fill="${MAG}" opacity=".2" style="mix-blend-mode:screen" filter="url(#m-glow)"/>
          <rect x="760" y="650" width="280" height="110" rx="12" fill="#3a3430" filter="url(#m-iron)"/>
          <g id="runes" opacity="0">${ctx.state.mold.map((k, i) => `<text x="${830 + i * 70}" y="725" text-anchor="middle" font-size="44" fill="${RUNE}" class="rune">${RUNES[k]}</text>`).join('')}</g>
          <rect x="776" y="666" width="248" height="78" rx="6" fill="#0e0a08"/><rect id="wax" x="782" y="672" width="236" height="66" rx="5" fill="#6a1a10" filter="url(#m-ivory)"/>
          ${txt(900, 800, 'casting mold, sealed in wax', { size: 18, op: .5 })}
          <rect x="1228" y="218" width="68" height="464" rx="14" fill="#5a4a3c" filter="url(#m-iron)"/><rect x="1240" y="230" width="44" height="440" rx="10" fill="#0a0806"/><rect x="1240" y="230" width="44" height="440" rx="10" fill="url(#glass)"/>
          <rect x="1244" y="${230 + 440 * (1 - .88)}" width="36" height="${440 * .12}" fill="#c0281a" opacity=".7"/>
          <rect x="1244" y="${230 + 440 * (1 - .86)}" width="36" height="${440 * .16}" fill="#fff7e0" opacity=".5"/>
          <rect id="heat" x="1250" y="670" width="24" height="0" fill="${MAG}" filter="url(#m-glow)"/>
          ${txt(1262, 700, 'HEAT', { size: 16, op: .6, cls: 'title' })}
          <rect x="420" y="180" width="140" height="300" fill="${MAG}" opacity="0" id="pzone"/>
          <g id="chain" filter="url(#m-iron)">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="490" cy="${120 + i * 34}" rx="${i % 2 ? 6 : 14}" ry="20" fill="none" stroke="#6a5e54" stroke-width="9"/>`).join('')}<circle cx="490" cy="448" r="30" fill="none" stroke="#6a5e54" stroke-width="12"/></g>
          ${txt(490, 520, 'pull', { size: 18, op: .5 })}
          ${vignette()}`);
        const L = ctx.layer, heatEl = L.querySelector('#heat'), fire = L.querySelector('#fire'), wax = L.querySelector('#wax');
        let heat = 10, melt = 0, warned = false;
        puller(ctx, { x: 420, y: 180, w: 140, h: 320, dist: 110, el: L.querySelector('#chain'), hl: L.querySelector('#pzone'), onPull: () => { heat += 11; ctx.sfx.whoosh(); } });
        ctx.say('DV-03');
        return { update(dt) {
          heat = Math.max(0, heat - dt * 3.2);
          heatEl.setAttribute('height', 4.4 * Math.min(100, heat)); heatEl.setAttribute('y', 670 - 4.4 * Math.min(100, heat));
          fire.setAttribute('opacity', 0.15 + heat / 120);
          fire.setAttribute('fill', heat > 70 ? '#fff2c0' : MAG);
          if (heat >= 72 && heat <= 88) { melt += dt; wax.setAttribute('opacity', Math.max(0, 1 - melt / 4)); }
          if (heat > 88) { fire.setAttribute('ry', 70 + Math.sin(performance.now() / 60) * 14); if (!warned) { warned = true; ctx.sfx.hiss(1.5); ctx.objective('The forge is bubbling — stop pumping!'); } }
          else if (warned && heat < 84) { warned = false; ctx.objective('Pump the bellows chain to bring the forge to white heat — and hold it there.'); }
          if (heat >= 100) ctx.die('The forge erupts. A wave of liquid fire rolls over the floor, and over you.');
          if (melt >= 4 && !ctx.solvedOnce) { L.querySelector('#runes').setAttribute('opacity', 1); ctx.objective('Three runes are engraved in the mold. Remember them.'); ctx.room.puzzles[1].holdAfter = 4; ctx.solve(); }
        } };
      },
    },

    /* 3 — The Magma Channels */
    {
      name: 'The Magma Channels', objective: 'Twist the channel stones to carry magma from the crucible to the mold, then pull the pour lever.',
      hints: ['Magma enters at the top-left and must leave at the bottom-right, into the mold.', 'If the grate under your feet glows, the current route ends on top of you. Do not pour.', 'Route: top row left to right, then straight down the right column.'],
      build(ctx) {
        const S = 160, OX = 640, OY = 210;
        const base = [[3, 11, 12], [3, 3, 5], [5, 7, 5]]; // solution as drawn; T at (0,1) can also send magma down toward the grate
        let rots; do { rots = base.map(r => r.map(() => Math.floor(Math.random() * 4))); } while (solvedWith(rots));
        function grid(rs) { return base.map((row, r) => row.map((m, c) => rotMask(m, rs[r][c]))); }
        function solvedWith(rs) { const f = flood(grid(rs), 0, 0, 1); return f.exits.some(([r, c, b]) => r === 2 && c === 2 && b === 4); }
        ctx.svg(hall('vbg3') + `
          <path d="M${OX + 30} 60 L${OX + 130} 60 L${OX + 110} 150 L${OX + 50} 150 Z" fill="#4a3f36" filter="url(#m-iron)"/><ellipse cx="${OX + 80}" cy="64" rx="48" ry="8" fill="${MAG}" filter="url(#m-glow)"/>${txt(OX + 80, 45, 'crucible', { size: 16, op: .6 })}
          <rect x="${OX + 2 * S + 30}" y="${OY + 3 * S + 10}" width="100" height="70" rx="8" fill="#4a3f36" filter="url(#m-iron)"/>${txt(OX + 2 * S + 80, OY + 3 * S + 110, 'key mold', { size: 16, op: .6 })}
          <g id="grate" filter="url(#m-iron)"><rect x="${OX + 10}" y="${OY + 3 * S + 10}" width="140" height="70" fill="#1a1411" stroke="#6b5a4b" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${OX + 25 + i * 22}" y1="${OY + 3 * S + 15}" x2="${OX + 25 + i * 22}" y2="${OY + 3 * S + 75}" stroke="#6b5a4b" stroke-width="4"/>`).join('')}</g>
          ${txt(OX + 80, OY + 3 * S + 110, 'you are standing here', { size: 16, op: .6 })}
          <rect x="1280" y="260" width="120" height="280" fill="${MAG}" opacity="0" id="lz"/>
          <rect x="1318" y="292" width="44" height="236" rx="14" fill="#4a3f36" filter="url(#m-iron)"/><rect x="1328" y="300" width="24" height="220" rx="8" fill="#0a0705"/>
          <g id="lever" filter="url(#m-iron)"><rect x="1334" y="290" width="12" height="60" fill="#5a4e44"/><rect x="1306" y="262" width="68" height="40" rx="18" fill="#6a2a14"/></g>
          ${txt(1340, 580, 'POUR', { size: 18, op: .7, cls: 'title' })}
          ${vignette()}`);
        const tiles = [];
        base.forEach((row, r) => row.forEach((m, c) => {
          const x = OX + c * S, y = OY + r * S;
          // the stone block is static (lit once); only the carved channel turns
          ctx.svg(`<rect x="${x + 5}" y="${y + 5}" width="${S - 10}" height="${S - 10}" rx="8" fill="#4a4038" filter="url(#m-stone)"/>`);
          const g = el('g', {}, ctx.layer);
          g.innerHTML = `<g transform="translate(${x} ${y})"><g transform="translate(1.5 1.5)" opacity=".35">${pipePath(m, S, '#ffcf9a', 38)}</g>${pipePath(m, S, '#140e0b', 38)}<g class="flow" opacity="0">${pipePath(m, S, '#ffb050', 30)}${pipePath(m, S, MAG, 22)}</g></g>`;
          const ring = el('rect', { x: x + 4, y: y + 4, width: S - 8, height: S - 8, rx: 10, fill: 'none', stroke: MAG, 'stroke-width': 4, opacity: .15 }, ctx.layer);
          tiles.push({ r, c, g, w: rotator(ctx, { cx: x + S / 2, cy: y + S / 2, r: S / 2 - 6, steps: 4, start: rots[r][c] * 90, el: g, ring, gain: 1.4, mat: 'drop' }) });
        }));
        const grate = ctx.layer.querySelector('#grate');
        let pouring = false;
        puller(ctx, { x: 1280, y: 260, w: 120, h: 300, dist: 120, el: ctx.layer.querySelector('#lever'), hl: ctx.layer.querySelector('#lz'), onPull: pour });
        const cur = () => { const rs = base.map(r => r.map(() => 0)); tiles.forEach(t => rs[t.r][t.c] = ((t.w.snapped() % 4) + 4) % 4); return rs; };
        function pour() {
          if (pouring) return; pouring = true; ctx.sfx.rumble();
          const f = flood(grid(cur()), 0, 0, 1);
          const toGrate = f.exits.some(([r, c, b]) => r === 2 && c === 0 && b === 4);
          const toMold = f.exits.some(([r, c, b]) => r === 2 && c === 2 && b === 4);
          f.order.forEach(([r, c, d]) => ctx.after(0.4 + d * 0.45, () => { tiles.find(t => t.r === r && t.c === c).g.querySelector('.flow').setAttribute('opacity', 1); ctx.sfx.hiss(0.4); }));
          const end = 0.6 + (Math.max(0, ...f.order.map(o => o[2])) + 1) * 0.45;
          ctx.after(end, () => {
            if (toGrate) ctx.die('The magma pours through the grate beneath your boots. The dwarves built their traps to be thorough.');
            else if (toMold) { ctx.objective('The key mold fills and slowly cools to iron.'); ctx.solve(); }
            else { ctx.sfx.wrong(); ctx.objective('The flow dies in a dead channel. Re-route and pour again.'); tiles.forEach(t => t.g.querySelector('.flow').setAttribute('opacity', 0)); pouring = false; }
          });
        }
        return { update() {
          if (pouring) return;
          const f = flood(grid(cur()), 0, 0, 1);
          const hot = f.exits.some(([r, c, b]) => r === 2 && c === 0 && b === 4);
          grate.style.filter = hot ? `drop-shadow(0 0 ${12 + Math.sin(performance.now() / 120) * 8}px ${MAG})` : '';
        } };
      },
    },

    /* 4 — The Gallery of Ancestors */
    {
      name: 'The Gallery of Ancestors', objective: 'Give each ancestor the ingot they carried in life. Read the epitaphs.',
      hints: ['The pips stamped on each ingot are its weight: 1, 2, 4 and 8.', 'Hild bore the lightest. Brannoc carried twice what his son Torvar could. Ulda carried more than anyone.', 'Hild: copper (1). Torvar: iron (2). Brannoc: silver (4). Ulda: mithril (8).'],
      build(ctx) {
        const S = [
          { n: 'BRANNOC', e: 'Brannoc carried twice what his son could.', want: 'silver' },
          { n: 'HILD', e: 'Hild bore the lightest burden, and complained the most.', want: 'copper' },
          { n: 'TORVAR', e: 'Torvar, son of Brannoc. Strong enough.', want: 'iron' },
          { n: 'ULDA', e: 'Ulda carried more than any who came before her.', want: 'mithril' },
        ];
        const SX = ART.on ? [185, 590, 995, 1400] : [260, 620, 980, 1340], PY = ART.on ? 455 : 545;
        const ING = [{ id: 'iron', c: '#7d7f86', w: 2 }, { id: 'mithril', c: '#cfe9ff', w: 8 }, { id: 'copper', c: '#c46a35', w: 1 }, { id: 'silver', c: '#d9d9d9', w: 4 }];
        ctx.svg(hall('vbg4') + `
          <g id="needle" style="transition:transform .8s" opacity="${ART.on ? 0 : 1}"><line x1="800" y1="70" x2="800" y2="190" stroke="#c8a24a" stroke-width="8"/><line x1="640" y1="110" x2="960" y2="110" stroke="#c8a24a" stroke-width="10"/></g>
          ${ART.on ? '' : '<circle cx="800" cy="110" r="14" fill="#c8a24a"/>'}
          ${S.map((s, i) => { const x = SX[i]; return `
            ${ART.on ? `<ellipse cx="${x}" cy="${PY}" rx="80" ry="22" fill="none" stroke="#f2d06b" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>` : `<path d="M${x - 70} 520 L${x - 50} 260 Q${x} 200 ${x + 50} 260 L${x + 70} 520 Z" fill="${STONE}" stroke="#4a3f37" stroke-width="5"/>
            <circle cx="${x}" cy="250" r="44" fill="#3a322c"/><path d="M${x - 40} 270 Q${x} 340 ${x + 40} 270" fill="#4a3f37"/>
            <line x1="${x - 90}" y1="540" x2="${x + 90}" y2="540" stroke="#8a7a5a" stroke-width="6"/>
            <path d="M${x - 70} 560 Q${x} 600 ${x + 70} 560" fill="#6b5a3c" stroke="#8a7a5a" stroke-width="4"/>`}
            <rect x="${x - 150}" y="612" width="300" height="122" rx="8" fill="#000" opacity="${ART.on ? .6 : 0}"/>
            ${txt(x, 640, s.n, { size: 20, cls: 'title', fill: '#c8a24a' })}
            <foreignObject x="${x - 140}" y="650" width="280" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#d8c8a8;font:italic 17px Spectral,serif;text-align:center;opacity:.8">${s.e}</div></foreignObject>`; }).join('')}
          <rect x="520" y="760" width="560" height="110" rx="10" fill="#4a3424" filter="url(#m-wood)"/><rect x="536" y="774" width="528" height="82" rx="6" fill="#1a110a"/>
          ${vignette()}`);
        const pans = S.map((s, i) => ({ x: SX[i], y: PY, r: 90, id: s.n, want: s.want, held: null }));
        const items = ING.map((g, i) => {
          const e = el('g', {}, ctx.layer);
          e.innerHTML = `<g filter="url(#m-${g.id === 'iron' ? 'iron' : g.id === 'copper' ? 'copper' : 'brass'})"><path d="M-50 -10 L-36 -34 L36 -34 L50 -10 Z" fill="${g.c}"/></g>${Array.from({ length: g.w }, (_, k) => `<circle cx="${-30 + (k % 4) * 20}" cy="${-26 + Math.floor(k / 4) * 10}" r="3.2" fill="#000" opacity=".5"/>`).join('')}`;
          const d = draggable(ctx, { el: e, x: 600 + i * 135, y: 830, r: 60, targets: pans,
            onPick: w => pans.forEach(p => { if (p.held === w) p.held = null; }),
            onDrop: (w, t) => { if (t.held) return false; t.held = w; ctx.after(0.1, check); } });
          d.id = g.id; return d;
        });
        const needle = ctx.layer.querySelector('#needle');
        function check() {
          const placed = pans.filter(p => p.held).length;
          const right = pans.filter(p => p.held && p.held.id === p.want).length;
          needle.setAttribute('transform', `rotate(${(4 - right) * 9 * (placed % 2 ? -1 : 1)} 800 110)`);
          if (right === 4) { needle.setAttribute('transform', 'rotate(0 800 110)'); ctx.sfx.rumble(); ctx.shake(5); ctx.objective('The balance levels. The floor folds away into a stair.'); ctx.solve(); }
          else if (placed === 4) { ctx.sfx.grind(); ctx.objective('The great balance tips and groans. Something is wrong.'); }
        }
        void items;
      },
    },

    /* 5 — The Sentinel Walk */
    {
      name: 'The Sentinel Walk', objective: 'Cross the stair. Close your hand to walk while the sentinels are dark. Freeze when they light.',
      hints: ['Amber flicker means the eyes are about to open.', 'While the eyes are lit, open your hand and keep it perfectly still.', 'Grab to walk during darkness; release and freeze the moment you see amber.'],
      build(ctx) {
        ctx.svg(backdrop('vbg5', '#0b0908', '#1a120c') + `
          ${ART.on ? '' : Array.from({ length: 9 }, (_, i) => { const y = 880 - i * 70, w = 1300 - i * 120; return `<rect x="${800 - w / 2}" y="${y - 40}" width="${w}" height="40" fill="${i % 2 ? '#211a15' : '#2a221c'}"/>`; }).join('')}
          ${(ART.on ? [[453, 142], [1148, 142]] : [[420, 170], [1180, 170]]).map(([x, y]) => `<g>${ART.on ? '' : `<rect x="${x - 70}" y="80" width="140" height="300" rx="20" fill="#2c2520" stroke="#4a3f37" stroke-width="6"/>`}<circle class="eye" cx="${x}" cy="${y}" r="${ART.on ? 24 : 30}" fill="#1a1411" filter="url(#m-glow)"/><path class="beam" d="M${x} ${y} L${800 - 500} 900 L${800 + 500} 900 Z" fill="${RUNE}" opacity="0"/></g>`).join('')}
          <rect x="560" y="40" width="480" height="20" rx="10" fill="#1a1411"/><rect id="prog" x="560" y="40" width="0" height="20" rx="10" fill="${MAG}"/>
          ${vignette(.85)}`);
        const eyes = [...ctx.layer.querySelectorAll('.eye')], beams = [...ctx.layer.querySelectorAll('.beam')], prog = ctx.layer.querySelector('#prog');
        const still = stillness(ctx, { threshold: 170 });
        let phase = 'dark', t = 0, p = 0, walkSnd = 0;
        const dur = { dark: 2.8, warn: 1.0, lit: 2.4 };
        return { update(dt) {
          t += dt;
          if (t > dur[phase]) { t = 0; phase = phase === 'dark' ? 'warn' : phase === 'warn' ? 'lit' : 'dark'; if (phase === 'warn') ctx.sfx.hum(); if (phase === 'lit') ctx.sfx.ping(); }
          const col = phase === 'dark' ? '#1a1411' : phase === 'warn' ? (Math.sin(performance.now() / 50) > 0 ? '#ffb347' : '#1a1411') : RUNE;
          eyes.forEach(e => e.setAttribute('fill', col));
          beams.forEach(b => b.setAttribute('opacity', phase === 'lit' ? .18 : 0));
          if (phase !== 'lit' && ctx.input.grasp && ctx.input.present) { p += dt * 0.11; walkSnd += dt; if (walkSnd > .5) { walkSnd = 0; ctx.sfx.thud(); } }
          if (phase === 'lit' && t > 0.3 && (still.moving || ctx.input.grasp)) ctx.die('A sentinel\u2019s eye flares. The bolt is the last thing you see.');
          prog.setAttribute('width', 480 * Math.min(1, p));
          if (p >= 1) { ctx.objective('You reach the bottom of the stair. The Vault Heart waits.'); ctx.solve(); }
        } };
      },
    },

    /* 6 — The Vault Heart */
    {
      name: 'The Vault Heart', objective: 'Set the cast key in the lock. Then turn the great wheel by ear.',
      hints: ['The three runes from the casting mold are the combination, in order.', 'Turn left (counter-clockwise) to the first rune, right to the second, left to the third. Pause on each until it clanks.', 'If it grinds instead of clanks, you arrived from the wrong direction. Three grinds wake the Warden. Two hands on the wheel turn it faster.'],
      holdAfter: 3,
      build(ctx) {
        const mold = ctx.state.mold || [4, 1, 6];
        const CX = ART.on ? 680 : 800, CY = ART.on ? 340 : 410, KH = ART.on ? 700 : 800;
        ctx.svg(hall('vbg6') + `
          ${ART.on ? '' : `<circle cx="${CX}" cy="${CY}" r="360" fill="#1d1814" stroke="#3a2f27" stroke-width="14"/>`}
          <g id="gears" opacity=".35">${[[260, 120], [1340, 160], [200, 760], [1400, 740]].map(([x, y], i) => `<g style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="90" fill="none" stroke="#6b5a4b" stroke-width="22" stroke-dasharray="20 14"/></g>`).join('')}</g>
          <path d="M${CX - 20} ${CY - 330} L${CX + 20} ${CY - 330} L${CX} ${CY - 298} Z" fill="${RUNE}"/>
          <rect x="1180" y="560" width="300" height="170" rx="14" fill="#5a4e44" filter="url(#m-stone)"/>
          ${txt(1330, 600, 'casting mold', { size: 16, op: .6 })}
          <g filter="url(#m-engrave)">${mold.map((k, i) => `<text x="${1250 + i * 70}" y="680" text-anchor="middle" font-size="44" fill="#1a140f" class="rune">${RUNES[k]}</text>`).join('')}</g>
          <rect x="${CX - 30}" y="${KH}" width="60" height="70" rx="8" fill="#5a4e44" filter="url(#m-iron)"/>
          <circle id="hole" cx="${CX}" cy="${KH + 25}" r="12" fill="#000"/>
          ${vignette()}`);
        const wheelG = el('g', {}, ctx.layer);
        wheelG.innerHTML = `<circle cx="${CX}" cy="${CY}" r="300" fill="none" stroke="#4e4339" stroke-width="34"/><circle cx="${CX}" cy="${CY}" r="222" fill="none" stroke="#3e352d" stroke-width="40"/>
          ${Array.from({ length: 8 }, (_, k) => { const a = k * 45 * Math.PI / 180; return `<line x1="${CX + Math.sin(a) * 70}" y1="${CY - Math.cos(a) * 70}" x2="${CX + Math.sin(a) * 290}" y2="${CY - Math.cos(a) * 290}" stroke="#55493e" stroke-width="26" stroke-linecap="round"/><circle cx="${CX + Math.sin(a) * 300}" cy="${CY - Math.cos(a) * 300}" r="11" fill="#7a6a58"/>`; }).join('')}
          ${['#a8906c', '#140e0a'].map((f, L) => RUNES.map((rn, k) => { const a = (k * 45 + 22.5) * Math.PI / 180, px = CX + Math.sin(a) * 222 + (L ? 0 : 1.5), py = CY - Math.cos(a) * 222 + 14 + (L ? 0 : 1.5); return `<text x="${px}" y="${py}" text-anchor="middle" font-size="40" fill="${f}" opacity="${L ? 1 : .45}" class="rune" transform="rotate(${k * 45 + 22.5} ${px} ${py})">${rn}</text>`; }).join('')).join('')}
          <circle cx="${CX}" cy="${CY}" r="78" fill="#5a4e44"/><circle cx="${CX}" cy="${CY}" r="34" fill="#2a221c"/>`;
        const ring = el('circle', { cx: CX, cy: CY, r: 300, fill: 'none', stroke: MAG, 'stroke-width': 8, opacity: .15 }, ctx.layer);
        const keyG = el('g', {}, ctx.layer);
        keyG.innerHTML = `<g filter="url(#m-iron)"><circle cx="0" cy="-30" r="26" fill="none" stroke="#6e6258" stroke-width="12"/><rect x="-7" y="-6" width="14" height="62" fill="#6e6258"/><rect x="0" y="32" width="20" height="10" fill="#6e6258"/><rect x="0" y="16" width="14" height="8" fill="#6e6258"/></g>`;
        let keyIn = false, stage = 0, strikes = 0, pauseT = 0, lastEval = 0, dirAcc = 0;
        const wheel = rotator(ctx, { cx: CX, cy: CY, r: 300, r0: 70, el: wheelG, ring, gain: 1.0, mat: 'iron', onChange: (w, d) => { dirAcc = dirAcc * 0.9 + d; } });
        wheel.locked = true;
        draggable(ctx, { el: keyG, x: 1330, y: 470, r: 60, targets: [{ x: CX, y: KH, r: 80 }], onDrop: (kw) => {
          kw.locked = true; keyIn = true; wheel.locked = false; keyG.style.opacity = .9; ctx.sfx.clank();
          ctx.objective('The key turns. Now the wheel: left to the first rune, right to the second, left to the third.');
          ctx.say('DV-04');
        } });
        const want = [[mold[0], -1], [mold[1], 1], [mold[2], -1]];
        return { update(dt) {
          if (!keyIn || ctx.solvedOnce) return;
          const v = wheel.value, k = ((Math.round(-v / 45) % 8) + 8) % 8, off = Math.abs(((v % 45) + 45) % 45 - (((v % 45) + 45) % 45 > 22.5 ? 45 : 0));
          const slow = Math.abs(wheel.speed) < 25;
          if (off < 9 && slow && Math.abs(dirAcc) > 3 && Math.abs(v - lastEval) > 25) pauseT += dt; else pauseT = 0;
          if (pauseT > 0.8) {
            pauseT = 0; lastEval = v;
            const [tk, td] = want[stage];
            const dir = Math.sign(dirAcc);
            if (k === tk && dir === td) {
              stage++; ctx.sfx.clank(); ctx.shake(4);
              if (stage === 3) {
                ctx.sfx.rumble();
                ctx.layer.querySelectorAll('#gears g').forEach((g, i) => g.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${i % 2 ? -360 : 360}deg)` }], { duration: 3000, iterations: 2 }));
                ctx.layer.querySelector('#gears').setAttribute('opacity', 1);
                wheelG.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-900px)' }], { duration: 2600, fill: 'forwards', delay: 600 });
                ctx.objective('The tumblers fall. The great door rolls aside.');
                ctx.solve();
              } else ctx.objective(`Clank. ${stage === 1 ? 'Now turn right to the second rune.' : 'Now left, to the last rune.'}`);
            } else if (k === tk) {
              strikes++; ctx.sfx.grind(); ctx.shake(10);
              ctx.objective(`A grinding shudder — wrong direction. (${strikes}/3)`);
              if (strikes >= 3) ctx.die('Iron grinds on iron. Somewhere above, the Warden\u2019s eyes open early.');
            }
          }
        } };
      },
    },
  ],
};
