// Room — Omah Dalang. A wayang stage in a box: one lamp, one screen, your hand between them.
// Look: ordered dither on a lamp-lit batik ramp (after Return of the Obra Dinn's post-process dithering).
const LINES = {
  'OD-00': { v: 'semar', text: 'Lakone kudu rampung sadurunge subuh, Le.', sub: 'The story must be finished before dawn, child.' },
  'OD-01': { v: 'semar', text: 'Lha, ana tamu. Mrene, Le, mrene. Lakone durung rampung.', sub: 'Ah, a guest. Come here, child. The story isn\u2019t finished.' },
  'OD-02': { v: 'bagong', text: 'Waduh! Gendhinge ilang! Aku lali nadane!', sub: 'Oh no! The song is gone! I forgot the notes!' },
  'OD-03': { v: 'petruk', text: 'Delengen bayanganku. Ngganteng ta? Saiki gawe sing padha.', sub: 'Look at my shadow. Handsome, right? Now make one the same.' },
  'OD-05': { v: 'semar', text: 'Sumangga, kula aturi ngrampungaken lampahan punika.', sub: 'Please, I ask you to complete this story.' },
  'OD-06': { v: 'sastro', text: 'Matur nuwun sanget. Panjenengan sampun ngluwari kula.', sub: 'Thank you so much. You have set me free.' },
  'OD-07': { v: 'semar', text: 'Ora apa-apa, Le. Bengi isih bakal teka maneh.', sub: 'It\u2019s alright, child. Night will come again.' },
  'OD-10': { v: 'semar', text: 'Ki Sastro ilang ing tengah lakon, Le. Yen lakone ora rampung, dheweke ora bisa bali.', sub: 'Ki Sastro vanished in the middle of the play, child. Unless the story is finished, he cannot come back.' },
  'OD-11': { v: 'semar', text: 'Blencong meh mati. Tanpa cahya, ora ana wayang. Ayomana genine nganggo tanganmu.', sub: 'The lamp is almost dead. Without light there are no shadows. Shelter the flame with your hand.' },
  'OD-12': { v: 'gareng', text: 'A-awake dhewe kelangan papan, Mas. Balekna bayangan kita ing kelir.', sub: 'W-we have lost our places. Put our shadows back on the screen.' },
  'OD-13': { v: 'petruk', text: 'Awas! Butane teka! Tutupana nganggo bayangan tanganmu!', sub: 'Look out! The ogre is coming! Smother it with the shadow of your hand!' },
  'OD-16': { v: 'semar', text: 'Butane bali, luwih gedhe! Tangan siji ora cukup, Le. Tangan loro!', sub: 'The ogre is back, and bigger! One hand is not enough, child. Both hands!' },
  'OD-14': { v: 'bagong', text: 'Hahaha! Butane mlayu! Butane mlayu!', sub: 'Ha ha! The ogre ran away!' },
  'OD-15': { v: 'semar', text: 'Saiki gendhing panutup. Elingana cacahe, banjur tirokna, Le.', sub: 'Now the closing song. Remember the count, then give it back, child.' },
  'OD-17': { v: 'semar', text: 'Tembange mabur, Le. Gawea manuk nganggo tangan loro, banjur goleka nadane.', sub: 'The song has flown away, child. Make a bird with both hands, and fetch the notes.' },
  'OD-09': { v: 'bagong', text: 'Salah, salah! Baleni maneh!', sub: 'Wrong, wrong! Again!' },
};
const NUDGE = {
  lamp: ['', 'Hold your open hand beside the lamp until it steadies.'],
  open: ['', 'Grab the gold kayon in the middle and plant it at the far right.'],
  match: ['', 'Grab a puppet. Move it toward the lamp until its shadow fills its stain.', 'Hold a puppet and press \u2193 to pull it back toward the lamp and grow its shadow, \u2191 to shrink it.'],
  ogre2: ['', 'Cover him with both hands at once, each one near the lamp.', 'Pull back with \u2193, put your shadow on one half of him, hold Space to leave a hand there, then cover the other half.'],
  ogre: ['', 'Put your hand\u2019s shadow over the ogre. Pull your hand back toward the lamp to make it bigger.', 'Move over the ogre and press \u2193 until your shadow swallows it.'],
  bird: ['', 'Hold both open hands together, thumbs touching, like a bird. Fly its shadow over each note.', 'Hold B to make the bird, and fly its shadow over each note.'],
  close: ['', 'Carry the kayon back to the centre and let go.'],
};
const GOAL = {
  lamp: 'The lamp is dying. A flame likes to be held in two hands.', open: 'Open the play: move the kayon aside.', match: 'Four clowns have lost their shadows. A shadow grows as it nears the lamp.',
  ogre: 'The ogre fears only a shadow bigger than his own.', bird: 'The notes have flown. Only a bird can catch them.', close: 'End the story: plant the kayon.',
};


