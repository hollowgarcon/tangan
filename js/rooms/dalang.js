// Room — Omah Dalang. A wayang stage in a box: one lamp, one screen, your hand between them.
// Look: ordered dither on a lamp-lit batik ramp (after Return of the Obra Dinn's post-process dithering).
const LINES = {
  'OD-20': { v: 'semar', text: 'Lakone wis rampung, Le. Nanging sing nonton durung mulih.', sub: 'The story is finished, child. But the audience has not gone home.' },
  'OD-21': { v: 'semar', text: 'Lungguha karo wong-wong kuwi. Melua obahe. Aja nganti dheweke weruh kowe.', sub: 'Sit among them. Lean as they lean. Do not let him see you.' },
  'OD-22': { v: 'semar', text: 'Dheweke luwe, Le. Wenehana wewayanganmu.', sub: 'He is hungry, child. Give him your shadow.' },
  'OD-23': { v: 'semar', text: 'Wis. Mulih, Le. Aja noleh.', sub: 'It is done. Go home, child. Do not look back.' },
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
  seats: ['', 'They lean together: left, right, or upright. Tilt your hand the same way (or move it to that side). The figure in front of you is you: it leans as your hand does. Hold it while he is looking.', 'Move the pointer to the side they lean and keep it still while he looks.'],
  feed: ['', 'Hold your open hand up so its shadow falls on the cloth, and keep it there until he comes for it. Then close your hand, or take it away.', 'Hold the up arrow to reach in. Then press to pull away.'],
};
const GOAL = {
  seats: 'Tilt your hand the way they lean. Hold it while he looks.', feed: 'Give him your shadow.',
  lamp: 'The lamp is dying. A flame likes to be held in two hands.', open: 'Open the play: move the kayon aside.', match: 'Four clowns have lost their shadows. A shadow grows as it nears the lamp.',
  ogre: 'The ogre fears only a shadow bigger than his own.', bird: 'The notes have flown. Only a bird can catch them.', close: 'End the story: plant the kayon.',
};


