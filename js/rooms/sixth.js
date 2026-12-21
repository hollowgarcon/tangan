// Room — The Sixth Box. It only appears when the other five are open.
// One box, five seals. Each seal is broken with the rule of one of the five rooms, and the whole picture changes to that room's look.
import dalang from './dalang.js'; import sub from './sub.js'; import seance from './seance.js'; import vault from './vault.js'; import halcyon from './halcyon.js';
const LOOKS = { shadow: dalang, dark: sub, pull: seance, heat: vault, human: halcyon };
const ORDER = ['shadow', 'dark', 'pull', 'heat', 'human'];
const LINES = {
  'SX-00': { v: 'keeper', text: 'You opened all five. Nobody opens all five. This one I kept under the counter.' },
  'SX-01': { v: 'keeper', text: 'You have met every one of these locks before. Your hands remember, even if you do not.' },
  'SX-02': { v: 'keeper', text: 'Six boxes, and you never once asked what was inside them. Good. The shop is yours. Lock up when you leave.' },
};
const GOAL = {
  shadow: 'A shadow grows as it nears the lamp.', dark: 'It is looking for light.', pull: 'Let it move your hand.',
  heat: 'What you hold too long burns you.', human: 'How many boxes have you opened?',
};
const NUDGE = {
  shadow: ['', 'Cover the ring on the wall with your hand\u2019s shadow. Reach in or pull back until it is the same size.', 'Cover the ring on the wall with your hand\u2019s shadow. Press \u2191 or \u2193 until it is the same size.'],
  dark: ['', 'Close your hand and keep still until the eye shuts.', 'Hold the button down and keep still until the eye shuts.'],
  pull: ['', 'Keep your hand on the seal while it wanders.'],
  heat: ['', 'Close your hand on the glowing seal to melt it. Let go before you burn, then go again.', 'Hold the button on the glowing seal to melt it. Let go before you burn, then go again.'],
  human: ['', 'Show five fingers.', 'Press the 5 key.'],
};
export default {
  ...dalang, id: 'sixth', secret: true, music: 'dalang', title: 'The Sixth Box', tag: 'the last one', first: 'shadow', total: 420,
  voices: { keeper: 'The Shopkeeper' }, lines: LINES, nudge: NUDGE, goal: GOAL, lang: 'en-GB',
  story: 'The shelf is empty. The shopkeeper reaches under the counter and sets down a sixth box, sealed five times over.',
  cam: { pos: [0, 2.0, 7.4], look: [0, 1.75, 0], par: 0.35, zoom: 0.6 }, mapHand: undefined, flatHand: false, grab: undefined,
  win: { title: 'The shop is yours', tag: 'Six boxes. One pair of hands.', line: 'SX-02', lineDelay: 1200, delay: 9 },
  lose: { title: 'Closing time', tag: 'The shutters came down. The sixth box will be on the counter tomorrow night.', quiet: true, delay: 4 },
  build(E) {
    const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box;
    const WOOD = mat(0x8c8c8c, { emissive: 0x1c1c1c }), DARK = mat(0x3a3a3a, { emissive: 0x0e0e0e }), PALE = mat(0xcfcfcf, { emissive: 0x202020 });   // neutral greys: each look brings its own colour
    const RED = new THREE.MeshBasicMaterial({ color: 0xff0000 }), DONE = new THREE.MeshBasicMaterial({ color: 0xffffff }), BLACK = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const WZ = -0.6, L = V3(0, 2.1, 3.0);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), PALE); wall.position.set(0, 2.6, WZ); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), DARK); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    box(6.4, 0.16, 1.6, DARK, 0, 0.72, 0.1); for (const x of [-2.9, 2.9]) box(0.2, 0.72, 0.2, DARK, x, 0.36, 0.5);
    // the box: a lid that lifts, and five seals across its face
    const BX = V3(0, 1.35, -0.05), FZ = 0.22;
    box(2.6, 1.0, 0.5, WOOD, BX.x, BX.y, BX.z); for (const x of [-1.3, 1.3]) box(0.1, 1.06, 0.56, DARK, x, BX.y, BX.z);
    const lid = new THREE.Group(); lid.position.set(0, 1.85, -0.3); scene.add(lid);
    { const l = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.2, 0.6), DARK); l.position.set(0, 0.1, 0.25); l.castShadow = true; lid.add(l); }
    E.sigil(0.34, 0, 1.68, FZ + 0.012, '#ffffff');
    const glow = new THREE.PointLight(0xfff0c8, 0, 6, 1.4); glow.position.set(0, 2.0, 0.2); scene.add(glow);
    const seals = ORDER.map((_, i) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 20), BLACK); o.rotation.x = Math.PI / 2; o.position.set(-0.92 + i * 0.46, 1.2, FZ + 0.03); scene.add(o); return o; });
    const home = seals.map(o => o.position.clone());
    // lamp for real shadows, and the ring a shadow must fill
    scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 1.5));
    const lamp = new THREE.SpotLight(0xffffff, 60, 16, 0.7, 0.5, 1.0); lamp.position.copy(L); lamp.target.position.set(0, 2.2, WZ); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.001; scene.add(lamp, lamp.target);
    const TS = V3(-2.0, 2.95, WZ + 0.02), TT = 2.1;            // where the shadow must fall, and how big (as a multiple of the hand)
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.50, 0.56, 40), RED); ring.position.copy(TS); scene.add(ring);
    const shadowOf = P => { const t = (L.z - WZ) / Math.max(0.2, L.z - P.z); return { x: L.x + (P.x - L.x) * t, y: L.y + (P.y - L.y) * t, t }; };
    let k = 0, dwell = 0, safe = 0, spd = 0, on = 0, melt = 0, scald = 0, numb = 0, five = 0, open = 0, ph = Math.random() * 6;
    const HE = () => E.handMat.emissive.clone(); let base = HE(); const HOT = new THREE.Color(1, 0.35, 0);
    ['seal', 'lidopen', 'burn'].forEach(n => A.sample(n, null, 0));
    E.after(1.0, () => E.say('SX-00')); E.after(9, () => E.stage === 'shadow' && E.say('SX-01'));
    const next = () => {
      seals[k].material = DONE; seals[k].position.copy(home[k]); seals[k].scale.set(1, 1, 1); A.sample('seal', A.sfx.gong, 0.9); E.progress(); k++;
      ring.visible = false; E.setStage('pause');
      if (k === ORDER.length) return E.after(1.2, () => { open = 0.001; A.sample('lidopen', A.sfx.solve); E.end(true); });
      E.after(1.4, () => { const id = ORDER[k]; E.setLook(LOOKS[id]); base = HE(); A.music(LOOKS[id].id, 0.4, LOOKS[id].id); E.setStage(id); });
    };
    return {
      update(dt, tt, live) {
        const st = E.stage, s = seals[Math.min(k, 4)];
        if (live && k < 5 && st !== 'pause') s.material = RED;
        if (live && st === 'shadow') {
          const sh = shadowOf(HP), off = Math.hypot(sh.x - TS.x, sh.y - TS.y), fit = off < 0.32 && Math.abs(sh.t / TT - 1) < 0.14;
          dwell = fit ? dwell + dt : 0; ring.scale.setScalar(1 + (fit ? 0.06 * Math.sin(tt * 20) : 0)); if (off < 0.6) E.progress();
          if (dwell > 0.7) next();
        }
        if (live && st === 'dark') {
          spd += (HV.length() - spd) * Math.min(1, dt * 4); const ok = input.present && input.grasp && spd < 1.6;
          s.scale.set(1.7, 1, 0.25 + (ok ? Math.max(0.1, 1 - safe / 4) : 1.25)); lamp.intensity += ((input.grasp ? 0 : 60) - lamp.intensity) * Math.min(1, dt * 9);
          if (ok) { safe += dt; E.progress(); } else { if (safe > 1.2) { E.scare(0.35); } safe = 0; }
          if (safe > 4) { lamp.intensity = 60; next(); }
        } else if (st !== 'dark') lamp.intensity += (60 - lamp.intensity) * Math.min(1, dt * 6);
        if (live && st === 'pull') {
          const a = tt * 0.9 + ph; s.position.set(Math.sin(a) * 1.5 + Math.sin(a * 2.3) * 0.4, 1.9 + Math.cos(a * 1.3) * 0.75, FZ + 0.03);
          const near = Math.hypot(HP.x - s.position.x, HP.y - s.position.y) < 0.42; on = clamp(on + dt * (near ? 1 : -0.6), 0, 5); s.scale.setScalar(1 + on * 0.16); if (near) E.progress();
          if (on >= 5) next();
        }
        if (live && st === 'heat') {
          if (numb > 0) { numb -= dt; input.grasp = false; }
          const near = Math.hypot(HP.x - s.position.x, HP.y - s.position.y) < 0.4, hot = near && input.grasp;
          scald = clamp(scald + dt * (hot ? 1 / 2.4 : -1 / 1.2), 0, 1); E.handMat.emissive.copy(base).lerp(HOT, scald);
          if (hot) { melt += dt; E.progress(); if (Math.random() < 0.08) A.sfx.hiss(0.2); }
          if (scald >= 1 && numb <= 0) { numb = 1.2; scald = 0.5; E.shake(0.6); A.sample('burn', () => A.sfx.hiss(0.9)); E.goal('Burned. Let go sooner.'); }
          s.scale.setScalar(Math.max(0.25, 1.5 - melt / 6 * 1.25)); if (melt >= 6) { E.handMat.emissive.copy(base); next(); }
        }
        if (live && st === 'human') { five = input.fingers === 5 ? five + dt : 0; s.scale.setScalar(1 + five); if (input.fingers > 0 && input.fingers !== 5 && Math.random() < dt * 2) E.shake(0.15); if (five > 0.8) next(); }
        if (open > 0) { open = Math.min(1, open + dt * 0.4); lid.rotation.x = -open * 1.25; glow.intensity = open * 40; E.lift = open * 0.35; }
      },
      skip() { const st = E.stage; if (ORDER.includes(st)) next(); },
    };
  },
};