export default {
  grab: 'grab_dalang',
  constHand: true, id: 'dalang', title: 'Omah Dalang', tag: 'shadow play', lang: 'id-ID', first: 'lamp', total: 600, look: 0, px: 2,
  pal: ['#0b0916', '#3a2146', '#7a3b1e', '#e2a03f', '#fff0c8'],
  css: { night: '#0b0916', plum: '#3a2146', sogan: '#7a3b1e', gold: '#e2a03f', cream: '#fff0c8' },
  fonts: ["'Amarante',serif", "'Cormorant Garamond',serif"],
  voices: { semar: 'Semar', bagong: 'Bagong', petruk: 'Petruk', gareng: 'Gareng', sastro: 'Ki Sastro' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'Surakarta. The dalang Ki Sastro vanished halfway through an all-night shadow play. His four clown puppets say the story must be finished before dawn, or he stays gone.',
  cam: { pos: [2.3, 2.9, 6.9], look: [0.1, 1.72, 0.5], par: 0.3, zoom: 1.1 },
  win: { title: 'Tancep kayon', tag: 'The story is told.', line: 'OD-06', lineDelay: 2200, delay: 6.5 },
  lose: { title: 'Subuh', tag: 'Dawn came first. The puppets are only leather again, and Ki Sastro is still gone.', line: 'OD-07', quiet: true, delay: 5 },
  build(E) {
    E.sigil(0.24, -2.4, 0.95, 0.03, '#2a0f08');              // inked into the corner of the screen
const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box, tmp = V3(), GOLD = new THREE.Color(0xe2a03f);
/* ---------- the stage ---------- */
const L = V3(0, 2.0, 2.1);                    // the flame. Screen is the plane z = 0.
// the set carries its own faint warmth (emissive) so no fill light ever washes out the shadows on the screen
const WOOD = mat(0x6a3a1c, { emissive: 0x8a5028 }), DARKWOOD = mat(0x2c1a12, { emissive: 0x5c3c2c }), BRASS = mat(0xc89238, { emissive: 0xb8842c });
const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat(0x21140f, { emissive: 0x3c2826 })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
box(5.6, 0.42, 3.6, DARKWOOD, 0, 0.21, 0.9);                                    // the box the stage folds out of
box(0.16, 3.0, 0.16, WOOD, -2.42, 1.9, 0); box(0.16, 3.0, 0.16, WOOD, 2.42, 1.9, 0); // gawang posts
box(5.2, 0.18, 0.2, WOOD, 0, 3.4, 0); box(5.2, 0.14, 0.18, WOOD, 0, 0.5, 0);
const kelir = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.8), mat(0xf6e7c0)); kelir.position.set(0, 1.95, 0); kelir.receiveShadow = true; scene.add(kelir);
box(4.7, 0.09, 0.02, mat(0x1a0c10), 0, 3.3, 0.012, false); box(4.7, 0.09, 0.02, mat(0x7a1e1a), 0, 0.6, 0.012, false);
const gedebog = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 4.9, 10), mat(0x5d6b30)); gedebog.rotation.z = Math.PI / 2; gedebog.position.set(0, 0.55, 0.2); gedebog.castShadow = true; gedebog.receiveShadow = true; scene.add(gedebog);
// set dressing: a saron and a gong, so the notes have somewhere to come from
const bars = [];
box(1.5, 0.16, 0.5, WOOD, -2.6, 0.5, 2.3);
for (let i = 0; i < 6; i++) bars.push(box(0.19, 0.05, 0.4 - i * 0.02, BRASS, -3.18 + i * 0.235, 0.62, 2.3));
box(0.08, 1.5, 0.08, WOOD, 2.5, 1.17, 2.4); box(0.08, 1.5, 0.08, WOOD, 3.5, 1.17, 2.4); box(1.16, 0.08, 0.08, WOOD, 3.0, 1.92, 2.4);
const gong = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.1, 20), BRASS); gong.rotation.x = Math.PI / 2; gong.position.set(3.0, 1.25, 2.4); gong.castShadow = true; scene.add(gong);
const boss = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), BRASS); boss.position.z = 0; boss.position.y = 0.06; gong.add(boss);