export default {
  grab: 'grab_dalang',
  constHand: true, id: 'dalang', title: 'Omah Dalang', tag: 'shadow play', lang: 'id-ID', first: 'lamp', total: 1000, look: 0, px: 2,
  pal: ['#0b0916', '#3a2146', '#7a3b1e', '#e2a03f', '#fff0c8'],
  css: { night: '#0b0916', plum: '#3a2146', sogan: '#7a3b1e', gold: '#e2a03f', cream: '#fff0c8' },
  fonts: ["'Amarante',serif", "'Cormorant Garamond',serif"],
  voices: { semar: 'Semar', bagong: 'Bagong', petruk: 'Petruk', gareng: 'Gareng', sastro: 'Ki Sastro' }, lines: LINES, nudge: NUDGE, goal: GOAL,
  story: 'Surakarta. The dalang Ki Sastro vanished halfway through an all-night shadow play. His four clown puppets say the story must be finished before dawn, or he stays gone.',
  cam: { pos: [2.3, 2.9, 6.9], look: [0.1, 1.72, 0.5], par: 0.3, zoom: 1.1 },
  deaths: { noticed: { title: 'The seats', tag: 'They were never watching the play. They were waiting to see who would move.', quiet: true, delay: 5 } },
  win: { title: 'Subuh', tag: 'You went home at first light. Nothing walked beside you.', line: 'OD-06', lineDelay: 2200, delay: 6.5 },
  lose: { title: 'Subuh', tag: 'Dawn came first. The puppets are only leather again, and Ki Sastro is still gone.', line: 'OD-07', quiet: true, delay: 5 },
  build(E) {
    E.sigil(0.24, -2.4, 0.95, 0.03, '#2a0f08');              // inked into the corner of the screen
const { THREE, V3, clamp, input, A, HP, HV } = E, scene = E.scene, mat = E.mat, box = E.box, tmp = V3(), GOLD = new THREE.Color(0xe2a03f), PRE = new Set(scene.children);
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
  const stage = E.stage, clock = E.clock; wrongCD -= dt; if (SE.on) return seatsPlay(dt, stage);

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
  else if (stage === 'close' && Math.abs(p.position.x) < 0.6) { u.rest.copy(REST.kayon); A.sample('plant', A.sfx.thud); E.setStage('pause'); E.say('OD-20'); E.after(6.5, goSeats); }
}


kayon.userData.drop = release;
['saron', 'gong', 'plant', 'flame', 'grab_dalang'].forEach(n => A.sample(n, null, 0));
E.after(0.9, () => E.say('OD-10')); E.after(8.5, () => E.stage === 'lamp' && E.say('OD-11')); ['ogre', 'ogre_hit', 'wings'].forEach(n => A.sample(n, null, 0));
const night = new THREE.Color(0x04030a), rose = new THREE.Color(0xa86a5a);
// ───────────────────────── THE SEATS ─────────────────────────
// The other side of the cloth, where the guests sit. The play is over and nobody has left. They are wrapped in white and tied at the head and the feet, and they are not guests.
// On the cloth is Buto, the ogre of the wayang, cut from leather the way a dalang would cut him. Nothing here jumps at you. You sit among them and do as they do.
const SE = { on: false, g: new THREE.Group(), round: 0, phase: 0, t: 3, side: 0, lean: 0, ok: 0, strikes: 0, ox: -2.2, look: 0, given: 0, left: false, eaten: 0, sx: 0, sy: 2, jaw: 0, armA: 0 };
SE.g.visible = false; scene.add(SE.g);
const sPut = (m, x, y, z, par = SE.g) => { m.position.set(x, y, z); par.add(m); return m; }, INKM = new THREE.MeshBasicMaterial({ color: 0x0b0916 }), PALE = new THREE.MeshBasicMaterial({ color: 0xfff0c8 }), SIT = new THREE.MeshLambertMaterial({ color: 0x3a2146 });
SE.cloth = sPut(new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.4), new THREE.MeshBasicMaterial({ color: 0xffe2a8 })), 0.1, 2.3, -1.6); sPut(new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.2, 0.2), SIT), 0.1, 4.1, -1.6); sPut(new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.4, 0.3), SIT), 0.1, 0.45, -1.55);
SE.lamp = new THREE.PointLight(0xffb060, 9, 12, 1.4); SE.lamp.position.set(0.1, 2.4, 0.4); SE.g.add(SE.lamp, new THREE.HemisphereLight(0x3a2146, 0x000000, 0.25)); { const moon = new THREE.PointLight(0xc8d0ff, 16, 9, 1.3); moon.position.set(0.5, 3.6, 5.2); SE.g.add(moon); }   // a little cold light from behind you, enough to see what they are wrapped in
// BUTO. A wayang kulit ogre, drawn as the leather is cut: in profile, one round eye, a nose like a fruit, tusks, a crown that curls back on itself, a body that narrows to the horn handle,
// and the whole of him pierced with rows of small holes so that the lamp comes through. Head, jaw and arm are separate pieces, as on a real puppet, so they can move.
const leather = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#0b0916'; g.strokeStyle = '#0b0916'; g.lineJoin = 'round'; draw(g);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.strokeStyle = '#000'; return { c, g, done() { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }); } }; };
const holes = (g, pts, r = 3) => pts.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }), curl = (g, x, y, r, turns = 2.2, w = 3) => { g.lineWidth = w; g.beginPath(); for (let a = 0; a < turns * 6.283; a += 0.2) { const rr = r * (1 - a / (turns * 6.283)); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.stroke(); };
SE.buto = sPut(new THREE.Group(), -2.2, 0.55, -1.56); SE.buto.scale.setScalar(1.18);
{ const L = leather(512, 640, g => { g.beginPath(); g.moveTo(250, 640); g.bezierCurveTo(215, 560, 110, 520, 96, 400); g.bezierCurveTo(84, 300, 130, 250, 196, 232); g.bezierCurveTo(200, 214, 196, 200, 205, 186);        // the horn point, the swell of the belly, the back, up to the neck
    g.bezierCurveTo(150, 150, 120, 80, 196, 40); g.bezierCurveTo(250, 6, 330, 20, 352, 74); g.bezierCurveTo(372, 80, 392, 96, 398, 120); g.bezierCurveTo(440, 122, 468, 150, 452, 182); g.bezierCurveTo(440, 204, 404, 204, 392, 196);   // back of the skull, the brow, and the great nose
    g.bezierCurveTo(396, 210, 380, 222, 352, 220); g.bezierCurveTo(330, 232, 300, 236, 290, 250); g.bezierCurveTo(340, 262, 392, 300, 396, 372); g.bezierCurveTo(400, 470, 330, 540, 268, 640); g.closePath(); g.fill();            // upper lip, the throat, the chest, down to the point
    g.beginPath(); g.moveTo(196, 44); g.bezierCurveTo(150, 0, 70, 10, 60, 70); g.bezierCurveTo(54, 120, 100, 150, 136, 126); g.bezierCurveTo(160, 108, 150, 76, 126, 76); g.bezierCurveTo(108, 78, 104, 100, 118, 104); g.lineTo(150, 150); g.closePath(); g.fill();   // the crown, curling back on itself
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(330 + k * 22, 214); g.lineTo(338 + k * 22, 250 + (k % 2) * 16); g.lineTo(348 + k * 22, 214); g.fill(); } });                                                                        // the upper tusks
  const g = L.g; g.beginPath(); g.arc(318, 110, 30, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0916'; g.beginPath(); g.arc(326, 112, 13, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';   // one round staring eye, the pupil left standing in it
  curl(g, 232, 84, 26); curl(g, 104, 74, 22, 1.6); curl(g, 426, 160, 14, 1.4); g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(250, 330 + k * 46, 120 - k * 14, 0.25, Math.PI - 0.25); g.stroke(); }          // ear, crown and nostril scrolls; the bands of his cloth
  for (let k = 0; k < 5; k++) holes(g, Array.from({ length: 13 - k * 2 }, (_, i) => [152 + k * 12 + i * 17, 316 + k * 46]), 3.2); holes(g, Array.from({ length: 9 }, (_, i) => [214 + i * 14, 56 - Math.sin(i / 8 * 3.14) * 22]), 3); holes(g, Array.from({ length: 7 }, (_, i) => [214 + i * 16, 262]), 4);
  SE.body = sPut(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.25), L.done()), 0, 1.6, 0, SE.buto); }
{ const L = leather(256, 128, g => { g.beginPath(); g.moveTo(8, 30); g.bezierCurveTo(60, 20, 150, 22, 232, 44); g.bezierCurveTo(250, 60, 236, 86, 204, 90); g.bezierCurveTo(140, 110, 60, 110, 20, 80); g.closePath(); g.fill(); for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(110 + k * 26, 34); g.lineTo(120 + k * 26, 2 + (k % 2) * 10); g.lineTo(132 + k * 26, 36); g.fill(); }   // the lower jaw and its tusks
    g.beginPath(); g.moveTo(40, 84); g.bezierCurveTo(60, 128, 120, 128, 150, 100); g.lineTo(60, 96); g.fill(); }); holes(L.g, Array.from({ length: 8 }, (_, i) => [50 + i * 20, 66]), 3);
  SE.jawP = sPut(new THREE.Group(), 0.16, 2.06, 0.01, SE.buto); sPut(new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), L.done()), 0.5, -0.12, 0, SE.jawP); }
{ const limb = () => { const L = leather(96, 384, g => { g.beginPath(); g.moveTo(34, 6); g.bezierCurveTo(70, 6, 74, 60, 62, 190); g.bezierCurveTo(60, 300, 58, 350, 50, 378); g.lineTo(42, 378); g.bezierCurveTo(34, 350, 34, 300, 32, 190); g.bezierCurveTo(22, 60, 10, 10, 34, 6); g.fill(); g.beginPath(); g.arc(46, 372, 12, 0, 7); g.fill(); }); L.g.lineWidth = 4; for (const y of [120, 138, 300, 316]) { L.g.beginPath(); L.g.moveTo(26, y); L.g.lineTo(70, y); L.g.stroke(); } holes(L.g, [[46, 372], [46, 30]], 4); return L.done(); };
  const handM = (() => { const L = leather(160, 200, g => { g.beginPath(); g.ellipse(80, 60, 34, 44, 0, 0, 7); g.fill(); g.lineWidth = 13; g.lineCap = 'round'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(54 + k * 13, 86); g.bezierCurveTo(40 + k * 16, 130, 30 + k * 22, 160, 44 + k * 22 + (k - 2) * 6, 190 - Math.abs(k - 2) * 8); g.stroke(); } }); return L.done(); })();   // long curved fingers, the way a wayang hand is cut
  SE.arm = sPut(new THREE.Group(), 0.42, 2.02, 0.015, SE.buto); sPut(new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1.2), limb()), 0, -0.58, 0, SE.arm); SE.fore = sPut(new THREE.Group(), 0, -1.16, 0.005, SE.arm); sPut(new THREE.Mesh(new THREE.PlaneGeometry(0.26, 1.1), limb()), 0, -0.53, 0, SE.fore); sPut(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.62), handM), 0, -1.26, 0, SE.fore); }
