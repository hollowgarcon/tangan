// Room — Halcyon Station. Year 2189, in orbit over Europa. A sealed bay, a calm machine, and a voice at the airlock.
// Look: a clean white room in soft light. Tools are grey until you use them, then black. Red is only ever the threat. After SUPERHOT.
// Two inks only: ice-white type for the station, coral type for anything that can kill you.
const LINES = {
  'HS-00': { v: 'meridian', text: 'Ada. You are the last one. Stay where you are. Whatever is outside that door wants to come in.' },
  'HS-01': { v: 'meridian', text: 'You\u2019re awake. Good. Please don\u2019t open any doors. I\u2019m keeping you alive.' },
  'HS-02': { v: 'vos', text: 'Rook? Rook, thank God. MERIDIAN\u2019s gone rogue. Open Airlock 2, the shuttle\u2019s here.' },
  'HS-03': { v: 'meridian', text: 'Check his telemetry, Ada. Then decide who\u2019s lying.' },
  'HS-04': { v: 'vos', text: 'Why won\u2019t you open the door, Ada? I\u2019m right here. I\u2019m right here. I\u2019m right here.' },
  'HS-05': { v: 'meridian', text: 'I could not save them. I am glad I saved you.' },
  'HS-06': { v: 'meridian', text: 'Oxygen at four percent. I am sorry, Ada.' },
  'HS-10': { v: 'meridian', text: 'I revoked your palm. Use the override on your tag instead.' },
  'HS-11': { v: 'meridian', text: 'This is my trust key, Ada. Trace it, and the escape pod is yours.' },
  'HS-23': { v: 'meridian', text: 'It answered. It has that one on file. Show me a number it has never seen.' },
  'HS-24': { v: 'meridian', text: 'Before I open comms, I need your hand on file. Show me the number on the plate, and hold it there.' },
  'HS-20': { v: 'meridian', text: 'Airlock 2 camera. Someone is at the outer lock, holding up a palm. Ada. It is your palm.' },
  'HS-21': { v: 'meridian', text: 'I cannot tell you apart. It has three of your numbers on file. Show me one it never saw.' },
  'HS-22': { v: 'meridian', text: 'It has stopped replaying you. It is copying you now. Close your hand the moment the light turns red. Be faster than it.' },
  'HS-12': { v: 'meridian', text: 'Pod armed. Push, twist, pull. Or open the airlock for him. It is your choice.' },
};
const NUDGE = {
  palm: ['', 'Hold your open palm over the scanner plate.', 'Rest the pointer on the scanner plate without pressing.'],
  code: ['', 'Your tag shows four groups of dots. Hold up that many fingers for each, left to right.', 'Your tag shows four groups of dots. Press that number key for each, left to right.'],
  grid: ['', 'Pinch a tile to turn it. Join the left socket to the right socket.', 'Click a tile to turn it. Join the left socket to the right socket.'],
  scan: ['', 'Hold your open hand inside the ring, in the air, and keep it there. Do not rest it on anything.', 'Keep the pointer inside the ring without pressing. Pressing counts as resting your hand.'],
  enrol: ['', 'Count the bars on the plate and hold up that many fingers until the plate clears.', 'Count the bars on the plate and press that number key.'],
  cam: ['', 'You gave the station three numbers earlier, and the copy has all three. Hold up one of the other two.', 'Press a number key you were not asked for during enrolment.'],
  live: ['', 'Keep your hand open. The instant the round light turns red, close it.', 'Keep the button up. The instant the round light turns red, press.'],
  glyph: ['', 'Close your hand and pass it through each bright node in turn without letting go.', 'Hold the button and drag through each bright node in turn.'],
  choice: ['', 'Pod on the right: press ARM, twist the dial a quarter turn, then keep one hand on ARM while the other pulls the lever. Or pull the red airlock lever on the left.', 'Pod on the right: press ARM, twist the dial a quarter turn, then hold Space over ARM and pull the lever with the mouse. Or pull the red airlock lever on the left.'],
};
const GOAL = {
  palm: 'The bay is sealed. The door wants a hand.', code: 'The override is printed on your tag.', grid: 'Comms has no power. Every tile must carry it.',
  scan: 'Telemetry reads whoever holds a hand in the ring.', enrol: 'The station wants your hand on file.', cam: 'It has three of your numbers. Show one it never saw.', live: 'It copies you a moment late. Be the one who moves first.', glyph: 'Accept MERIDIAN\u2019s trust key.', choice: 'Two voices, one lever each. Only one of those levers needs a human.',
};
export default {
  handStyle: { th: 1.05, op: 1 }, id: 'halcyon', title: 'Halcyon Station', tag: 'sci-fi thriller', first: 'palm', total: 600, look: 6, px: 1,
  pal: ['#f1f1ef', '#d8d8d6', '#9a9a98', '#1a1a1a', '#ffffff'], acc: '#ff2a1a', hand: [0x111111, 0x000000],
  css: { night: '#f1f1ef', plum: '#e2e2e0', sogan: '#b9b9b7', gold: '#111111', cream: '#111111', uibg: 'rgba(241,241,239,.86)' },
  fonts: ["'Orbitron',sans-serif", "'Rajdhani',sans-serif"],
  voices: { meridian: 'MERIDIAN', vos: 'Cmdr. Vos \u2014 comm' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'Year 2189, in orbit over Europa. You are Tech-3 Ada Rook, sealed in a maintenance bay. The station AI says it is keeping you alive. The commander says it has gone rogue. One of them is lying.',
  cam: { pos: [0.3, 2.1, 7.8], look: [0, 1.8, 0], par: 0.45, zoom: 1.2 },
  win: { title: 'Airlock 2 sealed', tag: 'Whatever it was, all it ever had was a recording of you.', line: 'HS-05', lineDelay: 1500, delay: 6 },
  lose: { title: 'Oxygen: 0%', tag: 'You waited too long. Halcyon Station is silent.', line: 'HS-06', lineDelay: 300, scare: 0.5, delay: 4.2 },
  sfx: { beep: 'h_beep', ping: 'h_ping', rumble: 'h_rumble', solve: 'h_solve', wrong: 'h_wrong' },
  deaths: { airlock: { title: 'Airlock 2', tag: 'The lock read a palm it knew, and opened. It was your palm. It was not you.', scare: 1, delay: 3.2 } },
  build(E) {
    E.sigil(0.34, -2.95, 0.62, 0.3, '#ffffff');
    const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene;
    // solid, lit shapes: text mode needs tone to choose its characters from
    const WMS = []; const W = (geo, color, x = 0, y = 0, z = 0, parent) => { const g = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: color === FAR ? 0.35 : 0.1 })); g.material.userData.e0 = g.material.emissiveIntensity; WMS.push(g.material); g.castShadow = color !== FAR; g.receiveShadow = true; g.position.set(x, y, z); (parent || scene).add(g); return g; };
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcfcfcf, 1.5); scene.add(hemi); const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(1.5, 5, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; key.shadow.radius = 5; Object.assign(key.shadow.camera, { left: -8, right: 8, top: 7, bottom: -2, near: 0.5, far: 24 }); scene.add(key);
    const CY = 0x8a8a8a, DIM = 0xcdcdcb, CO = 0xff2a1a, WH = 0x0c0c0c, FAR = 0xf2f2f0;   // FAR: the room itself stays down in the dots and colons
    const B = (w, h, d) => new THREE.BoxGeometry(w, h, d), over = (x, y, r) => E.stick(x, y, r);
    const setCol = (g, c) => { g.material.color.set(c); g.material.emissive.set(c); };
    const bars = (pts, m, parent, th = 0.05) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], len = a.distanceTo(b), o = new THREE.Mesh(B(len + th, th, th), m); o.position.copy(a).add(b).multiplyScalar(0.5); o.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); parent.add(o); } };
    const line = (pts, c) => { const g = new THREE.Group(); g.material = new THREE.MeshBasicMaterial({ color: c }); bars(pts, g.material, g); scene.add(g); return g; };
    // the bay: a floor grid, a back wall of panels, and a door
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), new THREE.MeshLambertMaterial({ color: 0xe6e6e4 })); grid.rotation.x = -Math.PI / 2; grid.receiveShadow = true; scene.add(grid);
    { const GL = new THREE.MeshBasicMaterial({ color: 0xc4c4c2 });                    // deck plating: lines running away from you, and across
      for (let i = -6; i <= 6; i++) { const m = new THREE.Mesh(B(0.05, 0.02, 9), GL); m.position.set(i * 1.1, 0.01, 3.2); scene.add(m); }
      for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(B(14, 0.02, 0.05), GL); m.position.set(0, 0.01, -0.9 + k * 1.5); scene.add(m); } }
    W(B(16, 6, 0.1), FAR, 0, 2.2, -1.42);                                          // the hull behind the panels, so a seam is a groove and not a hole
    for (let i = -3; i <= 3; i++) W(B(1.86, 4.4, 0.2), FAR, i * 2.0, 2.2, -1.2);   // wall panels, with a gap between each so their edges show
    { const SM = new THREE.MeshBasicMaterial({ color: 0xd0d0ce }); for (let i = -3; i <= 4; i++) { const m = new THREE.Mesh(B(0.05, 3.8, 0.04), SM); m.position.set(i * 2.0 - 1.0, 2.25, -1.08); scene.add(m); } }   // faint seams between wall panels
    W(B(14, 0.14, 0.3), DIM, 0, 4.2, -1.05); W(B(14, 0.14, 0.3), DIM, 0, 0.3, -1.05);   // rails along the top and foot of the wall
    const stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 160 }, () => V3((Math.random() - 0.5) * 40, Math.random() * 16 + 4.6, -8 - Math.random() * 10))), new THREE.PointsMaterial({ color: WH, size: 0.06 })); scene.add(stars);
    // 1 — palm plate and the tag
    const P = V3(-1.9, 2.15, 0.2), L = (c, i = 0.1) => { const m = new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: Math.min(i, 0.15) }); return m; };
    const plate = new THREE.Group(); plate.position.set(P.x, P.y, P.z); scene.add(plate); plate.material = L(CY);
    plate.add(new THREE.Mesh(B(1.7, 2.3, 0.08), L(0xdcdcda, 0.15)));                                   // the slab
    for (const [w, h, x, y] of [[1.7, 0.07, 0, 1.15], [1.7, 0.07, 0, -1.15], [0.07, 2.3, -0.85, 0], [0.07, 2.3, 0.85, 0]]) { const m = new THREE.Mesh(B(w, h, 0.14), plate.material); m.position.set(x, y, 0.02); plate.add(m); }
    const palmG = new THREE.Group(); palmG.position.set(P.x, P.y - 0.1, P.z + 0.1); scene.add(palmG); palmG.material = new THREE.MeshBasicMaterial({ color: CY });
    { const add = (w, h, x, y, r = 0) => { const m = new THREE.Mesh(B(w, h, 0.06), palmG.material); m.position.set(x, y, 0); m.rotation.z = r; palmG.add(m); };
      add(0.9, 0.72, 0.16, -0.5);                                                                      // palm
      [[-0.2, 0.52], [0.04, 0.7], [0.28, 0.62], [0.52, 0.44]].forEach(([x, h]) => add(0.16, h, x, -0.14 + h / 2 + 0.02));     // four fingers, each a clear bar
      add(0.17, 0.44, -0.41, -0.42, 0.7); }                                                            // thumb, inside the frame; the whole mark sits centred
    const scanBar = new THREE.Mesh(B(1.6, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: WH })); scanBar.position.set(P.x, P.y, P.z + 0.2); scene.add(scanBar);
    // the tag in your other hand: four groups of tally bars, big enough to count
    const CODE = [3, 1, 4, 2], TG = V3(1.15, 1.25, 0.3), tag = new THREE.Group(); tag.position.copy(TG); scene.add(tag);
    tag.add(new THREE.Mesh(B(3.5, 1.15, 0.05), L(0xdcdcda, 0.15)));
    { const fm = L(DIM, 0.6); for (const [w, h, x, y] of [[3.5, 0.06, 0, 0.575], [3.5, 0.06, 0, -0.575], [0.06, 1.15, -1.75, 0], [0.06, 1.15, 1.75, 0]]) { const m = new THREE.Mesh(B(w, h, 0.1), fm); m.position.set(x, y, 0.02); tag.add(m); }
      const hole = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 6, 14), fm); hole.position.set(-1.5, 0.33, 0.05); tag.add(hole); }
    let tx = -1.08; const tagDots = CODE.map(n => { const g = Array.from({ length: n }, (_, k) => W(B(0.1, 0.62, 0.05), CY, TG.x + tx + k * 0.19, TG.y - 0.02, TG.z + 0.06)); tx += n * 0.19 + 0.3; return g; });   // 10 bars and 3 gaps span 2.7, inside the 3.5 card
    // 2 — the power grid: nine tiles
    const C = V3(0.75, 1.95, 0.3), TS = 0.62, rot = b => ((b << 1) & 15) | (b >> 3);
    const SOLVED = [[6, 10, 12], [9, 5, 3], [3, 10, 9]], tiles = [];
    const board = new THREE.Group(); scene.add(board);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const g = W(B(TS - 0.06, TS - 0.06, 0.05), DIM, C.x + (c - 1) * TS, C.y + (1 - r) * TS, C.z, board), bits = SOLVED[r][c], seg = [];
      [[1, 0, 1], [2, 1, 0], [4, 0, -1], [8, -1, 0]].forEach(([b, dx, dy]) => { if (bits & b) seg.push(V3(0, 0, 0.04), V3(dx * (TS / 2 - 0.03), dy * (TS / 2 - 0.03), 0.04)); });
      const pipe = { material: new THREE.MeshBasicMaterial({ color: CY }) }; for (let k = 0; k < seg.length; k += 2) bars([seg[k], seg[k + 1]], pipe.material, g, 0.11);
      const t = { g, pipe, r, c, bits, turns: 0, shown: 0 }; const n = 1 + Math.floor(Math.random() * 3); for (let k = 0; k < n; k++) { t.bits = rot(t.bits); t.turns++; } t.shown = t.turns; g.rotation.z = -t.turns * Math.PI / 2; tiles.push(t);
    }
    const sock = [W(new THREE.OctahedronGeometry(0.2), WH, C.x - 1.5 * TS - 0.3, C.y, C.z, board), new THREE.Group()]; board.add(sock[1]); sock[1].material = L(CO, 0.5);
    { const X = C.x + 1.5 * TS + 0.55, add = (w, h, x, y) => { const m = new THREE.Mesh(B(w, h, 0.06), sock[1].material); m.position.set(X + x, C.y + y, C.z); sock[1].add(m); };
      add(0.09, 1.5, 0, 0.1); add(0.8, 0.08, 0, 0.85); add(0.56, 0.08, 0, 0.6); add(0.32, 0.08, 0, 0.35); add(0.5, 0.1, 0, -0.65); }   // an aerial mast
    board.visible = false;
    const powered = () => { const seen = new Set(), q = []; const t0 = tiles[3]; if (t0.bits & 8) q.push(t0); let out = false;
      while (q.length) { const t = q.pop(); if (seen.has(t)) continue; seen.add(t); if (t.r === 1 && t.c === 2 && (t.bits & 2)) out = true;
        [[1, -1, 0, 4], [2, 0, 1, 8], [4, 1, 0, 1], [8, 0, -1, 2]].forEach(([b, dr, dc, need]) => { if (!(t.bits & b)) return; const n = tiles.find(x => x.r === t.r + dr && x.c === t.c + dc); if (n && (n.bits & need)) q.push(n); }); }
      return { seen, out }; };
    // 3 — telemetry globe
    const globe = W(new THREE.IcosahedronGeometry(0.95, 1), CY, C.x, C.y, 0.6); globe.visible = false; globe.rotation.set(1.9, 2.4, 0);
    const beacon = W(new THREE.OctahedronGeometry(0.1), CO, 0, 0, 0.97, globe); const ret = line([0, 1, 2, 3, 4].map(i => V3(C.x + Math.cos(i * 1.5708) * 0.2, C.y + Math.sin(i * 1.5708) * 0.2, 1.7)), WH); ret.visible = false;
    // 3b — telemetry: two traces. Yours is drawn from your own hand; his is drawn from whatever is at the airlock.
    const TL = { g: new THREE.Group(), mine: [], his: [], N: 36 }; scene.add(TL.g); TL.g.visible = false;
    { const fm = L(CY), add = (w, h, x, y, m = fm) => { const o = new THREE.Mesh(B(w, h, 0.06), m); o.position.set(x, y, 0.3); TL.g.add(o); return o; };
      for (const cx of [C.x - 1.15, C.x + 1.15]) { { const sl = new THREE.Mesh(B(2.0, 1.2, 0.05), L(0xdcdcda, 0.15)); sl.position.set(cx, C.y + 0.45, 0.24); TL.g.add(sl); } for (const [w, h, x, y] of [[2.0, 0.05, 0, 0.6], [2.0, 0.05, 0, -0.6], [0.05, 1.2, -1.0, 0], [0.05, 1.2, 1.0, 0]]) add(w, h, cx + x, C.y + 0.45 + y); }
      // whose trace is whose: a small hand over the left, a small figure over the right
      const hx = C.x - 1.15, hy = C.y + 1.35; add(0.3, 0.24, hx, hy - 0.08); [-0.11, -0.04, 0.04, 0.11].forEach((x, i) => add(0.05, [0.16, 0.22, 0.2, 0.14][i], hx + x, hy + 0.08 + [0.08, 0.11, 0.1, 0.07][i] / 2)); add(0.05, 0.16, hx - 0.19, hy - 0.06);
      const rm = L(CO, 0.5), fx = C.x + 1.15; const hd = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), rm); hd.position.set(fx, hy + 0.14, 0.3); TL.g.add(hd); add(0.26, 0.3, fx, hy - 0.1, rm);
      const mm = new THREE.MeshBasicMaterial({ color: WH }), hm = new THREE.MeshBasicMaterial({ color: CO });
      for (let i = 0; i < TL.N; i++) { const a = new THREE.Mesh(B(0.045, 0.045, 0.05), mm); a.position.set(C.x - 1.15 - 0.9 + i * (1.8 / (TL.N - 1)), C.y + 0.45, 0.32); TL.g.add(a); TL.mine.push(a); const b = new THREE.Mesh(B(0.045, 0.045, 0.05), hm); b.position.set(C.x + 1.15 - 0.9 + i * (1.8 / (TL.N - 1)), C.y + 0.45, 0.32); b.visible = false; TL.g.add(b); TL.his.push(b); }
      TL.ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 8, 36), L(CY)); TL.ring.position.set(C.x, C.y - 0.95, 0.5); TL.g.add(TL.ring); TL.mm = mm; }
    const RING = V3(C.x, C.y - 0.95, 0.5), trace = new Array(TL.N).fill(0); let held = 0, steady = 0, tremor = 0.1, sampT = 0, hisN = 0, flagged = 0, lowY = RING.y;
    // 4 — trust glyph
    const ORDER = [0, 2, 4, 1, 3, 5], nodes = ORDER.map((_, i) => { const a = Math.PI / 2 - i * Math.PI / 3; const n = W(new THREE.OctahedronGeometry(0.11), DIM, C.x + Math.cos(a) * 0.95, C.y + Math.sin(a) * 0.95, 0.5); n.visible = false; return n; });
    let trail = [];
    // 5 — the choice: airlock on the left, pod on the right
    const AL = V3(-1.9, 2.25, 0.3), POD = { btn: V3(1.2, 2.5, 0.3), dial: V3(1.95, 2.5, 0.3), lev: V3(2.6, 2.6, 0.3) }, cho = new THREE.Group(); scene.add(cho); cho.visible = false;
    W(B(0.16, 1.1, 0.06), CO, AL.x, AL.y - 0.4, 0.26, cho); const aLev = W(B(0.5, 0.16, 0.16), CO, AL.x, AL.y, 0.36, cho);
    const btn = W(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12), CY, POD.btn.x, POD.btn.y, 0.3, cho); btn.rotation.x = Math.PI / 2;
    const dial = W(B(0.12, 0.5, 0.1), CY, POD.dial.x, POD.dial.y, 0.34, cho); W(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 16), DIM, POD.dial.x, POD.dial.y, 0.28, cho).rotation.x = Math.PI / 2;
    W(B(0.16, 1.1, 0.06), CY, POD.lev.x, POD.lev.y - 0.4, 0.26, cho); const pLev = W(B(0.5, 0.16, 0.16), CY, POD.lev.x, POD.lev.y, 0.36, cho);
    const door = W(B(1.5, 3.0, 0.12), DIM, -3.25, 1.55, -0.9); door.visible = false;
    { const fm = L(CO, 0.5); door.userData.fig = fm; setCol(door, 0xdcdcda); const add = (g, x, y, z) => { const m = new THREE.Mesh(g, fm); m.position.set(x, y, z); cho.add(m); return m; };
      add(new THREE.SphereGeometry(0.33, 10, 8), -3.25, 2.38, -0.7); add(B(0.84, 1.25, 0.14), -3.25, 1.35, -0.7); add(B(0.2, 0.9, 0.1), -3.75, 1.5, -0.75); add(B(0.2, 0.9, 0.1), -2.75, 1.5, -0.75);   // a figure waiting at the airlock
      for (const [w, h, x, y] of [[1.7, 0.1, 0, 1.6], [0.1, 3.2, -0.85, 0], [0.1, 3.2, 0.85, 0]]) add(B(w, h, 0.2), -3.25 + x, 1.55 + y, -0.8);
      const pm = L(CY, 0.45), hatch = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.08, 8, 28), pm); hatch.position.set(1.9, 1.15, -0.6); cho.add(hatch);
      const win = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 16), pm); win.rotation.x = Math.PI / 2; win.position.set(1.9, 1.15, -0.6); cho.add(win); }

    A.sample('airlock', null, 0); A.sample('flatline', null, 0); let breach = 0; const maw = W(new THREE.SphereGeometry(1.1, 10, 8), CO, -1.9, 1.7, -0.6); maw.visible = false;
    // A window. One long strip of black along the top of the wall: stars going by, and the edge of Europa. The only sign that this white room is in orbit.
    const win = (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#050505'; x.fillRect(0, 0, 1024, 64); x.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { const r = Math.random(); x.globalAlpha = 0.4 + r * 0.6; x.fillRect(Math.random() * 1024, Math.random() * 64, r > 0.9 ? 2 : 1, r > 0.9 ? 2 : 1); } x.globalAlpha = 1;
      const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 0.62), new THREE.MeshBasicMaterial({ map: t })); m.position.set(0, 3.3, -1.07); scene.add(m);
      const fr = new THREE.Mesh(B(11.6, 0.82, 0.06), new THREE.MeshBasicMaterial({ color: 0xbdbdbb })); fr.position.set(0, 3.3, -1.09); scene.add(fr);
      const mc2 = document.createElement('canvas'); mc2.width = 1024; mc2.height = 56; const y = mc2.getContext('2d'); y.fillStyle = '#d6d2c8'; y.beginPath(); y.arc(700, 1512, 1470, 0, 7); y.fill(); y.strokeStyle = '#8a857a'; y.lineWidth = 2; for (let i = 0; i < 9; i++) { y.beginPath(); y.arc(700, 1512, 1466 - i * 3, -1.62 + i * 0.012, -1.6 + i * 0.012); y.stroke(); }
      const moon = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 0.62), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(mc2), transparent: true })); moon.material.map.colorSpace = THREE.SRGBColorSpace; moon.position.set(0, 3.3, -1.06); scene.add(moon);
      return { t, moon }; })();
    // THE FINALE. Two screens: on the left the bay camera, which is your own webcam, live. On the right the airlock camera, where something is holding up your hand:
    // first a recording of you from earlier in this room, then, when that fails, a copy of you a moment late.
    const camEl = document.getElementById('cam'), FW = 160, FH = 120;
    const mkC = () => { const c = document.createElement('canvas'); c.width = FW; c.height = FH; return c; };
    const snap = cx => {   // the camera as you are now, mirrored; without a camera, a drawn hand that shows what yours is doing
      if (camEl && camEl.readyState >= 2 && camEl.videoWidth) { const vw = camEl.videoWidth, vh = camEl.videoHeight, sc = Math.max(FW / vw, FH / vh); cx.save(); cx.translate(FW, 0); cx.scale(-1, 1); cx.filter = 'grayscale(1) contrast(1.25)'; cx.drawImage(camEl, (FW - vw * sc) / 2, (FH - vh * sc) / 2, vw * sc, vh * sc); cx.restore(); cx.filter = 'none'; }
      else { cx.fillStyle = '#9a9a98'; cx.fillRect(0, 0, FW, FH); cx.fillStyle = '#2a2a2a'; const n = input.grasp ? 0 : (input.fingers || 5), hx = FW / 2 + (HP.x / 2.7) * 50, hy = 78; cx.beginPath(); cx.arc(hx, hy, 20, 0, 7); cx.fill(); for (let i = 0; i < n; i++) cx.fillRect(hx - 19 + i * 8.5, hy - 46, 5, 34); } };
    const screen = (x, frameCol) => { const c = mkC(), cx = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group(); const fr = new THREE.Mesh(B(2.3, 1.78, 0.1), new THREE.MeshBasicMaterial({ color: frameCol })), pic = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.575), new THREE.MeshBasicMaterial({ map: tex })); pic.position.z = 0.06; const lip = new THREE.Mesh(B(2.42, 1.9, 0.06), new THREE.MeshBasicMaterial({ color: 0xdcdcda })); lip.position.z = -0.06; const arm = new THREE.Mesh(B(0.12, 2.6, 0.12), new THREE.MeshBasicMaterial({ color: 0xbdbdbb })); arm.position.set(0, 2.1, -0.14); const dot = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), new THREE.MeshBasicMaterial({ color: frameCol })); dot.position.set(-0.92, 0.66, 0.07);
      g.add(lip, arm, fr, pic, dot); g.position.set(x, 2.62, -0.5); g.rotation.y = -Math.sign(x) * 0.2; g.scale.setScalar(1.08); g.visible = false; scene.add(g); return { g, c, cx, tex, fr, dot }; };
    const SL = screen(-1.35, WH), SR = screen(1.35, CO);
    const barBg = new THREE.Mesh(B(2.3, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: DIM })), barM = new THREE.Mesh(B(1, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: CO })); barBg.position.set(1.42, 1.5, -0.4); barM.position.set(1.42, 1.5, -0.38); barBg.visible = barM.visible = false; scene.add(barBg, barM);
    const ask = [0, 1, 2, 3, 4].map(i => { const m = new THREE.Mesh(B(0.11, 0.5, 0.08), new THREE.MeshBasicMaterial({ color: WH })); m.position.set(-0.36 + i * 0.18, 1.0, 0.2); m.visible = false; scene.add(m); return m; });
    const desk = new THREE.Group(); { const pl = new THREE.Mesh(B(1.5, 0.95, 0.1), new THREE.MeshBasicMaterial({ color: 0xe6e6e4 })), ed = new THREE.Mesh(B(1.6, 1.05, 0.06), new THREE.MeshBasicMaterial({ color: WH })), leg = new THREE.Mesh(B(0.22, 1.0, 0.2), new THREE.MeshBasicMaterial({ color: 0xbdbdbb })); ed.position.z = -0.05; leg.position.set(0, -0.9, -0.1); desk.add(ed, pl, leg); desk.position.set(0, 1.02, 0.1); desk.visible = false; scene.add(desk); }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.42, 32), new THREE.MeshBasicMaterial({ color: WH })); ring.position.set(0, 1.05, 0.21); ring.visible = false; scene.add(ring);
    const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.34, 28), new THREE.MeshBasicMaterial({ color: DIM })); lamp.position.set(0, 1.05, 0.2); lamp.visible = false; scene.add(lamp);
    const REC = [], LAG = []; let recT = 0, scrT = 0, recI = 0, breachT = 0, want = 0, wins = 0, askT = 0, glitch = 0, lampT = 0, lampOn = 0, wasOpen = false, lastWant = 0;
    // ENROLMENT. The station asks for three numbers and films each one. Everything it films, the thing at the airlock gets.
    const CLIP = {}, ENR = [1, 2, 3, 4, 5].sort(() => Math.random() - 0.5).slice(0, 3), used = {}; let enI = 0, clipN = 0, clipT = 0, toldAns = false;
    const showAsk = n => { want = n; askT = 0; ask.forEach((m, i) => { m.visible = i < n; m.scale.y = 1; }); };
    const startEnrol = () => { desk.visible = SL.g.visible = true; SL.g.position.x = 0; SL.g.rotation.y = 0; enI = 0; E.setStage('enrol'); E.say('HS-24'); E.after(1.5, () => showAsk(ENR[0])); };
    const endEnrol = () => { showAsk(0); desk.visible = SL.g.visible = false; SL.g.position.x = -1.35; SL.g.rotation.y = 0.2; E.setStage('pause'); E.after(1.2, () => { TL.g.visible = true; E.setStage('scan'); E.say('HS-03'); }); };
    const startCam = () => { if (SL.g.visible) return; TL.g.visible = false; nodes.forEach(n => n.visible = false); SL.g.visible = SR.g.visible = barBg.visible = barM.visible = desk.visible = true; breachT = 0.12; E.setStage('cam'); E.say('HS-20'); E.after(7, () => { if (E.stage === 'cam') { E.say('HS-21'); want = -1; } }); };
    const startLive = () => { ask.forEach(m => m.visible = false); lamp.visible = ring.visible = true; lampT = 3; lampOn = 0; wins = 0; flash = 0.8; E.setStage('live'); E.say('HS-22'); };
    const feeds = (dt, st) => {
      if (st === 'palm' || st === 'code' || st === 'scan' || st === 'pause' || st === 'enrol') { if ((recT -= dt) < 0) { recT = 0.14; const c = REC.length < 44 ? mkC() : REC.shift(); snap(c.getContext('2d')); REC.push(c); } }   // it is watching you from the start
      if (st === 'enrol') { if ((scrT -= dt) < 0) { scrT = 0.07; snap(SL.cx); dress(SL); if (want > 0 && askT > 0.15 && (CLIP[want] || (CLIP[want] = [])).length < 16) { const c = mkC(); c.getContext('2d').drawImage(SL.c, 0, 0); CLIP[want].push(c); } } return; }
      if (st !== 'cam' && st !== 'live') return;
      if ((scrT -= dt) > 0) return; scrT = 0.07;
      snap(SL.cx);
      const c = mkC(); c.getContext('2d').drawImage(SL.c, 0, 0); LAG.push(c); if (LAG.length > 17) LAG.shift();
      const src = st === 'live' ? LAG[0] : clipN && CLIP[clipN]?.length ? CLIP[clipN][Math.floor(clipT * 9) % CLIP[clipN].length] : REC.length ? REC[(recI = (recI + (glitch > 0 ? 7 : 1)) % REC.length)] : SL.c, x = SR.cx;
      x.drawImage(src, glitch > 0 ? (Math.random() - 0.5) * 30 : 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = '#ff9a8a'; x.fillRect(0, 0, FW, FH); x.globalCompositeOperation = 'source-over';
      if (glitch > 0) { x.fillStyle = '#ff2a1a'; for (let i = 0; i < 5; i++) x.fillRect(0, Math.random() * FH, FW, 2 + Math.random() * 5); }
      dress(SL); dress(SR);
    };
    const dress = S => { { const q = S.cx; q.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = 0; y < FH; y += 3) q.fillRect(0, y, FW, 1); const gr = q.createRadialGradient(FW / 2, FH / 2, FH * 0.35, FW / 2, FH / 2, FH * 0.85); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); q.fillStyle = gr; q.fillRect(0, 0, FW, FH);
        q.strokeStyle = 'rgba(255,255,255,0.8)'; q.lineWidth = 1.5; for (const [x, y, dx, dy] of [[8, 8, 1, 1], [FW - 8, 8, -1, 1], [8, FH - 8, 1, -1], [FW - 8, FH - 8, -1, -1]]) { q.beginPath(); q.moveTo(x + dx * 12, y); q.lineTo(x, y); q.lineTo(x, y + dy * 12); q.stroke(); } S.tex.needsUpdate = true; S.dot.visible = (performance.now() % 1000) < 600; }
    };
    const glowL = new THREE.PointLight(0xffffff, 0, 7, 1.8), glowR = new THREE.PointLight(CO, 0, 7, 1.8); glowL.position.set(-1.4, 2.6, 1.2); glowR.position.set(1.4, 2.6, 1.2); scene.add(glowL, glowR); let dark = 0;
    let palmT = 0, ci = 0, dwell = 0, wrongT = 0, alignT = 0, gi = 0, step = 0, dialA = 0, pull = null, flash = 0;
    E.after(0.9, () => E.say('HS-00'));
    function play(dt, tt) {
      const st = E.stage;
      if (st === 'palm') {
        const on = input.present && !input.grasp && over(P.x, P.y, 0.85); scanBar.position.y = P.y + Math.sin(tt * (on ? 7 : 1.6)) * 1.0; palmG.material.color.set(on ? WH : CY); palmT = on || palmT > 50 ? palmT + dt : 0; if (on) E.progress();
        setCol(plate, on ? WH : CY);
        if (palmT > 1.6) { flash = 1; A.sfx.wrong(); setCol(plate, CO); palmG.material.color.set(CO); scanBar.visible = false; E.setStage('pause'); E.say('HS-01'); E.after(5.5, () => { E.setStage('code'); E.say('HS-10'); }); }
      }
      if (st === 'code') {
        const want = CODE[ci], n = input.present ? input.fingers : 0;
        tagDots.forEach((g, i) => g.forEach(d => { setCol(d, i < ci ? DIM : i === ci ? WH : CY); d.scale.y = i === ci ? 1 + 0.2 * Math.sin(tt * 7) : 1; }));   // spent groups go dim, the one being asked for is white and pulsing, the rest wait
        if (n === want) { wrongT = 0; if ((dwell += dt) > 0.55) { A.sfx.beep(); ci++; dwell = 0; E.progress(); if (ci === 4) { A.sfx.solve(); setCol(plate, WH); palmG.material.color.set(WH); E.setStage('pause'); E.say('HS-02'); E.after(7.5, () => { plate.visible = palmG.visible = tag.visible = scanBar.visible = false; tagDots.flat().forEach(d => d.visible = false); startEnrol(); }); } } }
        else { dwell = 0; if (n > 0 && n < 6) { if ((wrongT += dt) > 1.4) { wrongT = 0; ci = 0; A.sfx.wrong(); flash = 0.6; } } else wrongT = 0; }
      }
      if (st === 'grid') {
        if (input.justGrasped) { const t = tiles.find(t => Math.abs(HP.x - t.g.position.x) < TS / 2 && Math.abs(HP.y - t.g.position.y) < TS / 2); if (t) { t.bits = rot(t.bits); t.turns++; A.sfx.tick(); E.progress(); } }
        const pw = powered(); tiles.forEach(t => { t.shown += (t.turns - t.shown) * Math.min(1, dt * 14); t.g.rotation.z = -t.shown * Math.PI / 2; t.pipe.material.color.set(pw.seen.has(t) ? WH : CY); setCol(t.g, pw.seen.has(t) ? CY : DIM); });
        if (pw.out) { setCol(sock[1], WH); A.sfx.solve(); E.setStage('pause'); E.say('HS-03'); E.after(5, () => { board.visible = false; TL.g.visible = true; E.setStage('scan'); }); }
      }
      if (st === 'scan') {
        const inRing = input.present && Math.hypot(HP.x - RING.x, HP.y - RING.y) < 0.5, sp = HV.length();
        // how alive the hand is: its small, constant movement. A camera never sees a truly still hand; a hand resting on a desk comes close.
        lowY += (HP.y - lowY) * Math.min(1, dt * 3); const raw = input.mode === 'mouse' ? (input.grasp ? 0 : 0.12 + 0.05 * Math.sin(tt * 9)) : sp;
        tremor += (raw - tremor) * Math.min(1, dt * 3);
        if ((sampT -= dt) < 0) { sampT = 0.07; trace.push(inRing ? clamp((HP.y - lowY) * 9 + (Math.sin(tt * 7.3) > 0.93 ? 0.34 : 0) + (Math.random() - 0.5) * Math.min(0.2, tremor), -0.5, 0.5) * (tremor < 0.006 ? 0 : 1) : 0); trace.shift(); TL.mine.forEach((m, i) => m.position.y = C.y + 0.45 + trace[i]); }
        setCol(TL.ring, flagged > 0 ? CO : inRing ? WH : CY); TL.mm.color.set(flagged > 0 ? CO : WH); flagged = Math.max(0, flagged - dt);
        if (inRing && sp < 2.2) { held += dt; E.progress(); steady = tremor < 0.006 ? steady + dt : 0; } else { held = Math.max(0, held - dt * 2); steady = 0; }
        if (steady > 2.2) { steady = 0; held = 0; flagged = 1.6; A.sfx.wrong(); E.shake(0.2); E.goal('Too steady. It has stopped believing you are alive. Hold your hand in the air.'); }
        TL.ring.scale.setScalar(1 + 0.08 * Math.sin(tt * 5) * (inRing ? 1 : 0));
        if (held > 5 || held > 50) { A.sfx.ping(); E.setStage('pause'); hisN = 0.001; A.sample('flatline', null, 0.6); E.goal('Nothing alive is that steady.'); E.after(2.6, () => E.say('HS-04')); E.after(10, startCam); }
      }
      if (hisN > 0 && TL.g.visible) { hisN = Math.min(TL.N, hisN + dt * 16); TL.his.forEach((m, i) => m.visible = i < hisN); }   // his trace draws itself in: a dead straight line
      feeds(dt, st); glitch = Math.max(0, glitch - dt);
      if (st === 'cam' || st === 'live') {
        breachT += dt / (st === 'cam' ? 45 : 70); barM.scale.x = Math.max(0.001, 2.3 * clamp(breachT, 0, 1)); barM.position.x = 1.42 - 1.15 + barM.scale.x / 2;
        if (breachT >= 1) { breach = true; A.sample('airlock', A.sfx.rumble, 1); return E.die('airlock'); }
      }
      if (st === 'enrol' && want > 0) {
        const n = input.grasp ? 0 : input.fingers;
        if (n === want) { E.progress(); if ((askT += dt) > 1.1) { A.sample('shutter', A.sfx.beep, 0.7); flash = 0.3; enI++; if (enI >= 3) endEnrol(); else showAsk(ENR[enI]); } } else askT = Math.max(0, askT - dt * 2);
        ask.forEach((m, i) => { m.scale.y = i < want ? 1 + 0.5 * clamp(askT / 1.1, 0, 1) : 1; });
      }
      if (st === 'cam' && want === -1) {   // your move: any number it has no film of
        const n = input.grasp ? 0 : input.fingers; clipT += dt; if (clipN && clipT > 1.8) clipN = 0;
        if (n >= 1 && n <= 5 && !used[n] && !clipN) { E.progress(); if ((askT += dt) > 0.6) { askT = 0;
            if (ENR.includes(n)) { clipN = n; clipT = 0; breachT += 0.14; A.sample('glitch', A.sfx.wrong, 0.8); E.shake(0.3); if (!toldAns) { toldAns = true; E.say('HS-23'); } }   // it has that one: your own hand answers from the other screen
            else { used[n] = true; wins++; breachT = Math.max(0, breachT - 0.2); glitch = 0.9; flash = 0.5; A.sample('glitch', A.sfx.beep, 0.6, 1.4); if (wins >= 2) { want = 0; A.sfx.solve(); E.after(1.2, startLive); } } } }
        else askT = Math.max(0, askT - dt * 2);
      }
      if (st === 'live') {
        const open = !input.grasp;
        if (lampOn > 0) { lampOn += dt; if (input.grasp) { if (lampOn < 0.95) { wins++; breachT = Math.max(0, breachT - 0.1); flash = 0.6; A.sfx.beep(); E.progress(); if (wins >= 3) { A.sfx.solve(); SR.fr.material.color.set(DIM); barM.visible = false; return E.end(true); } } lampOn = 0; lampT = 1.6 + Math.random() * 2.4; }
          else if (lampOn > 1.6) { lampOn = 0; lampT = 1.4 + Math.random() * 2; breachT += 0.12; A.sfx.wrong(); } }   // too slow: the copy got there with you
        else if (open && (lampT -= dt) < 0) { lampOn = 0.001; A.sfx.ping?.(); }
        else if (!open) lampT = Math.max(lampT, 1.2);                                    // a hand held shut proves nothing: the light waits for an open one
        lamp.material.color.set(lampOn > 0 ? CO : DIM); lamp.scale.setScalar(lampOn > 0 ? 1.25 : 1);
      }
      if (st === 'glyph') {
        nodes.forEach((n, i) => { const k = ORDER.indexOf(i); setCol(n, k < gi ? WH : k === gi ? CY : DIM); n.rotation.y = k === gi ? tt * 4 : 0; n.scale.setScalar(k === gi ? 1.3 + 0.2 * Math.sin(tt * 7) : 1); });
        if (!input.grasp && gi > 0) { gi = 0; trail.forEach(l => scene.remove(l)); trail = []; }
        const n = nodes[ORDER[gi]]; if (input.grasp && over(n.position.x, n.position.y, 0.24)) { if (gi > 0) trail.push(line([nodes[ORDER[gi - 1]].position.clone(), n.position.clone()], WH)); gi++; A.sfx.note(330 + gi * 55); E.progress();
          if (gi === 6) { A.sfx.solve(); E.setStage('pause'); E.after(1.4, () => { nodes.forEach(n => n.visible = false); trail.forEach(l => scene.remove(l)); cho.visible = door.visible = true; E.setStage('choice'); E.say('HS-12'); }); } }
      }
      if (st === 'choice') {
        setCol(btn, step > 0 ? WH : CY); setCol(dial, step > 1 ? WH : step === 1 ? CY : DIM); setCol(pLev, step === 2 ? CY : DIM); setCol({ material: door.userData.fig }, 0.5 + 0.5 * Math.sin(tt * 5) > 0.5 ? CO : 0xc81e12);   // the figure at the airlock, knocking
        if (step === 0 && input.justGrasped && over(POD.btn.x, POD.btn.y, 0.35)) { step = 1; A.sfx.beep(); E.progress(); }
        if (step === 1) { dialA = clamp(dialA + E.spin('dial', POD.dial, 0.6, 0.03), 0, 1.6); dial.rotation.z = -dialA; if (dialA > 1.5) { step = 2; A.sfx.beep(); E.progress(); } }
        if (input.justGrasped && !pull) { if (over(AL.x, aLev.position.y, 0.4)) pull = { o: aLev, y0: HP.y, h0: aLev.position.y, bad: true }; else if (step === 2 && over(POD.lev.x, pLev.position.y, 0.4)) { if (E.other.on && Math.hypot(E.other.pos.x - POD.btn.x, E.other.pos.y - POD.btn.y) < 0.5) pull = { o: pLev, y0: HP.y, h0: pLev.position.y }; else { A.sfx.wrong(); E.shake(0.2); E.goal('INTERLOCK: hold ARM and pull LAUNCH together. It takes two hands. MERIDIAN has none.'); } } }
        if (pull) { pull.o.position.y = clamp(pull.h0 + HP.y - pull.y0, pull.h0 - 0.75, pull.h0); if (pull.o.position.y <= pull.h0 - 0.7) { if (pull.bad) { flash = 1; breach = 1; A.sample('airlock', null, 1); E.die('airlock'); } else { A.sfx.rumble(); E.end(true); } pull = null; } else if (!input.grasp) pull = null; }
        else { aLev.position.y += (AL.y - aLev.position.y) * Math.min(1, dt * 8); pLev.position.y += (POD.lev.y - pLev.position.y) * Math.min(1, dt * 8); }
      }
    }
    return {
      get want() { return want; }, get enr() { return ENR; }, get clipN() { return clipN; }, get lampOn() { return lampOn; }, get breach() { return breachT; }, get wins() { return wins; },
      update(dt, tt, live) {
        if (live) play(dt, tt);
        { const fin = E.stage === 'cam' || E.stage === 'live' || (E.stage === 'won' && SL.g.visible); dark += ((fin ? 1 : 0) - dark) * Math.min(1, dt * 1.2); const k = 1 - dark * 0.94;
          hemi.intensity = 1.5 * k; key.intensity = 1.6 * k; WMS.forEach(m => m.emissiveIntensity = m.userData.e0 * k); scene.background.setRGB(0.945 * k, 0.945 * k, 0.94 * k); glowL.intensity = dark * 2.6; glowR.intensity = dark * (2.2 + 0.5 * Math.sin(tt * 9));
          E.handMat.color.setScalar(0.07 + dark * 0.85); win.t.offset.x = tt * 0.004; }
        if (breach) { maw.visible = true; maw.position.lerp(V3(E.cam.position.x, 2.0, 4.8), Math.min(1, dt * 6)); maw.scale.lerp(V3(4, 4, 4), Math.min(1, dt * 6)); }
        E.fade = (E.stage === 'lost' ? (breach && performance.now() - E.endT < 1300 ? 1.2 : 0.2) : 1 - 0.45 * (1 - dark) * clamp(E.clock / 600, 0, 1)) + flash * 0.8; flash *= Math.pow(0.03, dt);
        stars.visible = false; key.position.x = 0.5 + HP.x * 0.6; key.position.y = 2.2 + HP.y * 0.3;
        if (E.stage === 'won') { stars.position.y -= dt * 0.6; E.lift = Math.min(0.35, E.lift + dt * 0.06); }
      },
      canJump: t => ['enrol', 'scan', 'cam', 'live'].includes(t),
      jump(to) { const hide = () => { plate.visible = palmG.visible = tag.visible = scanBar.visible = false; tagDots.flat().forEach(d => d.visible = false); }; if (to === 'enrol') { hide(); startEnrol(); } else if (to === 'scan') { hide(); TL.g.visible = true; E.setStage('scan'); } else if (to === 'cam' || to === 'live') { hide(); startCam(); if (to === 'live') E.after(0.5, () => { want = 0; startLive(); }); } },
      skip() {
        const st = E.stage;
        if (st === 'palm') palmT = 99;
        else if (st === 'code') { ci = 3; dwell = 1; input.fingers = CODE[3]; plate.visible = palmG.visible = tag.visible = scanBar.visible = false; tagDots.flat().forEach(d => d.visible = false); board.visible = true; E.setStage('grid'); }
        else if (st === 'grid') tiles.forEach(t => { const k = (4 - (t.turns % 4)) % 4; for (let i = 0; i < k; i++) { t.bits = rot(t.bits); t.turns++; } });
        else if (st === 'scan') { TL.g.visible = true; held = 99; }
        else if (st === 'pause' && TL.g.visible && !SL.g.visible) startCam();
        else if (st === 'enrol') endEnrol();
        else if (st === 'cam') { want = 0; startLive(); }
        else if (st === 'live') { barM.visible = false; E.end(true); }
        else if (st === 'glyph') { nodes.forEach(n => n.visible = false); cho.visible = door.visible = true; E.setStage('choice'); }
        else if (st === 'choice') { A.sfx.rumble(); E.end(true); }
      },
    };
  },
};