// the blencong: body sits just behind the flame so it never shadows the screen
const lamp = new THREE.Group(); lamp.position.copy(L); scene.add(lamp);
const body = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), BRASS); body.scale.set(1.1, 0.45, 1.1); body.position.set(0, -0.19, 0.04); lamp.add(body);
const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 6, 5), BRASS); chain.position.set(0, 3.0, 0.16); lamp.add(chain);
const flame = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.26, 7), new THREE.MeshBasicMaterial({ color: 0xfff4d8 })); flame.position.set(0, 0.02, 0); lamp.add(flame);
const spot = new THREE.SpotLight(0xffd9a0, 60, 16, 1.32, 0.5, 1.25); spot.position.copy(L); spot.target.position.set(0, 1.85, 0); scene.add(spot, spot.target);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 0.08; spot.shadow.camera.far = 7; spot.shadow.bias = -0.0006; spot.shadow.radius = 2.5;
const glow = new THREE.PointLight(0xffb060, 3, 16, 1.4); glow.position.set(L.x, L.y + 0.5, L.z + 1.2); scene.add(glow);
const sky = new THREE.HemisphereLight(0x4a4480, 0x1a100c, 0.35); scene.add(sky);

/* ---------- puppets: flat hide, pierced, on a horn stick ---------- */
const K = 0.42;
function puppet(id, pts, holes, color) {
  const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]);
  sh.splineThru(pts.slice(1).concat([pts[0]]).map(p => new THREE.Vector2(p[0], p[1])));
  for (const [x, y, rx, ry] of holes) { const h = new THREE.Path(); h.absellipse(x, y, rx, ry ?? rx, 0, Math.PI * 2, true); sh.holes.push(h); }
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false, curveSegments: 10 }), mat(color, { emissive: 0x000000 }));
  m.scale.setScalar(K); m.castShadow = true; g.add(m);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 5), mat(0x1c120c)); stick.castShadow = true; g.add(stick);
  g.userData = { id, sh, m, stick, rest: V3(0, 0, 0), held: false, locked: false, grab: false };
  scene.add(g); return g;
}
const setStick = p => { const len = Math.max(0.12, p.position.y - 0.5); p.userData.stick.scale.y = len; p.userData.stick.position.y = -len / 2; };
const kayon = puppet('kayon', [[0, 3.05], [0.5, 2.35], [0.88, 1.55], [1.0, 0.75], [0.82, 0], [-0.82, 0], [-1.0, 0.75], [-0.88, 1.55], [-0.5, 2.35]],
  [[0, 2.3, 0.13, 0.3], [0, 1.55, 0.2, 0.26], [-0.45, 1.5, 0.12, 0.2], [0.45, 1.5, 0.12, 0.2], [-0.55, 0.85, 0.14, 0.18], [0.55, 0.85, 0.14, 0.18], [0, 0.6, 0.2, 0.3], [-0.26, 1.95, 0.07], [0.26, 1.95, 0.07], [0, 1.08, 0.09]], 0xc08a2c);
