// The shop, before the shelf. The shopkeeper will not let you near his boxes until he has seen your hands and shaken one.
// This is the lesson: every way of using your hand is taught by doing it to him. Look: the same lamplit dither as the shop's own box.
import dalang from './dalang.js';
const LINES = {
  'LB-01': { v: 'keeper', text: 'Ah. A visitor, at this hour. Show me your hands. Both of them.' },
  'LB-02': { v: 'keeper', text: 'Good hands. Steady. Now close them, like you are holding something precious.' },
  'LB-05': { v: 'keeper', text: 'Now shut your eyes. Keep them shut until you hear the bell.' },
  'LB-06': { v: 'keeper', text: 'Good. Some of them only move when you are not looking. Some of them only come when you are.' },
  'LB-04': { v: 'keeper', text: 'Then we have an agreement. What you open, you keep.' },
};
const GOAL = {
  show: 'He is waiting to see your hand.', reach: 'He holds out his own. It is further in than it looks.',
  grip: 'Take it, the way you would shake anyone\u2019s hand.', shake: 'Shake on it.', both: 'Both of them, he said.',
  eyes: 'Shut your eyes. Your real ones.', look: '',
};
const NUDGE = {
  show: ['', 'Hold your open hand up where the camera can see it.', 'Move the pointer. That is your hand.'],
  reach: ['', 'Move over his hand and reach toward the screen until your hand is as small as his is far.', 'Move over his hand and press \u2191 to reach in.'],
  grip: ['', 'Turn your hand on its side, thumb up, and close it around his.', 'Hold the button down.'],
  shake: ['', 'Keep your hand closed and move it up and down.', 'Keep the button down and move up and down.'],
  eyes: ['', 'Close your eyes for a few seconds, facing the screen.', 'Hold E to shut your eyes.'],
  both: ['', 'Bring your other hand into view as well.', 'Hold Space to leave a second hand where yours is.'],
};
export default {
  ...dalang, constHand: false, id: 'shop', voiceDir: 'lobby', intro: true, music: 'shop', title: 'The Shop', tag: '', first: 'show', total: 99999,
  voices: { keeper: 'The Shopkeeper' }, lines: LINES, nudge: NUDGE, goal: GOAL, lang: 'en-GB', handStyle: {},
  demo: {
    show: t => ({ p: [Math.sin(t * 6.28) * 0.35, 2.1, 0.9], g: 0 }),
    reach: t => ({ p: [0.05, 2.05, 1.3 - Math.min(1, t * 1.6) * 0.75], g: 0 }),
    shake: t => ({ p: [1.5, 2.1 + Math.sin(t * 6.28 * 3) * 0.22, 0.8], g: 1 }),
    both: t => ({ p: [-0.75 + t * 0.15, 2.0, 0.9], p2: [0.75 - t * 0.15, 2.0, 0.9], g: 0 }),
    eyes: t => ({ eyes: t < 0.25 ? 1 : t < 0.4 ? 1 - (t - 0.25) / 0.15 : t < 0.82 ? 0 : (t - 0.82) / 0.18 }),
  },
  story: 'A shop that is only open at night. Somebody is standing behind the counter. He has been waiting.',
  cam: { pos: [0, 2.1, 7.4], look: [0, 1.75, 0], par: 0.3, zoom: 0.5 }, flatHand: false, grab: undefined,
  // the counter is solid: a hand that drops below its top comes forward, in front of it, and never passes through
  mapHand(T) { const t = Math.min(1, Math.max(0, (1.9 - T.y) / 0.4)); T.z = Math.max(T.z, t * t * (3 - 2 * t) * 1.15); },
  build(E) {
    const { THREE, V3, clamp, input, A, HP } = E, scene = E.scene, mat = E.mat, box = E.box;
    const glows = [];
    const WOOD = mat(0xa86a34, { emissive: 0x6a3a18 }), DARK = mat(0x1a0c12, { emissive: 0x08030a }), BOXM = mat(0xe2a03f, { emissive: 0xa06a20 }), TOP = mat(0x5a3018, { emissive: 0x3a1c0c });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), mat(0xc87a3a, { emissive: 0x8a4a1c })); wall.position.set(0, 3, -2.2); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), DARK); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    box(7.5, 1.05, 1.1, WOOD, 0, 0.52, -0.2); box(7.7, 0.1, 1.3, TOP, 0, 1.08, -0.2);                       // the counter
    box(7.5, 0.1, 0.5, DARK, 0, 3.25, -2.0); { let sv = {}; try { sv = JSON.parse(localStorage.getItem('tangan3') || '{}').solved || {}; } catch {}
      ['dalang', 'sub', 'seance', ...(sv.home ? ['home'] : [])].forEach((id, i) => { const x = -1.3 + i * 1.3, open = !!sv[id]; box(0.5, 0.42, 0.4, BOXM, x, 3.52, -2.0);
        const lid = box(0.54, 0.07, 0.44, open ? BOXM : TOP, x, 3.77, -2.0); if (open) { lid.position.set(x, 3.95, -2.2); lid.rotation.x = -1.1;   // an opened box stands open, and what was in it still gives off light
          const glow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); glow.position.set(x, 4.2, -2.0); glow.rotation.x = Math.PI; scene.add(glow); glows.push(glow); const pl = new THREE.PointLight(0xffd890, 6, 3, 1.5); pl.position.set(x, 4.0, -1.7); scene.add(pl); } }); }   // the shelf, and six boxes
    E.sigil(0.36, 0, 0.55, 0.37, '#e2a03f');
    // the keeper: a tall dark shape with two points of light, and one hand held out over the counter
    const INKK = new THREE.MeshBasicMaterial({ color: 0x0b0406 }), keeper = new THREE.Group(); scene.add(keeper); const had = scene.children.length;
    // He is mostly the dark behind his own glasses: sloped shoulders in an old coat, a long face, and a blangkon, tied at the back the way the old dalangs tie it.
    const COAT = mat(0x2a1614, { emissive: 0x060204 }), SKINK = mat(0x7a4a2c, { emissive: 0x120804 }), CLOTH = mat(0x4a2a1c, { emissive: 0x0c0604 }), kp = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; scene.add(o); return o; }, ball = new THREE.SphereGeometry(1, 26, 20);
    kp(new THREE.LatheGeometry([[0.02, 1.5], [0.2, 1.46], [0.34, 1.36], [0.62, 1.2], [0.74, 1.0], [0.76, 0.6], [0.72, 0], [0.8, -1.4]].reverse().map(q => new THREE.Vector2(q[0], q[1])), 30), COAT, 0.2, 2.0, -1.3, 1, 1, 0.55);
    for (const x of [-1, 1]) { const l = kp(new THREE.CapsuleGeometry(0.17, 1.3, 6, 12), COAT, 0.2 + x * 0.72, 2.3, -1.28); l.rotation.z = x * 0.09; const lap = kp(new THREE.BoxGeometry(0.1, 0.9, 0.03), CLOTH, 0.2 + x * 0.13, 2.95, -0.9); lap.rotation.z = -x * 0.22; }
    kp(ball, SKINK, 0.2, 3.62, -1.2, 0.13, 0.26, 0.13); const head = kp(ball, SKINK, 0.2, 3.95, -1.14, 0.29, 0.4, 0.31); kp(ball, SKINK, 0.2, 3.72, -1.0, 0.17, 0.14, 0.14);
    for (const x of [-1, 1]) { kp(ball, SKINK, 0.2 + x * 0.29, 3.92, -1.16, 0.035, 0.09, 0.055); kp(ball, SKINK, 0.2 + x * 0.14, 3.86, -0.94, 0.08, 0.05, 0.06); }
    { const n = kp(ball, SKINK, 0.2, 3.86, -0.8, 0.04, 0.09, 0.055); n.rotation.x = -0.25; const br = kp(new THREE.CapsuleGeometry(0.02, 0.13, 3, 6), INKK, 0.2, 3.755, -0.845); br.rotation.z = Math.PI / 2; }   // nose, and a thin moustache
    kp(new THREE.SphereGeometry(1, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), CLOTH, 0.2, 4.06, -1.17, 0.335, 0.3, 0.36); { const band = kp(new THREE.TorusGeometry(0.325, 0.035, 8, 30), CLOTH, 0.2, 4.07, -1.17); band.rotation.x = Math.PI / 2 - 0.12; kp(ball, CLOTH, 0.2, 4.03, -1.53, 0.12, 0.1, 0.09); for (let k = 0; k < 5; k++) { const f = kp(new THREE.TorusGeometry(0.33 - k * 0.012, 0.008, 5, 26, Math.PI), INKK, 0.2, 4.08 + k * 0.045, -1.17 - k * 0.01); f.rotation.x = -Math.PI / 2 + 0.12; f.rotation.z = Math.PI; } }
    const EYE = new THREE.MeshBasicMaterial({ color: 0xffd080 }); for (const x of [-0.115, 0.115]) { kp(new THREE.SphereGeometry(0.022, 8, 6), EYE, 0.2 + x, 3.945, -0.82); kp(new THREE.TorusGeometry(0.088, 0.011, 6, 22), EYE, 0.2 + x, 3.94, -0.79); const arm2 = kp(new THREE.BoxGeometry(0.008, 0.01, 0.3), EYE, 0.2 + x * 1.95, 3.95, -0.93); arm2.rotation.y = x > 0 ? 0.25 : -0.25; } kp(new THREE.BoxGeometry(0.06, 0.012, 0.012), EYE, 0.2, 3.955, -0.79);
    { const col = kp(new THREE.ConeGeometry(0.17, 0.26, 3), mat(0xd8b890, { emissive: 0x6a4a28 }), 0.2, 3.4, -0.96); col.rotation.x = Math.PI; const under = new THREE.PointLight(0xffb060, 0, 3.2, 1.3); under.position.set(0.2, 2.9, 0.2); scene.add(under); keeper.userData.under = under; }
    scene.children.slice(had).forEach(o => keeper.add(o));
    scene.add(new THREE.HemisphereLight(0xffb070, 0x3a1c10, 1.6));
    const lamp = new THREE.PointLight(0xffc070, 70, 14, 1.3); lamp.position.set(-0.6, 3.6, 1.6); lamp.castShadow = true; scene.add(lamp);
    // His right hand, offered the way a hand is offered: on its side, thumb up, fingers toward you, on the end of an arm.
    // His right hand, offered the way a hand is offered: on its side, thumb up, on the end of an arm.
    // The clasp is built around one line (F, the way your fingers point: in and up from the bottom right, where your arm is) and one face (D, the back of your hand, turned up toward you so you can see it).
    const his = E.spareHand(0x7a3c16, 0x1c0a04), KH = 1.2, KP = 1.12, UH = 0.4 * KH, UP_ = 0.4 * KP;
    const F = V3(-0.25, 0.6, -0.76).normalize(), D = V3(0.6, 0.5, 0.6); D.addScaledVector(F, -D.dot(F)).normalize(); const X = F.clone().cross(D);
    const MINE = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, F, D));
    his.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, F.clone().negate(), D.clone().negate()));
    const M = V3(0.05, 2.0, 0.6);                                                                        // where the two palms meet
    const OUT = M.clone().addScaledVector(F, -0.45 * UH).addScaledVector(D, -0.07), REST = V3(-0.2, 2.5, -0.9), SHOULDER = V3(-0.5, 3.05, -1.1);
    const CLASP = M.clone().addScaledVector(F, 0.45 * UP_).addScaledVector(D, 0.07).sub(OUT), G = OUT.clone().add(CLASP);
    const SLEEVE = mat(0x4a2418, { emissive: 0x2a120c }), arm = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 1, 10), SLEEVE); arm.castShadow = true; scene.add(arm);
    const mine = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.115, 1.7, 10), mat(0x30180e, { emissive: 0x160a06 })); mine.castShadow = true; mine.visible = false; mine.quaternion.setFromUnitVectors(V3(0, 1, 0), F); scene.add(mine);   // your own sleeve, seen only while he has hold of you
    const pin = { pos: V3(), quat: MINE, k: KP, curl: 0.62 }, upY = V3(0, 1, 0), wrist = V3(), av = V3();
    his.g.position.copy(REST); his.g.scale.setScalar(0.001);
    const sizes = []; let shutT = 0, eyeT = 0, vals = [], openV = 0, moved = false; let tipT = 0, seen = 0, near = 0, turns = 0, dir = 0, peakY = 0, bothT = 0, out = 0, ended = false, pump = 0;
    A.sample('handshake', null, 0);
    E.after(1.2, () => E.say('LB-01'));
    const stage = s => { E.setStage(s); A.sample('chime', A.sfx.tap, 0.5); };
    const over = () => Math.hypot(HP.x - G.x, HP.y - G.y) < 0.6 && HP.z < 0.8;
    // where he is: behind the counter, until you have shut your eyes
    let lookT = 0, lit = false; const finish = () => { if (ended) return; ended = true; E.setStage('done'); A.sample('chime', A.sfx.solve, 0.8); E.say('LB-04'); E.after(4.6, () => E.done()); };
    A.sample('step', null, 0);
    return {
      update(dt, tt, live) {
        if (moved) { keeper.position.set(-0.2, -1.62, 5.15); keeper.rotation.z = 0.05 + Math.sin(tt * 0.8) * 0.01; EYE.color.setHex(0xfff0c8); keeper.userData.under.intensity = 11; }
        const st = E.stage, held = st === 'shake';
        glows.forEach((g, i) => { g.material.opacity = 0.35 + 0.15 * Math.sin(tt * 1.7 + i); });
        out += (((['show', 'done', 'eyes', 'look'].includes(st)) ? 0 : 1) - out) * Math.min(1, dt * 2.5);
        his.pose(held ? 0.62 : 0, dt, KH);
        const e = out * out * (3 - 2 * out), base = REST.clone().lerp(OUT, e);
        pump += ((held ? clamp(HP.y - G.y, -0.45, 0.45) * 0.8 : 0) - pump) * Math.min(1, dt * 16); base.y += pump;
        his.g.position.lerp(base, Math.min(1, dt * 10)); his.g.scale.setScalar(Math.max(0.001, e));
        wrist.copy(his.g.position).addScaledVector(F, 0.8 * UH * e); av.copy(wrist).sub(SHOULDER); const al = av.length();
        arm.visible = e > 0.04; arm.position.copy(SHOULDER).addScaledVector(av, 0.5); arm.scale.set(1, al, 1); arm.quaternion.setFromUnitVectors(upY, av.divideScalar(al || 1));
        // once you have hold of him your hand is drawn clasped in his, and goes where the shake goes
        E.pin = held ? pin : null; mine.visible = held; if (held) { pin.pos.copy(his.g.position).add(CLASP); mine.position.copy(pin.pos).addScaledVector(F, -UP_ * 1.12 - 0.85); }
        if (!live) return;
        if (st === 'show') {   // while he looks at your hand the game measures it: how big it is at rest, and whether there is light enough to see it by
          const ok = input.present && !input.grasp; seen = ok ? seen + dt : 0; if (ok && seen > 0.5) sizes.push(input.rsize);
          const big = input.rsize > 0.34, small = input.rsize < 0.085, dim = input.mode === 'hand' && input.luma < 42;
          if (ok && (tipT -= dt) < 0) { tipT = 1; E.goal(dim ? 'It is dark where you are. Turn on a light, or he will lose sight of your hands.' : big ? 'Sit back a little. Your hand fills his whole view.' : small ? 'Come a little closer. He can barely see your hand.' : GOAL.show); }
          if (seen > 1.8 && (!(big || small) || seen > 6)) { sizes.sort((a, b) => a - b); if (input.mode === 'hand' && sizes.length) E.calibrate(sizes[sizes.length >> 1]); stage('reach'); } }
        if (st === 'reach') { near = over() ? near + dt : 0; if (Math.hypot(HP.x - G.x, HP.y - G.y) < 0.9) E.progress(); if (near > 0.5) { stage('grip'); E.say('LB-02'); } }
        if (st === 'grip') { if (input.grasp && over()) { A.sample('handshake', A.sfx.thud, 0.8); turns = 0; dir = 0; peakY = HP.y; stage('shake'); } }
        if (st === 'shake') {
          if (!input.grasp) return stage('grip');
          const d = HP.y - peakY; if (dir >= 0 && d < -0.14) { dir = -1; peakY = HP.y; turns++; E.progress(); } else if (dir <= 0 && d > 0.14) { dir = 1; peakY = HP.y; turns++; E.progress(); } else if ((dir > 0 && d > 0) || (dir < 0 && d < 0)) peakY = HP.y;
          if (turns >= 5) stage('both');
        }
        if (st === 'both') { bothT = E.other.on ? bothT + dt : 0; if (bothT > 0.7) { bothT = 0; if (E.eyes.ok || input.mode === 'mouse') { stage('eyes'); E.say('LB-05'); eyeT = 0; openV = E.face.score; } else finish(); } }
        // he teaches you to shut your eyes, learns what your shut eyes look like, and while they are shut he comes round the counter
        if (st === 'eyes') { eyeT += dt; if (E.face.shut || E.face.score > openV + 0.18) { shutT += dt; vals.push(E.face.score); E.progress(); if (shutT > 0.7 && !moved) { moved = true; A.sample('step', A.sfx.thud, 0.5); E.after(0.7, () => A.sample('step', A.sfx.thud, 0.75)); E.after(1.4, () => A.sample('step', A.sfx.thud, 1)); }
            if (shutT > 2.7) { vals.sort((a, b) => a - b); if (input.mode === 'hand') E.learnShut(vals[vals.length >> 1]); A.sample('shopbell', A.sfx.bell, 0.9); E.setStage('look'); lookT = 0; } } else if (!moved) shutT = Math.max(0, shutT - dt); if (eyeT > 22) finish(); }
        if (st === 'look') { lookT += E.eyes.shut ? 0 : dt; if (lookT > 0.15 && !lit) { lit = true; E.say('LB-06'); } if (lookT > 6.2) finish(); }
      },
      skip() { const o = ['show', 'reach', 'grip', 'shake', 'both', 'eyes', 'look'], i = o.indexOf(E.stage); if (i >= 0 && i < 5) E.setStage(o[i + 1]); else if (i >= 5 && !ended) { ended = true; E.setStage('done'); E.done(); } },
    };
  },
};