// THE GUESTS. Pocong: wrapped in a white shroud, tied above the head, at the neck and at the feet. You see their backs. If you move wrong, one turns round.
const shroud = (() => { const pr = [[0.02, 0], [0.13, 0.04], [0.11, 0.12], [0.26, 0.5], [0.34, 1.0], [0.4, 1.45], [0.36, 1.62], [0.2, 1.72], [0.27, 1.88], [0.28, 2.02], [0.2, 2.16], [0.09, 2.22], [0.16, 2.3], [0.2, 2.42], [0.02, 2.44]].map(([r, y]) => new THREE.Vector2(r, y)), geo = new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(60), 28), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), f = 1 + 0.05 * Math.sin(a * 7 + y * 5) * Math.min(1, y) + 0.03 * Math.sin(a * 13 - y * 9); P.setXYZ(i, x * f, y, z * f * 0.82); } geo.computeVertexNormals(); return geo; })();   // folds in the cloth
const SHM = new THREE.MeshLambertMaterial({ color: 0xf4e8d0 }), FACE = new THREE.MeshBasicMaterial({ color: 0x1a0c08 });
SE.folk = [-3.3, -2.2, -1.1, 1.2, 2.3, 3.4].map((x, i) => { const g = sPut(new THREE.Group(), x + 0.1, -0.62, 2.2 + (i % 2) * 0.4); const turn = new THREE.Group(); g.add(turn); turn.add(new THREE.Mesh(shroud, SHM));
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 16), FACE); face.scale.set(0.9, 1.25, 1); face.position.set(0, 1.93, -0.235); face.rotation.y = Math.PI; turn.add(face);                                     // the face is on the side toward the cloth
  for (const sx of [-1, 1]) { const pit = new THREE.Mesh(new THREE.CircleGeometry(0.035, 8), new THREE.MeshBasicMaterial({ color: 0x000000 })); pit.position.set(sx * 0.065, 1.97, -0.24); pit.rotation.y = Math.PI; const pin = new THREE.Mesh(new THREE.CircleGeometry(0.009, 6), PALE); pin.position.set(sx * 0.065, 1.97, -0.245); pin.rotation.y = Math.PI; turn.add(pit, pin); }
  return { g, turn, t: 0, want: 0, ph: i * 1.3 }; });
