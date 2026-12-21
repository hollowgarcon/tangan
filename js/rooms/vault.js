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
    const lam = c => new THREE.MeshLambertMaterial({ color: c });
    const STONE = lam(0x9a8e84), DARK = lam(0x5a524e), IRON = new THREE.MeshLambertMaterial({ color: 0xb0a8a0, emissive: 0x000000 });
    const FIRE = 0xff7a1a, HOT = 0xfff0c0, ICE = 0x6ac0f4, COLD = 0xe4f6ff, RED = 0xd8321a;
    // The hold is dark. A little cold light falls from above; everything else you see is lit by your own two hands, warm on one side and cold on the other.
    scene.add(new THREE.HemisphereLight(0x8a9ac0, 0x1a1418, 0.32));
    const fireL = new THREE.PointLight(FIRE, 0, 9, 1.7), iceL = new THREE.PointLight(ICE, 0, 9, 1.7), emberL = new THREE.PointLight(RED, 3, 5, 1.6); fireL.castShadow = true; emberL.position.set(-3.6, 1.2, -1.2); scene.add(fireL, iceL, emberL);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), STONE); wall.position.set(0, 3, -2.4); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), DARK); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    for (const x of [-4.3, 4.3]) { box(1.1, 7, 1.1, STONE, x, 3.5, -1.5); box(1.5, 0.4, 1.5, DARK, x, 0.2, -1.5); box(1.5, 0.4, 1.5, DARK, x, 4.6, -1.5); }
    for (let i = 0; i < 5; i++) box(3.4, 0.06, 0.05, DARK, -6.8 + i * 3.4, 0.01, 1.2 - (i % 2) * 1.6, false);                // floor slabs
    for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283, r = box(0.16, 0.34, 0.1, DARK, Math.cos(an) * 1.22, 2.35 + Math.sin(an) * 1.22, -1.93, false); r.rotation.z = an + 1.571; }   // rune studs round the door
    for (const x of [-2.9, 2.9]) for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 5, 10), DARK); l.position.set(x, 5 - i * 0.22, -1.2); l.rotation.y = i % 2 ? 1.57 : 0; scene.add(l); }   // chains from the dark
    { const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x7a1808 })); mouth.position.set(-3.6, 0.75, -2.38); scene.add(mouth); box(2.0, 0.75, 0.3, DARK, -3.6, 0.37, -2.3); }   // a forge mouth, still warm
    // the vault door: a great round slab with a keyhole
    const door = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.3, 36), IRON); door.rotation.x = Math.PI / 2; door.position.set(0, 2.35, -2.1); scene.add(door);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.12, 8, 36), DARK); rim.position.set(0, 2.35, -1.95); scene.add(rim);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), flat(0x08060a)); hole.position.set(0, 2.35, -1.94); scene.add(hole);
    E.sigil?.(0.5, 0, 3.3, -1.93, '#e8b84a');
    // two seals. Left: a chain glowing red hot. Right: a lock inside a block of ice.
    const chainM = flat(RED), chain = new THREE.Group(); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 6, 12), chainM); l.position.set(-0.3 + i * 0.12, -i * 0.24, 0); l.rotation.y = i % 2 ? 1.2 : 0; chain.add(l); } chain.position.set(-1.75, 2.75, -1.5); scene.add(chain);
    const lock = box(0.42, 0.5, 0.3, IRON, 1.75, 2.1, -1.5), iceM = new THREE.MeshBasicMaterial({ color: ICE, transparent: true, opacity: 0.85 }), ice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), iceM); ice.position.copy(lock.position); scene.add(ice);
    const SEAL = [{ p: V3(-1.9, 2.15, 0), need: 'ice', t: 0, done: false }, { p: V3(1.75, 2.1, 0), need: 'fire', t: 0, done: false }];
    // the anvil, and the key blank on it
    const anvil = box(1.5, 0.5, 0.9, IRON, 0, 0.95, 0.2); box(0.9, 0.7, 0.6, DARK, 0, 0.35, 0.2); anvil.visible = true;
    const keyM = flat(0x6a6660), key = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.12), keyM), bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 14), keyM); bow.position.x = -0.62; key.add(shaft, bow);
    const teeth = [0, 1, 2].map(i => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.12), flat(0xe8b84a)); t.position.set(0.12 + i * 0.17, -0.16, 0); t.visible = false; key.add(t); return t; });
    const KEYP = V3(0, 1.45, 0.2); key.position.copy(KEYP); key.visible = false; scene.add(key);
    const gauge = [0, 1, 2].map(i => { const g = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), flat(0x2a2c36)); g.position.set(-0.3 + i * 0.3, 0.95, 0.66); scene.add(g); g.visible = false; return g; });
    // the Warden: slag and iron in the shape of a dwarf twice your height, with a furnace where a face would be
    const W = new THREE.Group(), WM = new THREE.MeshLambertMaterial({ color: 0x6a5e58 }), WE = flat(RED); const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.9), WM); body.position.y = 1.5; const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.7), WM); head.position.y = 2.8;
    const eye = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.16), WE); eye.position.set(0, 2.82, 0.36); const armL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.7, 0.5), WM); armL.position.set(-1.0, 1.5, 0.1); const armR = armL.clone(); armR.position.x = 1.0;
    const belly = new THREE.Mesh(new THREE.CircleGeometry(0.34, 14), WE); belly.position.set(0, 1.6, 0.46); W.add(body, head, eye, armL, armR, belly); W.position.set(-2.4, -3.4, -1.2); scene.add(W);
    // What comes out of your hands. Fire: three layers of tongues (red outside, gold, a pale core) that rise, sway and shrink, with embers above.
    // Frost: small stars that drift out and fall, and slow rings of cold mist. Both lean toward whatever they are working on.
    const tongue = (() => { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(0.5, -0.5, 0.42, 0.05, 0, 0.75); sh.bezierCurveTo(-0.42, 0.05, -0.5, -0.5, 0, -0.5); return new THREE.ShapeGeometry(sh, 6); })();
    const star = (() => { const sh = new THREE.Shape(); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283, r = i % 2 ? 0.16 : 0.5; sh[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } return new THREE.ShapeGeometry(sh); })();
    const basic = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1 });
    const mk = (geo, m, n, cfg) => Array.from({ length: n }, () => { const o = new THREE.Mesh(geo, m); o.visible = false; scene.add(o); return { o, age: 9, life: 1, x: 0, y: 0, vx: 0, vy: 0, ph: 0, ...cfg }; });
    const flame = { lv: 0, dir: V3(0, 1, 0), parts: [...mk(tongue, basic(0xe8401a), 12, { sz: 0.5, zo: 0.02, rise: 1.2, life0: 0.62, spread: 0.26 }), ...mk(tongue, basic(0xffa22a), 12, { sz: 0.36, zo: 0.06, rise: 1.35, life0: 0.5, spread: 0.18 }), ...mk(tongue, basic(HOT), 9, { sz: 0.2, zo: 0.1, rise: 1.4, life0: 0.4, spread: 0.1 }), ...mk(new THREE.PlaneGeometry(0.05, 0.05), basic(0xffc040), 10, { sz: 1, zo: 0.12, rise: 2.4, life0: 1.0, spread: 0.3, ember: true })] };
    const frost = { lv: 0, dir: V3(0, 0, 0), parts: [...mk(star, basic(COLD), 16, { sz: 0.2, zo: 0.1, life0: 1.2 }), ...mk(star, basic(ICE), 12, { sz: 0.3, zo: 0.05, life0: 1.5 })] };
    const emit = (S, h, dt, tt, fire) => {
      for (const q of S.parts) {
        q.age += dt;
        if (q.age > q.life) { if (!h || Math.random() > S.lv * dt * 30) { q.o.visible = false; continue; }                      // a closed hand lets almost nothing out
          q.age = 0; q.life = q.life0 * (0.7 + Math.random() * 0.6); q.ph = Math.random() * 6.28; const an = Math.random() * 6.28;
          if (fire) { q.x = h.pos.x + (Math.random() - 0.5) * 2 * q.spread; q.y = h.pos.y + 0.12; q.vx = S.dir.x * q.rise; q.vy = S.dir.y * q.rise; }
          else { q.x = h.pos.x + Math.cos(an) * 0.2; q.y = h.pos.y + 0.1 + Math.sin(an) * 0.2; const sp = q.mist ? 0 : 0.5 + Math.random() * 0.5; q.vx = Math.cos(an) * sp + S.dir.x * 1.4; q.vy = Math.sin(an) * sp + S.dir.y * 1.4; }
          q.z = h.pos.z + 0.2 + q.zo; q.o.visible = true; }
        const k = q.age / q.life; q.x += q.vx * dt; q.y += q.vy * dt; if (!fire && !q.mist) q.vy -= dt * 0.9;
        if (fire) { const sw = Math.sin(tt * 9 + q.ph) * 0.05 * (1 + k * 2), sc = q.ember ? 1 - k : q.sz * (1 - k * k) * (0.6 + 0.4 * S.lv); q.o.position.set(q.x + sw, q.y, q.z); q.o.scale.set(sc * (1 - k * 0.4), sc * (1 + k * 0.9), 1); q.o.rotation.z = Math.atan2(-S.dir.x, S.dir.y) + Math.sin(tt * 7 + q.ph) * 0.18; }
        else if (q.mist) { q.o.position.set(q.x, q.y, q.z); q.o.scale.setScalar(q.sz * (0.3 + k * 1.3)); q.o.material.opacity = 0.3 * (1 - k); }
        else { q.o.position.set(q.x, q.y, q.z); q.o.scale.setScalar(q.sz * (1 - k) * (0.5 + 0.5 * Math.sin(tt * 12 + q.ph) ** 2 + 0.5)); q.o.rotation.z = q.ph + tt * 2; }
      }
    };
    // frost that grows on what you freeze
    const spikes = (parent, pts) => pts.map(([x, y, z, r]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 5), basic(COLD)); c.position.set(x, y, z); c.rotation.z = r; c.scale.setScalar(0.001); parent.add(c); return c; });
    const wSp = spikes(W, [[-0.8, 2.5, 0.3, 0.5], [0.8, 2.5, 0.3, -0.5], [-0.4, 3.2, 0.2, 0.2], [0.4, 3.2, 0.2, -0.2], [-1.25, 2.3, 0.2, 0.9], [1.25, 2.3, 0.2, -0.9], [-0.7, 0.7, 0.5, 2.4], [0.7, 0.7, 0.5, -2.4], [0, 3.25, 0.2, 0]]);
    const cSp = spikes(chain, [[-0.35, 0.15, 0.1, 0.6], [-0.1, -0.35, 0.1, -0.8], [0.1, -0.8, 0.1, 0.7], [0.35, -1.25, 0.1, -0.6]]);
    const colA = new THREE.Color(), colB = new THREE.Color(), tmpV = V3(); let fireAt = null, frostAt = null; const tmpW = V3(), LOCKP = V3(0, 2.35, 0);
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
        flame.lv += ((fire ? (fire.open ? 1 : 0.12) : 0) - flame.lv) * Math.min(1, dt * 9); frost.lv += ((frostH ? (frostH.open ? 1 : 0.12) : 0) - frost.lv) * Math.min(1, dt * 9);
        const aim = (S, h, t, base) => { if (h && t && Math.hypot(t.x - h.pos.x, t.y - h.pos.y) > 0.45) S.dir.lerp(tmpV.set(t.x - h.pos.x, t.y - h.pos.y, 0).normalize(), Math.min(1, dt * 6)); else S.dir.lerp(tmpV.set(0, base, 0), Math.min(1, dt * 4)); };
        aim(flame, fire, fireAt, 1); aim(frost, frostH, frostAt, 0); fireAt = frostAt = null;
        emit(flame, fire, dt, tt, true); emit(frost, frostH, dt, tt, false);
        if (fire) fireL.position.set(fire.pos.x, fire.pos.y + 0.3, fire.pos.z + 0.9); if (frostH) iceL.position.set(frostH.pos.x, frostH.pos.y + 0.2, frostH.pos.z + 0.9);
        fireL.intensity = flame.lv * (17 + 3 * Math.sin(tt * 17) + 2 * Math.sin(tt * 31)); iceL.intensity = frost.lv * 15; emberL.intensity = 3 + Math.sin(tt * 3);
        const fOn = fire && fire.open, iOn = frostH && frostH.open;
        chain.rotation.z = Math.sin(tt * 2) * 0.03; ice.rotation.y = tt * 0.2;
        // the Warden rises when it wakes, and walks at you
        if (woke) { W.position.y += (0 - W.position.y) * Math.min(1, dt * 1.6); W.position.z = -1.2 + wz * 2.6; W.position.x = -2.3 + Math.sin(tt * 0.5) * 0.5 + wz * 0.5; W.scale.setScalar(1 + wz * 0.35);
          colA.setHex(RED).lerp(colB.setHex(ICE), clamp(frozen, 0, 1)); WE.color.copy(colA); colA.setHex(0x6a5e58).lerp(colB.setHex(COLD), clamp(frozen, 0, 1) * 0.8); WM.color.copy(colA); WM.emissive.setHex(ICE).multiplyScalar(clamp(frozen, 0, 1) * 0.35); armL.rotation.x = armR.rotation.x = -wz * 1.1 * (1 - clamp(frozen, 0, 1)); }
        if (!live) return;
        if (st === 'gate') {
          for (const s of SEAL) { if (s.done) continue; const right = s.need === 'fire' ? fOn && near(fire, s.p, 0.8) : iOn && near(frostH, s.p, 0.8), wrong = s.need === 'fire' ? iOn && near(frostH, s.p, 0.8) : fOn && near(fire, s.p, 0.8);
            if (right) { if (s.need === 'fire') fireAt = s.p; else frostAt = s.p; s.t += dt / 2.2; E.progress(); if ((hissT -= dt) < 0) { hissT = 0.5; A.sample('hiss', A.sfx.tap, 0.35); } } else if (wrong) s.t = Math.max(0, s.t - dt); else s.t = Math.max(0, s.t - dt * 0.15);
            if (s.t >= 1) { s.done = true; A.sample('clank', A.sfx.solve, 0.8); E.shake(0.3); } }
          colA.setHex(RED).lerp(colB.setHex(COLD), clamp(SEAL[0].t, 0, 1)); chainM.color.copy(colA); cSp.forEach((c, i) => c.scale.setScalar(Math.max(0.001, clamp(SEAL[0].t * 1.5 - i * 0.15, 0, 1)))); if (SEAL[0].done) { chain.position.y -= dt * 4; chain.rotation.z += dt * 2; }
          ice.scale.setScalar(Math.max(0.001, 1 - SEAL[1].t)); if (SEAL[1].done) { lock.position.y -= dt * 3; lock.rotation.z += dt * 3; }
          if (SEAL[0].done && SEAL[1].done && !opened) { opened = 1; E.after(1.1, startForge); }
        }
        if (st === 'forge') {
          const onKey = h => near(h, KEYP, 0.95), f = fOn && onKey(fire), c = iOn && onKey(frostH);
          if (f) fireAt = KEYP; if (c) frostAt = KEYP;
          if (f && !c) { heat = Math.min(1.5, heat + dt / 2.4); E.progress(); if (heat >= 1) over += dt; if ((hissT -= dt) < 0) { hissT = 0.6; A.sample('whoosh', A.sfx.tap, 0.3); } }
          else if (c && !f) { if (heat >= 1) { quench += dt / 0.9; E.progress(); } else if (heat > 0.25) { heat = 0; A.sample('wrong', A.sfx.wrong, 0.6); ruined += 0.34; E.shake(0.25); } }   // quenched before it was white: it cracks
          else heat = Math.max(0, heat - dt * 0.12);
          if (over > 1.6) { heat = 0; over = 0; quench = 0; ruined++; A.sample('wrong', A.sfx.wrong, 0.7); E.shake(0.4); if (ruined >= 3) return E.die('slag'); }   // held in the fire too long: it slumps
          if (quench >= 1 && tooth < 3) { teeth[tooth].visible = true; gauge[tooth].material.color.setHex(0xe8b84a); tooth++; heat = 0; over = 0; quench = 0; A.sample('hiss', A.sfx.solve, 0.9); E.shake(0.2); if (tooth === 1) E.say('DV-03'); if (tooth === 3) E.after(0.9, startWarden); }
          const white = heat >= 1; colA.setHex(0x6a6660).lerp(colB.setHex(FIRE), clamp(heat * 1.4, 0, 1)); if (white) colA.lerp(colB.setHex(HOT), 0.5 + 0.5 * Math.sin(tt * 14)); if (quench > 0) colA.lerp(colB.setHex(ICE), quench); keyM.color.copy(colA);
          key.position.y = KEYP.y + Math.sin(tt * 2) * 0.03; key.rotation.z = white ? Math.sin(tt * 30) * 0.02 * (1 + over) : 0;
        }
        if (st === 'warden') {
          key.position.lerp(V3(0, 2.35, -1.7), Math.min(1, dt * 3)); key.rotation.y += (Math.PI / 2 - key.rotation.y) * Math.min(1, dt * 3); keyM.color.setHex(0xe8b84a);
          const onW = iOn && Math.hypot(frostH.pos.x - W.position.x, frostH.pos.y - 1.9) < 1.25, onL = fOn && near(fire, V3(0, 2.35, 0), 0.9);
          frozen = clamp(frozen + (onW ? dt / 1.2 : -dt / 2.2), 0, 1.4); if (onW) { E.progress(); frostAt = tmpW.set(W.position.x, 1.9, 0); } if (onL) fireAt = LOCKP;
          wSp.forEach((c, i) => c.scale.setScalar(Math.max(0.001, clamp(frozen * 1.4 - i * 0.06, 0, 1) * 1.6)));
          wz += dt / 13 * (1 - clamp(frozen, 0, 1)); if ((stepT -= dt * (1 - clamp(frozen, 0, 1))) < 0) { stepT = 1.3; A.sample('thud', A.sfx.thud, 0.5 + wz * 0.5); E.shake(0.15 + wz * 0.3); }
          if (onL) { burn += dt / 9; E.progress(); if ((hissT -= dt) < 0) { hissT = 0.5; A.sample('whoosh', A.sfx.tap, 0.3); } }
          IRON.emissive.setHex(FIRE).multiplyScalar(clamp(burn * 1.1, 0, 1) * 0.9); door.rotation.z = burn * 1.2;
          if (wz >= 1) return E.end(false);
          if (burn >= 1) { A.sample('gong', A.sfx.solve, 0.9); frozen = 1.4; E.end(true); }
        }
      },
      skip() { const st = E.stage; if (st === 'gate') SEAL.forEach(s => { s.t = 1; s.done = true; }); else if (st === 'forge' && tooth < 3) { while (tooth < 2) { teeth[tooth].visible = true; tooth++; } heat = 1; quench = 1; } else if (st === 'warden') burn = 1; },
    };
  },
};
