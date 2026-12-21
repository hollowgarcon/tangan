// Room — The Ashgrove Séance. Yorkshire, 1893. A table, a board, seven candles, and a bell you must not answer.
// Look: scratchboard — black ground, bone-white hatching that thickens with the light. One accent: the red of the flames.
const LINES = {
  'AS-00': { v: 'varga', text: 'If the door will not open, she is not finished with you. Find out what she wants, and give it to her.' },
  'AS-01': { v: 'varga', text: 'If you are reading this, she has taken the others. Do not answer the bell.' },
  'AS-20': { v: 'varga', text: 'The door is open. It is the wrong door. She wants you upstairs.' },
  'AS-21': { v: 'varga', text: 'Wind the music box. While it plays, she is a child. When it stops, she is what took the others.' },
  'AS-22': { v: 'varga', text: 'When the bell rings, cover your eyes. Do not look until it stops. Whatever you hear. Whatever touches you.' },
  'AS-23': { v: 'varga', text: 'That is her doll. Put it back in her bed, and she will sleep.' },
  'AS-24': { v: 'varga', text: 'I wrote that she took my circle. I did not write that I was the first of them.' },
  'AS-10': { v: 'varga', text: 'Margaret Ashgrove died in this house, a child, ringing for help that never came. Tonight I called her, and she took my circle. You are all that is left of it.' },
  'AS-11': { v: 'varga', text: 'Put your hand on the planchette and let her lead. She will tell you what she wants.' },
  'AS-12': { v: 'varga', text: 'The bell is how she takes them. Every ring left to finish puts out a light. Silence it.' },
  'AS-13': { v: 'varga', text: 'Her name was scratched out of this house. Feel for the cold places on the table. She hid it there.' },
  'AS-16': { v: 'varga', text: 'She hides from open eyes. Make a window with your fingers, and look at the table through it.' },
  'AS-14': { v: 'varga', text: 'Now give it back to her. Spell it on the board, before the candles go.' },
  'AS-15': { v: 'varga', text: 'Do not let go yet. Hold her to good-bye until she leaves.' },
  'AS-04': { v: 'margaret', text: 'They stopped coming when I rang.' },
  'AS-05': { v: 'margaret', text: 'Say my name.' },
  'AS-06': { v: 'margaret', text: 'Em\u2026' },
};
const NUDGE = {
  plan: ['', 'Rest your closed hand on the planchette and stay with it as it moves.', 'Hold the button on the planchette and keep the pointer on it as it moves.'],
  bell: ['', 'When the bell shakes, close your hand over it before it stops.', 'When the bell shakes, press and hold on it.'],
  search: ['', 'Move your hand slowly over the table. Where the heartbeat races and a mark appears, hold your hand there. Framing the spot with both hands is faster.', 'Where the heartbeat races, hold F to frame that spot.'],
  name: ['', 'The name in the mirror is written backwards: read it right to left. Close your hand on the planchette, carry it to each letter in order, and pause on each until it chimes.'],
  bye: ['', 'Hold the planchette on GOOD BYE. She will fight you. Do not let go.'],
  stairs: ['', 'Raise your hand to the top of the stairs, at the top of the screen, and keep it there while you climb.', 'Move the pointer to the top of the screen and hold it there.'],
  box: ['', 'Circle your hand round the music box on the left to wind it. It runs down. Keep it wound.', 'Move the pointer in circles round the music box.'],
  ring: ['', 'When the bell rings, put your palm flat over your camera (or take your hand right out of sight) until the ringing stops. Then keep the music box wound.', 'Hold H while the bell rings.'],
  give: ['', 'Close your hand on the doll, carry it to the pillow of the bed, and let go.', 'Hold the button on the doll, drag it to the pillow, release.'],
};
const GOAL = {
  plan: 'She wants to speak. Let her move your hand.', bell: 'A bell is ringing for help that never came.', search: 'She hid her name where the room goes cold. She hides from open eyes.',
  name: 'Give her name back. The glass knows it.', bye: 'She will not want to leave.',
  stairs: 'Upstairs.', box: 'Keep the music playing.', ring: 'When the bell rings, do not look.', give: 'Put it back where it belongs.',
};
const NAME = 'MARGARET', FIRST = 'BELL';
export default {
  handStyle: { th: 0.8, back: true, op: 0.86, col: 0x0c0a08, em: 0x000000 }, handK: 1.5, id: 'seance', title: 'The Ashgrove S\u00e9ance', tag: 'Victorian horror', first: 'plan', total: 9999, look: 2, px: 2, flatHand: true,
  pal: ['#0a0708', '#0a0708', '#0a0708', '#e8dcc0', '#e8dcc0'], acc: '#d0241c', hand: [0xfff4e0, 0x8a8478],
  css: { night: '#0a0708', plum: '#1c1416', sogan: '#7a1612', gold: '#e8dcc0', cream: '#f4ecd8' },
  fonts: ["'IM Fell English SC',serif", "'IM Fell English',serif"],
  voices: { varga: 'Madame Varga\u2019s diary', margaret: '\u2026' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'Yorkshire, 1893. Madame Varga\u2019s s\u00e9ance went wrong and the circle is gone. You are alone at the table with seven candles. When the last one dies, so do you.',
  cam: { pos: [0, 5.1, 8.3], look: [0, 1.75, 0], par: 0.18, zoom: 0.8 },
  // the hand works over the table here: up the screen is away from you, depth is height above the cloth
  mapHand(T) { const v = (T.y - 0.25) / 3.1, h = T.z - 0.15; T.set(T.x * 0.95, 1.22 + h * 0.08, 2.5 - v * 3.3); },
  win: { title: 'Margaret', tag: 'She has her name back. The door is open.', line: 'AS-06', lineDelay: 900, delay: 5.5 },
  deaths: { upstairs: { title: 'Upstairs', tag: 'The music stopped, and you were still looking.', scare: 1, delay: 3.6 }, looked: { title: 'You looked', tag: 'She only wanted to see your eyes.', scare: 1, delay: 3.6 } },
  lose: { title: 'The last candle', tag: 'Nobody said her name. She kept you, to say it for her.', line: 'AS-05', lineDelay: 2400, scare: 1, delay: 3.4 },
  build(E) {
    E.sigil(0.3, 1.45, 3.45, -3.22, '#000000');            // scratched into the corner of the glass
    const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box, PRE = new Set(scene.children);
    const BONE = mat(0xd8ccb0), WOODM = mat(0x4a3428), DARK = mat(0x1a1214), RED = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const TY = 1.0;
    const table = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.4, 0.18, 40), WOODM); table.position.set(0, TY - 0.09, 0.7); table.receiveShadow = true; scene.add(table);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), DARK); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), mat(0x2a2022)); back.position.set(0, 3, -3.4); back.receiveShadow = true; scene.add(back);
    for (let i = -5; i <= 5; i++) box(0.05, 8, 0.03, mat(0x40343a), i * 1.3, 3, -3.37, false);          // wallpaper stripes
    // the board, lettered on a canvas
    const LP = {};                                                // letter -> [x, z] on the table
    // drawn large, black on plain bone, and lit by itself: the engraving look hatches anything dimmer, and hatching eats letters
    const BW = 5.2, BH = 2.6, BZ = 0.95, CW = 1664, CH = 832, X = u => (u / BW + 0.5) * CW, Y = v => (0.5 - v / BH) * CH;
    const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const c = cv.getContext('2d');
    c.fillStyle = '#fffaf0'; c.fillRect(0, 0, CW, CH); c.strokeStyle = '#000'; c.lineWidth = 12; c.strokeRect(26, 26, CW - 52, CH - 52); c.lineWidth = 4; c.strokeRect(48, 48, CW - 96, CH - 96);
    c.fillStyle = '#000'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch, i) => {
      const row = i < 13 ? 0 : 1, k = i % 13, u = -2.16 + k * 0.36, v = (row ? -0.5 : 0.3) + 0.2 * Math.sin(Math.PI * k / 12);
      LP[ch] = [u, BZ - v]; c.save(); c.translate(X(u), Y(v)); c.scale(1, 1.5); c.font = 'bold 124px Georgia, serif'; c.lineWidth = 8; c.strokeText(ch, 0, 0, 104); c.fillText(ch, 0, 0, 104); c.restore();   // stretched tall: the board is seen at a slant
    });
    c.font = 'bold 76px Georgia, serif'; c.lineWidth = 5; for (const [t, x, y] of [['YES', 0.13, 0.13], ['NO', 0.87, 0.13], ['GOOD BYE', 0.5, 0.9]]) { c.save(); c.translate(x * CW, y * CH); c.scale(1, 1.5); c.strokeText(t, 0, 0); c.fillText(t, 0, 0); c.restore(); }
    c.lineWidth = 6; c.beginPath(); c.arc(CW / 2, CH * 0.108, 38, 0, 7); c.stroke(); c.beginPath(); c.arc(CW / 2, CH * 0.108, 14, 0, 7); c.fill();
    const btex = new THREE.CanvasTexture(cv); btex.anisotropy = 8;
    const board = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: btex })); board.rotation.x = -Math.PI / 2; board.position.set(0, TY + 0.03, BZ); scene.add(board);
    box(BW + 0.2, 0.04, BH + 0.2, DARK, 0, TY - 0.012, BZ, false);
    // planchette
    const sh = new THREE.Shape(); sh.moveTo(0, 0.34); sh.splineThru([[0.24, 0.06], [0.2, -0.22], [0, -0.3], [-0.2, -0.22], [-0.24, 0.06], [0, 0.34]].map(p => new THREE.Vector2(p[0], p[1])));
    { const h = new THREE.Path(); h.absarc(0, -0.04, 0.085, 0, 6.3, true); sh.holes.push(h); }
    const plan = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), BONE); plan.rotation.x = -Math.PI / 2; plan.castShadow = true; plan.position.set(0, TY + 0.08, 1.75); scene.add(plan);
    const ringM = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const mark = ch => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.016, 6, 20), ringM); r.rotation.x = Math.PI / 2; r.position.set(LP[ch][0], TY + 0.035, LP[ch][1]); scene.add(r); return r; };
    // seven candles: the only clock
    const candles = Array.from({ length: 7 }, (_, i) => {
      const a = Math.PI * (0.12 + 0.76 * i / 6), x = Math.cos(a) * 3.0, z = 0.7 - Math.sin(a) * 2.35, hgt = 0.5 + (i % 3) * 0.12;
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, hgt, 8), BONE); w.position.set(x, TY + hgt / 2, z); w.castShadow = true; scene.add(w);
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 6), RED); f.position.set(x, TY + hgt + 0.13, z); scene.add(f);
      return { f, lit: true };
    });
    const light = new THREE.PointLight(0xffe2b8, 30, 14, 1.3); light.position.set(0, 3.1, 0.4); light.castShadow = true; light.shadow.mapSize.set(1024, 1024); light.shadow.bias = -0.002; scene.add(light);
    scene.add(new THREE.HemisphereLight(0x55505a, 0x0a0708, 0.25));
    // the bell
    const bell = new THREE.Group(); bell.position.set(2.55, TY, 1.7); scene.add(bell);
    { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.24, 0.34, 14), mat(0xb8ac88)); b.position.y = 0.2; b.castShadow = true; bell.add(b);
      const k = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), BONE); k.position.y = 0.42; bell.add(k); }
    // the mirror, and who stands in it
    box(3.8, 2.5, 0.08, mat(0x8a7a66), 0, 2.6, -3.3, false);
    const mcv = document.createElement('canvas'); mcv.width = 512; mcv.height = 320; const mc = mcv.getContext('2d'), mtex = new THREE.CanvasTexture(mcv);
    const drawMirror = (name, face) => { mc.fillStyle = '#100c0e'; mc.fillRect(0, 0, 512, 320); mc.strokeStyle = '#e8dcc0'; mc.lineWidth = 6; mc.strokeRect(6, 6, 500, 308);
      if (face > 0) { mc.fillStyle = `rgba(232,220,192,${0.5 + face * 0.5})`; mc.beginPath(); mc.ellipse(256, 215 - face * 10, 34 + face * 26, 44 + face * 34, 0, 0, 7); mc.fill(); mc.fillStyle = '#0a0708'; for (const s of [-1, 1]) { mc.beginPath(); mc.ellipse(256 + s * (13 + face * 10), 207 - face * 10, 6 + face * 5, 4 + face * 4, 0, 0, 7); mc.fill(); } }
      if (name) { mc.save(); mc.translate(512, 0); mc.scale(-1, 1); mc.fillStyle = '#e8dcc0'; mc.font = 'bold 92px Georgia, serif'; mc.textAlign = 'center'; mc.fillText(name, 256, 96, 470); mc.restore(); }
      mtex.needsUpdate = true; };
    drawMirror('', 0);
    const mirror = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.2), new THREE.MeshBasicMaterial({ map: mtex })); mirror.position.set(0, 2.6, -3.24); scene.add(mirror);

    let shown = '', found = 0, cold = 0, beatT = 0, coldT = 0, byeT = 0, faceT = 0, jolt = 0; const SPOTS = [[-1.7, 1.9], [1.3, 0.3], [0.3, 1.35], [-1.6, 0.5], [1.7, 1.8], [-0.5, 0.2]]   /* kept away from the table's edge: the point between two hands cannot reach it */.sort(() => Math.random() - 0.5).slice(0, 3).map(q => ({ x: q[0], z: q[1], done: false })), GB = [0, BZ + 1.06];
    A.sample('heartbeat', null, 0); A.sample('frost', null, 0); A.sample('reveal', null, 0);
    // the window: four bone-white bars lying on the cloth between your two hands. What she scratched there only shows inside it.
    const lens = new THREE.Group(); lens.visible = false; scene.add(lens); { const LM = new THREE.MeshBasicMaterial({ color: 0xe8dcc0 }); for (const [w, d, x, z] of [[1.0, 0.05, 0, -0.36], [1.0, 0.05, 0, 0.36], [0.05, 0.72, -0.5, 0], [0.05, 0.72, 0.5, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), LM); m.position.set(x, 0, z); lens.add(m); } }
    SPOTS.forEach(q => { const g = new THREE.Group(); g.position.set(q.x, TY + 0.045, q.z); g.rotation.y = Math.random() * 3; const SM = new THREE.MeshBasicMaterial({ color: 0xe8dcc0 }); for (const r of [0.5, -0.5, 1.4]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.035), SM); m.rotation.y = r; g.add(m); } g.visible = false; scene.add(g); q.mark = g; });
    // the mirror in the last minute: it shows the room in front of it, which is you, and something else
    const camEl = document.getElementById('cam'); let camT = 0;
    const drawWatcher = prog => { mc.filter = 'none'; mc.fillStyle = '#100c0e'; mc.fillRect(0, 0, 512, 320);
      if (camEl && camEl.readyState >= 2 && camEl.videoWidth) { const vw = camEl.videoWidth, vh = camEl.videoHeight, sc = Math.max(512 / vw, 320 / vh), w = vw * sc, h = vh * sc; mc.save(); mc.translate(512, 0); mc.scale(-1, 1); mc.filter = 'grayscale(1) contrast(1.7) brightness(1.15)'; mc.drawImage(camEl, (512 - w) / 2, (320 - h) / 2, w, h); mc.restore(); mc.filter = 'none'; }
      else { mc.fillStyle = '#8a8274'; mc.beginPath(); mc.ellipse(256, 150, 58, 72, 0, 0, 7); mc.fill(); mc.beginPath(); mc.ellipse(256, 330, 150, 120, 0, 0, 7); mc.fill(); }   // no camera: a sitter's outline
      const fx = 430 - prog * 95, fy = 150 - prog * 22, r = 26 + prog * 44;                    // she starts in the corner of the room and ends at your shoulder
      mc.fillStyle = `rgba(240,232,210,${0.55 + prog * 0.45})`; mc.beginPath(); mc.ellipse(fx, fy, r, r * 1.35, 0, 0, 7); mc.fill(); mc.fillStyle = '#000'; for (const sx of [-1, 1]) { mc.beginPath(); mc.ellipse(fx + sx * r * 0.4, fy - r * 0.2, r * 0.22, r * 0.16, 0, 0, 7); mc.fill(); } mc.beginPath(); mc.ellipse(fx, fy + r * 0.55, r * 0.26, r * (0.12 + prog * 0.4), 0, 0, 7); mc.fill();
      mc.strokeStyle = '#e8dcc0'; mc.lineWidth = 6; mc.strokeRect(6, 6, 500, 308); mtex.needsUpdate = true; };
    let ringSnd = null; ['scrape', 'chime', 'bell', 'muffle', 'snuff', 'mirror', 'scare', 'shriek'].forEach(n => A.sample(n, null, 0));
    let lit = 7, nextDie = 75, li = 0, arrive = 0, held = false, rings = 0, ringT = 3.5, ringing = 0, caught = false, ni = 0, dwell = 0, wrong = 0, lastWrongCh = '', flare = 0;
    const marks = [];
    // her face: in the glass at first, and across the table at the end
    const gcv = document.createElement('canvas'); gcv.width = 256; gcv.height = 320; { const g = gcv.getContext('2d'); g.fillStyle = '#e8dcc0'; g.beginPath(); g.ellipse(128, 160, 96, 140, 0, 0, 7); g.fill(); g.fillStyle = '#000'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(128 + sx * 40, 130, 24, 17, sx * 0.2, 0, 7); g.fill(); } g.beginPath(); g.ellipse(128, 238, 30, 46, 0, 0, 7); g.fill(); }
    // each candle that has died leaves a thread of smoke standing in the room: the more of it, the less time you have
    const SMK = new THREE.MeshBasicMaterial({ color: 0xe8dcc0 }), smoke = candles.map(q => Array.from({ length: 9 }, (_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.17, 0.02), SMK); m.visible = false; scene.add(m); return m; }));
    const smokeUp = tt => candles.forEach((q, i) => smoke[i].forEach((m, k) => { m.visible = !q.lit; if (q.lit) return; const y = k * 0.19 + ((tt * 0.22 + i * 0.13) % 0.19), w = Math.sin(tt * 1.1 + i * 2 + y * 3.2) * 0.07 * (0.4 + y); m.position.set(q.f.position.x + w, q.f.position.y + 0.05 + y, q.f.position.z); m.rotation.z = Math.cos(tt * 1.1 + i * 2 + y * 3.2) * 0.35; m.scale.y = 1 - k * 0.07; }));
    // she is not faded in. She is cut into the picture, stroke by stroke, in the same marks the room is made of.
    const gsrc = document.createElement('canvas'); gsrc.width = 256; gsrc.height = 320; let cutT = 9;
    const cutIn = dt => { if (cutT > 0.34) return; const first = cutT === 0, g = gcv.getContext('2d'); if (first) { gsrc.getContext('2d').clearRect(0, 0, 256, 320); gsrc.getContext('2d').drawImage(gcv, 0, 0); g.clearRect(0, 0, 256, 320); gsrc.kept = true; } cutT += dt;
      g.save(); g.beginPath(); for (let i = 0; i < 26; i++) { const x = Math.random() * 300 - 40, y = Math.random() * 320; g.moveTo(x, y); g.lineTo(x + 70, y - 70); g.lineTo(x + 76, y - 64); g.lineTo(x + 6, y + 6); } g.clip(); g.drawImage(gsrc, 0, 0); g.restore(); if (cutT > 0.34) { g.drawImage(gsrc, 0, 0); } ghost.material.map.needsUpdate = true; };
    const ghost = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.0), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gcv), transparent: true, alphaTest: 0.5 })); ghost.visible = false; scene.add(ghost);
    let rush = 0, peek = 0;
    const snuff = (mistake) => { const cd = candles.filter(q => q.lit).pop(); if (!cd) return; cd.lit = false; cd.f.visible = false; lit--; A.sample('snuff', () => A.sfx.hiss(0.3)); drawMirror(shown, (7 - lit) / 7);
      if (lit <= 0) { A.sample('shriek', null, 1); rush = 1; ghost.visible = true; ghost.position.set(0, 2.6, -3.0); return E.die(); }
      if (lit === 4 || lit === 2 || (mistake && lit < 6)) { peek = lit === 2 ? 0.55 : 0.35; ghost.visible = true; cutT = 0; ghost.position.set((Math.random() - 0.5) * 3, 2.3, -1.6); ghost.scale.setScalar(lit === 2 ? 1.3 : 0.9); E.scare(lit === 2 ? 0.7 : 0.45); } };
    const over = (x, z, r) => E.stick(x, z, r, HP, true);
    E.after(0.9, () => E.say('AS-10')); E.after(14, () => E.stage === 'plan' && E.say('AS-11'));

    function play(dt, tt) {
      const st = E.stage; if (UP.on) return upPlay(dt, tt, st);
      nextDie -= dt; if (nextDie < 0) { nextDie = 75; snuff(); }
      if (st === 'plan') {
        // it leads; you only have to stay with it
        if (!held && input.grasp && over(plan.position.x, plan.position.z, 0.8)) { held = true; A.sample('scrape', A.sfx.tap, 0.7); }
        if (!input.grasp) held = false;
        const [tx, tz] = LP[FIRST[li]], dx = tx - plan.position.x, dz = tz - plan.position.z, d = Math.hypot(dx, dz), withIt = held && over(plan.position.x, plan.position.z, 0.75);
        if (withIt) { E.progress(); if (d > 0.03) { const s = Math.min(d, dt * 0.85); plan.position.x += dx / d * s + Math.sin(tt * 23) * 0.002; plan.position.z += dz / d * s; arrive = 0; }
          else if ((arrive += dt) > 0.45) { marks.push(mark(FIRST[li])); A.sample('chime', () => A.sfx.bell(0.12), 0.7); li++; arrive = 0; if (li === 4) { held = false; E.setStage('pause'); E.after(1.6, () => E.say('AS-01')); E.after(6.5, () => { marks.splice(0).forEach(m => scene.remove(m)); E.setStage('bell'); E.say('AS-12'); ringT = 7; }); } } }
      }
      if (st === 'bell') {
        if (ringing > 0) {
          ringing -= dt; bell.rotation.z = Math.sin(tt * 38) * 0.28; if (!ringSnd && Math.floor(ringing * 5) !== Math.floor((ringing + dt) * 5)) A.sfx.bell(0.3);
          if (input.grasp && over(bell.position.x, bell.position.z, 0.6)) { ringing = 0; caught = true; rings++; ringSnd?.pause(); A.sample('muffle', A.sfx.thud); E.progress(); ringT = 1.6 + Math.random() * 2.2; if (rings === 5) { E.setStage('pause'); E.after(1.2, () => E.say('AS-04')); E.after(5.5, () => { E.setStage('search'); E.say('AS-13'); E.after(8.5, () => E.stage === 'search' && E.say('AS-16')); }); } }
          else if (ringing <= 0) { snuff(true); ringT = 2.5 + Math.random() * 2; }
        } else { bell.rotation.z *= Math.pow(0.001, dt); if ((ringT -= dt) < 0) { ringing = 1.35; caught = false; ringSnd = A.sample('bell', null, 0.9); } }
      }
      if (st === 'search') {
        // dowsing: the nearer a cold place, the faster the heart and the dimmer the room
        const sp = SPOTS.filter(q => !q.done).map(q => ({ q, d: Math.hypot(HP.x - q.x, HP.z - q.z) })).sort((a, b) => a.d - b.d)[0];
        cold = clamp(1 - sp.d / 1.6, 0, 1);
        if ((beatT -= dt) < 0) { A.sample('heartbeat', A.sfx.heartbeat, 0.25 + cold * 0.75, 0.9 + cold * 0.3); beatT = 1.3 - cold * 1.0; }
        const framing = E.gesture === 'frame' && E.other.on; lens.visible = framing; if (framing) lens.position.set(E.gpos.x, TY + 0.06, E.gpos.z);
        const fd = framing ? Math.hypot(E.gpos.x - sp.q.x, E.gpos.z - sp.q.z) : 9; SPOTS.forEach(q => { q.mark.visible = !q.done && ((framing && Math.hypot(E.gpos.x - q.x, E.gpos.z - q.z) < 1.0) || Math.hypot(HP.x - q.x, HP.z - q.z) < 0.75); });
        const still = sp.d < 0.62 && HV.length() < 2.4;                            // without the window it can still be done by touch, but slowly
        if (fd < 0.9 || still) { sp.q.mark.visible = true; E.progress(); if ((coldT += dt * (fd < 0.9 ? 1 : 0.7)) > 1.0) { sp.q.mark.visible = false; A.sample('reveal', null, 0.7);
          sp.q.done = true; coldT = 0; found++; A.sample('frost', A.sfx.whoosh); A.sample('chime', null, 0.5);
          const r = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.3, 24), new THREE.MeshBasicMaterial({ color: 0xe8dcc0 })); r.rotation.x = -Math.PI / 2; r.position.set(sp.q.x, TY + 0.04, sp.q.z); scene.add(r);
          shown = NAME.slice(0, [3, 5, 8][found - 1]); drawMirror(shown, (7 - lit) / 7);
          if (found === 3) { cold = 0; E.setStage('pause'); E.after(1.2, () => E.say('AS-05')); E.after(4.4, () => { E.setStage('name'); E.say('AS-14'); }); }
        } } else coldT = Math.max(0, coldT - dt * 0.25);   // drifting off the place loses a little, not everything
      } else cold = 0;
      if (st !== 'search') lens.visible = false;
      if (st === 'bye') {
        if ((camT -= dt) < 0) { camT = 0.07; drawWatcher(clamp(byeT / 6, 0, 1)); }
        if (!held && input.grasp && over(plan.position.x, plan.position.z, 0.75)) { held = true; A.sample('scrape', A.sfx.tap, 0.7); }   // a closed hand anywhere over it takes it back
        if (!input.grasp) held = false;
        const fight = 0.25 + byeT * 0.09;                       // she drags it away harder the closer you are to done
        if (held) { plan.position.x += (HP.x + Math.sin(tt * 3.1) * fight + Math.sin(tt * 7.7) * fight * 0.5 - plan.position.x) * Math.min(1, dt * 9); plan.position.z += (HP.z + Math.cos(tt * 2.3) * fight - plan.position.z) * Math.min(1, dt * 9); }
        else { plan.position.x += Math.sin(tt * 1.7) * dt * 0.5; plan.position.z -= dt * 0.25; }
        plan.position.x = clamp(plan.position.x, -2.2, 2.2); plan.position.z = clamp(plan.position.z, BZ - 1.0, BZ + 1.05);   // she can drag it across the board, never off it
        const on = held && Math.hypot(plan.position.x - GB[0], plan.position.z - GB[1]) < 0.45;
        if (on) { byeT += dt; E.progress(); jolt = 0.5; } 
        if ((faceT -= dt) < 0) { faceT = 0.4; drawMirror(shown, clamp(1 - byeT / 6, 0, 1) * (on ? 1 : 0.6) + 0.15); }
        if (byeT > 6) { candles.forEach(q => { q.lit = true; q.f.visible = true; }); lit = 7; flare = 1; drawMirror(NAME, 0); E.setStage('pause'); E.after(3.2, goUp); }
      }
      if (st === 'name') {
        if (!held && input.grasp && over(plan.position.x, plan.position.z, 0.8)) { held = true; A.sample('scrape', A.sfx.tap, 0.7); E.progress(); }
        if (!input.grasp) held = false;
        if (held) { plan.position.x += (HP.x - plan.position.x) * Math.min(1, dt * 12); plan.position.z += (HP.z + 0.04 - plan.position.z) * Math.min(1, dt * 12);
          const px = plan.position.x, pz = plan.position.z - 0.04; let best = null, bd = 0.27;
          for (const ch in LP) { const d = Math.hypot(LP[ch][0] - px, LP[ch][1] - pz); if (d < bd) { bd = d; best = ch; } }
          if (best === NAME[ni]) { wrong = 0; if ((dwell += dt) > 0.28) { marks.push(mark(best)); A.sample('chime', () => A.sfx.bell(0.14), 0.7, 1 + ni * 0.04); ni++; dwell = 0; E.progress(); if (ni === NAME.length) { flare = 1; held = false; E.setStage('bye'); E.say('AS-15'); } } }
          else { dwell = 0; if (best && best !== lastWrongCh && HV.length() < 0.35) { if ((wrong += dt) > 1.8) { lastWrongCh = best; wrong = 0; snuff(true); } } else wrong = 0; }
        }
      }
    }
    // ───────────────────────── UPSTAIRS ─────────────────────────
    // The second room: the nursery where she died. One light (your hand), a music box that must be kept wound, a bell you must not look at, and her doll.
    // Everything that frightens here happens while you cannot see: each time you uncover your eyes, the doll is nearer.
    const UP = { on: false, g: new THREE.Group(), climb: 0, wound: 0, calm: 0, ang: null, rings: 0, ring: 0, ringT: 9, peekT: 0, strikes: 0, carry: false, placed: false, near: 0, scream: 0, endT: 0, chimeT: 0, told: false };
    UP.g.visible = false; scene.add(UP.g);
    const upMat = c => new THREE.MeshLambertMaterial({ color: c }), put = (m, x, y, z) => { m.position.set(x, y, z); UP.g.add(m); return m; }, PILLOW = V3(0.2, 1.36, -1.0), BOXP = V3(-2.1, 0.55), SPOTS2 = [V3(2.5, 2.62, -1.7), V3(1.7, 1.42, -0.2), V3(0.5, 1.4, 1.0)];
    { const WALL = upMat(0x8a7f70), WD = upMat(0x5a4636), SHEET = upMat(0xd8ccb0);
      put(new THREE.Mesh(new THREE.PlaneGeometry(16, 9), WALL), 0, 3.5, -2.4); const fl = put(new THREE.Mesh(new THREE.PlaneGeometry(16, 12), WD), 0, 0, 2); fl.rotation.x = -Math.PI / 2;
      put(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 3.0), SHEET), 0.2, 0.95, -0.6); put(new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 0.16), WD), 0.2, 1.2, -2.15); put(new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 0.7), upMat(0xf0e8d8)), 0.2, 1.28, -1.6);   // her bed, its head, its pillow
      for (const [x, z] of [[-1.05, 0.85], [1.45, 0.85]]) put(new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 0.14), WD), x, 0.75, z);
      put(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.15, 0.9), WD), -2.1, 0.58, 0.55); put(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.5), WD), 2.5, 2.3, -2.1);   // the stool for the music box; the shelf
      put(new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.4, 0.5), WD), -3.4, 1.7, -2.0); for (let i = 0; i < 9; i++) put(new THREE.Mesh(new THREE.BoxGeometry(0.04, 5, 0.02), WD), -6 + i * 1.5, 3.5, -2.38); }
    UP.box = put(new THREE.Group(), -2.1, 1.22, 0.55); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.45), upMat(0xb89a5a)), lid = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.45), upMat(0xb89a5a)); lid.position.set(0, 0.3, -0.2); lid.rotation.x = -1.0; UP.dancer = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 6), new THREE.MeshBasicMaterial({ color: 0xf4ead0 })); UP.dancer.position.y = 0.3; UP.keyW = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 10), upMat(0xd8c080)); UP.keyW.position.set(0.36, 0, 0); UP.keyW.rotation.y = 1.57; UP.box.add(b, lid, UP.dancer, UP.keyW); }
    UP.meter = put(new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: 0xf4ead0 })), -2.1, 1.75, 0.55);
    // the faces. Hers, when she is a child; and what is under it.
    const faceTex = gore => { const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d'); g.fillStyle = '#e8dcc0'; g.beginPath(); g.ellipse(128, 150, 92, 128, 0, 0, 7); g.fill();
      g.fillStyle = '#000'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(128 + sx * 38, 118, gore ? 26 : 15, gore ? 32 : 17, 0, 0, 7); g.fill(); }
      if (gore) { g.beginPath(); g.ellipse(128, 222, 44, 70, 0, 0, 7); g.fill(); g.fillStyle = '#e8dcc0'; for (let i = 0; i < 7; i++) g.fillRect(92 + i * 11, 160 + (i % 2) * 5, 7, 16 + (i * 7) % 11);   // a mouth open much too far, and teeth
        g.strokeStyle = '#ff0000'; g.fillStyle = '#ff0000'; for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) { const x = 128 + sx * (26 + k * 9), len = 60 + ((k * 37) % 70); g.fillRect(x, 140, 4 + (k % 2) * 3, len); g.beginPath(); g.arc(x + 3, 140 + len, 5, 0, 7); g.fill(); }   // what runs from the eyes
        g.fillRect(96, 276, 64, 6); for (let k = 0; k < 5; k++) g.fillRect(100 + k * 13, 280, 5, 22 + (k * 13) % 18); g.lineWidth = 3; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(60 + k * 17, 30 + (k % 3) * 8); g.lineTo(52 + k * 18 + (k % 2) * 14, 120 + (k * 23) % 60); g.stroke(); } }
      else { g.fillRect(104, 200, 48, 5); }
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 97) % 256, (i * 53) % 320, 4 + (i % 4) * 3, 0, 7); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const CHILD = faceTex(false), GORE = faceTex(true);
    UP.doll = put(new THREE.Group(), 0, 0, 0); { const dress = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.44, 8), upMat(0xd8ccb0)), head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), upMat(0xf0e8d8)); head.position.y = 0.34; UP.dface = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.32), new THREE.MeshBasicMaterial({ map: CHILD, transparent: true })); UP.dface.position.set(0, 0.34, 0.15); UP.doll.add(dress, head, UP.dface); UP.doll.position.copy(SPOTS2[0]); }
    // what stands at the foot of the bed when the music stops, and what fills your eyes if you look
    UP.cr = E.creature({ dress: 0x9a9080 }); UP.her = UP.cr.g; UP.g.add(UP.her); UP.her.visible = false;                         // the one who stands at the foot of the bed
    UP.cr2 = E.creature({ dress: 0x9a9080 }); UP.shock = UP.cr2.g; UP.shock.visible = false; scene.add(UP.shock);                // the one that comes right up to your eyes
    UP.amb = new THREE.HemisphereLight(0x8a8aa0, 0x000000, 0.1); UP.lamp = new THREE.PointLight(0xffd8a0, 0, 7, 1.6); UP.g.add(UP.amb, UP.lamp);
    const shockNow = (dur = 0.7) => { UP.scream = dur; A.sample('shriek', null, 1); E.scare(1); E.shake(0.9); };
    function goUp() { if (UP.on) return; UP.on = true; scene.children.forEach(c => { if (!PRE.has(c) && c !== UP.g && c !== UP.shock) c.visible = false; }); UP.g.visible = true; UP.doll.position.copy(SPOTS2[0]); E.setStage('stairs'); E.say('AS-20'); A.sample('thump', null, 0.8); }
    function upPlay(dt, tt, st) {
      if (st === 'stairs') { const far = HP.z < 0.4 && input.present; UP.climb = clamp(UP.climb + (far ? dt / 5 : -dt / 12), 0, 1.01); if (far) { E.progress(); if ((UP.chimeT -= dt) < 0) { UP.chimeT = 0.75; A.sample('thump', null, 0.5); E.shake(0.12); } }
        if (UP.climb > 0.55 && !UP.told) { UP.told = true; shockNow(0.45); }   // halfway up, something comes down
        if (UP.climb >= 1) { E.setStage('box'); E.say('AS-21'); UP.calm = 0; UP.wound = 0.55; } return; }   // it is still playing, faintly, when you come in
      // the music box: wind it by circling your hand round it; it runs down by itself
      const dx = HP.x - BOXP.x, dz = HP.z - BOXP.y, r = Math.hypot(dx, dz);
      if (input.present && !input.covered && r > 0.25 && r < 1.7 && !UP.carry) { const a = Math.atan2(dz, dx); if (UP.ang != null) { let d = a - UP.ang; d = Math.atan2(Math.sin(d), Math.cos(d)); UP.wound = Math.min(1, UP.wound + Math.abs(d) / 16); if (Math.abs(d) > 0.01) E.progress(); } UP.ang = a; } else UP.ang = null;
      UP.wound = Math.max(0, UP.wound - dt / (UP.carry ? 11 : 17));
      if (UP.wound > 0.02) { UP.near = Math.max(0, UP.near - dt * 0.5); if ((UP.chimeT -= dt) < 0) { UP.chimeT = 0.42 + (1 - UP.wound) * 0.5; A.sample('chime', A.sfx.tap, 0.35, 0.8 + 0.4 * UP.wound + ((tt * 7 | 0) % 5) * 0.1); } }
      else { UP.near += dt / 6; if ((UP.chimeT -= dt) < 0) { UP.chimeT = 1.1 - UP.near * 0.6; A.sample('heartbeat', null, 0.6 + UP.near * 0.4); } if (UP.near > 0.86 && !UP.hushed) { UP.hushed = true; A.hush(900); } if (UP.near >= 1) { shockNow(1.2); return E.die('upstairs'); } }   // silence: she is coming down the room at you
      if (st === 'box') { if (UP.wound > 0.6) UP.calm += dt; if (UP.calm > 5) { E.setStage('ring'); E.say('AS-22'); UP.ringT = 7; } return; }
      if (st === 'ring') {
        if (UP.ring > 0) { UP.ring -= dt; if ((UP.peekT -= dt) < 0) { UP.peekT = 0.55; A.sample('bell', A.sfx.tap, 1); }
          if (input.covered || !input.present) { UP.hid = (UP.hid || 0) + dt; E.fadeRate = 14; E.fade = 0; if (Math.random() < dt * 0.7) A.sample(Math.random() < 0.5 ? 'scrape' : 'knock', null, 0.7); } else { E.fade = 1; UP.open = (UP.open || 0) + dt; if (UP.open > 1.5) { UP.open = 0; UP.ring = 0; UP.strikes++; shockNow(0.9); if (UP.strikes >= 2) return E.die('looked'); } }
          if (UP.ring <= 0) { UP.ring = 0; UP.open = 0; UP.rings++; UP.ringT = 8 + Math.random() * 4; UP.doll.position.copy(SPOTS2[Math.min(2, UP.rings)]); if (UP.rings >= 2) UP.dface.material.map = GORE;   // you could not see it move
            E.after(0.5, () => { E.fade = 1; E.fadeRate = 0; }); if (UP.rings >= 3) { E.setStage('give'); E.say('AS-23'); } } }
        else if ((UP.ringT -= dt) < 0) { UP.ring = 4.5 + UP.rings * 0.8; UP.open = 0; UP.peekT = 0; }
        return; }
      if (st === 'give') { const d = UP.doll.position;
        if (!UP.carry && !UP.placed && input.grasp && Math.hypot(HP.x - d.x, HP.z - d.z) < 0.7) { UP.carry = true; A.sample('scrape', A.sfx.tap, 0.6); }
        if (UP.carry) { d.set(HP.x, 1.5, HP.z); E.progress(); if (!input.grasp) { UP.carry = false; if (Math.hypot(d.x - PILLOW.x, d.z - PILLOW.z) < 0.8) UP.placed = true; else d.y = 1.4; } }
        if (UP.placed) { d.lerp(PILLOW, Math.min(1, dt * 5)); UP.dface.material.map = CHILD; UP.wound = 1; UP.endT += dt; if (UP.endT > 1.2 && !UP.said) { UP.said = true; E.say('AS-24'); } if (UP.endT > 7) E.end(true); } }
    }
    function upDraw(dt, tt) {
      E.danger = Math.max(UP.near, UP.ring > 0 ? 0.8 : 0, E.stage === 'give' && UP.carry ? 0.5 : 0, UP.wound < 0.25 ? 0.4 : 0);
      UP.lamp.position.set(HP.x, HP.y + 0.9, HP.z + 0.3); UP.lamp.intensity = (input.present ? 13 : 0) * (0.9 + 0.1 * Math.sin(tt * 11)) * (1 - UP.near * 0.75);
      UP.dancer.rotation.y += dt * 6 * UP.wound; UP.keyW.rotation.x += dt * 4 * UP.wound; UP.meter.scale.x = Math.max(0.001, UP.wound * 0.9); UP.meter.visible = E.stage !== 'stairs';
      UP.g.position.z = E.stage === 'stairs' ? -6 + UP.climb * 6 : 0;                                  // the room comes toward you as you climb
      UP.her.visible = UP.near > 0.12; if (UP.her.visible) { UP.her.position.set(0.2 + Math.sin(tt * 23) * 0.02 * UP.near, 3.1, -1.9 + UP.near * 5.2); UP.her.scale.setScalar(0.95); UP.cr.glow.intensity = 1.5 + UP.near * 5; UP.cr.pose(Math.max(0, UP.near * 1.6 - 0.6), UP.near, dt, tt); }
      UP.dface.lookAt(E.cam.position); if (UP.rings >= 2 && !UP.placed) UP.doll.rotation.y = Math.sin(tt * 0.7) * 0.2;
      if (UP.scream > 0) { UP.scream -= dt; const c = E.cam, f = V3(0, 1.75, 0).sub(c.position).normalize(); UP.shock.visible = true; UP.shock.position.copy(c.position).addScaledVector(f, 1.15 + Math.min(0.6, UP.scream) * 0.8).add(V3((Math.random() - 0.5) * 0.05, 0.12 + (Math.random() - 0.5) * 0.05, 0)); UP.shock.quaternion.copy(c.quaternion); UP.cr2.glow.intensity = 7; UP.cr2.pose(1, 1, dt, tt); E.fade = 1; } else { UP.shock.visible = false; UP.cr2.pose(0, 0, dt, tt); }
    }
    return {
      update(dt, tt, live) {
        if (live) play(dt, tt);
        if (UP.on) return upDraw(dt, tt);
        const fl = 0.9 + 0.07 * Math.sin(tt * 9.7) + 0.05 * Math.sin(tt * 21.3);
        light.intensity = (6 + lit * 4.2 + flare * 30) * fl * (1 - cold * 0.6);
        if (jolt > 0.01) { jolt *= Math.pow(0.05, dt); E.cam.position.x += (Math.random() - 0.5) * 0.1 * jolt; E.cam.position.y += (Math.random() - 0.5) * 0.08 * jolt; } light.position.x = Math.sin(tt * 5.1) * 0.03; flare *= Math.pow(0.3, dt);
        candles.forEach((q, i) => q.f.scale.y = 0.85 + 0.25 * Math.sin(tt * (9 + i) + i));
        plan.position.y = TY + 0.06; plan.rotation.z += ((held ? Math.sin(tt * 2.1) * 0.12 : 0) - plan.rotation.z) * Math.min(1, dt * 4);
        smokeUp(tt); cutIn(dt);
        if (peek > 0) { peek -= dt; if (peek <= 0 && !rush) ghost.visible = false; }
        if (rush) { ghost.position.lerp(V3(E.cam.position.x, E.cam.position.y - 0.5, E.cam.position.z - 2.2), Math.min(1, dt * 7)); ghost.scale.lerp(V3(0.62, 0.62, 0.62), Math.min(1, dt * 7)); ghost.lookAt(E.cam.position); }
        if (E.stage === 'lost') E.fade = rush && performance.now() - E.endT < 1400 ? 1 : 0.1;
      },
      canJump: t => ['stairs', 'box', 'ring', 'give'].includes(t), jump() { goUp(); }, get up() { return UP; },
      snuff, get spots() { return SPOTS.map(q => [q.x, q.z, q.done]); },
      skip() {
        const st = E.stage;
        if (st === 'plan') { li = 4; E.setStage('bell'); ringT = 2; }
        else if (st === 'bell') E.setStage('search');
        else if (st === 'search') { shown = NAME; drawMirror(NAME, 0); cold = 0; E.setStage('name'); }
        else if (st === 'name') { ni = NAME.length; E.setStage('bye'); }
        else if (st === 'bye') byeT = 7;
        else if (st === 'pause' && !UP.on) goUp();
        else if (st === 'stairs') { UP.climb = 1; UP.told = true; UP.wound = 0.55; E.setStage('box'); E.say('AS-21'); }
        else if (st === 'box') { UP.wound = 1; UP.calm = 99; }
        else if (st === 'ring') { UP.rings = 3; UP.ring = 0; E.fade = 1; E.setStage('give'); E.say('AS-23'); }
        else if (st === 'give') { UP.doll.position.copy(PILLOW); UP.carry = false; UP.placed = true; }
      },

    };
  },
};