const PUPS = [
  puppet('semar', [[-0.45, 0], [-0.52, 0.5], [-0.64, 0.95], [-0.42, 1.3], [-0.2, 1.45], [-0.08, 1.64], [0.07, 1.72], [0.14, 1.55], [0.32, 1.45], [0.5, 1.3], [0.36, 1.12], [0.54, 0.9], [0.62, 0.5], [0.48, 0]], [[0.2, 1.36, 0.06], [-0.1, 0.7, 0.1, 0.16], [0.2, 0.45, 0.08]], 0xc87a3a),
  puppet('petruk', [[-0.2, 0], [-0.18, 1.2], [-0.27, 1.9], [-0.12, 2.4], [0.05, 2.56], [0.2, 2.46], [0.78, 2.4], [0.22, 2.28], [0.27, 1.9], [0.2, 1.2], [0.22, 0]], [[0.08, 2.4, 0.05], [0, 1.6, 0.07, 0.2], [0, 0.8, 0.07, 0.2]], 0xb8642c),
  puppet('bagong', [[-0.55, 0], [-0.76, 0.6], [-0.5, 1.0], [-0.2, 1.22], [0.2, 1.25], [0.52, 1.1], [0.66, 0.88], [0.6, 0.5], [0.5, 0]], [[0.24, 0.98, 0.13], [-0.2, 0.5, 0.1, 0.14]], 0xa85428),
];
PUPS.push(puppet('gareng', [[-0.3, 0], [-0.26, 1.0], [-0.4, 1.5], [-0.1, 1.76], [0.2, 1.9], [0.34, 1.6], [0.5, 1.5], [0.3, 1.44], [0.36, 1.1], [0.24, 1.0], [0.28, 0]], [[0.14, 1.58, 0.05], [0, 0.6, 0.07, 0.16]], 0xb05a2a));
const REST = { kayon: V3(0, 0.66, 0.14), semar: V3(-2.1, 0.66, 0.14), petruk: V3(-1.72, 0.66, 0.14), bagong: V3(-1.3, 0.66, 0.14), gareng: V3(-0.9, 0.66, 0.14) };
const PARK = V3(2.05, 0.66, 0.14);
for (const p of [kayon, ...PUPS]) { p.userData.rest.copy(REST[p.userData.id]); p.position.copy(p.userData.rest); setStick(p); }
PUPS.forEach(p => p.visible = false);

