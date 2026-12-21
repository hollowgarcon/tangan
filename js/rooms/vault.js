// Room — The Deepforge Vault. A dead dwarven hold, a key nobody has any more, and a Warden waking up.
// The hand rule: one hand burns and the other freezes. The hand on your right is fire, the hand on your left is frost.
// An open hand pours it out; a closed hand holds it in. Nothing in this room is picked up.
// Look: flat colour and a pen line, no shading at all — a bande-dessinée panel you can reach into (after Sable).
const LINES = {
  'DV-00': { v: 'stone', text: 'The Vault Heart lies at the bottom of this hold, thief. It opens only to a Deepforge key, and none survived. So you will forge one.' },
  'DV-01': { v: 'stone', text: 'Three hundred years this hold has slept, thief. The Warden sleeps lighter.' },
  'DV-03': { v: 'stone', text: 'Feed the fire slow. Deepforge steel was never rushed.' },
  'DV-05': { v: 'warden', text: 'IN. TRU. DER.' },
  'DV-13': { v: 'stone', text: 'The Vault Heart. Three hundred years, and it opens for a thief.' },
  'DV-20': { v: 'stone', text: 'You carry both, then. Fire in one hand, frost in the other. Open a hand to let it out.' },
  'DV-21': { v: 'stone', text: 'Heat it white, then quench it before it slumps. Three teeth, thief.' },
  'DV-22': { v: 'stone', text: 'It is awake. Hold it in frost, and burn the lock open. Both hands. Now.' },
};
const NUDGE = {
  gate: ['', 'The chain on the left is red hot: open your left hand over it to freeze it. The lock on the right is cased in ice: open your right hand over it.', 'Left half of the room is frost, right half is fire. Hold Space to leave a hand where yours is, then move the other.'],
  forge: ['', 'Open your right hand on the key until it glows white. Then close it, and open your left hand to quench it.', 'Hover right of centre to heat. Press to stop. Hover left of centre to quench.'],
  warden: ['', 'Left hand open on the Warden to freeze it. Right hand open on the lock at the same time.', 'Pin a hand on the Warden with Space, then hold the pointer on the lock.'],
};
const GOAL = {
  gate: 'A chain too hot to touch. A lock cased in ice.', forge: 'Three teeth. White heat, then frost.', warden: 'Freeze it. Burn the lock. Both at once.',
};
export default {
  handStyle: { th: 1.2, op: 1 }, id: 'vault', title: 'The Deepforge Vault', tag: 'heist', first: 'gate', total: 420, look: 3, px: 1,
  pal: ['#14121a', '#2a2c36', '#4a4e5a', '#e8b84a', '#f4ead0'], hand: [0xf4ead0, 0x6a5a40],
  css: { night: '#14121a', plum: '#2a2c36', sogan: '#b8421a', gold: '#e8b84a', cream: '#f4ead0' },
  fonts: ["'Uncial Antiqua',serif", "'IM Fell English',serif"],
  voices: { stone: 'The Rune-Stone', warden: 'The Warden' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'You are a thief in a dwarven hold that has been dead for three hundred years. You came with nothing in your hands. That turns out not to be true.',
  cam: { pos: [0, 1.9, 7.4], look: [0, 1.85, 0], par: 0.3, zoom: 0.8 },
  win: { title: 'The Vault Heart', tag: 'It opens for the first time in three hundred years.', line: 'DV-13', delay: 5.5 },
  lose: { title: 'The Warden', tag: 'Your frost hand closed, and it took one more step.', line: 'DV-05', lineDelay: 300, scare: 0.9, delay: 3.6 },
  sfx: { clank: 'v_clank', grind: 'v_grind', gong: 'v_gong', whoosh: 'v_bellows', hiss: 'v_hiss', thud: 'v_thud', tap: 'v_step', solve: 'v_solve', wrong: 'v_wrong' },
  deaths: { slag: { title: 'Slag', tag: 'Three keys ruined. The noise of the third one woke it.', line: 'DV-05', lineDelay: 300, scare: 0.9, delay: 3.4 } },
  build(E) {
    const { THREE, V3, clamp, input, A, HP } = E, scene = E.scene, mat = E.mat, box = E.box;
    const flat = c => new THREE.MeshBasicMaterial({ color: c });
    const STONE = mat(0x4a4e5a, { emissive: 0x2a2c36 }), DARK = mat(0x2a2c36, { emissive: 0x14121a }), IRON = mat(0x6a6e7a, { emissive: 0x3a3e4a });
    const FIRE = 0xff8a2a, HOT = 0xfff0c0, ICE = 0x7ac8f0, COLD = 0xd8f4ff, RED = 0xd8421a;
    scene.add(new THREE.HemisphereLight(0xfff0d8, 0x4a4e5a, 2.2));
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), STONE); wall.position.set(0, 3, -2.4); scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), DARK); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    for (const x of [-4.2, 4.2]) box(1.0, 7, 1.0, DARK, x, 3.5, -1.6);
    // the vault door: a great round slab with a keyhole
    const door = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.3, 36), IRON); door.rotation.x = Math.PI / 2; door.position.set(0, 2.35, -2.1); scene.add(door);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.12, 8, 36), DARK); rim.position.set(0, 2.35, -1.95); scene.add(rim);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), flat(0x14121a)); hole.position.set(0, 2.35, -1.94); scene.add(hole);
    E.sigil?.(0.5, 0, 3.3, -1.93, '#e8b84a');
    // two seals. Left: a chain glowing red hot. Right: a lock inside a block of ice.
    const chainM = flat(RED), chain = new THREE.Group(); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 6, 12), chainM); l.position.set(-0.3 + i * 0.12, -i * 0.24, 0); l.rotation.y = i % 2 ? 1.2 : 0; chain.add(l); } chain.position.set(-1.75, 2.75, -1.5); scene.add(chain);
    const lock = box(0.42, 0.5, 0.3, IRON, 1.75, 2.1, -1.5), iceM = new THREE.MeshBasicMaterial({ color: ICE, transparent: true, opacity: 0.85 }), ice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), iceM); ice.position.copy(lock.position); scene.add(ice);
    const SEAL = [{ p: V3(-1.9, 2.15, 0), need: 'ice', t: 0, done: false }, { p: V3(1.75, 2.1, 0), need: 'fire', t: 0, done: false }];
    // the anvil, and the key blank on it
    const anvil = box(1.5, 0.5, 0.9, IRON, 0, 0.95, 0.2); box(0.9, 0.7, 0.6, DARK, 0, 0.35, 0.2); anvil.visible = true;
    const keyM = flat(0x4a4e5a), key = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.12), keyM), bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 14), keyM); bow.position.x = -0.62; key.add(shaft, bow);
    const teeth = [0, 1, 2].map(i => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.12), flat(0x2a2c36)); t.position.set(0.12 + i * 0.17, -0.16, 0); t.visible = false; key.add(t); return t; });
    const KEYP = V3(0, 1.45, 0.2); key.position.copy(KEYP); key.visible = false; scene.add(key);
    const gauge = [0, 1, 2].map(i => { const g = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), flat(0x2a2c36)); g.position.set(-0.3 + i * 0.3, 0.95, 0.66); scene.add(g); g.visible = false; return g; });
    // the Warden: slag and iron in the shape of a dwarf twice your height, with a furnace where a face would be
    const W = new THREE.Group(), WM = flat(0x2a2c36), WE = flat(RED); const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.9), WM); body.position.y = 1.5; const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.7), WM); head.position.y = 2.8;
    const eye = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.16), WE); eye.position.set(0, 2.82, 0.36); const armL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.7, 0.5), WM); armL.position.set(-1.0, 1.5, 0.1); const armR = armL.clone(); armR.position.x = 1.0;
    const belly = new THREE.Mesh(new THREE.CircleGeometry(0.34, 14), WE); belly.position.set(0, 1.6, 0.46); W.add(body, head, eye, armL, armR, belly); W.position.set(-2.4, -3.4, -1.2); scene.add(W);
    // what comes out of your hands
    const aura = c => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.9 }); const parts = [0, 1, 2, 3].map(i => { const s = new THREE.Mesh(c === FIRE ? new THREE.ConeGeometry(0.11, 0.42, 5) : new THREE.OctahedronGeometry(0.1, 0), m); g.add(s); return s; }); g.visible = false; scene.add(g); return { g, parts, m, lv: 0 }; };
    const flame = aura(FIRE), frost = aura(ICE);
    const colA = new THREE.Color(), colB = new THREE.Color();
    let tooth = 0, heat = 0, over = 0, quench = 0, ruined = 0, wz = 0, frozen = 0, burn = 0, woke = false, opened = 0, side = 1, hissT = 0, stepT = 0;
    E.after(1.0, () => E.say('DV-00')); E.after(9, () => { if (E.stage === 'gate') E.say('DV-20'); });
    const near = (h, p, r) => h && Math.hypot(h.pos.x - p.x, h.pos.y - p.y) < r;
    const startForge = () => { E.setStage('forge'); key.visible = true; gauge.forEach(g => g.visible = true); A.sfx.solve?.(); E.say('DV-21'); };
    const startWarden = () => { E.setStage('warden'); woke = true; wz = 0; E.scare(0.7); E.say('DV-05'); E.after(2.6, () => E.say('DV-22')); gauge.forEach(g => g.visible = false); };
    return {
      get teeth() { return tooth; }, get dbg() { return [heat, over, quench, ruined, side].map(v => +v.toFixed(2)); }, get wz() { return wz; }, get burn() { return burn; },
      update(dt, tt, live) {
        const st = E.stage;
        // which hand is which: the one further right burns, the one further left freezes; a hand alone takes the side of the room it is on
        const a = input.present ? { pos: HP, open: !input.grasp } : null, b = E.other.on ? { pos: E.other.pos, open: !input.other?.grasp } : null;
        let fire = null, frostH = null;
        if (a && b) { if (a.pos.x >= b.pos.x) { fire = a; frostH = b; } else { fire = b; frostH = a; } }
        else if (a) { if (side > 0 ? a.pos.x < -0.25 : a.pos.x > 0.25) side = -side; if (side > 0) fire = a; else frostH = a; }
        for (const [au, h, up] of [[flame, fire, 1], [frost, frostH, 0]]) {
          au.g.visible = !!h; if (!h) continue; au.lv += ((h.open ? 1 : 0.18) - au.lv) * Math.min(1, dt * 10); au.g.position.copy(h.pos); au.g.position.z += 0.15;
          au.parts.forEach((s, i) => { const k = au.lv * (0.75 + 0.35 * Math.sin(tt * (9 + i * 3) + i * 2)); if (up) { s.position.set((i - 1.5) * 0.13, 0.32 + 0.16 * k, 0); s.scale.set(k, k * 1.5, k); } else { const an = tt * 1.6 + i * 1.57; s.position.set(Math.cos(an) * 0.34, 0.12 + Math.sin(an) * 0.34, 0); s.scale.setScalar(k * 1.3); s.rotation.set(tt * 2, tt * 3 + i, 0); } });
        }
        const fOn = fire && fire.open, iOn = frostH && frostH.open;
        chain.rotation.z = Math.sin(tt * 2) * 0.03; ice.rotation.y = tt * 0.2;
        // the Warden rises when it wakes, and walks at you
        if (woke) { W.position.y += (0 - W.position.y) * Math.min(1, dt * 1.6); W.position.z = -1.2 + wz * 2.6; W.position.x = -2.3 + Math.sin(tt * 0.5) * 0.5 + wz * 0.5; W.scale.setScalar(1 + wz * 0.35);
          colA.setHex(RED).lerp(colB.setHex(ICE), clamp(frozen, 0, 1)); WE.color.copy(colA); colA.setHex(0x2a2c36).lerp(colB.setHex(COLD), clamp(frozen, 0, 1) * 0.7); WM.color.copy(colA); armL.rotation.x = armR.rotation.x = -wz * 1.1 * (1 - clamp(frozen, 0, 1)); }
        if (!live) return;
        if (st === 'gate') {
          for (const s of SEAL) { if (s.done) continue; const right = s.need === 'fire' ? fOn && near(fire, s.p, 0.8) : iOn && near(frostH, s.p, 0.8), wrong = s.need === 'fire' ? iOn && near(frostH, s.p, 0.8) : fOn && near(fire, s.p, 0.8);
            if (right) { s.t += dt / 2.2; E.progress(); if ((hissT -= dt) < 0) { hissT = 0.5; A.sample('hiss', A.sfx.tap, 0.35); } } else if (wrong) s.t = Math.max(0, s.t - dt); else s.t = Math.max(0, s.t - dt * 0.15);
            if (s.t >= 1) { s.done = true; A.sample('clank', A.sfx.solve, 0.8); E.shake(0.3); } }
          colA.setHex(RED).lerp(colB.setHex(0x4a4e5a), clamp(SEAL[0].t, 0, 1)); chainM.color.copy(colA); if (SEAL[0].done) { chain.position.y -= dt * 4; chain.rotation.z += dt * 2; }
          ice.scale.setScalar(Math.max(0.001, 1 - SEAL[1].t)); if (SEAL[1].done) { lock.position.y -= dt * 3; lock.rotation.z += dt * 3; }
          if (SEAL[0].done && SEAL[1].done && !opened) { opened = 1; E.after(1.1, startForge); }
        }
        if (st === 'forge') {
          const onKey = h => near(h, KEYP, 0.95), f = fOn && onKey(fire), c = iOn && onKey(frostH);
          if (f && !c) { heat = Math.min(1.5, heat + dt / 2.4); E.progress(); if (heat >= 1) over += dt; if ((hissT -= dt) < 0) { hissT = 0.6; A.sample('whoosh', A.sfx.tap, 0.3); } }
          else if (c && !f) { if (heat >= 1) { quench += dt / 0.9; E.progress(); } else if (heat > 0.25) { heat = 0; A.sample('wrong', A.sfx.wrong, 0.6); ruined += 0.34; E.shake(0.25); } }   // quenched before it was white: it cracks
          else heat = Math.max(0, heat - dt * 0.12);
          if (over > 1.6) { heat = 0; over = 0; quench = 0; ruined++; A.sample('wrong', A.sfx.wrong, 0.7); E.shake(0.4); if (ruined >= 3) return E.die('slag'); }   // held in the fire too long: it slumps
          if (quench >= 1 && tooth < 3) { teeth[tooth].visible = true; gauge[tooth].material.color.setHex(0xe8b84a); tooth++; heat = 0; over = 0; quench = 0; A.sample('hiss', A.sfx.solve, 0.9); E.shake(0.2); if (tooth === 1) E.say('DV-03'); if (tooth === 3) E.after(0.9, startWarden); }
          const white = heat >= 1; colA.setHex(0x4a4e5a).lerp(colB.setHex(FIRE), clamp(heat * 1.4, 0, 1)); if (white) colA.lerp(colB.setHex(HOT), 0.5 + 0.5 * Math.sin(tt * 14)); if (quench > 0) colA.lerp(colB.setHex(ICE), quench); keyM.color.copy(colA);
          key.position.y = KEYP.y + Math.sin(tt * 2) * 0.03; key.rotation.z = white ? Math.sin(tt * 30) * 0.02 * (1 + over) : 0;
        }
        if (st === 'warden') {
          key.position.lerp(V3(0, 2.35, -1.7), Math.min(1, dt * 3)); key.rotation.y += (Math.PI / 2 - key.rotation.y) * Math.min(1, dt * 3); keyM.color.setHex(0xe8b84a);
          const onW = iOn && Math.hypot(frostH.pos.x - W.position.x, frostH.pos.y - 1.9) < 1.25, onL = fOn && near(fire, V3(0, 2.35, 0), 0.9);
          frozen = clamp(frozen + (onW ? dt / 1.2 : -dt / 2.2), 0, 1.4); if (onW) E.progress();
          wz += dt / 13 * (1 - clamp(frozen, 0, 1)); if ((stepT -= dt * (1 - clamp(frozen, 0, 1))) < 0) { stepT = 1.3; A.sample('thud', A.sfx.thud, 0.5 + wz * 0.5); E.shake(0.15 + wz * 0.3); }
          if (onL) { burn += dt / 9; E.progress(); if ((hissT -= dt) < 0) { hissT = 0.5; A.sample('whoosh', A.sfx.tap, 0.3); } }
          colA.setHex(0x6a6e7a).lerp(colB.setHex(FIRE), clamp(burn * 1.2, 0, 1)); IRON.color.copy(colA); IRON.emissive.copy(colA).multiplyScalar(0.5); door.rotation.z = burn * 1.2;
          if (wz >= 1) return E.end(false);
          if (burn >= 1) { A.sample('gong', A.sfx.solve, 0.9); frozen = 1.4; E.end(true); }
        }
      },
      skip() { const st = E.stage; if (st === 'gate') SEAL.forEach(s => { s.t = 1; s.done = true; }); else if (st === 'forge' && tooth < 3) { while (tooth < 2) { teeth[tooth].visible = true; tooth++; } heat = 1; quench = 1; } else if (st === 'warden') burn = 1; },
    };
  },
};