SE.mine = sPut(new THREE.Group(), 0, 0, -1.5); { const p = new THREE.Mesh(new THREE.CircleGeometry(0.3, 14), INKM); p.scale.set(1, 1.15, 1); SE.mine.add(p); for (let k = 0; k < 5; k++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.42, 3, 6), INKM); f.position.set(-0.24 + k * 0.12, 0.52 - Math.abs(k - 2) * 0.06, 0); f.rotation.z = -(k - 2) * 0.14; f.scale.z = 0.05; SE.mine.add(f); } SE.mine.visible = false; }
SE.selfM = new THREE.MeshLambertMaterial({ color: 0xf4e8d0 }); SE.self = sPut(new THREE.Mesh(shroud, SE.selfM), 0.1, -0.95, 3.1); SE.self.scale.setScalar(1.15); SE.me = 0;   // you, in the row with them, seen from behind
const setLean = n => { SE.side = n; A.sample('grab_dalang', null, 0.4); };
function goSeats() { if (SE.on) return; SE.on = true; scene.children.forEach(c => { if (!PRE.has(c) && c !== SE.g) c.visible = false; }); SE.g.visible = true; E.setStage('seats'); E.say('OD-21'); SE.t = 6; SE.phase = 0; }
function seatsPlay(dt, stage) {
  if (stage === 'seats') { SE.t -= dt;
    if (SE.phase === 0 && SE.t < 0) { if (SE.round >= 4) { E.setStage('feed'); E.say('OD-22'); setLean(0); return; } let n; do { n = Math.floor(Math.random() * 3) - 1; } while (n === SE.side); setLean(n); SE.phase = 1; SE.t = 3.4; }   // they lean, all together; you have a few breaths to follow
    else if (SE.phase === 1 && SE.t < 0) { SE.phase = 2; SE.t = 3.0; SE.ok = 0; A.sample('ogre', null, 0.5); }                                                                                                    // he turns to look at the seats
    else if (SE.phase === 2) { const good = input.present && SE.me === SE.side; if (good) { SE.ok += dt; E.progress(); }
      if (SE.t < 0) { SE.phase = 0; SE.t = 2.2; if (SE.ok > 0.9) { SE.round++; A.sample('saron', null, 0.6); } else { SE.folk[[2, 3, 1, 4, 0, 5][SE.strikes]].want = 1; SE.strikes++; A.sample('gong', null, 0.5); E.shake(0.12); if (SE.strikes >= 3) { SE.folk.forEach(q => q.want = 1); E.after(3, () => E.die('noticed')); SE.phase = 9; } } } }
    return; }
  if (stage === 'feed') { const reach = input.present && !input.grasp;
    if (!SE.left) { if (reach) { SE.sx = HP.x * 0.95; SE.sy = clamp(HP.y, 1.2, 3.4); SE.given += dt; E.progress(); if (SE.given > 3 && !SE.told) { SE.told = true; E.goal('He has seen it. Close your hand and take it away. Leave the shadow.'); A.sample('ogre', null, 0.8); } } else if (SE.given > 3 && (input.grasp || !input.present)) { SE.left = true; A.sample('wings', null, 0.6); } else if (SE.given < 3) SE.given = Math.max(0, SE.given - dt); }
    else { SE.eaten += dt; if (SE.eaten > 2.2 && !SE.said) { SE.said = true; A.sample('gong', A.sfx.thud, 0.9); E.say('OD-23'); } if (SE.eaten > 6) E.end(true); } }
}
function seatsDraw(dt, tt) {
  { const sh = input.shapes && input.shapes[0], tilt = sh ? -sh.p[0][0] / (Math.hypot(sh.p[0][0], sh.p[0][1]) || 1) : 0, byTilt = tilt > 0.26 ? 1 : tilt < -0.26 ? -1 : 0, byPlace = HP.x < -1.0 ? -1 : HP.x > 1.0 ? 1 : 0;
    const want = input.present ? (byTilt || byPlace) : 0; SE.meT = SE.meWant === want ? (SE.meT || 0) + dt : 0; SE.meWant = want; if (SE.meT > 0.18) SE.me = want;   // a tilt has to hold for a moment before it counts, so a wobble does not
    SE.meLean = (SE.meLean || 0) + ((SE.me || 0) - (SE.meLean || 0)) * Math.min(1, dt * 5); SE.self.rotation.z = -SE.meLean * 0.3; SE.self.visible = E.stage === 'seats';
    SE.selfM.emissive.setHex(SE.phase === 2 ? (SE.me === SE.side ? 0x4a3a10 : 0x4a0c04) : 0x000000); }
  const st = E.stage, looking = SE.phase === 2 || st === 'feed';
  E.danger = st === 'feed' ? 0.5 + Math.min(0.5, SE.given / 6) : SE.phase === 2 ? 0.75 : 0.25 + SE.strikes * 0.15;
  SE.lamp.intensity = 9 * (0.88 + 0.08 * Math.sin(tt * 11.3) + 0.05 * Math.sin(tt * 23.7)); SE.cloth.material.color.setRGB(1, 0.88 + 0.03 * Math.sin(tt * 11.3), 0.64);
  const tx = st === 'feed' ? (SE.given > 0.4 || SE.left ? SE.sx - 1.5 : SE.ox) : Math.sin(tt * 0.23) * 2.0 - 0.6; SE.ox += (tx - SE.ox) * Math.min(1, dt * (looking ? 1.2 : 0.5)); SE.buto.position.x = SE.ox; SE.buto.rotation.z = Math.sin(tt * 0.9) * 0.02; SE.buto.position.y = 0.2 + Math.abs(Math.sin(tt * 1.6)) * 0.03;   // he is walked the way a dalang walks a puppet: in small dips
  SE.look += ((looking ? 1 : 0) - SE.look) * Math.min(1, dt * 2.5); const openW = st === 'feed' && SE.left ? Math.min(1, SE.eaten * 2) * (SE.eaten < 1.8 ? 1 : 0.2) : SE.look * 0.3 + 0.05 * Math.sin(tt * 3); SE.jaw += (openW - SE.jaw) * Math.min(1, dt * 8); SE.jawP.rotation.z = -SE.jaw * 0.7;
  const armW = st === 'feed' ? 0.5 + Math.min(1, SE.given / 3) * 1.0 : SE.look * 0.6; SE.armA += (armW - SE.armA) * Math.min(1, dt * 3); SE.arm.rotation.z = SE.armA + Math.sin(tt * 1.3) * 0.05; SE.fore.rotation.z = SE.armA * 0.55 + Math.sin(tt * 1.7) * 0.08;
  SE.lean += (SE.side - SE.lean) * Math.min(1, dt * 1.6);
  SE.folk.forEach((f, i) => { f.t += (f.want - f.t) * Math.min(1, dt * 0.7); f.turn.rotation.y = f.t * Math.PI * (i < 3 ? 1 : -1); f.g.rotation.z = (st === 'seats' ? -SE.lean * 0.3 : 0) + Math.sin(tt * 0.5 + f.ph) * 0.012; });
  SE.mine.visible = st === 'feed' && (SE.given > 0.2 || SE.left) && SE.eaten < 1.6; if (SE.mine.visible) { if (SE.left) { SE.mine.position.x += (SE.ox + 1.2 - SE.mine.position.x) * Math.min(1, dt * 1.6); SE.mine.position.y += (2.5 - SE.mine.position.y) * Math.min(1, dt * 1.6); SE.mine.scale.setScalar(Math.max(0.001, 1 - SE.eaten / 1.6)); } else { SE.mine.position.set(SE.sx, SE.sy, -1.5); SE.mine.scale.setScalar(1); } }
}
return {
  update(dt, tt, live) {
    if (live) play(dt);
    if (SE.on) seatsDraw(dt, tt);
    // the flame breathes, and because it moves, every shadow on the screen is alive
    const fl = 0.86 + 0.09 * Math.sin(tt * 11.3) + 0.06 * Math.sin(tt * 23.7 + 1.3), gut = flameLvl < 0.5 ? 0.5 + 0.5 * Math.sin(tt * 31) * Math.sin(tt * 7.1) : 1, lvl = flameLvl * fl * gut;
    spot.intensity = 21 * lvl; glow.intensity = 5 * lvl;
    spot.position.set(L.x + Math.sin(tt * 9.1) * 0.012, L.y + Math.sin(tt * 13.3) * 0.01, L.z);
    flame.scale.set(0.5 + flameLvl * 0.6, (0.5 + flameLvl * 0.7) * fl, 0.5 + flameLvl * 0.6);
    bars.forEach(b => b.position.y += (0.62 - b.position.y) * Math.min(1, dt * 10));
    if (gong.userData.swing > 0.01) { gong.userData.swing *= Math.pow(0.35, dt); gong.rotation.z = Math.sin(tt * 7) * 0.12 * gong.userData.swing; }
    // dawn is the only clock: the sky behind the box slowly pales
    const dawn = Math.pow(clamp(E.clock / 1000, 0, 1), 2.2) + (E.stage === 'won' ? clamp((performance.now() - E.endT) / 6000, 0, 1) * 0.6 : 0);
    scene.background.copy(night).lerp(rose, clamp(dawn, 0, 1)); sky.intensity = 0.35 + dawn * 1.6;
    if (E.stage !== 'won' && E.stage !== 'lost') E.lift = clamp(dawn, 0, 1) * 0.2;   // dawn is in the picture itself: the night thins out of it
    E.lift = E.stage === 'lost' ? 0.5 : 0;
    if (E.stage === 'won' && !this.rung) { this.rung = true; ringGong(); }
  },
    get og() { return { ...og, vis: ogre.visible }; }, get notes() { return notes.map(n => [n.g.position.x, n.g.position.y, n.got]); }, get flame() { return shelter; },
  canJump: t => ['seats', 'feed'].includes(t), jump() { goSeats(); }, get seats() { return SE; },
  skip() {
    const stage = E.stage;
    if (stage === 'pause' && !SE.on) return goSeats(); if (stage === 'seats') { SE.round = 4; SE.phase = 0; SE.t = -1; return; } if (stage === 'feed') { SE.given = 3.1; SE.left = true; return; }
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