// where a point's shadow lands, and how much the lamp magnifies it
const shadowOf = P => { const t = L.z / (L.z - P.z); return { x: L.x + (P.x - L.x) * t, y: L.y + (P.y - L.y) * t, s: t }; };
const TARGETS = { semar: { x: -1.55, y: 0.78, s: 1.9 }, petruk: { x: -0.5, y: 0.78, s: 1.55 }, gareng: { x: 0.7, y: 0.78, s: 1.75 }, bagong: { x: 1.55, y: 0.78, s: 1.25 } };
const stains = {};
for (const p of PUPS) {
  const T = TARGETS[p.userData.id];
  const s = new THREE.Mesh(new THREE.ShapeGeometry(p.userData.sh, 10), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0 }));
  s.scale.setScalar(K * T.s); s.position.set(T.x, T.y, 0.014); scene.add(s); stains[p.userData.id] = s;
}
// the forgotten count, inked on the screen
const SLENDRO = [0, 294, 338, 388, 446, 512];
// the closing song comes in three rounds: shown once, then played back from memory
const ROUNDS = [[2, 3], [4, 1, 3], [3, 2, 4, 1]];
let rnd = 0, phase = 'idle', markG = [];
function buildMarks(seq) {
  markG.forEach(g => scene.remove(g));
  markG = seq.map((n, i) => {
    const g = new THREE.Group(); g.position.set((i - (seq.length - 1) / 2) * 1.1, 2.86, 0.014);
    const m = new THREE.MeshBasicMaterial({ color: 0x1a0c10, transparent: true, opacity: 0 });
    for (let k = 0; k < n; k++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.075, 14), m); d.position.x = (k - (n - 1) / 2) * 0.2; g.add(d); }
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.03), new THREE.MeshBasicMaterial({ color: 0x1a0c10, transparent: true, opacity: 0.5 })); bar.position.y = -0.16; g.add(bar);
    g.userData = { m }; scene.add(g); return g;
  });
}
function startRound() {
  const seq = ROUNDS[rnd]; buildMarks(seq); phase = 'show'; markI = 0; dwell = 0;
  seq.forEach((n, i) => E.after(0.7 + i * 0.95, () => { markG[i].userData.m.opacity = 1; strike(n); }));
  E.after(0.7 + seq.length * 0.95 + 1.3, () => { markG.forEach(g => g.userData.m.opacity = 0); phase = 'input'; });
}
// the ogre is only a shadow, so only a bigger shadow can beat it
const ogSh = new THREE.Shape(); ogSh.moveTo(-0.6, 0); ogSh.splineThru([[-0.82, 0.7], [-0.6, 1.3], [-0.85, 1.75], [-0.42, 1.5], [0, 1.72], [0.42, 1.5], [0.85, 1.75], [0.6, 1.3], [0.82, 0.7], [0.6, 0], [0.3, 0.28], [0, 0.06], [-0.3, 0.28], [-0.6, 0]].map(q => new THREE.Vector2(q[0], q[1])));
for (const sx of [-0.3, 0.3]) { const h = new THREE.Path(); h.absellipse(sx, 1.05, 0.14, 0.1, 0, 6.3, true); ogSh.holes.push(h); }
const ogre = new THREE.Mesh(new THREE.ShapeGeometry(ogSh, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.92 })); ogre.visible = false; ogre.position.z = 0.016; scene.add(ogre);
const og = { n: 0, x: 2.5, y: 1, s: 0.45, hold: 0, flee: 0 };
function ogreStart() { NUDGE.ogre1 ??= NUDGE.ogre; NUDGE.ogre = og.n === 3 ? NUDGE.ogre2 : NUDGE.ogre1; og.x = 2.4; og.y = 0.8 + Math.random() * 0.9; og.s = og.n === 3 ? 1.3 : 0.45 + og.n * 0.14; if (og.n === 3) { og.y = 0.75; E.say('OD-16'); E.goal('He is too big for one shadow.'); E.scare(0.3); } og.hold = 0; og.flee = 0; ogre.visible = true; A.sample('ogre', A.sfx.rumble, 0.8); }
function startSong() { E.setStage('bird'); ringGong(); E.say('OD-02'); E.after(4.2, () => E.say('OD-17')); E.after(5, () => notes.forEach(n => n.g.visible = true)); }
// the song is five notes loose on the screen, and a bird's shadow that exists only while two hands hold its shape
const BINK = new THREE.MeshBasicMaterial({ color: 0x1a0c10, transparent: true, opacity: 0.88 });
const bird = new THREE.Group(); bird.visible = false; scene.add(bird);
{ const tri = (a, b, c) => { const g = new THREE.BufferGeometry().setFromPoints([V3(...a), V3(...b), V3(...c)]); g.setIndex([0, 1, 2, 0, 2, 1]); return new THREE.Mesh(g, BINK); };
  bird.add(tri([-0.3, 0, 0], [0.34, 0, 0], [0, -0.13, 0])); bird.add(tri([0.3, 0.02, 0], [0.46, 0.1, 0], [0.36, -0.05, 0]));       // body, head
  const wl = tri([-0.12, 0, 0], [0.14, 0, 0], [-0.3, 0.52, 0]), wr = tri([-0.12, 0, 0], [0.14, 0, 0], [-0.26, -0.48, 0]); bird.add(wl, wr); bird.userData = { wl, wr }; }
const notes = [[-1.75, 2.75], [1.6, 2.9], [-0.7, 1.25], [1.95, 1.35], [0.1, 2.15]].map(([x, y], i) => { const g = new THREE.Group(); g.position.set(x, y, 0.014); g.visible = false;
  const head = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), BINK); head.scale.y = 0.75; const stem = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.36), BINK); stem.position.set(0.085, 0.18, 0); g.add(head, stem); scene.add(g); return { g, x, y, got: false, ph: i * 1.3 }; });
