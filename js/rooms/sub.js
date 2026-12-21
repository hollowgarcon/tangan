// Room — Depth 300. October 1962, three hundred metres down. Your hand holds the only torch.
// Look: green phosphor line-screen with scanlines, like watching through a sonar tube. One accent: emergency red.
const LINES = {
  'DS-01': { v: 'hale', text: 'Kestrel, Kestrel, this is Seahawk. Do you read? We have you at three hundred metres.' },
  'DS-02': { v: 'hale', text: 'Get that hatch sealed. Every turn buys you time.' },
  'DS-03': { v: 'hale', text: 'That tapping isn\u2019t us, Kestrel. We have nothing in the water near you.' },
  'DS-04': { v: 'hale', text: 'Whatever you heard, don\u2019t move until the sonar\u2019s quiet.' },
  'DS-05': { v: 'hale', text: 'Blow the tanks! Blow everything you\u2019ve got!' },
  'DS-10': { v: 'hale', text: 'Kestrel, listen carefully. You\u2019re the only one answering. She\u2019s flooding aft, and she\u2019s sinking. I\u2019ll talk you up, one step at a time.' },
  'DS-11': { v: 'hale', text: 'Good. Now you need power for the pumps. Three fuses blew out of that panel. Find them with your torch, and put them back.' },
  'DS-12': { v: 'hale', text: 'I\u2019m losing you, Kestrel. Turn the radio dial. Slowly. Stop when my voice comes clear.' },
  'DS-13': { v: 'hale', text: 'It\u2019s gone. I don\u2019t know what that was. Don\u2019t wait for it to come back.' },
  'DS-14': { v: 'hale', text: 'Kestrel\u2026 something is knocking your ballast order on the hull. Count the knocks. Pull the levers in that order.' },
  'DS-15': { v: 'hale', text: 'Tanks are primed! Open the main blow valve. Spin it, as fast as you can!' },
  'DS-16': { v: 'hale', text: 'Kestrel, we have you on the surface. Welcome back.' },
  'DS-06': { v: 'hale', text: 'Kestrel? Kestrel, respond\u2026' },
};
const NUDGE = {
  hatch: ['', 'Grab the wheel on the hatch and wind it clockwise. A closed hand gives no light. A second hand could hold one.', 'Hold the button on the wheel and drag in clockwise circles.'],
  fuses: ['', 'Sweep the torch around. Carry each fuse to the panel above the levers.'],
  radio: ['', 'Grab the radio knob and turn it until the static dies, then hold it there.', 'Hold the button on the knob and drag in slow circles until the static dies.'],
  hide: ['', 'Put your palm flat over your camera, and keep it there until you hear the sonar ping. The second time, listen to the pitch: one of the pings is not ours.', 'Hold H to cover the camera.'],
  blow: ['', 'Count each group of knocks and pull the lever with that many rivets. When its eye opens, close your hand.', 'Count each group of knocks and pull the lever with that many rivets. When its eye opens, hold the button down.'],
  valve: ['', 'Grab the small wheel on the right and spin it clockwise.', 'Hold the button on the small wheel and drag in fast clockwise circles.'],
};
const GOAL = {
  hatch: 'The sea is coming in through the hatch.', fuses: 'Three fuses blew out of the panel. Your open hand is the only light.', radio: 'The surface is fading into static.',
  hide: 'It is at the glass. Cover your camera with your hand. Do not look until the ping.', blow: 'It is knocking a number. It only knocks with its eyes shut.', valve: 'The tanks are primed. The red wheel. Now.',
};
export default {
  handStyle: { th: 1.5, cuff: true, op: 1 }, id: 'sub', title: 'Depth 300', tag: 'survival horror', first: 'hatch', total: 9999, look: 1, px: 3,
  pal: ['#020807', '#0c4634', '#12805a', '#3fd08a', '#d6ffe6'], acc: '#ff3a2a', hand: [0xc8ffe0, 0x2a8a60],
  css: { night: '#020807', plum: '#06281f', sogan: '#0f6b4a', gold: '#3fd08a', cream: '#d6ffe6' },
  fonts: ["'Stardos Stencil',sans-serif", "'Special Elite',monospace"],
  voices: { hale: 'Lt. Hale \u2014 surface radio' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'October 1962. The submarine Kestrel is three hundred metres down, flooding, and sinking. You are the only one left aboard. A voice on the surface radio is trying to talk you up.',
  cam: { pos: [0.5, 2.0, 7.4], look: [0, 1.75, 0], par: 0.35, zoom: 0.6 },
  win: { title: 'Surfacing', tag: 'The Kestrel is rising.', line: 'DS-16', lineDelay: 2500, delay: 7 },
  lose: { title: 'Flooded', tag: 'The sea reached the lamp before you reached the surface.', line: 'DS-06', delay: 4 },
  deaths: {
    seen: { title: 'It saw you', tag: 'You looked before it had gone. It was looking back.', line: 'DS-06', lineDelay: 2200, scare: 1, delay: 3 },
    crush: { title: 'Crush depth', tag: 'Wrong tanks, twice. The Kestrel folded like paper.', line: 'DS-06', lineDelay: 1800, scare: 0.9, delay: 3.2 },
  },
  build(E) {
    E.sigil(0.42, -3.1, 3.2, 0.13, '#ffffff', true);          // only the torch will find it
    const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box;
    // surfaces carry a faint glow of their own so the hull reads beyond the torch beam
    const STEEL = mat(0x5a6a66, { emissive: 0x1c3a30 }), DARK = mat(0x2a3432, { emissive: 0x0c1c17 }), BRASS = mat(0x9a8a50, { emissive: 0x2c3a22 }), RED = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const disc = (r, h, m, x, y, z, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; scene.add(o); return o; };
    // the bulkhead
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), STEEL); wall.position.set(0, 2.4, 0); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), DARK); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    for (let i = -3; i <= 3; i++) box(0.14, 5.2, 0.22, DARK, i * 1.55 + 0.4, 2.4, 0.1);
    for (const y of [3.75, 4.0]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 12, 8), BRASS); p.rotation.z = Math.PI / 2; p.position.set(0, y, 0.3); p.castShadow = true; scene.add(p); }
    for (let i = 0; i < 26; i++) disc(0.035, 0.04, DARK, -4 + i * 0.33, 0.35, 0.03, 6);
    // hatch + wheel
    const HC = V3(-1.45, 1.75, 0);
    disc(1.08, 0.12, DARK, HC.x, HC.y, 0.06); disc(0.95, 0.1, STEEL, HC.x, HC.y, 0.14);
    for (let i = 0; i < 12; i++) disc(0.05, 0.06, BRASS, HC.x + Math.cos(i / 12 * 6.283) * 0.84, HC.y + Math.sin(i / 12 * 6.283) * 0.84, 0.2, 6);
    const wheel = new THREE.Group(); wheel.position.set(HC.x, HC.y, 0.42); scene.add(wheel);
    { const t = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 8, 22), BRASS); t.castShadow = true; wheel.add(t);
      for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.07), BRASS); s.rotation.z = i * Math.PI / 3; s.castShadow = true; wheel.add(s); }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10), DARK); hub.rotation.x = Math.PI / 2; hub.position.z = -0.1; wheel.add(hub); }
    // THE LEAK. Water under three hundred metres of pressure comes round the hatch seal in hard jets, falls in arcs, and breaks the surface where it lands.
    // Each jet is a stream of drops fired from the rim and pulled down by gravity; the fewer turns left on the wheel, the fewer jets.
    const WB = new THREE.MeshBasicMaterial({ color: 0xd8fff0 }), WD = new THREE.MeshBasicMaterial({ color: 0x7adcb8, transparent: true, opacity: 0.7 });
    const JETS = [-0.35, 0.55, 2.5, 3.5, 4.35].map((a, j) => ({ a, sp: 2.3 + (j % 3) * 0.5, out: 0.5 + (j % 2) * 0.5 })), G = -6.5;
    const drops = Array.from({ length: 110 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.04), i % 3 ? WB : WD); m.visible = false; scene.add(m); return { m, j: i % 5, t: Math.random() * 1.4, wob: Math.random() * 6.28 }; });
    const rings = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 20), new THREE.MeshBasicMaterial({ color: 0xbfffe0, transparent: true, opacity: 0, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; scene.add(m); return { m, t: 9 }; }); let ringI = 0;
    const runs = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.5, 0.01), WD); scene.add(m); return { m, x: HC.x - 0.8 + i * 0.2 + Math.random() * 0.08, t: Math.random(), sp: 0.7 + Math.random() * 0.6 }; });   // sheets running down the wall under the hatch
    // the flood itself: a bright line where the water meets the wall, and slow swells on the surface
    const tide = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(14, i ? 0.02 : 0.05, 0.03), i ? WD : WB); m.position.z = 0.03; scene.add(m); return m; });
    const swells = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(2.2 + (i % 3) * 1.4, 0.01, 0.035), WD); scene.add(m); return { m, x: -5 + i * 1.7, z: 0.5 + i * 0.75, ph: i * 1.9 }; });
    // the torch has a beam you can see, with silt hanging in it
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xd8fff0, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false })); scene.add(beam);
    const silt = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 70 }, () => V3((Math.random() - 0.5) * 8, Math.random() * 4, 0.15 + Math.random() * 2.2))), new THREE.PointsMaterial({ color: 0x9adcc0, size: 0.03, transparent: true, opacity: 0.55 })); scene.add(silt);
    const wet = (dt, tt, leak) => {
      const n = Math.ceil(leak * JETS.length - 0.02), press = 0.75 + 0.25 * Math.sin(tt * 3.1);
      for (const d of drops) { const J = JETS[d.j]; d.t += dt; const x0 = HC.x + Math.cos(J.a) * 0.92, y0 = HC.y + Math.sin(J.a) * 0.92, vx = Math.cos(J.a) * J.sp * press, vy = Math.sin(J.a) * J.sp * press + 0.6;
        let x = x0 + vx * d.t, y = y0 + vy * d.t + 0.5 * G * d.t * d.t, z = 0.12 + J.out * d.t;
        if (y < level || d.t > 1.6) { if (d.j < n && y < level && Math.random() < 0.3) { const r = rings[ringI = (ringI + 1) % rings.length]; r.t = 0; r.m.position.set(x, level + 0.012, z); } d.t = Math.random() * 0.12; d.m.visible = false; continue; }
        d.m.visible = d.j < n; if (!d.m.visible) continue; const sy = vy + G * d.t; d.m.position.set(x + Math.sin(tt * 20 + d.wob) * 0.012, y, z); d.m.rotation.z = Math.atan2(-vx, sy); d.m.scale.set(1 + d.t * 0.9, 0.7 + Math.hypot(vx, sy) * 0.28, 1); }
      for (const r of rings) { r.t += dt; const k = r.t / 0.7; r.m.visible = k < 1; if (k < 1) { r.m.scale.setScalar(0.08 + k * 0.42); r.m.material.opacity = 0.8 * (1 - k); } }
      for (const r of runs) { r.t = (r.t + dt * r.sp * 0.6) % 1; const top = HC.y - 0.85, len = Math.max(0, top - level); r.m.visible = leak > 0.05 && len > 0.2; r.m.position.set(r.x, top - r.t * len, 0.015); }
      tide[0].position.y = level + Math.sin(tt * 1.3) * 0.015; tide[1].position.y = level + 0.07 + Math.sin(tt * 1.7 + 1) * 0.02;
      for (const w of swells) { w.m.position.set(w.x + Math.sin(tt * 0.35 + w.ph) * 0.7, level + 0.012 + Math.sin(tt * 1.3 + w.ph) * 0.012, w.z); w.m.scale.x = 0.7 + 0.3 * Math.sin(tt * 0.8 + w.ph); }
    };
    // porthole and what swims past it
    const PC = V3(1.55, 2.35, 0);
    disc(0.62, 0.02, new THREE.MeshBasicMaterial({ color: 0x031410 }), PC.x, PC.y, 0.05);
    const thing = new THREE.Group(); thing.position.set(PC.x - 1.6, PC.y, 0.07); scene.add(thing);
    { const b = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: 0x0a3a2a })); b.scale.set(1.5, 0.8, 1); thing.add(b);
      const eye = new THREE.Mesh(new THREE.CircleGeometry(0.1, 14), new THREE.MeshBasicMaterial({ color: 0xd6ffe6 })); eye.position.set(0.25, 0.08, 0.01); thing.add(eye); thing.userData.eye = eye; }
    const clipL = box(1.2, 1.5, 0.05, STEEL, PC.x - 1.25, PC.y, 0.09, false), clipR = box(1.2, 1.5, 0.05, STEEL, PC.x + 1.25, PC.y, 0.09, false);
    box(3.7, 0.5, 0.05, STEEL, PC.x, PC.y + 0.92, 0.09, false); box(3.7, 0.5, 0.05, STEEL, PC.x, PC.y - 0.92, 0.09, false);
    { const r = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.08, 8, 26), BRASS); r.position.set(PC.x, PC.y, 0.16); r.castShadow = true; scene.add(r); }
    // ballast levers, labelled in rivets
    const levers = [0, 1, 2].map(i => {
      const x = 0.75 + i * 0.6; box(0.16, 0.95, 0.08, DARK, x, 0.95, 0.06);
      for (let k = 0; k <= i; k++) disc(0.04, 0.05, BRASS, x + (k - i / 2) * 0.12, 1.6, 0.05, 8);
      const h = new THREE.Group(); h.position.set(x, 1.3, 0.1); scene.add(h);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.4), BRASS); arm.position.z = 0.2; arm.castShadow = true; h.add(arm);
      const grip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), RED); grip.position.z = 0.42; grip.castShadow = true; h.add(grip);
      return { h, x, down: false };
    });
    // fuse panel and three lost fuses (only the torch will find them)
    box(1.0, 0.42, 0.1, DARK, 0.2, 2.6, 0.06);
    const sockets = [-0.1, 0.2, 0.5].map(x => { disc(0.1, 0.04, new THREE.MeshBasicMaterial({ color: 0x020807 }), x, 2.6, 0.13, 12); return x; });
    const fuses = [[-2.6, 0.5, 0.5], [2.5, 3.0, 0.45], [0.2, 0.45, 0.7]].map(([x, y, z]) => {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = Math.random() * 3; g.visible = false;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 10), mat(0xe8e0c0)); b.castShadow = true; g.add(b);
      for (const yy of [-0.15, 0.15]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.07, 10), mat(0xc8a850)); c.position.y = yy; g.add(c); }
      g.userData = { placed: false }; scene.add(g); return g;
    });
    // the radio
    const RC = V3(0.32, 1.9, 0); box(0.9, 0.5, 0.14, DARK, 0.05, 1.95, 0.08);
    const knob = new THREE.Group(); knob.position.set(RC.x, RC.y, 0.2); scene.add(knob);
    { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.12, 14), BRASS); k.rotation.x = Math.PI / 2; k.castShadow = true; knob.add(k); const t = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.04), DARK); t.position.set(0, 0.08, 0.07); knob.add(t); }
    const tuneLamp = disc(0.06, 0.04, RED, -0.25, 2.05, 0.17, 10);
    for (let i = 0; i < 4; i++) box(0.3, 0.02, 0.02, BRASS, -0.2, 1.82 + i * 0.05, 0.16, false);
    // main blow valve
    const VC = V3(2.6, 1.25, 0); disc(0.42, 0.08, DARK, VC.x, VC.y, 0.06);
    const valve = new THREE.Group(); valve.position.set(VC.x, VC.y, 0.3); scene.add(valve);
    { const t = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 8, 18), RED); t.castShadow = true; valve.add(t); for (let i = 0; i < 2; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.05), BRASS); sp.rotation.z = i * Math.PI / 2; valve.add(sp); } }
    // lights: the red lamp, and the torch in your hand
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), RED); lamp.position.set(0.1, 3.35, 0.3); scene.add(lamp);
    const redL = new THREE.PointLight(0xff2a1a, 4, 3.2, 1.6); redL.position.set(0.1, 3.2, 0.9); scene.add(redL);
    const hemi = new THREE.HemisphereLight(0x4a8a72, 0x0a1a14, 0.9); scene.add(hemi);
    const torch = new THREE.SpotLight(0xd8fff0, 40, 14, 0.62, 0.75, 1.1); torch.castShadow = true; torch.shadow.mapSize.set(1024, 1024); torch.shadow.camera.near = 0.1; torch.shadow.bias = -0.001; scene.add(torch, torch.target);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshLambertMaterial({ color: 0x1a6a54, emissive: 0x06281f, transparent: true, opacity: 0.82 })); water.rotation.x = -Math.PI / 2; scene.add(water);

    const WHITE = new THREE.MeshBasicMaterial({ color: 0xd6ffe6 });
    const spins = {};                                        // circular drag (or wrist twist) around a centre
    const spin = (key, C, R) => { const d = Math.hypot(HP.x - C.x, HP.y - C.y); if (!(input.grasp && d < R)) { spins[key] = null; return 0; } const a = Math.atan2(HP.y - C.y, HP.x - C.x); let dA = spins[key] == null ? 0 : -wrap(a - spins[key]); spins[key] = a; return d < 0.1 ? 0 : dA; };
    let placed = 0, freq = 0.12, tuned = 0, stat = null, pass = 0, gone = false, vturn = 0;
    const TUNE = 0.66;
    let faked = false, blindT = 0, spd = 0, warned = false, level = 0.25, turn = 0, prevA = null, lastGrind = 0, safe = 0, bad = 0, strikes = 0, passT = 0, order = [], pull = null, knockT = 3, torchOn = 1, jolt = 0, sealed = false;
    const SEQ = [[1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2]][Math.random() * 4 | 0];                                   // lever indices: two, three, one
    const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    const knock = () => A.sample('knock', A.sfx.thud);
    ['knock', 'wheel', 'clank', 'thump', 'sonar', 'lever', 'blow'].forEach(n => A.sample(n, null, 0));                              // preload
    // a mistake costs water, never the whole run: the sea is the only thing that can end it
    const strike = () => { strikes++; jolt = 1; E.shake(0.8); A.sample('thump', () => { A.sfx.thud(); A.sfx.wrong(); }); level += 0.3; };
    let lunge = 0, dart = 0, wrongLevers = 0, peeked = false, wasWatching = false, cyc = 0, eyeOpen = 0, lit = 0, pound = 0;
    E.after(0.8, () => E.say('DS-01')); E.after(7.5, () => E.say('DS-10')); E.after(19, () => E.stage === 'hatch' && E.say('DS-02'));
    ['fuse', 'static', 'eye', 'lunge'].forEach(n => A.sample(n, null, 0));

    function play(dt, tt) {
      const st = E.stage;
      level += dt * (sealed ? 0.0042 : 0.0075); if (level > 2.7) return E.die('drown');
      if (st === 'hatch') {
        let dA = spin('hatch', HC, 1.15); if (input.grasp && Math.hypot(HP.x - HC.x, HP.y - HC.y) < 1.15) dA += Math.abs(input.twistDelta) * 0.6;
        if (dA > 0) { turn += dA * 57.3; E.progress(); if (turn - lastGrind > 80) { lastGrind = turn; A.sample('wheel', A.sfx.grind, 0.8, 0.9 + Math.random() * 0.2); } }
        wheel.rotation.z = -turn / 57.3;
        if (turn >= 1440) { sealed = true; A.sample('clank', A.sfx.clank); E.setStage('wait'); E.after(1.6, () => E.say('DS-11')); E.after(7, () => { fuses.forEach(f => f.visible = true); E.setStage('fuses'); }); }
      }
      if (st === 'fuses' && !peeked && torchOn > 0.6 && Math.hypot(HP.x - PC.x, HP.y - PC.y) < 0.55) { peeked = true; thing.position.x = PC.x - 0.2; thing.userData.eye.scale.setScalar(1.8); E.scare(0.4); E.after(0.4, () => { dart = 0.55; }); }
      if (st === 'fuses') {
        const free = fuses.filter(f => !f.userData.placed); E.carry(free, dt, { minY: 0.3, grabY: 0, reach: 0.5 });
        free.forEach(f => { f.userData.drop = g => { if (Math.hypot(g.position.x - 0.2, g.position.y - 2.6) < 0.75) { g.userData.placed = true; g.position.set(sockets[placed], 2.6, 0.2); g.rotation.set(0, 0, 0); placed++; A.sample('fuse', A.sfx.clank); hemi.intensity += 0.3; E.progress(); if (placed === 3) { E.setStage('wait'); E.after(1.4, () => E.say('DS-12')); E.after(6.5, () => { E.setStage('radio'); stat = A.sample('static', null, 0.5); if (stat) stat.loop = true; else stat = A.noiseLoop(); }); } } }; });
      }
      if (st === 'radio') {
        let dA = spin('radio', RC, 0.55); if (input.grasp && Math.hypot(HP.x - RC.x, HP.y - RC.y) < 0.55) dA += input.twistDelta * 0.6;
        if (dA) { freq = clamp(freq + dA * 0.05, 0, 1); E.progress(); }
        knob.rotation.z = -freq * 5; const off = Math.abs(freq - TUNE); if (stat) stat.volume = clamp(off * 3, 0.03, 0.6);
        tuneLamp.material = off < 0.04 ? WHITE : RED; tuned = off < 0.04 ? tuned + dt : 0;
        if (tuned > 1.2) { stat?.pause(); A.sample('clank', A.sfx.tap, 0.3, 1.6); E.setStage('wait'); E.after(0.6, () => { dart = 1; thing.position.x = PC.x - 1.6; E.scare(0.5); }); E.after(1.4, () => { knock(); E.after(0.45, knock); E.after(0.9, knock); }); E.after(2.8, () => E.say('DS-03')); E.after(8.5, () => { E.setStage('hide'); E.say('DS-04'); E.after(2.5, () => E.stage === 'hide' && E.tell(1)); }); }
      }
      if (st === 'hide') {
        passT += dt; thing.position.x = PC.x - 1.5 + clamp(passT / 5, 0, 1) * 1.5 + Math.sin(tt * 0.7) * 0.12;
        spd += (HV.length() - spd) * Math.min(1, dt * 4);        // smoothed, so a trembling hand or trackpad is forgiven
        // You hide by putting your palm over the real camera. The screen goes black with you. (A dark, still fist also counts, in case the lens will not go dark.)
        const blind = input.covered, dark = blind || (input.grasp && !E.other.on), still = spd < 1.6, ok = blind || (input.present && dark && still);
        E.fadeRate = 14; E.fade = blind ? 0 : 1; if (blind && (blindT -= dt) < 0) { blindT = 1.1 + Math.random() * 1.6; knock(); if (Math.random() < 0.5) A.sample('heartbeat', null, 0.7); }
        torchOn += ((dark ? 0 : 1) - torchOn) * Math.min(1, dt * 10);
        if (ok) { safe += dt; bad = 0; E.progress(); if (pass && !faked && safe > 3.6) { faked = true; A.sample('sonar', A.sfx.ping, 0.8, 0.8); } }   // the second time, it has learned what you wait for. Its ping is a shade too low.
        else if (passT > 7) {                                  // it takes its time arriving; then it starts to notice
          bad += dt; safe = Math.max(0, safe - dt * 2);
          if (bad > 1.6) { bad = 0; thing.userData.eye.material = RED; E.tell(1); if (warned) { lunge = 1; A.sample('lunge', null, 1); return E.die('seen'); } else { warned = true; E.scare(0.45); thing.scale.multiplyScalar(1.35); } E.after(1.2, () => thing.userData.eye.material = WHITE); }
        }
        thing.userData.eye.scale.setScalar(1 + (ok ? 0 : 0.5) + 0.15 * Math.sin(tt * 6));
        if (safe > (pass ? 7 : 4.5)) {
          gone = true; torchOn = 1; A.sample('sonar', A.sfx.ping); E.after(0.4, () => { E.fade = 1; E.fadeRate = 0; });   // the ping means it has gone: you can look
          if (pass === 0) { pass = 1; E.setStage('wait'); E.after(5, () => { gone = false; passT = 0; safe = 0; bad = 0; thing.scale.setScalar(1.7); thing.position.x = PC.x - 1.7; E.setStage('hide'); knock(); }); }
          else { A.sample('sonar', A.sfx.ping); E.setStage('wait'); E.after(1.2, () => E.say('DS-13')); E.after(6, () => { gone = false; warned = false; cyc = 10.9; eyeOpen = 0; thing.scale.setScalar(1.7); thing.position.x = PC.x - 0.15; E.setStage('blow'); E.say('DS-14'); }); }
        }
      } else torchOn += ((E.other.on ? 1 : input.grasp || !input.present ? 0 : 1) - torchOn) * Math.min(1, dt * 9);
      if (st === 'blow') {
        cyc += dt; if (cyc > 11.5) cyc = 0;
        if (knockT !== -1 && cyc < 0.1) { knockT = -1; SEQ.map(i => i + 1).forEach((n, g) => { for (let k = 0; k < n; k++) E.after(g * 2.0 + k * 0.5, () => { if (E.stage === 'blow') { knock(); jolt = 0.2; lamp.scale.setScalar(1.8); } }); }); }
        if (cyc > 1) knockT = 0;
        const watching = cyc > 7.2 && cyc < 10.8;                      // the knocking stops; then the eye opens
        if (watching && !wasWatching) A.sample('eye', null, 0.9); wasWatching = watching;
        eyeOpen += ((watching ? 1 : 0) - eyeOpen) * Math.min(1, dt * (watching ? 2.2 : 6));
        thing.position.x = PC.x - 0.15 + Math.sin(tt * 0.6) * 0.05; thing.userData.eye.scale.set(1.7, 0.12 + eyeOpen * 1.6, 1);
        if (eyeOpen > 0.85 && torchOn > 0.5) { lit += dt; if (lit > 0.7) { lit = 0; thing.userData.eye.material = RED; if (warned) { lunge = 1; A.sample('lunge', null, 1); return E.die('seen'); } warned = true; cyc = 10.8; E.scare(0.5); E.goal('It saw your light. Close your hand when its eye opens.'); E.after(1.2, () => thing.userData.eye.material = WHITE); } } else lit = Math.max(0, lit - dt);
        if (input.justGrasped && !pull) { const l = levers.find(l => !l.down && Math.hypot(HP.x - l.x, HP.y - l.h.position.y) < 0.4); if (l) { pull = { l, y0: HP.y, h0: l.h.position.y }; A.sample('clank', A.sfx.tap, 0.25, 1.7); E.progress(); } }
        if (pull) {
          pull.l.h.position.y = clamp(pull.h0 + (HP.y - pull.y0), 0.62, 1.3);
          if (pull.l.h.position.y <= 0.64) {
            const i = levers.indexOf(pull.l); pull.l.down = true; pull = null; order.push(i);
            if (SEQ[order.length - 1] !== i) { order = []; levers.forEach(l => l.down = false); if (++wrongLevers >= 2) return E.die('crush'); strike(); E.goal('Wrong order. One more mistake and she implodes.'); }
            else { A.sample('lever', () => { A.sfx.hiss(0.8); A.sfx.clank(); }); if (order.length === 3) { E.setStage('valve'); E.say('DS-05'); E.after(3.2, () => E.stage === 'valve' && E.say('DS-15')); } }
          } else if (!input.grasp) pull = null;
        }
      }
      if (st === 'valve') {
        const dA = spin('valve', VC, 0.7) + (input.grasp && Math.hypot(HP.x - VC.x, HP.y - VC.y) < 0.7 ? Math.abs(input.twistDelta) * 0.6 : 0);
        if (dA > 0) { vturn += dA * 57.3; E.progress(); if (vturn - lastGrind > 90) { lastGrind = vturn; A.sample('wheel', A.sfx.grind, 0.6, 1.3); } }
        valve.rotation.z = -vturn / 57.3;
        pound -= dt; if (pound < 0) { pound = 1.1 + Math.random() * 0.9; A.sample('thump', A.sfx.thud, 0.9); E.shake(0.5); thing.userData.eye.material = RED; thing.userData.eye.scale.setScalar(2.2); thing.scale.setScalar(1.7 + vturn / 720); }
        if (vturn >= 720) { A.sample('blow', A.sfx.rumble); gone = true; E.end(true); }
      }
      if (st === 'blow') {
        levers.forEach(l => { if (!l.down && (!pull || pull.l !== l)) l.h.position.y += (1.3 - l.h.position.y) * Math.min(1, dt * 8); });
      }
    }
    return {
      update(dt, tt, live) {
        if (live) play(dt, tt);
        if (gone) thing.position.x += dt * 0.7;
        if (E.stage === 'won') { level = Math.max(0, level - dt * 0.5); E.lift = Math.min(0.45, E.lift + dt * 0.05); }
        if (dart > 0) { dart -= dt * 2.2; thing.position.x = PC.x - 1.6 + (1 - dart) * 3.2; if (dart <= 0) thing.position.x = PC.x - 1.7; }
        if (lunge) { thing.userData.eye.material = RED; thing.position.lerp(V3(E.cam.position.x, E.cam.position.y - 0.2, E.cam.position.z - 3.2), Math.min(1, dt * 9)); thing.scale.lerp(V3(3.2, 3.2, 3.2), Math.min(1, dt * 9)); torchOn = 1; }
        if (E.stage === 'lost') { if (!lunge) level += dt * 0.9; E.fade = lunge ? Math.max(0.05, E.fade - dt * 0.5) : 0.25; }
        water.position.y = level + Math.sin(tt * 1.3) * 0.015;
        const leak = sealed ? 0 : 1 - turn / 1080;
        wet(dt, tt, leak);
        const LP = E.other.on ? E.other.pos : HP; torch.position.set(LP.x * 0.9, LP.y, LP.z + 2.3); torch.target.position.set(LP.x * 1.05, LP.y, 0); torch.intensity = 55 * torchOn * (0.93 + 0.07 * Math.sin(tt * 37));
        { const len = Math.max(0.3, LP.z + 0.1); beam.position.set(LP.x, LP.y + 0.1, (LP.z + 0.1) / 2); beam.rotation.x = Math.PI / 2; beam.scale.set(0.5 + len * 0.45, len, 0.5 + len * 0.45); beam.material.opacity = 0.075 * torchOn; silt.material.opacity = 0.12 + 0.5 * torchOn; const sp = silt.geometry.attributes.position; for (let i = 0; i < sp.count; i++) { let y = sp.getY(i) + dt * (0.03 + (i % 5) * 0.012); if (y > 4) y = 0; sp.setY(i, y); sp.setX(i, sp.getX(i) + Math.sin(tt * 0.6 + i) * dt * 0.04); } sp.needsUpdate = true; }
        redL.intensity = 1 + 3 * Math.max(0, Math.sin(tt * 2.4)); lamp.scale.multiplyScalar(Math.pow(0.02, dt)).clampScalar(1, 2);
        if (jolt > 0.01) { jolt *= Math.pow(0.02, dt); E.cam.position.x += (Math.random() - 0.5) * 0.12 * jolt; E.cam.position.y += (Math.random() - 0.5) * 0.12 * jolt; }
      },
      get seq() { return SEQ; }, get eye() { return eyeOpen; },
      // going again from where you fell: only the two places this box kills you
      canJump: t => ['hide', 'blow', 'valve'].includes(t),
      jump(to) { gone = false; warned = false; thing.scale.setScalar(1.7);
        if (to === 'hide') { pass = 0; passT = 0; safe = 0; bad = 0; faked = false; thing.position.x = PC.x - 1.7; E.setStage('hide'); E.say('DS-04'); knock(); }
        else { cyc = 10.9; eyeOpen = 0; thing.position.x = PC.x - 0.15; E.setStage('blow'); E.say('DS-14'); } },
      skip() {
        const st = E.stage;
        if (st === 'hatch') turn = 1440;
        else if (st === 'fuses') { fuses.forEach(f => f.userData.placed = true); placed = 3; E.setStage('radio'); }
        else if (st === 'radio') { freq = TUNE; tuned = 2; }
        else if (st === 'wait') E.setStage('hide');
        else if (st === 'hide') { pass = 1; safe = 9; }
        else if (st === 'blow') { order = SEQ.slice(); E.setStage('valve'); }
        else if (st === 'valve') vturn = 720;
      },

    };
  },
};
