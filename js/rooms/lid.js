// The way in. Every box is on the counter in front of you before you are inside it, and you lift the lid yourself. What is inside gives off its own light,
// the picture takes on that box's colours, and you go down into it. There is no cut between the shop and a room.
import dalang from './dalang.js';
const LINES = {
  'LB-10': { v: 'keeper', text: 'This one was a theatre. The audience never went home.' },
  'LB-11': { v: 'keeper', text: 'This one is still wet. It came up without its crew.' },
  'LB-12': { v: 'keeper', text: 'This one rings at night. I have stopped answering it.' },
  'LB-13': { v: 'keeper', text: 'This one is not mine. It was on the counter when I came down this morning. I think it is for you.' },
};
const LINE = { dalang: 'LB-10', sub: 'LB-11', seance: 'LB-12', home: 'LB-13' };
// one box, dressed by whoever made it. The shop's counter and the way in both use these.
export function makeBox(E, id, parent) {
    const { THREE } = E, mat = E.mat, M = {}, INK = new THREE.MeshBasicMaterial({ color: 0x000000 }), B = new THREE.Group(), LID = new THREE.Group(); parent.add(B);
    const SKIN = { dalang: 0xb86a30, sub: 0x6a8078, seance: 0x5e4a50, home: 0xc09a68 }[id], S = mat(SKIN, { emissive: new THREE.Color(SKIN).multiplyScalar(0.22).getHex() }), GOLD = mat(0xe2b050, { emissive: 0x8a5a18 });
    const add = (par, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; }, bx = (par, w, h, d, m, x, y, z) => add(par, new THREE.BoxGeometry(w, h, d), m, x, y, z);
    const W = 2.2, H = 1.05, D = 1.6, th = 0.09; bx(B, W, H, th, S, 0, H / 2, D / 2); bx(B, W, H, th, S, 0, H / 2, -D / 2); bx(B, th, H, D, S, -W / 2, H / 2, 0); bx(B, th, H, D, S, W / 2, H / 2, 0);   // four walls and no bottom: what is under it is dark
    { const deep = new THREE.Mesh(new THREE.BoxGeometry(W - th, 6, D - th), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide })); deep.position.y = -2.98; B.add(deep); const lip = new THREE.Mesh(new THREE.PlaneGeometry(W - th, D - th), INK); lip.rotation.x = -Math.PI / 2; lip.position.y = 0.01; B.add(lip); }
    LID.position.set(0, H, -D / 2); B.add(LID); bx(LID, W + 0.12, 0.12, D + 0.12, S, 0, 0.06, D / 2);
    // each box is dressed by whoever made it
    if (id === 'dalang') { const sh = new THREE.Shape(); sh.moveTo(0, 0.78); sh.splineThru([[0.2, 0.5], [0.3, 0.2], [0.24, 0], [-0.24, 0], [-0.3, 0.2], [-0.2, 0.5], [0, 0.78]].map(q => new THREE.Vector2(q[0], q[1]))); for (const [x, y, r] of [[0, 0.5, 0.05], [0, 0.32, 0.06], [-0.13, 0.2, 0.045], [0.13, 0.2, 0.045]]) { const h = new THREE.Path(); h.absarc(x, y, r, 0, 6.3, true); sh.holes.push(h); }
      const k = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }), GOLD); k.position.set(0, 0.13, D / 2 + 0.04); B.add(k); for (const y of [0.09, H - 0.09]) bx(B, W + 0.04, 0.05, 0.03, GOLD, 0, y, D / 2 + 0.05); for (const x of [-0.75, 0.75]) { const c = add(B, new THREE.TorusGeometry(0.16, 0.025, 6, 18), GOLD, x, 0.52, D / 2 + 0.06); c.castShadow = false; } }
    if (id === 'sub') { for (let i = 0; i < 11; i++) for (const y of [0.1, H - 0.1]) add(B, new THREE.SphereGeometry(0.04, 8, 6), S, -W / 2 + 0.1 + i * 0.2, y, D / 2 + 0.05); add(B, new THREE.TorusGeometry(0.27, 0.06, 8, 24), GOLD, 0, 0.53, D / 2 + 0.06); const gl = add(B, new THREE.CircleGeometry(0.25, 22), new THREE.MeshBasicMaterial({ color: 0x9ac8b0 }), 0, 0.53, D / 2 + 0.055); gl.castShadow = false; M.glass = gl;
      const wh = add(LID, new THREE.TorusGeometry(0.34, 0.045, 8, 26), GOLD, 0, 0.24, D / 2); wh.rotation.x = Math.PI / 2; for (const a of [0, 1.05, 2.1]) { const r = bx(LID, 0.66, 0.05, 0.05, GOLD, 0, 0.24, D / 2); r.rotation.y = a; } }
    if (id === 'seance') { for (const y of [0.05, H - 0.05]) bx(B, W + 0.03, 0.03, 0.02, GOLD, 0, y, D / 2 + 0.05); for (const x of [-W / 2, W / 2]) bx(B, 0.03, H, 0.02, GOLD, x, H / 2, D / 2 + 0.05); bx(B, 0.3, 0.42, 0.03, GOLD, 0, 0.56, D / 2 + 0.05); const kh = add(B, new THREE.CircleGeometry(0.05, 12), INK, 0, 0.63, D / 2 + 0.07); kh.castShadow = false; bx(B, 0.045, 0.14, 0.004, INK, 0, 0.53, D / 2 + 0.07); add(LID, new THREE.CylinderGeometry(0.05, 0.17, 0.24, 14), GOLD, 0, 0.26, D / 2); add(LID, new THREE.SphereGeometry(0.045, 8, 6), GOLD, 0, 0.42, D / 2);
      for (let i = 0; i < 9; i++) { const c = bx(LID, 0.014, 0.004, 0.5 + (i % 3) * 0.2, mat(0xe8dcc0, { emissive: 0x6a6050 }), -0.7 + i * 0.17 + (i % 2) * 0.03, -0.004, D / 2 + ((i * 7) % 5) * 0.05); c.rotation.y = -0.12 + (i % 4) * 0.08; } }   // scratched from the inside
    if (id === 'home') { const TAPE = mat(0xe8d8b0, { emissive: 0x4a4028 }); bx(LID, 0.34, 0.01, D + 0.14, TAPE, 0, 0.125, D / 2); bx(LID, 0.34, 0.14, 0.01, TAPE, 0, 0.05, D + 0.065); bx(B, 0.34, 0.3, 0.01, TAPE, 0, H - 0.16, D / 2 + 0.05); add(B, new THREE.TorusGeometry(0.1, 0.025, 8, 20), INK, 0.68, 0.55, D / 2 + 0.05); add(B, new THREE.SphereGeometry(0.075, 12, 8), INK, 0.68, 0.55, D / 2 + 0.03); M.eye = add(B, new THREE.SphereGeometry(0.02, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.71, 0.58, D / 2 + 0.11); const s = E.sigil(0.5, -0.5, 1.02, D / 2 + 0.056, '#2a160c'); s.renderOrder = 2; B.add(s); }
    return Object.assign(M, { B, LID, W, H, D });
}
export default {
  ...dalang, constHand: true, id: 'lid', voiceDir: 'lobby', intro: false, lid: true, music: 'shop', title: '', tag: '', first: 'lift', total: 99999, voices: { keeper: 'The Shopkeeper' }, lines: LINES, lang: 'en-GB', handStyle: {}, grab: undefined, story: '', quietStory: true,
  goal: { lift: 'Lift the lid.' }, nudge: { lift: ['', 'Close your hand on the front edge of the lid and raise it.', 'Hold the button on the front edge of the lid and move up.'] },
  demo: { lift: t => { const c = t < 0.3 ? 0 : 1, k = Math.max(0, Math.min(1, (t - 0.38) / 0.42)); return { p: [0.25, 1.62 + k * 1.15, 1.25 - k * 0.25], g: c }; } },
  cam: { pos: [0, 3.0, 5.6], look: [0, 1.25, 0], par: 0.25, zoom: 0 }, flatHand: false, mapHand(T) { T.z = 1.25; T.y = Math.max(T.y, 1.1); },
  build(E) {
    const { THREE, V3, clamp, input, A, HP } = E, scene = E.scene, mat = E.mat, box = E.box, id = E.nextBox || 'dalang', T = E.boxLook(id);
    const TOP = mat(0x5a3018, { emissive: 0x2a140a });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), TOP); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.5; floor.receiveShadow = true; scene.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), mat(0x24121a, { emissive: 0x0a0408 })); back.position.set(0, 4, -4); scene.add(back);
    const M = makeBox(E, id, scene), { B, LID, H, D } = M; B.position.set(0, 0.5, 0);
    if (id === 'sub') { const pud = new THREE.Mesh(new THREE.CircleGeometry(1.9, 30), mat(0x120a14, { emissive: 0x0a060c })); pud.rotation.x = -Math.PI / 2; pud.scale.set(1, 0.6, 1); pud.position.set(0.3, 0.506, 0.5); scene.add(pud); }
    scene.add(new THREE.HemisphereLight(0xffb070, 0x2a140c, 1.7)); const lamp = new THREE.PointLight(0xffc070, 64, 16, 1.4); lamp.position.set(-1.6, 4.6, 2.6); lamp.castShadow = true; scene.add(lamp);
    const glow = new THREE.PointLight(0xffe8c0, 0, 9, 1.2); glow.position.set(0, 1.3, 0.1); scene.add(glow); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 0.85, 3.6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); shaft.scale.z = 0.72; shaft.position.set(0, 3.3, 0); scene.add(shaft);
    let ang = 0, grip = false, y0 = 0, a0 = 0, going = false, t = 0, creak = 0; const wasOpen = !!E.solved(id); E.tint(T, 0.2);
    ['lidopen', 'creak', 'descend'].forEach(n => A.sample(n, null, 0)); E.after(0.7, () => E.say(LINE[id]));
    const go = () => { if (going) return; going = true; E.setStage('fall'); A.sample('lidopen', A.sfx.whoosh, 0.9); E.after(0.35, () => A.sample('descend', A.sfx.rumble, 0.9)); const c = E.cam.position;
      E.travel({ dur: 3.4, path: [[[c.x, c.y, c.z], [0, 1.25, 0]], [[0, 4.6, 2.6], [0, 0.9, 0]], [[0, 3.6, 0.4], [0, 0, 0]], [[0, 1.3, 0.12], [0, -2, 0]]], at: 0.98, step: k => { E.tint(T, 0.2 + 0.8 * Math.min(1, k * 1.3)); if (k > 0.72) { E.fadeRate = 9; E.fade = Math.max(0, 1 - (k - 0.72) / 0.2); } }, done: () => E.into() }); };
    return {
      update(dt, tt, live) { t += dt;
        if (live && !going) { const ey = 0.5 + H + 0.06 + Math.sin(ang) * D, over = Math.abs(HP.x) < 1.35 && Math.abs(HP.y - Math.min(ey, 2.6)) < 0.62;
          if (input.grasp && (grip || over)) { if (!grip) { grip = true; y0 = HP.y; a0 = ang; A.sample('creak', A.sfx.tap, 0.7); } const want = clamp(a0 + (HP.y - y0) * 1.35, 0, 2); ang += (want - ang) * Math.min(1, dt * 9); if (ang > 0.12) E.progress(); if ((creak -= dt) < 0 && Math.abs(want - ang) > 0.08) { creak = 1.1; A.sample('creak', null, 0.35, 0.9 + Math.random() * 0.2); } }
          else { grip = false; ang = Math.max(0, ang - dt * 0.8); }
          if (ang > 0.95 || t > 16) go(); }                                    // past the balance point the lid goes over by itself; and if you never lift it, it opens anyway
        if (going) ang += (2.05 - ang) * Math.min(1, dt * 4);
        LID.rotation.x = -ang; const o = clamp(ang / 1.1, 0, 1), fl = 0.9 + 0.1 * Math.sin(tt * 7.3) * Math.sin(tt * 3.1); glow.intensity = o * 34 * fl; shaft.material.opacity = o * 0.4 * fl; shaft.visible = o > 0.02; if (!going) E.tint(T, 0.2 + o * 0.35);
        if (id === 'seance' && !going) LID.position.x = Math.sin(tt * 47) * 0.006 * (Math.sin(tt * 1.1) > 0.75 ? 1 : 0); if (M.glass) M.glass.material.color.setScalar(0.5 + 0.2 * Math.sin(tt * 1.7)); if (M.eye) M.eye.visible = tt % 1.2 < 0.7; },
      skip() { go(); },
    };
  },
};