let caught = 0, lostT = 0, flapT = 0;

let flameLvl = 0.1, shelter = 0, done = 0, markI = 0, dwell = 0, wrongT = 0, wrongCD = 0;
const strike = i => { const b = bars[clamp(i, 0, 5)]; b.position.y = 0.66; A.sample('saron', () => A.sfx.saron(SLENDRO[i] || 294), 0.9, (SLENDRO[i] || 338) / 338); };
const ringGong = () => { A.sample('gong', A.sfx.gong); gong.userData.swing = 1; };
const grabbable = () => E.stage === 'open' || E.stage === 'close' ? [kayon] : E.stage === 'match' ? PUPS.filter(p => !p.userData.locked) : [];

function play(dt) {
  const stage = E.stage, clock = E.clock; wrongCD -= dt;

  const hot = E.carry(grabbable(), dt, { minY: 0.66 }), held = E.held;
  for (const p of [kayon, ...PUPS]) {
    const u = p.userData, pulse = (p === hot || p === held) ? 0.5 : grabbable().includes(p) ? 0.12 + 0.1 * Math.sin(clock * 3) : 0;
    u.m.material.emissive.setScalar(0).lerp(GOLD, pulse * 0.6);
    if (!u.held) { if (!u.locked) p.position.lerp(u.rest, 1 - Math.pow(0.002, dt)); p.rotation.z *= Math.pow(0.02, dt); }
    setStick(p);
  }
  if (stage === 'lamp') {
    const by = input.present && Math.hypot(HP.x - L.x, HP.y - L.y) < 0.8, cup = E.gesture === 'cup' && Math.hypot(E.gpos.x - L.x, E.gpos.y - L.y) < 1.0;   // one hand shelters it; two cupped hands feed it
    shelter = clamp(shelter + (cup ? dt / 0.8 : by ? dt / 3.2 : -dt / 3), 0, 1); flameLvl = 0.1 + shelter * 0.9;
    if (by) E.progress();
    if (shelter >= 1) { A.sample('flame', A.sfx.whoosh); E.setStage('open'); E.say('OD-01'); }
  }
  if (stage === 'match' && held) {
    const id = held.userData.id, sh = shadowOf(held.position);
    for (const k in TARGETS) {
      const T = TARGETS[k], off = Math.hypot(sh.x - T.x, sh.y - T.y), fit = clamp(1 - off / 0.9, 0, 1) * clamp(1 - Math.abs(sh.s / T.s - 1) / 0.5, 0, 1);
      if (k === id) {
        stains[k].material.opacity = 0.45 + fit * 0.3;
        if (off < 0.3 && Math.abs(sh.s / T.s - 1) < 0.16) { dwell += dt; if (dwell > 0.35) lock(held, T); } else dwell = Math.max(0, dwell - dt * 2);
      } else if (fit > 0.8 && !stains[k].userData.done) { wrongT += dt; if (wrongT > 1.1 && wrongCD < 0) { E.say('OD-09'); wrongCD = 7; wrongT = 0; } }
    }
  }
  if (stage === 'ogre' && ogre.visible) {
    if (og.flee > 0) {
      og.flee -= dt; og.x += dt * 4; ogre.scale.multiplyScalar(Math.pow(0.05, dt));
      if (og.flee <= 0) { og.n++; if (og.n === 4) { ogre.visible = false; E.setStage('pause'); E.say('OD-14'); E.after(3.4, startSong); } else ogreStart(); }
    } else {
      og.x -= dt * (og.n === 3 ? 0.1 : 0.26 + og.n * 0.09); og.y += Math.sin(clock * 2 + og.n) * dt * 0.25;
      const sh = shadowOf(HP), s2 = E.other.on ? shadowOf(E.other.pos) : null, cy = og.y + og.s * 0.85, nearO = q => Math.hypot(q.x - og.x, q.y - cy) < og.s * 0.75 && q.s > 1.5;
      const cover = og.n === 3 ? !!s2 && nearO(sh) && nearO(s2) && Math.abs(sh.x - s2.x) > 0.25 : Math.hypot(sh.x - og.x, sh.y - cy) < 0.34 * sh.s && 0.42 * sh.s > og.s * 1.05;
      og.hold = cover ? og.hold + dt : Math.max(0, og.hold - dt); if (cover) E.progress();
      ogre.material.opacity = 0.92 - og.hold * 0.5;
      if (og.hold > 0.8) { og.flee = 0.7; A.sample('ogre_hit', A.sfx.whoosh); strike(4); }
      if (og.x < -1.9) { E.clock += 25; ogreStart(); }       // it ate some of the night
      ogre.scale.setScalar(og.s * (1 + 0.04 * Math.sin(clock * 9)));
    }
    ogre.position.x = og.x; ogre.position.y = og.y;
  }
  if (stage === 'bird') {
    const on = E.gesture === 'bird' && E.other.on, sh = shadowOf(E.gpos);
    bird.visible = on; if (on) { bird.position.set(clamp(sh.x, -2.3, 2.3), clamp(sh.y, 0.75, 3.25), 0.016); const f = Math.sin(clock * 11); bird.userData.wl.scale.y = 0.35 + 0.65 * Math.abs(f); bird.userData.wr.scale.y = 0.35 + 0.65 * Math.abs(f); bird.rotation.z = Math.sin(clock * 2) * 0.08; lostT = 0; E.progress(); if ((flapT -= dt) < 0) { flapT = 0.42; A.sample('wings', null, 0.35, 0.9 + Math.random() * 0.2); } }
    notes.forEach(n => { if (!n.got) { n.g.position.x = n.x + Math.sin(clock * 0.7 + n.ph) * 0.28; n.g.position.y = n.y + Math.cos(clock * 0.9 + n.ph) * 0.16;
      if (on && Math.hypot(bird.position.x - n.g.position.x, bird.position.y - n.g.position.y) < 0.36) { n.got = true; n.g.visible = false; strike(caught % 6); caught++; if (caught === notes.length) { bird.visible = false; E.setStage('close'); E.after(0.9, () => { ringGong(); E.say('OD-05'); }); } } } });
    // let the shape fall apart and the bird is gone; the last note it carried goes with it
    if (!on && caught > 0 && caught < notes.length && (lostT += dt) > 1.4) { lostT = 0; const n = notes.filter(q => q.got).pop(); n.got = false; n.g.visible = true; caught--; E.say('OD-09'); }
  }
  if (stage === 'song' && phase === 'input') {
    const seq = ROUNDS[rnd], want = seq[markI], n = input.present ? input.fingers : 0;
    if (n === want) { wrongT = 0; if ((dwell += dt) > 0.55) { strike(want); markG[markI].userData.m.opacity = 1; markI++; dwell = 0; E.progress();
      if (markI === seq.length) { phase = 'idle'; rnd++; if (rnd === ROUNDS.length) { E.setStage('close'); E.after(0.9, () => { ringGong(); E.say('OD-05'); }); } else E.after(1.6, startRound); } } }
    else { dwell = 0; if (n > 0 && n < 6) { if ((wrongT += dt) > 1.3) { wrongT = 0; phase = 'idle'; E.say('OD-09'); E.after(2.2, startRound); } } else wrongT = 0; }
  }
}
const INK = new THREE.MeshBasicMaterial({ color: 0x1a0c10 });
function lock(p, T) {
  const u = p.userData; u.locked = true; E.drop(); dwell = 0;
  p.position.set(L.x + (T.x - L.x) / T.s, L.y + (T.y - L.y) / T.s, L.z * (1 - 1 / T.s));
  stains[u.id].material.opacity = 0; stains[u.id].userData.done = true;
  strike(1 + done * 2); done++; E.progress();
  if (done === 1) E.after(0.8, () => E.say('OD-03'));
  if (done === 4) { E.setStage('ogre'); og.n = 0; E.after(0.9, () => { ringGong(); E.say('OD-13'); }); E.after(3.6, ogreStart); }
}
function release(p) {
  const u = p.userData, stage = E.stage;
  if (stage === 'open' && p.position.x > 1.4) { u.rest.copy(PARK); A.sample('plant', A.sfx.thud); ringGong(); E.setStage('match'); PUPS.forEach(q => q.visible = true); for (const k in stains) stains[k].material.opacity = 0.45; E.after(1.4, () => E.say('OD-12')); }
  else if (stage === 'close' && Math.abs(p.position.x) < 0.6) { u.rest.copy(REST.kayon); A.sample('plant', A.sfx.thud); E.end(true); }
}


