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
  'DS-20': { v: 'hale', text: 'The blow did nothing. Your aft tanks are open to the sea. There is an escape trunk at the stern, Kestrel. You will have to go to it.' },
  'DS-21': { v: 'hale', text: 'It is in the passage with you. It cannot see, Kestrel. It goes to light. Throw a flare to one side, and pull yourself along the other.' },
  'DS-25': { v: 'hale', text: 'That was the last one. Shut your eyes. Hold your breath. Let it go by.' },
  'DS-26': { v: 'hale', text: 'Out through the hatch, Kestrel. Do not stop, and do not look down.' },
  'DS-22': { v: 'hale', text: 'Engine room. One of the crew has the trunk key on his belt. Your torch is dying, Kestrel. Do not light it more than you must.' },
  'DS-23': { v: 'hale', text: 'It is at the door. Hold it shut. Both hands. Hold it!' },
  'DS-24': { v: 'seahawk', text: 'Kestrel, this is Seahawk actual. We have had no contact with you for six hours. There is no Lieutenant Hale aboard this ship. Who have you been talking to?' },
  'DS-06': { v: 'hale', text: 'Kestrel? Kestrel, respond\u2026' },
};
const NUDGE = {
  out: ['', 'Reach toward the screen to go through the hatch.', 'Press \u2191 to reach in.'],
  crawl: ['', 'Close your hand low on the screen to take a flare. Move it to one side and open your hand: the thing follows the light. Then close your hand to take hold of the lit grip on the other pipe, and pull it toward you or down. Four pulls get you past.', 'Press at the bottom of the screen, drag to one side and release. Then press and drag down, four times. Hold E to shut your eyes.'],
  room: ['', 'Five bodies lie across the room, left to right. Move a closed hand over one and hold it there to search it: the pulse quickens when you are over one. Opening your hand flashes the torch, and every flash brings it closer.', 'Hold the button and hover over a body to search it. Release to flash the torch.'],
  door: ['', 'Hold your open palm up and push it toward the screen, as if leaning on the door. Keep it there. Two hands hold it faster.', 'Hold the up arrow to push.'],
  trunk: ['', 'Close your hand and pull it toward you, then open it. Three pulls open the hatch: the three lights count them.', 'Press at the top and drag down. Three times.'],
  hatch: ['', 'Grab the wheel on the hatch and wind it clockwise. A closed hand gives no light. A second hand could hold one.', 'Hold the button on the wheel and drag in clockwise circles.'],
  fuses: ['', 'Sweep the torch around. Carry each fuse to the panel above the levers.'],
  radio: ['', 'Grab the radio knob and turn it until the static dies, then hold it there.', 'Hold the button on the knob and drag in slow circles until the static dies.'],
  hide: ['', 'Shut your eyes (or put your palm flat over your camera) and keep them shut until you hear the sonar ping. The second time, listen to the pitch: one of the pings is not ours.', 'Hold E to shut your eyes.'],
  blow: ['', 'Count each group of knocks and pull the lever with that many rivets. When its eye opens, close your hand.', 'Count each group of knocks and pull the lever with that many rivets. When its eye opens, hold the button down.'],
  valve: ['', 'Grab the small wheel on the right and spin it clockwise.', 'Hold the button on the small wheel and drag in fast clockwise circles.'],
};
const GOAL = {
  out: 'Out. Through the hatch.', crawl: 'It goes to light.', room: 'Closed hand: search. Open hand: light. It moves when you look.', door: 'Hold the door.', trunk: 'Close your hand and pull. Three times.',
  hatch: 'The sea is coming in through the hatch.', fuses: 'Three fuses blew out of the panel. Your open hand is the only light.', radio: 'The surface is fading into static.',
  hide: 'It is at the glass. Shut your eyes. Do not look until the ping.', blow: 'It is knocking a number. It only knocks with its eyes shut.', valve: 'The tanks are primed. The red wheel. Now.',
};
export default {
  handStyle: { th: 1.5, cuff: true, op: 1 }, id: 'sub', title: 'Depth 300', tag: 'survival horror', first: 'hatch', total: 9999, look: 1, px: 3,
  pal: ['#020807', '#0c4634', '#12805a', '#3fd08a', '#d6ffe6'], acc: '#ff3a2a', hand: [0xc8ffe0, 0x2a8a60],
  css: { night: '#020807', plum: '#06281f', sogan: '#0f6b4a', gold: '#3fd08a', cream: '#d6ffe6' },
  fonts: ["'Stardos Stencil',sans-serif", "'Special Elite',monospace"],
  voices: { hale: 'Lt. Hale \u2014 surface radio', seahawk: 'Seahawk actual' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'October 1962. The submarine Kestrel is three hundred metres down, flooding, and sinking. You are the only one left aboard. A voice on the surface radio is trying to talk you up.',
  cam: { pos: [0.5, 2.0, 7.4], look: [0, 1.75, 0], par: 0.35, zoom: 0.6 },
  win: { title: 'The surface', tag: 'There was never a Hale. Something talked you all the way up.', line: 'DS-24', lineDelay: 1500, delay: 13 },
  lose: { title: 'Flooded', tag: 'The sea reached the lamp before you reached the surface.', line: 'DS-06', delay: 4 },
  deaths: {
    taken: { title: 'In the water with you', tag: 'It did not need light to find you. It only needed you to look.', scare: 1, delay: 3.4 },
    seen: { title: 'It saw you', tag: 'You looked before it had gone. It was looking back.', line: 'DS-06', lineDelay: 2200, scare: 1, delay: 3 },
    crush: { title: 'Crush depth', tag: 'Wrong tanks, twice. The Kestrel folded like paper.', line: 'DS-06', lineDelay: 1800, scare: 0.9, delay: 3.2 },
  },
  build(E) {
    const mark = E.sigil(0.42, -3.1, 3.2, 0.13, '#ffffff', true);          // only the torch will find it
    const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box, PRE = new Set(scene.children);
    // surfaces carry a faint glow of their own so the hull reads beyond the torch beam
    const STEEL = mat(0x5a6a66, { emissive: 0x1c3a30 }), DARK = mat(0x2a3432, { emissive: 0x0c1c17 }), BRASS = mat(0x9a8a50, { emissive: 0x2c3a22 }), RED = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const disc = (r, h, m, x, y, z, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; scene.add(o); return o; };
    // the bulkhead
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), STEEL); wall.position.set(0, 2.4, 0); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), DARK); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    for (let i = -3; i <= 3; i++) if (i !== 1) box(0.14, 5.2, 0.22, DARK, i * 1.55 + 0.4, 2.4, 0.1); box(0.14, 1.6, 0.22, DARK, 1.95, 0.7, 0.1); box(0.14, 1.6, 0.22, DARK, 1.95, 4.2, 0.1);   // one rib is cut away for the window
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
    const PC = V3(1.62, 2.48, 0);
    disc(0.78, 0.02, new THREE.MeshBasicMaterial({ color: 0x000000 }), PC.x, PC.y, 0.05);
    const thing = new THREE.Group(); thing.position.set(PC.x - 1.6, PC.y, 0.07); scene.add(thing);
    // One eye, as big as the window. Shut, the glass is simply black. Open, it is wet and white and full of blood, and it is looking for you.
    const eye = new THREE.Object3D(); eye.material = null; thing.userData.eye = eye;
    const EYE = (() => { const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), C = S / 2; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      let q = g.createRadialGradient(C, C, 60, C, C, C); q.addColorStop(0, '#e6fff0'); q.addColorStop(0.62, '#c4f4d8'); q.addColorStop(0.86, '#5aa884'); q.addColorStop(1, '#1c5a42'); g.fillStyle = q; g.fillRect(0, 0, S, S);
      g.strokeStyle = '#ff0000'; g.lineCap = 'round'; const vein = (x, y, a, w, n) => { for (let k = 0; k < n; k++) { const d = Math.hypot(x - C, y - C); if (d < 196) return; const to = Math.atan2(C - y, C - x); a += (rnd() - 0.5) * 1.1; a += Math.atan2(Math.sin(to - a), Math.cos(to - a)) * 0.3; const nx = x + Math.cos(a) * 26, ny = y + Math.sin(a) * 26; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; w = Math.max(8, w * 0.9); if (rnd() < 0.3) vein(x, y, a + (rnd() < 0.5 ? -0.8 : 0.8), w * 0.75, n - k - 2); } };
      for (let k = 0; k < 17; k++) { const a = k / 17 * 6.283 + rnd() * 0.25; vein(C + Math.cos(a) * 500, C + Math.sin(a) * 500, a + Math.PI, 22 + rnd() * 12, 9 + (rnd() * 6 | 0)); }
      const t = new THREE.CanvasTexture(cv); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
      const u = { v: { value: t }, open: { value: 0 }, mad: { value: 0 }, pup: { value: 0.5 }, off: { value: new THREE.Vector2(9, 0) }, look: { value: new THREE.Vector2() }, t: { value: 0 } };
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.78, 44), new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 p; void main(){ p = position.xy / .78; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform sampler2D v; uniform float open, mad, pup, t; uniform vec2 off, look; varying vec2 p;
        void main(){ vec2 q = p - off; vec3 c = vec3(0.); float w = 1. - q.x * q.x * .72, wr = sin(q.x * 23.) * .012 + sin(q.x * 41. + 2.) * .008, up = open * w * .86 + wr * open, lo = -open * w * .72 + wr * open;
          if (open > .03 && w > 0.) {
            if (q.y < up && q.y > lo) { vec2 e = q - look * .3; float r = length(q) ; c = texture2D(v, e * .43 + .5).rgb;
              float d = length(e), a = atan(e.y, e.x), ir = .43 + .012 * sin(a * 9.);
              if (d < ir) { float s = .5 + .5 * sin(a * 34. + sin(a * 7.) * 2.); c = mix(vec3(.02, .2, .13), vec3(.12, .62, .4), s * smoothstep(ir, .12, d)); if (mad > .5) c = vec3(.75 + .25 * s, 0., 0.); if (d > ir - .05) c = vec3(0., .05, .03); }
              vec2 s2 = vec2(e.x / mix(.07, .2, pup), e.y / mix(.33, .24, pup)); if (dot(s2, s2) < 1. + .12 * sin(a * 13.)) c = vec3(0.);       // a split pupil, with a ragged edge
              if (length(e - vec2(-.15, .19)) < .055 || length(e - vec2(-.05, .27)) < .025) c = vec3(.92, 1., .95);                                 // wet
              c *= mix(.25, 1., smoothstep(0., .2, min(up - q.y, q.y - lo))); }
            else if (q.y < up + .09 * open && q.y > lo - .09 * open) c = vec3(.05, .3, .2) * (.6 + .4 * sin(q.x * 60. + q.y * 30.)); }           // the lids, folded back
          gl_FragColor = vec4(c, 1.); }` })); m.position.set(PC.x, PC.y, 0.075); scene.add(m); return { m, u }; })();
    { const r = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.09, 8, 30), BRASS); r.position.set(PC.x, PC.y, 0.16); r.castShadow = true; scene.add(r); }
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
    let leverAge = 0, faked = false, blindT = 0, spd = 0, warned = false, level = 0.25, turn = 0, prevA = null, lastGrind = 0, safe = 0, bad = 0, strikes = 0, passT = 0, order = [], pull = null, knockT = 3, torchOn = 1, jolt = 0, sealed = false;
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
      const st = E.stage; if (AFT.on) return aftPlay(dt, tt, st);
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
        const blind = E.eyes.hidden, dark = blind || (input.grasp && !E.other.on), still = spd < 1.6, ok = blind || (input.present && dark && still);
        E.fadeRate = 14; E.fade = blind ? 0 : 1; if (blind && (blindT -= dt) < 0) { blindT = 1.1 + Math.random() * 1.6; knock(); if (Math.random() < 0.5) A.sample('heartbeat', null, 0.7); }
        torchOn += ((dark ? 0 : 1) - torchOn) * Math.min(1, dt * 10);
        if (ok) { safe += dt; bad = 0; E.progress(); if (pass && !faked && safe > 3.6) { faked = true; A.sample('sonar', A.sfx.ping, 0.8, 0.8); } }   // the second time, it has learned what you wait for. Its ping is a shade too low.
        else if (passT > 7) {                                  // it takes its time arriving; then it starts to notice
          bad += dt / E.mercy; safe = Math.max(0, safe - dt * 2);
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
        thing.position.x = PC.x - 0.15 + Math.sin(tt * 0.6) * 0.05; 
        if (eyeOpen > 0.85 && torchOn > 0.5) { lit += dt; if (lit > 0.7 * E.mercy) { lit = 0; thing.userData.eye.material = RED; if (warned) { lunge = 1; A.sample('lunge', null, 1); return E.die('seen'); } warned = true; cyc = 10.8; E.scare(0.5); E.goal('It saw your light. Close your hand when its eye opens.'); E.after(1.2, () => thing.userData.eye.material = WHITE); } } else lit = Math.max(0, lit - dt);
        leverAge = input.grasp ? leverAge + dt : 0; if (input.grasp && leverAge < 0.55 && !pull) { const l = levers.find(l => !l.down && Math.hypot(HP.x - l.x, HP.y - l.h.position.y) < 0.4); if (l) { pull = { l, y0: HP.y, h0: l.h.position.y }; A.sample('clank', A.sfx.tap, 0.25, 1.7); E.progress(); } }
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
        if (vturn >= 720) { A.sample('blow', A.sfx.rumble); gone = true; E.setStage('pause'); E.say('DS-20'); E.after(8.6, leave); }
      }
      if (st === 'blow') {
        levers.forEach(l => { if (!l.down && (!pull || pull.l !== l)) l.h.position.y += (1.3 - l.h.position.y) * Math.min(1, dt * 8); });
      }
    }
    // ───────────────────────── THE LONG WAY AFT ─────────────────────────
    // Second half. The blow fails; the only way up is the escape trunk at the stern. A flooded passage you haul yourself along, an engine room full of the crew, a door to hold, a hatch.
    const AFT = { on: false, g: new THREE.Group(), go: 0, grip: null, passed: false, passT: 0, warn: 0, hidT: 0, key: false, flash: 0, cool: 0, it: V3(3.2, 1.6, -2.2), itStep: 0, search: 0, at: -1, strikes: 0, hold: 0, slack: 0, pound: 0, pulls: 0, pullY: null, scream: 0, pulseT: 0 };
    AFT.g.visible = false; scene.add(AFT.g);
    const aM = c => new THREE.MeshLambertMaterial({ color: c }), aB = c => new THREE.MeshBasicMaterial({ color: c }), aPut = (m, x, y, z, par = AFT.g) => { m.position.set(x, y, z); par.add(m); return m; };
    AFT.tun = aPut(new THREE.Group(), 0, 0, 0); for (let i = -3; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 6, 20), aM(0x7a9a8a)); r.position.set(0, 1.9, -i * 2.2); AFT.tun.add(r); if ((i + 3) % 3 === 1) { const j = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.3), aM(0x6a8a7a)); j.position.set(-2.2, 2.6, -i * 2.2); AFT.tun.add(j); } }
    AFT.pipe = aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 34, 8), aM(0x9abaa8)), 0, 3.05, -14, AFT.tun); AFT.pipe.rotation.x = Math.PI / 2; for (let i = 0; i < 30; i++) aPut(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 5, 10), aM(0x9abaa8)), 0, 3.05, 1 - i * 1.1, AFT.tun);
    AFT.grab = aPut(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 14), aB(0xd6ffe6)), 0, 3.05, 1.2); AFT.grab.rotation.y = Math.PI / 2; AFT.barBg = aPut(new THREE.Mesh(new THREE.BoxGeometry(3, 0.05, 0.03), aB(0x1a4a38)), 0, 0.5, 1.5); AFT.barFg = aPut(new THREE.Mesh(new THREE.BoxGeometry(1, 0.07, 0.04), aB(0xd6ffe6)), 0, 0.5, 1.52);
    AFT.pips = [0, 1, 2].map(i => aPut(new THREE.Mesh(new THREE.CircleGeometry(0.1, 12), aB(0x1a4a38)), -0.4 + i * 0.4, 0.6, 1.5));
    AFT.sea = aPut(new THREE.Mesh(new THREE.PlaneGeometry(30, 60), new THREE.MeshBasicMaterial({ color: 0x0c4634, transparent: true, opacity: 0.6 })), 0, 1.25, -10); AFT.sea.rotation.x = -Math.PI / 2;
    AFT.room = aPut(new THREE.Group(), 0, 0, 0); AFT.room.visible = false; aPut(new THREE.Mesh(new THREE.PlaneGeometry(14, 8), aM(0x5a7a6a)), 0, 3, -3.2, AFT.room); for (const x of [-3.4, 3.4]) { aPut(new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 3.4), aM(0x6a8a7a)), x, 1.6, -1.6, AFT.room); for (let k = 0; k < 4; k++) aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 8), aM(0x8aaa98)), x, 2.95, -2.8 + k * 0.8, AFT.room); }
    // the crew. Five of them, face down in the water. One has the key.
    AFT.bodies = [[-1.9, -0.6], [-0.6, -1.5], [0.7, -0.4], [1.9, -1.3], [0.1, 0.5]].map(([x, z], i) => { const g = aPut(new THREE.Group(), x, 1.3, z, AFT.room), bm = aM(0x8aaa98), cap = (r, l, px, py, pz, rx, ry, rz) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 5, 10), bm); m.position.set(px, py, pz); m.rotation.set(rx, ry, rz); g.add(m); return m; };
      cap(0.24, 0.55, 0, 0, 0, Math.PI / 2, 0, 0).scale.set(1.25, 1, 0.55); const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), bm); head.position.set(0.03, 0.02, -0.72); head.scale.set(1, 0.9, 1.15); g.add(head);          // back and shoulders, face down
      for (const sx of [-1, 1]) { cap(0.075, 0.5, sx * 0.42, -0.03, -0.45 + (i % 2) * 0.2, Math.PI / 2, 0, sx * (0.5 + (i % 3) * 0.3)); cap(0.06, 0.45, sx * (0.6 + (i % 2) * 0.1), -0.06, -0.85, Math.PI / 2, 0, sx * -0.4); cap(0.1, 0.6, sx * 0.16, -0.04, 0.75, Math.PI / 2, 0, sx * 0.12); }
      g.rotation.y = i * 1.3; return { g, x, z, done: false }; });
    AFT.keyAt = Math.floor(Math.random() * 5);
    AFT.cr = E.seaThing({ skin: 0x7ab8a0, light: 0xb8ffe0 }); AFT.it = AFT.cr.g; AFT.it.visible = false; scene.add(AFT.it);
    AFT.door = aPut(new THREE.Group(), 0, 0, 0); AFT.door.visible = false; { aPut(new THREE.Mesh(new THREE.PlaneGeometry(14, 8), aM(0x5a7a6a)), 0, 3, -0.6, AFT.door); AFT.slab = aPut(new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.6, 0.25), aM(0x9abaa8)), 0, 2.0, -0.4, AFT.door); AFT.port = aPut(new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), aB(0x020807)), 0, 2.75, -0.26, AFT.door); aPut(new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 6, 20), aM(0xb8d8c8)), 0, 2.75, -0.25, AFT.door); AFT.bar = aPut(new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.05), aB(0xd6ffe6)), 0, 0.45, 0.6, AFT.door);
      const rv = new THREE.SphereGeometry(0.05, 8, 6), RM = aM(0xd8f0e4), DK = aM(0x3a5a4c); for (let k = 0; k < 9; k++) for (const x of [-1.15, 1.15]) aPut(new THREE.Mesh(rv, RM), x, -1.6 + k * 0.4, 0.14, AFT.slab); for (let k = 0; k < 6; k++) for (const y of [-1.65, 1.65]) aPut(new THREE.Mesh(rv, RM), -0.95 + k * 0.38, y, 0.14, AFT.slab);
      for (const y of [-0.55, -1.1]) aPut(new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 0.1), DK), 0, y, 0.15, AFT.slab); for (const y of [1.1, -0.2, -1.4]) { const h = aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.4, 10), DK), -1.36, y, 0.05, AFT.slab); h.castShadow = false; aPut(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.1), DK), -1.1, y, 0.16, AFT.slab); }
      const lv = aPut(new THREE.Group(), 0.85, -0.1, 0.2, AFT.slab); aPut(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.8, 0.1), RM), 0, -0.3, 0, lv); lv.rotation.z = 0.5; aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), DK), 0, 0, 0, lv).rotation.x = Math.PI / 2; AFT.dogs = lv;
      for (let k = 0; k < 7; k++) aPut(new THREE.Mesh(new THREE.BoxGeometry(0.16, 8, 0.2), aM(0x4a6a5a)), -4.8 + k * 1.6, 3, -0.56, AFT.door); for (const y of [4.1, 0.15]) { const pp = aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 14, 8), aM(0x8aaa98)), 0, y, -0.35, AFT.door); pp.rotation.z = Math.PI / 2; } }
    AFT.hatch = aPut(new THREE.Group(), 0, 0, 0); AFT.hatch.visible = false; { aPut(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 5, 16, 1, true), new THREE.MeshLambertMaterial({ color: 0x6a8a7a, side: THREE.BackSide })), 0, 2.4, 0, AFT.hatch); AFT.wheel = aPut(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.07, 6, 22), aM(0xd6ffe6)), 0, 3.3, 0.3, AFT.hatch); for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.06), aM(0xd6ffe6)); sp.rotation.z = k * 1.047; AFT.wheel.add(sp); }
      for (const sx of [-1, 1]) aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 6, 8), aM(0xb8d8c8)), sx * 0.45, 1.8, -1.2, AFT.hatch); for (let k = 0; k < 8; k++) { const r = aPut(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 8), aM(0xb8d8c8)), 0, 0.2 + k * 0.42, -1.2, AFT.hatch); r.rotation.z = Math.PI / 2; } for (let k = 0; k < 4; k++) { const r = aPut(new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.06, 6, 34), aM(0x9abaa8)), 0, 0.5 + k * 1.1, 0, AFT.hatch); r.rotation.x = Math.PI / 2; }
      const lid = aPut(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.18, 26), aM(0xa8c8b8)), 0, 3.3, 0.12, AFT.hatch); lid.rotation.x = Math.PI / 2; for (let k = 0; k < 14; k++) aPut(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), aM(0xd8f0e4)), Math.cos(k / 14 * 6.283) * 0.95, 3.3 + Math.sin(k / 14 * 6.283) * 0.95, 0.22, AFT.hatch); }
    AFT.amb = new THREE.HemisphereLight(0x3fd08a, 0x000000, 0.05); AFT.torch = new THREE.PointLight(0xd6ffe6, 0, 9, 1.5); AFT.g.add(AFT.amb, AFT.torch);
    const lungeNow = cause => { AFT.scream = 1.3; A.sample('sea_shriek', () => A.sample('shriek', null, 1), 1); A.sample('lunge', null, 1); E.scare(1); E.shake(1); E.die(cause); };
    // OUT THROUGH THE HATCH. The wheel you wound shut turns back by itself, the lid swings, and behind it there is no light at all.
    const hole = new THREE.Group(); hole.position.set(HC.x, HC.y, 0.2); hole.visible = false; scene.add(hole); { const h = new THREE.Mesh(new THREE.CircleGeometry(0.95, 30), new THREE.MeshBasicMaterial({ color: 0x000000 })); hole.add(h); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.09, 8, 34), BRASS); rim.position.z = 0.03; hole.add(rim);
      hole.userData.lid = new THREE.Group(); hole.userData.lid.position.set(-0.95, 0, 0.05); hole.add(hole.userData.lid); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.14, 26), STEEL); l.rotation.x = Math.PI / 2; l.position.x = 0.95; hole.userData.lid.add(l); }
    function leave() { if (AFT.on || AFT.leaving) return; AFT.leaving = true; gone = true; E.setStage('out'); E.say('DS-26'); hole.visible = true; wheel.visible = false; A.sample('wheel', A.sfx.grind, 0.9, 0.8); A.sample('descend', null, 0);
      const c = E.cam.position; let swung = 0; E.through({ dur: 6.5, push: true, out: [[[c.x, c.y, c.z], [0, 1.75, 0]], [[-0.7, 1.95, 4.6], [HC.x, HC.y, 0]], [[HC.x + 0.1, HC.y, 1.7], [HC.x, HC.y, -2]], [[HC.x, HC.y, 0.45], [HC.x, HC.y, -4]]],
        step: k => { const w = clamp(k / 0.35, 0, 1); hole.userData.lid.rotation.y = -w * w * (3 - 2 * w) * 2.1; if (w > 0.05 && !swung) { swung = 1; A.sample('creak', A.sfx.grind, 0.9, 0.7); } if (k > 0.8 && swung === 1) { swung = 2; A.sample('descend', A.sfx.rumble, 1); } },
        swap: () => { goAft(true); }, in: [[[0, 1.9, 12.5], [0, 1.9, -6]], [[0.2, 2.1, 9.5], [0, 1.8, -4]], [[0.5, 2.0, 7.4], [0, 1.75, 0]]], durIn: 3.6 }); }
    function goAft(moving) { if (AFT.on) return; AFT.on = true; gone = true; mark.visible = false; scene.children.forEach(c => { if (!PRE.has(c) && c !== AFT.g && c !== AFT.it) c.visible = false; }); AFT.g.visible = true; E.fade = 1; E.fadeRate = 0; if (!moving) E.travel({ path: [[[0.2, 2.1, 10], [0, 1.8, -4]], [[0.5, 2.0, 7.4], [0, 1.75, 0]]], dur: 1.6, at: 9 }); E.setStage('crawl'); E.say('DS-21'); FL.next(0); }

    // FLARES. It cannot see, but it can find a light. Three times it is in the passage in front of you. Take a flare, throw it to one side, and go by on the other while it feeds.
    // The third flare is a dud. Then all you can do is not look.
    const FL = { i: 0, st: 'none', t: 0, side: 0, p: 0, near: 0, sticks: [], pull: null, x: 0, z: -6, y: 1.7, flick: 1, warned: false };
    { FL.box = aPut(new THREE.Group(), 0, 0.62, 1.7); const b = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.34, 0.4), aM(0x6a8a7a)); FL.box.add(b); for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), aB(0xff0000)); f.position.set(-0.28 + k * 0.28, 0.26, 0); f.rotation.z = (k - 1) * -0.12; FL.box.add(f); FL.sticks.push(f); }
      FL.f = aPut(new THREE.Group(), 0, 0, 0); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), aB(0xff0000)); FL.f.add(st); FL.tip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), aB(0xffffff)); FL.tip.position.y = 0.3; FL.f.add(FL.tip); FL.f.visible = false;
      FL.halo = aPut(new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff0000, transparent: true, opacity: 0.3, depthWrite: false })), 0, 0, 0); FL.halo.visible = false;
      FL.light = new THREE.PointLight(0xff3020, 0, 16, 1.2); AFT.g.add(FL.light); FL.sparks = Array.from({ length: 16 }, (_, k) => { const m = aPut(new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), aB(k % 3 ? 0xff0000 : 0xffffff)), 0, 0, 0); m.visible = false; return { m, t: k / 16, a: k * 2.4 }; });
      // the two pipes you can go along, one on each wall, with collars to take hold of
      FL.pipes = [-1, 1].map(sx => { const g = aPut(new THREE.Group(), 0, 0, 0, AFT.tun), mt = aM(0x9abaa8), p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 40, 8), mt); p.rotation.x = Math.PI / 2; p.position.set(sx * 1.9, 1.95, -14); g.add(p); for (let k = 0; k < 36; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 6, 12), mt); c.position.set(sx * 1.9, 1.95, 6.6 - k * 1.1); g.add(c); } return { g, mt, sx }; }); AFT.pipe.visible = false; AFT.tun.children.filter(c => c.geometry?.type === 'TorusGeometry' && Math.abs(c.position.y - 3.05) < 0.01).forEach(c => { c.visible = false; }); AFT.grab.visible = false; }
    // HOLDS. Four bright grips on the safe pipe, one for every pull. You take hold of the nearest and haul: it stays in your hand and the whole passage comes toward you with it, exactly as far as you pull.
    const D = 9, NH = 4, STEP = D / NH, PX = 1.86, PL = E.puller(0.5); FL.S = 0; FL.gz = 0; FL.gs = 0; FL.still = 0;
    FL.holds = Array.from({ length: NH }, () => { const g = aPut(new THREE.Group(), 0, 0, 0), m = aB(0xd6ffe6), a = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 16, 1, true), m), b = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 8, 20), m), c = b.clone(); a.rotation.x = Math.PI / 2; a.material.side = THREE.DoubleSide; b.position.z = 0.22; c.position.z = -0.22; g.add(a, b, c); g.visible = false; return { g, m }; });
    // silt hanging in the water: it streams past as you move, which is how you know that you are
    { const pts = []; for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, r = 0.7 + Math.random() * 1.7, z = Math.random() * 6.6; for (let k = -5; k < 2; k++) pts.push(V3(Math.cos(a) * r, 1.9 + Math.sin(a) * r, z + k * 6.6)); } FL.silt = new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: 0x9adcc0, size: 0.045, transparent: true, opacity: 0.8 })); AFT.tun.add(FL.silt); }
    FL.streaks = Array.from({ length: 14 }, (_, k) => { const a = k / 14 * 6.283, m = aPut(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 2.4), new THREE.MeshBasicMaterial({ color: 0x9adcc0, transparent: true, opacity: 0 })), Math.cos(a) * (1.7 + (k % 3) * 0.3), 1.9 + Math.sin(a) * (1.7 + (k % 3) * 0.3), 0); m.userData = { z: (k * 1.9) % 9 }; return m; });
    ['flare', 'creak', 'sea_breath'].forEach(n => A.sample(n, null, 0));
    FL.next = i => { FL.i = i; FL.p = 0; FL.st = 'lurk'; FL.t = 0; FL.z = -7.5; FL.x = 0; FL.f.visible = false; FL.sticks.forEach((f, k) => { f.visible = k >= i; }); AFT.it.visible = true; E.goal(i === 0 ? GOAL.crawl : i === 1 ? 'It is ahead of you again.' : 'One flare left.'); E.show(i === 0 ? 2.5 : 5); };
    FL.brush = () => { E.shake(0.8); A.sample('thump', null, 1); A.sample('sea_breath', null, 1); E.scare(0.5); };
    const SNAP = V3();
    function flarePlay(dt, tt) {
      FL.t += dt; const M = E.mercy;
      if (FL.st === 'lurk') { FL.z += (-6 - FL.z) * Math.min(1, dt * 0.8); FL.x = Math.sin(tt * 0.6) * 0.7;
        if (input.present && input.justGrasped || (input.grasp && HP.y < 1.3)) { if (HP.y < 2.0) { FL.st = 'held'; FL.t = 0; FL.near = 0; FL.sticks[FL.i].visible = false; FL.f.visible = true; E.progress(); A.sample('flare', A.sfx.hiss, 0.9); if (FL.i === 2) { FL.st = 'dud'; } } }
        return; }
      if (FL.st === 'held') {      // it is a light, and you are holding it
        FL.near += dt / (6.5 * M); FL.z = -6 + FL.near * 5.2; FL.x += (HP.x * 0.5 - FL.x) * Math.min(1, dt * 1.5); FL.f.position.set(HP.x, HP.y + 0.05, HP.z + 0.1); FL.f.rotation.z = -HV.x * 0.05;
        if (FL.near > 0.35 && !FL.told) { FL.told = true; E.goal('Throw it. Open your hand to one side.'); }
        if (!input.grasp && input.present) { FL.side = HP.x + HV.x * 0.14 >= 0 ? 1 : -1; FL.from = FL.f.position.clone(); FL.st = 'thrown'; FL.t = 0; A.sample('wings', A.sfx.whoosh, 0.6); E.progress(); return; }
        if (FL.near >= 1) { if (++AFT.strikes >= 2) return lungeNow('taken'); FL.brush(); FL.side = Math.random() < 0.5 ? 1 : -1; FL.from = FL.f.position.clone(); FL.st = 'thrown'; FL.t = 0; }   // the first time, it only takes the flare out of your hand
        return; }
      const to = V3(FL.side * 2.05, 1.75, -4.2);
      if (FL.st === 'thrown') { const k = Math.min(1, FL.t / 0.75); FL.f.position.lerpVectors(FL.from, to, k); FL.f.position.y += Math.sin(k * Math.PI) * 0.9; FL.f.rotation.z += dt * 14 * -FL.side; if (k >= 1) { FL.st = 'fed'; FL.t = 0; FL.burn = 15 * M; PL.on = false; FL.still = 0; FL.bad = false; A.sample('sea_breath', null, 0.8); E.goal('Take hold of the lit grip and pull.'); E.show(0.4); } return; }
      if (FL.st === 'fed') { const dz = FL.S - FL.i * D; FL.burn -= dt * (PL.on ? 0.35 : 1); FL.z += (-4.6 + dz - FL.z) * Math.min(1, dt * 9); FL.x += (FL.side * 1.75 - FL.x) * Math.min(1, dt * 2.4); FL.f.position.set(to.x, to.y + Math.sin(tt * 2) * 0.06, to.z + dz);
        const bad = E.raw.x * FL.side > 1.45 && input.present, d = PL.step(dt), n0 = Math.floor(FL.p * NH + 0.001);
        if (PL.justGrip) { if (bad) { A.sample('sea_breath', null, 1); E.goal('Not its side. The other pipe.'); FL.mad = 0.8; FL.still = -0.8; } else { A.sample('clank', A.sfx.tap, 0.8, 0.95 + n0 * 0.08); FL.gz = 0.35; FL.gs = FL.S; FL.flash = 1; E.goal('Pull.'); } FL.bad = bad; }
        if (PL.on && !FL.bad) { E.progress(); FL.still = 0; if (d > 0) { if (!FL.drag) { FL.drag = 1; A.sample('scrape', null, 0.45, 0.8); } FL.p = Math.min(1, FL.p + d / NH); FL.rush = 1; } E.snapTo = SNAP.set(-FL.side * PX, 1.72, Math.min(3.3, FL.gz + FL.S - FL.gs));
          const n = Math.floor(FL.p * NH + 0.001); if (n > n0) { FL.p = n / NH; FL.drag = 0; FL.flash = 1; A.sample('lever', A.sfx.tap, 0.7, 1 + n * 0.1); E.shake(0.12); if (n < NH) E.goal(NH - n === 1 ? 'Once more.' : 'Again.'); } }
        else { E.snapTo = null; FL.drag = 0; if ((FL.still += dt) > 2.6) { FL.still = -2; E.goal('Take hold of the lit grip and pull.'); E.show(0); } }
        if (FL.p >= 1) { FL.st = 'past'; FL.t = 0; E.snapTo = null; PL.on = false; A.sample('thump', null, 0.6); E.goal(''); }
        else if (FL.burn < 0) { FL.st = 'angry'; FL.t = 0; FL.hid = 0; E.snapTo = null; A.sample('sea_breath', null, 1); E.goal('The light is out. Shut your eyes.'); E.show(0); }
        return; }
      if (FL.st === 'past') { FL.z += dt * 6; if (FL.t > 1.6) { FL.x = 0; FL.next(FL.i + 1); } return; }
      if (FL.st === 'dud') { FL.f.position.set(HP.x, HP.y + 0.05, HP.z + 0.1); FL.z += (-6 - FL.z) * dt; if (FL.t > 1.7) { FL.st = 'angry'; FL.t = 0; FL.hid = 0; FL.f.visible = false; A.sample('fuse', A.sfx.tap, 0.5); E.say('DS-25'); E.goal('Shut your eyes. Let it go by.'); E.show(0); } return; }
      if (FL.st === 'angry') {     // no light left. It comes to where you are, and the only thing that saves you is not looking
        const need = FL.i === 2 ? 5 : 2.6; FL.near = Math.min(1, FL.t / ((FL.i === 2 ? 6 : 4) * M)); if (!E.eyes.hidden) FL.z = -6 + FL.near * 6;
        if (E.eyes.hidden) { FL.hid += dt; E.fadeRate = 14; E.fade = 0; E.progress(); if ((AFT.pulseT -= dt) < 0) { AFT.pulseT = 0.9 + Math.random() * 1.1; A.sample(['sea_breath', 'scrape', 'heartbeat'][Math.random() * 3 | 0], null, 0.9); }
          if (FL.hid > need) { A.sample('sonar', A.sfx.ping); E.after(0.4, () => { E.fade = 1; E.fadeRate = 0; }); E.goal(''); if (FL.i === 2) { FL.st = 'done'; FL.z = 9; toEngine(); } else { FL.st = 'past'; FL.t = 0; FL.z = 3; } } }
        else { E.fade = 1; if (FL.hid > 0.5 && FL.hid < need) { if (!FL.warned) { FL.warned = true; FL.hid = 0; FL.t = 0; FL.brush(); } else return lungeNow('taken'); } if (FL.t > (FL.i === 2 ? 6 : 4) * M) return lungeNow('taken'); } }   // looking too soon is forgiven once
    }
    function flareDraw(dt, tt) {
      const on = FL.f.visible && FL.st !== 'done', dud = FL.st === 'dud', dying = FL.st === 'fed' ? clamp(FL.burn / 3, 0.15, 1) : 1; FL.flick = 0.8 + 0.2 * Math.sin(tt * 43) * Math.sin(tt * 17); const L = !on ? 0 : dud ? (Math.sin(tt * 19) > 0.7 ? 0.5 : 0) : dying * FL.flick;
      FL.light.position.copy(FL.f.position); FL.light.position.y += 0.3; FL.light.intensity = L * 46; FL.tip.scale.setScalar(0.4 + L * 0.9); FL.halo.visible = L > 0.1; FL.halo.position.copy(FL.light.position); FL.halo.scale.setScalar(0.7 + L * 0.8 + 0.1 * Math.sin(tt * 31)); FL.box.visible = E.stage === 'crawl' && FL.st !== 'done'; FL.box.position.y = 0.62 + Math.sin(tt * 1.1) * 0.03;
      FL.sparks.forEach(q => { q.t = (q.t + dt * 1.4) % 1; q.m.visible = L > 0.1; q.m.position.copy(FL.light.position).add(V3(Math.cos(q.a) * q.t * 0.7, q.t * 0.9 - q.t * q.t * 1.5, Math.sin(q.a) * q.t * 0.7)); });
      FL.pipes.forEach(q => q.mt.emissive.setHex(FL.st === 'fed' && q.sx !== FL.side ? 0x2a6a50 : 0x0c1c16));
      { const fed = FL.st === 'fed', n = Math.floor(FL.p * NH + 0.001), held = fed && PL.on && !FL.bad; FL.flash = Math.max(0, (FL.flash || 0) - dt * 4); FL.rush = Math.max(0, (FL.rush || 0) - dt * 2.5); FL.holds.forEach((h, k) => { h.g.visible = (fed || FL.st === 'past') && k >= n - (PL.on ? 1 : 0) && k < NH; const z = 0.35 - k * STEP + FL.S - FL.i * D; h.g.position.set(-FL.side * PX, 1.95, z); const now = k === n; h.g.scale.setScalar(now ? (held ? 1.12 + FL.flash * 0.3 : 1.15 + 0.22 * Math.sin(tt * 7)) : 0.8); h.m.color.setHex(now ? 0xffffff : 0x3fd08a); if (z > 6) h.g.visible = false; });
        FL.streaks.forEach(m => { m.userData.z = (m.userData.z + dt * 16) % 9; m.position.z = m.userData.z - 3; m.material.opacity = FL.rush * 0.7; m.visible = FL.rush > 0.03; });
        E.view = E.stage === 'crawl' && FL.st !== 'done' ? { pos: [0.5 - (fed ? FL.side * 0.35 : 0), 2.0 - FL.rush * 0.08, 7.4 - FL.rush * 0.55], look: [0, 1.75, 0], par: 0.35, rate: 6 } : null; FL.mad = Math.max(0, (FL.mad || 0) - dt); }
      const feed = FL.st === 'fed', mad = FL.mad > 0 || FL.st === 'angry' || (FL.st === 'held' && FL.near > 0.6); AFT.it.position.set(FL.x, 1.95 + Math.sin(tt * 0.9) * 0.15, FL.z); AFT.it.scale.setScalar(0.95); if (feed && !(FL.mad > 0)) AFT.it.lookAt(FL.f.position.x, FL.f.position.y, FL.f.position.z + 0.4); else AFT.it.lookAt(HP.x * 0.4, 1.9, 7); AFT.cr.glow.intensity = 2.4; AFT.cr.pose(feed ? 0.55 + 0.35 * Math.sin(tt * 9) : mad ? 0.8 : 0.12, feed ? 0.9 : mad ? 0.8 : 0.1, dt, tt);
    }
    // from the passage into the engine room, through the bulkhead door at the end of it
    AFT.frame = aPut(new THREE.Group(), 0, 1.9, -9); AFT.frame.visible = false; { const w = new THREE.Shape(); w.moveTo(-4, -3); w.lineTo(4, -3); w.lineTo(4, 3.4); w.lineTo(-4, 3.4); w.lineTo(-4, -3); const h = new THREE.Path(); h.absellipse(0, 0, 1.0, 1.45, 0, 6.3, true); w.holes.push(h); const pl = new THREE.Mesh(new THREE.ShapeGeometry(w, 30), aM(0x7a9a8a)); const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.1, 8, 34), aM(0xb8d8c8)); rim.scale.set(1.03, 1.48, 1); const dk = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), aB(0x000000)); dk.position.z = -0.6; AFT.frame.add(pl, rim, dk); }
    function toEngine() { AFT.frame.visible = true; AFT.it.visible = false; A.sample('creak', A.sfx.grind, 0.8, 0.8); const c = E.cam.position;
      E.after(1.2, () => E.through({ dur: 4.6, push: () => input.present && (input.grasp || E.reaching()), out: [[[c.x, c.y, c.z], [0, 1.75, 0]], [[0.2, 1.9, 1], [0, 1.9, -9]], [[0, 1.9, -5.5], [0, 1.9, -12]], [[0, 1.9, -8.6], [0, 1.9, -14]]],
        swap: () => { AFT.tun.visible = false; AFT.frame.visible = false; AFT.room.visible = true; E.setStage('room'); E.say('DS-22'); AFT.strikes = 0; AFT.cool = 2; AFT.wasOpen = true; AFT.it.position.set(3.0, 2.5, -2.6); AFT.it.scale.setScalar(1); AFT.it.visible = true; }, in: [[[0, 2.3, 11], [0, 1.9, 0]], [[0.5, 2.0, 7.4], [0, 1.75, 0]]], durIn: 2.6 })); }   // in the dark you can see one small light, bobbing. It is not a lamp.
    // turning round, fast, because of what you heard
    const turnTo = (dir, swap) => E.through({ quick: true, dur: 0.75, edge: 0.55, durIn: 0.9, out: [[[0.5, 2.0, 7.4], [0, 1.75, 0]], [[0.5, 2.0, 7.4], [dir * 9, 1.9, 5]]], swap, in: [[[0.5, 2.0, 7.4], [-dir * 9, 1.9, 5]], [[0.5, 2.0, 7.4], [0, 1.75, 0]]] });
    function aftPlay(dt, tt, st) {
      const open = input.present && !input.grasp && !E.eyes.hidden; if (E.travelling && st !== 'crawl') return;
      if (st === 'crawl') return FL.st !== 'none' && flarePlay(dt, tt);
      if (st === 'room') {
        // the torch only flashes. Every flash shows you the room, and shows it where you are.
        AFT.cool -= dt; const opened = open && AFT.wasOpen === false; if (input.present) AFT.wasOpen = open; if (opened && AFT.cool <= 0 && AFT.flash <= 0) { AFT.flash = 0.55; AFT.cool = 1.6; A.sample('fuse', A.sfx.tap, 0.7); AFT.itStep++; AFT.it.position.lerp(V3(HP.x, 2.5, 0.9), (0.2 + AFT.itStep * 0.02) / E.mercy); if (AFT.itStep === 3) E.scare(0.5); }
        // between flashes it listens: a hand thrashing in the water draws it, and stillness lets it wander off again
        if (!AFT.close) { const loud = clamp((HV.length() - 3) / 6, 0, 1); if (loud > 0) AFT.it.position.lerp(V3(HP.x, 2.5, 0.9), loud * dt * 0.35 / E.mercy); else AFT.it.position.lerp(V3(Math.sin(tt * 0.31) * 3, 2.5, -2.4), dt * 0.05); }
        AFT.flash = Math.max(0, AFT.flash - dt);
        // when it is on top of you there is one thing left to do, and a few seconds to do it in
        if (!AFT.close && Math.hypot(AFT.it.position.x - HP.x, AFT.it.position.z - 0.9) < 0.95 && AFT.itStep > 2) { AFT.close = 0.001; AFT.hidT = 0; AFT.flash = 0; A.hush(700); A.sample('sea_breath', null, 1); E.goal('It is right in front of you. Shut your eyes.'); E.show(0); }
        if (AFT.close) { if (E.eyes.hidden) { AFT.hidT += dt; E.fadeRate = 14; E.fade = 0; if (AFT.hidT > 2.6) { AFT.close = 0; AFT.itStep = 0; AFT.it.position.set(HP.x > 0 ? -3 : 3, 2.5, -2.6); A.sample('sonar', A.sfx.ping, 0.7); E.after(0.4, () => { E.fade = 1; E.fadeRate = 0; }); E.goal(GOAL.room); E.progress(); } } else { E.fade = 1; AFT.close += dt; if (AFT.close > 3 * E.mercy) return lungeNow('taken'); } return; }
        let best = 9, bi = -1; AFT.bodies.forEach((b, i) => { const d = Math.abs(HP.x - b.x) + (b.done ? 9 : 0); if (d < best) { best = d; bi = i; } });   // bodies are found by x, and by lowering your hand to the water
        if ((AFT.pulseT -= dt) < 0 && !open) { AFT.pulseT = 0.25 + clamp(best, 0, 2) * 0.55; A.sample('heartbeat', null, 0.35 + 0.65 * (1 - clamp(best / 2, 0, 1))); }
        if (input.grasp && best < 0.8) { if (AFT.at !== bi) { AFT.at = bi; AFT.search = 0; } AFT.search += dt; E.progress(); AFT.bodies[bi].g.rotation.z = Math.min(Math.PI, AFT.search * 2.6);
          if (AFT.search > 1.2) { AFT.bodies[bi].done = true; AFT.search = 0; AFT.at = -1; if (bi === AFT.keyAt) { AFT.key = true; A.sample('plant', A.sfx.solve, 0.9); } else { A.sample('scrape', A.sfx.tap, 0.7); if (++AFT.strikes === 2) { AFT.it.position.lerp(V3(HP.x, 2.5, 0.9), 0.35); E.scare(0.6); } } } }
        else { AFT.search = 0; AFT.at = -1; }
        if (AFT.key) { AFT.key = false; AFT.flash = 0; AFT.gotKey = true; A.sample('thump', null, 1); E.shake(0.8); E.goal(''); E.after(0.7, () => turnTo(1, () => { AFT.room.visible = false; AFT.door.visible = true; AFT.it.visible = false; E.setStage('door'); E.say('DS-23'); AFT.hold = 0; AFT.slack = 0; })); E.setStage('key'); }
        return; }
      if (st === 'door') {
        const one = input.present && !input.grasp && (HP.z < 0.85 || E.other.on), two = one && E.other.on; AFT.pound -= dt;
        if (one) { AFT.hold += dt * (two ? 1 : 0.55); AFT.slack = Math.max(0, AFT.slack - dt * 2); E.progress(); } else { AFT.slack += dt; AFT.hold = Math.max(0, AFT.hold - dt * 0.6); }
        if (AFT.pound < 0) { AFT.pound = 0.9 - Math.min(0.5, AFT.hold * 0.05); A.sample('thump', null, 1); E.shake(0.5 + AFT.slack * 0.3); AFT.hit = 1; }
        if (AFT.slack > 4 * E.mercy) return lungeNow('taken');
        if (AFT.hold >= 8 && !AFT.held) { AFT.held = true; A.sample('clank', A.sfx.solve, 1); E.goal(''); turnTo(-1, () => { AFT.door.visible = false; AFT.hatch.visible = true; E.setStage('trunk'); }); }
        return; }
      if (st === 'trunk') { const was = Math.floor((AFT.haul || 0) + 0.001), d = PL.step(dt); if (PL.justGrip) A.sample('clank', A.sfx.tap, 0.7); if (d > 0) { AFT.haul = (AFT.haul || 0) + d; E.progress(); } const n = Math.floor((AFT.haul || 0) + 0.001); if (n > was) { AFT.haul = n; AFT.pulls = Math.max(AFT.pulls, n); A.sample('wheel', A.sfx.tap, 0.9); E.shake(0.3); }
        if (AFT.pulls >= 3 && !AFT.out) { AFT.out = true; A.sample('blow', A.sfx.rumble, 1); E.say('DS-16'); E.after(4.5, () => E.end(true)); } }
    }
    function aftDraw(dt, tt) {
      E.danger = E.stage === 'crawl' ? ({ held: 0.35 + FL.near * 0.65, fed: 0.6, angry: 1, dud: 0.8 }[FL.st] ?? 0.2) : E.stage === 'room' ? (AFT.close ? 1 : Math.min(1, 0.25 + AFT.itStep * 0.15)) : E.stage === 'door' ? 0.7 + Math.min(0.3, AFT.slack * 0.2) : 0.2;
      const st = E.stage, open = input.present && !input.grasp && !E.eyes.hidden;
      FL.S += ((FL.i + (FL.st === 'past' ? 1 : FL.p)) * D - FL.S) * Math.min(1, dt * 14); AFT.tun.position.z = FL.S % 6.6; if (st === 'crawl') flareDraw(dt, tt); else { FL.holds.forEach(h => { h.g.visible = false; }); FL.streaks.forEach(m => { m.visible = false; }); FL.light.intensity = 0; FL.f.visible = FL.box.visible = FL.halo.visible = false; FL.sparks.forEach(q => { q.m.visible = false; }); } AFT.sea.position.y = 1.25 + Math.sin(tt * 1.1) * 0.03;
      { const cr = false; AFT.grab.visible = AFT.barBg.visible = AFT.barFg.visible = cr; AFT.pips.forEach(m => m.visible = st === 'trunk'); if (cr) { const g = input.grasp && input.present; AFT.grab.position.set(HP.x * 0.15, g ? HP.y + 0.1 : 3.05, 1.2); AFT.grab.scale.setScalar(g ? 0.8 : 1 + 0.12 * Math.sin(tt * 5)); AFT.barFg.scale.x = Math.max(0.001, clamp(AFT.go, 0, 1) * 3); AFT.barFg.position.x = -1.5 + AFT.barFg.scale.x / 2; } }
      if (E.travelling && st !== 'crawl' || FL.st === 'done' && st === 'crawl') AFT.torch.position.set(E.cam.position.x, E.cam.position.y + 0.3, E.cam.position.z - 1.5); else AFT.torch.position.set(HP.x, HP.y + 0.2, HP.z + 0.8); AFT.torch.intensity = st === 'room' || st === 'key' ? (AFT.flash > 0 ? 60 : 0) : (st === 'crawl' ? (FL.st === 'done' ? 24 : 5) : open ? 26 : st === 'door' || st === 'trunk' ? 9 : 0.6) * (0.9 + 0.1 * Math.sin(tt * 31));
      AFT.amb.intensity = st === 'room' ? (AFT.flash > 0 ? 0.5 : 0.015) : 0.06;
      if (st === 'room') { AFT.cr.glow.intensity = 2.2 + Math.sin(tt * 5.3); AFT.it.lookAt(HP.x, 2.2, 3); AFT.cr.pose(AFT.itStep > 3 ? 0.6 : 0.15, Math.min(1, AFT.itStep * 0.2), dt, tt); AFT.bodies.forEach((b, i) => { b.g.position.y = 1.32 + Math.sin(tt * 0.9 + i * 2) * 0.03; }); }
      if (st === 'door') { AFT.hit = Math.max(0, (AFT.hit || 0) - dt * 3); AFT.slab.position.z = -0.4 + AFT.hit * 0.14 + AFT.slack * 0.05; AFT.bar.scale.x = Math.max(0.001, AFT.hold / 8 * 3); AFT.it.visible = AFT.hit > 0.25; AFT.dogs.rotation.z = 0.5 + AFT.hit * 0.5; if (AFT.it.visible) { AFT.it.position.set(0, 2.75, -0.75); AFT.it.rotation.set(0, 0, 0); AFT.it.scale.setScalar(0.4); AFT.cr.glow.intensity = 3; AFT.cr.pose(1, 0, dt, tt); } }
      if (st === 'trunk') { AFT.wheel.rotation.z += ((AFT.haul || 0) * 2.1 - AFT.wheel.rotation.z) * Math.min(1, dt * 12); AFT.pips.forEach((m, i) => m.material.color.setHex(i < AFT.pulls ? 0xd6ffe6 : 0x1a4a38)); AFT.it.visible = false; }
      screamDraw(dt, tt);
      if (E.stage === 'won') E.lift = Math.min(0.5, E.lift + dt * 0.06);
    }
    function screamDraw(dt, tt) { if (AFT.scream > 0) { AFT.scream -= dt; const c = E.cam, f = V3(0, 1.75, 0).sub(c.position).normalize(); AFT.it.visible = true; AFT.it.scale.setScalar(1); AFT.it.position.copy(c.position).addScaledVector(f, 1.1 + Math.min(0.6, AFT.scream) * 0.7); AFT.it.position.y += 0.1; AFT.it.quaternion.copy(c.quaternion); AFT.it.position.addScaledVector(f, 0.9); AFT.cr.glow.intensity = 9; AFT.cr.pose(1, 1, dt, tt); E.fade = 1; } }
    function eyeDraw(dt, tt) { const u = EYE.u, mad = eye.material === RED, st = E.stage, lerp = (a, b, k) => a + (b - a) * Math.min(1, dt * k); EYE.sc = Math.max(0, (EYE.sc ?? 2) - dt); if (EYE.sc <= 0) { EYE.sc = 0.4 + Math.random() * 1.5; EYE.lx = (Math.random() - 0.5) * 0.8; EYE.ly = (Math.random() - 0.5) * 0.5; }
      u.t.value = tt; u.off.value.set((thing.position.x - PC.x + 0.15) / 0.78, 0); u.open.value = lunge ? 0 : st === 'blow' ? clamp(eyeOpen * 1.05 - 0.05, 0, 1) : lerp(u.open.value, 1, 6); u.mad.value = mad ? 1 : 0;
      const seek = mad || torchOn > 0.5 && st !== 'fuses'; u.look.value.set(lerp(u.look.value.x, seek ? clamp((HP.x - PC.x) * 0.35, -0.6, 0.6) : EYE.lx || 0, seek ? 7 : 16) + (mad ? (Math.random() - 0.5) * 0.06 : 0), lerp(u.look.value.y, seek ? clamp((HP.y - PC.y) * 0.3, -0.45, 0.4) : EYE.ly || 0, seek ? 7 : 16)); u.pup.value = lerp(u.pup.value, mad ? 0 : torchOn > 0.5 ? 0.25 : 1, 5); }   // it follows your light; in the dark it looks about, and its pupil opens
    return {
      update(dt, tt, live) {
        if (live) play(dt, tt);
        if (AFT.on) return aftDraw(dt, tt);
        if (gone) thing.position.x += dt * 0.7;
        if (E.stage === 'won') { level = Math.max(0, level - dt * 0.5); E.lift = Math.min(0.45, E.lift + dt * 0.05); }
        if (dart > 0) { dart -= dt * 2.2; thing.position.x = PC.x - 1.6 + (1 - dart) * 3.2; if (dart <= 0) thing.position.x = PC.x - 1.7; }
        eyeDraw(dt, tt); if (lunge) { if (!AFT.seen) { AFT.seen = true; AFT.scream = 1.3; A.sample('sea_shriek', null, 1); E.shake(1); } torchOn = 1; screamDraw(dt, tt); }
        if (E.stage === 'lost') { if (!lunge) level += dt * 0.9; E.fade = lunge ? Math.max(0.05, E.fade - dt * 0.5) : 0.25; }
        water.position.y = level + Math.sin(tt * 1.3) * 0.015;
        const leak = sealed ? 0 : 1 - turn / 1080;
        wet(dt, tt, leak);
        const LP = E.other.on ? E.other.pos : HP; torch.position.set(LP.x * 0.9, LP.y, LP.z + 2.3); torch.target.position.set(LP.x * 1.05, LP.y, 0); torch.intensity = 55 * torchOn * (0.93 + 0.07 * Math.sin(tt * 37));
        { const len = Math.max(0.3, LP.z + 0.1); beam.position.set(LP.x, LP.y + 0.1, (LP.z + 0.1) / 2); beam.rotation.x = Math.PI / 2; beam.scale.set(0.5 + len * 0.45, len, 0.5 + len * 0.45); beam.material.opacity = 0.075 * torchOn; silt.material.opacity = 0.12 + 0.5 * torchOn; const sp = silt.geometry.attributes.position; for (let i = 0; i < sp.count; i++) { let y = sp.getY(i) + dt * (0.03 + (i % 5) * 0.012); if (y > 4) y = 0; sp.setY(i, y); sp.setX(i, sp.getX(i) + Math.sin(tt * 0.6 + i) * dt * 0.04); } sp.needsUpdate = true; }
        redL.intensity = 1 + 3 * Math.max(0, Math.sin(tt * 2.4)); lamp.scale.multiplyScalar(Math.pow(0.02, dt)).clampScalar(1, 2);
        if (jolt > 0.01) { jolt *= Math.pow(0.02, dt); E.cam.position.x += (Math.random() - 0.5) * 0.12 * jolt; E.cam.position.y += (Math.random() - 0.5) * 0.12 * jolt; }
      },
      demo: { out: () => ({ p: [HC.x, HC.y, 0.5], g: 0 }), hatch: t => ({ p: [HC.x + Math.cos(-t * 12.5) * 0.46, HC.y + Math.sin(-t * 12.5) * 0.46, 0.6], g: 1 }), radio: t => ({ p: [RC.x + Math.cos(-t * 9) * 0.22, RC.y + Math.sin(-t * 9) * 0.22, 0.4], g: 1 }), valve: t => ({ p: [VC.x + Math.cos(-t * 19) * 0.3, VC.y + Math.sin(-t * 19) * 0.3, 0.45], g: 1 }), hide: t => E.shutDemo(t),
        crawl: t => FL.st === 'angry' ? E.shutDemo(t) : FL.st === 'fed' ? (() => { const k = (t * 1.5) % 1, g = k > 0.18 && k < 0.8; return { p: [-FL.side * PX, 1.72, 0.35 + (k < 0.2 ? 0 : Math.min(1, (k - 0.2) / 0.55)) * 2.4], g: g ? 1 : 0, o: 0.75 }; })() : FL.st === 'lurk' ? (t < 0.3 ? { p: [0.2, 0.95, 1.2], g: t < 0.12 ? 0 : 1 } : { p: [0.2 + Math.min(1, (t - 0.3) / 0.35) * 1.7, 0.95 + Math.min(1, (t - 0.3) / 0.35) * 1.1, 1.0], g: t < 0.66 ? 1 : 0 }) : {},
        room: t => AFT.close ? E.shutDemo(t) : { p: [AFT.bodies[0].x, 1.7 - Math.min(1, t * 3) * 0.3, 0.8], g: t < 0.25 ? 0 : 1 }, door: () => ({ p: [-0.55, 2.0, 0.45], p2: [0.55, 2.0, 0.45], g: 0 }), trunk: t => { const k = (t * 1.5) % 1; return { p: [0, 3.0 - k * 1.5, 0.9], g: k < 0.85 ? 1 : 0 }; } },
      get fl() { return FL; }, get seq() { return SEQ; }, get eye() { return eyeOpen; },
      // going again from where you fell: only the two places this box kills you
      jump(to) { if (to === 'out') return leave(); if (['crawl', 'room', 'door', 'trunk'].includes(to)) return goAft(); gone = false; warned = false; thing.scale.setScalar(1.7);
        if (to === 'hide') { pass = 0; passT = 0; safe = 0; bad = 0; faked = false; thing.position.x = PC.x - 1.7; E.setStage('hide'); E.say('DS-04'); knock(); }
        else { cyc = 10.9; eyeOpen = 0; thing.position.x = PC.x - 0.15; E.setStage('blow'); E.say('DS-14'); } },
      canJump: t => ['hide', 'blow', 'valve', 'out', 'crawl', 'room', 'door', 'trunk'].includes(t), get aft() { return AFT; },
      skip() {
        const st = E.stage;
        if ((st === 'pause' && gone || st === 'out') && !AFT.on) return AFT.leaving ? null : leave(); if (E.travelling) return; if (st === 'crawl') { if (FL.st !== 'done') { FL.st = 'done'; toEngine(); } return; } if (st === 'room') { AFT.key = true; return; } if (st === 'door') { AFT.hold = 9; return; } if (st === 'trunk') { AFT.pulls = 3; return; }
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
