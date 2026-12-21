// Room — The Deepforge Vault. A dead dwarven hold, a key nobody has any more, and a Warden waking up.
// Look: flat colour and a pen line, no shading at all — a bande-dessinée panel you can reach into (after Sable).
const LINES = {
  'DV-00': { v: 'stone', text: 'The Vault Heart lies at the bottom of this hold, thief. It opens only to a Deepforge key, and none survived. So you will forge one.' },
  'DV-01': { v: 'stone', text: 'Three hundred years this hold has slept, thief. The Warden sleeps lighter.' },
  'DV-02': { v: 'stone', text: 'The clan\u2019s mark is broken, not lost. Read the shield. Turn the stone.' },
  'DV-03': { v: 'stone', text: 'Feed the fire slow. Deepforge steel was never rushed.' },
  'DV-04': { v: 'stone', text: 'Listen to the wheel. Iron tells you when it is pleased.' },
  'DV-05': { v: 'warden', text: 'IN. TRU. DER.' },
  'DV-10': { v: 'stone', text: 'White heat. Now pour, thief. The mould will not wait for you.' },
  'DV-11': { v: 'stone', text: 'The key must cool, and the sentinels wake in turns. Cross only while their eyes are dark.' },
  'DV-12': { v: 'stone', text: 'Set the key in the heart. Then stop each ring on the mark.' },
  'DV-13': { v: 'stone', text: 'It opens. Take what you came for, thief, and go.' },
};
const NUDGE = {
  gate: ['', 'Grab a stone ring and turn it until its bright notch sits under the gold arrow.', 'Hold the button on a ring and drag around the centre until its notch is at the top.'],
  bellows: ['', 'Grab the chain handle, pull it down, let it rise, and repeat. Keep the heat between the two marks.'],
  pour: ['', 'Grab the crucible handle. Raise or lower it to aim the stream into the moving mould.'],
  stair: ['', 'Close your hand to walk. Open it the moment the eyes turn gold; never move while they burn.', 'Hold the button to walk. Let go when the eyes turn gold.'],
  heart: ['', 'Carry the key to the centre of the gate. Then close your hand as each ring\u2019s notch passes the arrow.', 'Drag the key to the centre. Then click as each ring\u2019s notch passes the arrow.'],
};
const GOAL = {
  gate: 'Three rings. One clan mark, broken in three.', bellows: 'The forge is cold. The chain feeds it. Feed it too much and it feeds on you.', pour: 'The mould will not hold still, and the ladle is hot.',
  stair: 'The sentinels only see what moves in their light. The key is still glowing.', heart: 'The Heart turns. The key burns. Be quick, and be exact.',
};
export default {
  handStyle: { th: 1.2, op: 1 }, id: 'vault', title: 'The Deepforge Vault', tag: 'heist', first: 'gate', total: 600, look: 3, px: 1,
  pal: ['#14121a', '#2a2c36', '#4a4e5a', '#e8b84a', '#f4ead0'], hand: [0xf4ead0, 0x6a5a40],
  css: { night: '#14121a', plum: '#2a2c36', sogan: '#b8421a', gold: '#e8b84a', cream: '#f4ead0' },
  fonts: ["'Uncial Antiqua',serif", "'IM Fell English',serif"],
  voices: { stone: 'The Rune-Stone', warden: 'The Warden' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'You are a thief in a dwarven hold that has been dead for three hundred years. The vault opens only to a key that no longer exists. Forge one before the Warden wakes.',
  cam: { pos: [0.4, 1.0, 7.4], look: [0, 2.05, 0], par: 0.3, zoom: 0.8 },
  win: { title: 'The Vault Heart', tag: 'It opens for the first time in three hundred years.', line: 'DV-13', delay: 5.5 },
  lose: { title: 'The Warden', tag: 'It woke before you were done.', line: 'DV-05', lineDelay: 300, scare: 0.9, delay: 3.6 },
  sfx: { clank: 'v_clank', grind: 'v_grind', gong: 'v_gong', whoosh: 'v_bellows', hiss: 'v_hiss', thud: 'v_thud', tap: 'v_step', solve: 'v_solve', wrong: 'v_wrong' },
  deaths: {
    caught: { title: 'The sentinels', tag: 'Three times they saw you move. Stone does not forgive a fourth.', line: 'DV-05', lineDelay: 300, scare: 0.9, delay: 3.4 },
    burned: { title: 'The forge', tag: 'You fed it too fast, three times. Deepforge fire feeds itself.', scare: 0.8, delay: 3.2 },
  },
  build(E) {
    E.sigil(0.3, 2.95, 0.6, 0.3, '#e8c070');
    const { THREE, V3, clamp, input, A, HP } = E, scene = E.scene, mat = E.mat, box = E.box;
    scene.background = new THREE.Color(0x232848);
    const flat = c => new THREE.MeshBasicMaterial({ color: c });
    // strict palette: indigo rock, sand-coloured worked stone, and three signal colours (magma, rune teal, gold)
    const BAS = mat(0x3a4070), DARK = mat(0x232848), STEEL = mat(0xa8a090), GOLD = flat(0xe8b84a), TEAL = flat(0x3ad6c0), MAG = flat(0xff6a1a), COAL = flat(0x1c1a22);
    scene.add(new THREE.HemisphereLight(0xfff0dc, 0x40342c, 1.5)); const sun = new THREE.DirectionalLight(0xffe2b8, 1.0); sun.position.set(3, 5, 6); scene.add(sun);
    const ring = (r0, r1, m, z, seg = 40) => { const o = new THREE.Mesh(new THREE.RingGeometry(r0, r1, seg), m); o.position.z = z; return o; };
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), BAS); wall.position.set(0, 3, 0); scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), DARK); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    for (const x of [-4.9, -3.2, 2.9, 4.6, 6.3]) box(0.5, 6, 0.3, DARK, x, 3, 0.12, false);       // pilasters, clear of the gate
    for (let i = 0; i < 9; i++) box(0.9 + (i % 3) * 0.5, 0.05, 0.02, DARK, -6 + i * 1.55, 0.9 + ((i * 7) % 5) * 0.75, 0.02, false);   // a few courses of masonry, drawn not shaded
    box(4.2, 0.5, 0.4, DARK, -0.15, 3.7, 0.2, false);
    // the gate: three rings, a boss, and the arrow they answer to
    const G = V3(-0.15, 1.9, 0), RR = [[0.38, 0.66], [0.7, 0.98], [1.02, 1.32]], GREY = [0xf0e2bc, 0xd8c498, 0xb8a078];
    const backing = ring(0, 1.42, COAL, 0.04); backing.position.x = G.x; backing.position.y = G.y; scene.add(backing);
    const rings = RR.map(([a, b], i) => { const g = new THREE.Group(); g.position.set(G.x, G.y, 0.1 + (2 - i) * 0.05); g.add(ring(a, b, mat(GREY[i]), 0));
      const n = new THREE.Mesh(new THREE.BoxGeometry(0.12, b - a - 0.06, 0.04), TEAL); n.position.set(0, (a + b) / 2, 0.02); g.add(n);
      for (let k = 1; k < 8; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.03), COAL); const an = k / 8 * 6.283; t.position.set(Math.sin(an) * (a + b) / 2, Math.cos(an) * (a + b) / 2, 0.02); t.rotation.z = -an; g.add(t); }
      g.rotation.z = (1 + i * 2) * 0.9 + 0.5; g.userData = { ok: false }; scene.add(g); return g; });
    const boss = ring(0, 0.34, mat(0xfff4d6), 0.26, 24); boss.position.x = G.x; boss.position.y = G.y; scene.add(boss);
    box(0.07, 0.2, 0.03, COAL, G.x, G.y - 0.02, 0.28, false); { const h = ring(0, 0.07, COAL, 0.28, 12); h.position.set(G.x, G.y + 0.1, 0.28); scene.add(h); }
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 3), GOLD); arrow.rotation.z = Math.PI; arrow.position.set(G.x, G.y + 1.5, 0.3); scene.add(arrow);
    // the Warden: one great eye above the gate that opens as the night runs out
    const lid = box(1.5, 0.34, 0.06, COAL, G.x, 3.72, 0.42, false), eye = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), MAG); eye.position.set(G.x, 3.72, 0.46); eye.scale.set(1.3, 0.02, 1); scene.add(eye);
    // bellows chain, heat gauge, forge mouth
    const CH = V3(-2.4, 2.3, 0.4); for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 10), STEEL); l.position.set(CH.x, 3.5 - i * 0.16, 0.4); l.rotation.y = i % 2 ? 1.57 : 0; scene.add(l); }
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 16), GOLD); handle.position.copy(CH); scene.add(handle);
    const rope = box(0.03, 1, 0.03, STEEL, CH.x, 2.4, 0.4, false);
    box(0.3, 2.3, 0.08, COAL, -1.85, 2.05, 0.08, false); const heatBar = box(0.18, 1, 0.04, MAG, -1.85, 1, 0.14, false);
    for (const y of [0.68, 0.9]) box(0.42, 0.04, 0.05, TEAL, -1.85, 1.0 + y * 2.1, 0.16, false);
    box(1.3, 1.0, 0.3, flat(0x14121a), -2.25, 0.5, 0.2, false); const fire = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20, 0, Math.PI), MAG); fire.position.set(-2.25, 0.3, 0.37); scene.add(fire);
    // crucible, stream, and the mould on its rail
    const CR = V3(2.0, 2.75, 0.4), cruc = new THREE.Group(); cruc.position.copy(CR); scene.add(cruc);
    { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.24, 0.5, 14), STEEL); b.rotation.x = 0.25; cruc.add(b); const top = ring(0, 0.3, MAG, 0); top.rotation.x = -1.2; top.position.y = 0.26; cruc.add(top);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.06), STEEL); arm.position.x = 0.6; cruc.add(arm); const kn = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), GOLD); kn.position.x = 0.98; cruc.add(kn); }
    box(0.08, 0.9, 0.08, DARK, CR.x, 3.4, 0.3, false);
    const stream = box(0.07, 1, 0.05, MAG, 1.6, 1.6, 0.42, false); stream.visible = false;
    box(1.6, 0.08, 0.2, STEEL, 2.0, 0.62, 0.35, false);
    const mould = new THREE.Group(); mould.position.set(2.0, 0.82, 0.38); scene.add(mould);
    { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.3), mat(0xb8a078)); mould.add(m); const f = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.05), MAG); f.position.set(0, 0.16, 0.14); f.scale.x = 0.01; mould.add(f); mould.userData.f = f; }
    // sentinels and the stair
    const sEyes = [-1.75, 1.45].map(x => { box(0.6, 0.7, 0.3, DARK, G.x + x, 3.2, 0.2, false); const e = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.04), COAL.clone()); e.position.set(G.x + x, 3.25, 0.37); scene.add(e); return e; });
    const steps = Array.from({ length: 8 }, (_, i) => box(0.3, 0.1 + i * 0.03, 0.3, flat(0x232848), -1.35 + i * 0.34, 0.3 + i * 0.015, 0.5, false));
    const thief = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 4), GOLD); thief.position.set(-1.7, 0.5, 0.5); scene.add(thief);
    // the key you cast
    const key = new THREE.Group(); key.visible = false; scene.add(key);
    { const b = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 6, 14), GOLD); b.position.y = 0.2; key.add(b); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.05), GOLD); sh.position.y = -0.1; key.add(sh); const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.05), GOLD); t.position.set(0.08, -0.24, 0); key.add(t); }

    let heat = 20, armed = true, bandT = 0, pumping = false, fill = 0, prog = 0, phase = 'dark', pt = 0, inserted = false, lockI = 2, jolt = 0, pop = 0;
    const SPEED = [3.3, -2.4, 1.7], ang = g => { let a = g.rotation.z % 6.283; if (a > 3.1416) a -= 6.283; if (a < -3.1416) a += 6.283; return a; };
    let caught = 0, burns = 0, scald = 0, numb = 0; const HE = E.handMat.emissive.clone(), HOT = new THREE.Color(1, 0.35, 0); const penalty = (secs) => { E.clock += secs; E.shake(0.9); A.sfx.thud(); A.sfx.wrong(); };
    E.after(0.9, () => E.say('DV-00')); E.after(11, () => E.say('DV-01')); E.after(18, () => E.stage === 'gate' && E.say('DV-02'));

    function play(dt, tt) {
      const st = E.stage;
      // the rule of this place: what you hold too long burns you
      const hot = (st === 'pour' && input.grasp && Math.hypot(HP.x - (CR.x + 0.6), HP.y - CR.y) < 1.0) || (st === 'stair' && input.grasp) || (st === 'heart' && !inserted && !!E.held);
      scald += dt * (hot ? 1 / 3.2 : -1 / 1.3); scald = clamp(scald, 0, 1);
      if (numb > 0) { numb -= dt; input.grasp = false; input.justGrasped = false; E.drop(); }
      else if (scald >= 1) { numb = 1.3; scald = 0.55; E.clock += 6; E.shake(0.7); A.sample('burn', () => A.sfx.hiss(0.9)); E.goal('Burned. Let go before the metal bites, and let your hand cool.'); }
      E.handMat.emissive.copy(HE).lerp(HOT, scald);
      if (st === 'gate') {
        const d = Math.hypot(HP.x - G.x, HP.y - G.y), k = RR.findIndex(([a, b]) => d > a - 0.03 && d <= b + 0.03);
        rings.forEach((g, i) => { const dA = i === k ? E.spin('ring' + i, G, 1.4, 0.3) : (E.spin('ring' + i, G, 0, 0), 0);
          if (dA) { g.rotation.z -= dA; E.progress(); g.userData.ok = false; if (Math.abs(dA) > 0.02 && Math.random() < 0.15) A.sfx.grind(); }
          else if (!input.grasp && !g.userData.ok && Math.abs(ang(g)) < 0.22) { g.rotation.z = 0; g.userData.ok = true; A.sfx.clank(); pop = 1; }
          g.children[1].material = g.userData.ok ? GOLD : TEAL; });
        if (rings.every(g => g.userData.ok)) { A.sfx.gong(); E.setStage('pause'); E.after(1.2, () => E.say('DV-03')); E.after(4.5, () => E.setStage('bellows')); }
      }
      if (st === 'bellows') {
        if (input.justGrasped && Math.hypot(HP.x - handle.position.x, HP.y - handle.position.y) < 0.5) pumping = true;
        if (!input.grasp) pumping = false;
        handle.position.y += ((pumping ? clamp(HP.y, 1.45, 2.3) : 2.3) - handle.position.y) * Math.min(1, dt * (pumping ? 14 : 5));
        if (armed && handle.position.y < 1.6) { armed = false; heat += 15; A.sfx.whoosh(); E.progress(); } if (handle.position.y > 2.15) armed = true;
        heat = Math.max(8, heat - dt * 6.5);
        const inBand = heat > 68 && heat < 90; bandT = inBand ? bandT + dt : Math.max(0, bandT - dt * 0.5);
        if (heat > 100) { heat = 50; bandT = 0; if (++burns >= 3) return E.die('burned'); penalty(15); E.goal(burns === 2 ? 'Too hot. Once more and the forge takes you.' : 'Too hot. Let it settle between the marks.'); }
        if (bandT > 5) { A.sfx.gong(); E.setStage('pause'); E.say('DV-10'); E.after(4, () => E.setStage('pour')); }
      } else handle.position.y += (2.3 - handle.position.y) * Math.min(1, dt * 5);
      if (st === 'pour') {
        const hold = input.grasp && Math.hypot(HP.x - (CR.x + 0.6), HP.y - CR.y) < 1.0, t = hold ? clamp((HP.y - 2.2) / 1.0, 0, 1) : 0;
        cruc.rotation.z += ((hold ? 0.25 + t * 0.9 : 0) - cruc.rotation.z) * Math.min(1, dt * 8);
        const sx = 1.42 + t * 1.15, mx = 2.0 + Math.sin(tt * 1.15) * 0.52 + Math.sin(tt * 2.7) * 0.1; mould.position.x = mx;
        stream.visible = hold; stream.position.set(sx, 1.75, 0.42); stream.scale.y = 1.9;
        if (hold) { E.progress(); if (Math.abs(sx - mx) < 0.28) { fill += dt * 17; if (Math.random() < 0.1) A.sfx.hiss(0.15); } else fill = Math.max(0, fill - dt * 2); }
        mould.userData.f.scale.x = Math.max(0.01, fill / 100);
        if (fill >= 100) { stream.visible = false; A.sfx.solve(); key.visible = true; key.position.set(mx, 1.2, 0.6); key.userData = { rest: V3(mx, 1.2, 0.6) }; E.setStage('pause'); E.say('DV-11'); E.after(4.5, () => E.setStage('stair')); }
      } else { stream.visible = false; cruc.rotation.z *= Math.pow(0.02, dt); }
      if (st === 'stair') {
        pt -= dt; if (pt < 0) { phase = phase === 'dark' ? 'warn' : phase === 'warn' ? 'lit' : 'dark'; pt = phase === 'dark' ? 1.8 + Math.random() * 1.6 : phase === 'warn' ? 0.75 : 1.3 + Math.random(); if (phase === 'lit') A.sfx.clank(); }
        sEyes.forEach(e => e.material.color.set(phase === 'dark' ? 0x1c1a22 : phase === 'warn' ? 0xe8b84a : 0xff6a1a));
        if (input.grasp) { E.progress(); if (phase === 'lit' && pt < (1.3 - 0.2)) { prog = Math.max(0, prog - 0.3); pt = 0; if (++caught >= 3) return E.die('caught'); penalty(12); E.goal(caught === 2 ? 'Seen twice. They will not miss a third time.' : 'Seen. Do not move while their eyes burn.'); } else if (phase !== 'lit') { prog += dt * 0.15; if (Math.floor(prog * 8) !== Math.floor((prog - dt * 0.15) * 8)) A.sfx.tap(); } }
        if (prog >= 1) { A.sfx.solve(); E.setStage('pause'); E.say('DV-04'); E.after(4.5, () => { E.setStage('heart'); E.say('DV-12'); }); }
      } else if (phase !== 'dark') { phase = 'dark'; sEyes.forEach(e => e.material.color.set(0x1c1a22)); }
      if (st === 'heart') {
        if (!inserted) {
          E.carry([key], dt, { grabY: 0, minY: 0.4, reach: 0.55 });
          key.userData.drop = k => { if (Math.hypot(k.position.x - G.x, k.position.y - G.y) < 0.4) { inserted = true; k.position.set(G.x, G.y, 0.34); k.rotation.set(0, 0, 0); A.sfx.clank(); rings.forEach(g => g.userData.ok = false); lockI = 2; } };
        } else {
          rings.forEach((g, i) => { if (!g.userData.ok) g.rotation.z += SPEED[i] * dt * (i === lockI ? 1 : 0.35); g.children[1].material = g.userData.ok ? GOLD : i === lockI ? TEAL : COAL; });
          if (input.justGrasped) { const g = rings[lockI]; if (Math.abs(ang(g)) < 0.34) { g.rotation.z = 0; g.userData.ok = true; A.sfx.clank(); pop = 1; lockI--; E.progress(); if (lockI < 0) { A.sfx.gong(); E.end(true); } } else penalty(8); }
        }
      }
    }
    return {
      update(dt, tt, live) {
        if (live) play(dt, tt);
        const w = clamp(E.clock / 600, 0, 1), won = E.stage === 'won', lost = E.stage === 'lost';
        eye.scale.y += ((lost ? 1.1 : 0.02 + w * 0.5) - eye.scale.y) * Math.min(1, dt * (lost ? 14 : 2)); if (lost) eye.scale.x = 1.3 + Math.min(1.6, (performance.now() - E.endT) / 500); lid.position.y = 3.72 + eye.scale.y * 0.5 + 0.1;
        heatBar.scale.y = Math.max(0.02, heat / 100 * 2.1); heatBar.position.y = 1.0 + heatBar.scale.y / 2; fire.scale.setScalar(0.6 + heat / 110 + 0.05 * Math.sin(tt * 13));
        rope.scale.y = 3.5 - 7 * 0.16 - handle.position.y + 0.1; rope.position.y = handle.position.y + rope.scale.y / 2 + 0.12;
        const s = Math.min(7, Math.floor(prog * 8)); steps.forEach((b, i) => b.material.color.set(i <= s && prog > 0 ? 0xe8b84a : 0x232848)); thief.position.set(-1.35 + s * 0.34, 0.55 + s * 0.045 + Math.abs(Math.sin(tt * 9)) * (input.grasp && E.stage === 'stair' ? 0.06 : 0), 0.5);
        arrow.scale.setScalar(1 + pop * 0.5); pop *= Math.pow(0.02, dt);
        if (won) { rings.forEach((g, i) => { g.position.z += dt * (0.3 + i * 0.2); g.scale.multiplyScalar(1 + dt * 0.25 * (i + 1)); }); E.lift = Math.min(0.5, E.lift + dt * 0.12); }
        if (lost) E.fade = 0.55;
        if (jolt > 0.01) { jolt *= Math.pow(0.02, dt); E.cam.position.x += (Math.random() - 0.5) * 0.14 * jolt; E.cam.position.y += (Math.random() - 0.5) * 0.1 * jolt; }
      },
      get dbg() { return { mx: mould.position.x, fill, scald, prog, phase, numb, cr: [CR.x, CR.y] }; },
      skip() {
        const st = E.stage;
        if (st === 'gate') rings.forEach(g => { g.rotation.z = 0; g.userData.ok = true; });
        else if (st === 'bellows') { heat = 80; bandT = 6; }
        else if (st === 'pour') fill = 100;
        else if (st === 'stair') prog = 1;
        else if (st === 'heart') { if (!inserted) { key.position.set(G.x, G.y, 0.34); key.userData.drop?.(key); if (!inserted) { inserted = true; rings.forEach(g => g.userData.ok = false); lockI = 2; } } else { rings.forEach(g => { g.rotation.z = 0; g.userData.ok = true; }); lockI = -1; E.end(true); } }
      },
    };
  },
};