kayon.userData.drop = release;
['saron', 'gong', 'plant', 'flame', 'grab_dalang'].forEach(n => A.sample(n, null, 0));
E.after(0.9, () => E.say('OD-10')); E.after(8.5, () => E.stage === 'lamp' && E.say('OD-11')); ['ogre', 'ogre_hit', 'wings'].forEach(n => A.sample(n, null, 0));
const night = new THREE.Color(0x04030a), rose = new THREE.Color(0xa86a5a);
return {
  update(dt, tt, live) {
    if (live) play(dt);
    // the flame breathes, and because it moves, every shadow on the screen is alive
    const fl = 0.86 + 0.09 * Math.sin(tt * 11.3) + 0.06 * Math.sin(tt * 23.7 + 1.3), gut = flameLvl < 0.5 ? 0.5 + 0.5 * Math.sin(tt * 31) * Math.sin(tt * 7.1) : 1, lvl = flameLvl * fl * gut;
    spot.intensity = 21 * lvl; glow.intensity = 5 * lvl;
    spot.position.set(L.x + Math.sin(tt * 9.1) * 0.012, L.y + Math.sin(tt * 13.3) * 0.01, L.z);
    flame.scale.set(0.5 + flameLvl * 0.6, (0.5 + flameLvl * 0.7) * fl, 0.5 + flameLvl * 0.6);
    bars.forEach(b => b.position.y += (0.62 - b.position.y) * Math.min(1, dt * 10));
    if (gong.userData.swing > 0.01) { gong.userData.swing *= Math.pow(0.35, dt); gong.rotation.z = Math.sin(tt * 7) * 0.12 * gong.userData.swing; }
    // dawn is the only clock: the sky behind the box slowly pales
    const dawn = Math.pow(clamp(E.clock / 600, 0, 1), 2.2) + (E.stage === 'won' ? clamp((performance.now() - E.endT) / 6000, 0, 1) * 0.6 : 0);
    scene.background.copy(night).lerp(rose, clamp(dawn, 0, 1)); sky.intensity = 0.35 + dawn * 1.6;
    if (E.stage !== 'won' && E.stage !== 'lost') E.lift = clamp(dawn, 0, 1) * 0.2;   // dawn is in the picture itself: the night thins out of it
    E.lift = E.stage === 'lost' ? 0.5 : 0;
    if (E.stage === 'won' && !this.rung) { this.rung = true; ringGong(); }
  },
    get og() { return { ...og, vis: ogre.visible }; }, get notes() { return notes.map(n => [n.g.position.x, n.g.position.y, n.got]); }, get flame() { return shelter; },
  skip() {
    const stage = E.stage;
    if (stage === 'lamp') shelter = 2;
    else if (stage === 'open') { kayon.position.x = 2; release(kayon); }
    else if (stage === 'match') PUPS.filter(p => !p.userData.locked).forEach(p => lock(p, TARGETS[p.userData.id]));
    else if (stage === 'ogre') { ogre.visible = false; startSong(); }
    else if (stage === 'bird') { notes.forEach(n => { n.got = true; n.g.visible = false; }); bird.visible = false; E.setStage('close'); }
    else if (stage === 'close') { kayon.position.x = 0; release(kayon); }
  },
};
  },
};
