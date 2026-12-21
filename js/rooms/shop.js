// The shop, before the shelf. The shopkeeper will not let you near his boxes until he has seen your hands and shaken one.
// This is the lesson: every way of using your hand is taught by doing it to him. Look: the same lamplit dither as the shop's own box.
import dalang from './dalang.js';
const LINES = {
  'LB-01': { v: 'keeper', text: 'Ah. A visitor, at this hour. Show me your hands. Both of them.' },
  'LB-02': { v: 'keeper', text: 'Good hands. Steady. Now close them, like you are holding something precious.' },
  'LB-04': { v: 'keeper', text: 'Then we have an agreement. What you open, you keep.' },
};
const GOAL = {
  show: 'He is waiting to see your hand.', reach: 'He holds out his own. It is further in than it looks.',
  grip: 'Take it, the way you would shake anyone\u2019s hand.', shake: 'Shake on it.', both: 'Both of them, he said.',
};
const NUDGE = {
  show: ['', 'Hold your open hand up where the camera can see it.', 'Move the pointer. That is your hand.'],
  reach: ['', 'Move over his hand and reach toward the screen until your hand is as small as his is far.', 'Move over his hand and press \u2191 to reach in.'],
  grip: ['', 'Turn your hand on its side, thumb up, and close it around his.', 'Hold the button down.'],
  shake: ['', 'Keep your hand closed and move it up and down.', 'Keep the button down and move up and down.'],
  both: ['', 'Bring your other hand into view as well.', 'Hold Space to leave a second hand where yours is.'],
};
export default {
  ...dalang, constHand: false, id: 'shop', voiceDir: 'lobby', intro: true, music: 'shop', title: 'The Shop', tag: '', first: 'show', total: 99999,
  voices: { keeper: 'The Shopkeeper' }, lines: LINES, nudge: NUDGE, goal: GOAL, lang: 'en-GB', handStyle: {},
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
      ['dalang', 'sub', 'seance', 'vault', 'halcyon', 'sixth'].forEach((id, i) => { const x = -2.6 + i * 1.04, open = !!sv[id]; box(0.5, 0.42, 0.4, BOXM, x, 3.52, -2.0);
        const lid = box(0.54, 0.07, 0.44, open ? BOXM : TOP, x, 3.77, -2.0); if (open) { lid.position.set(x, 3.95, -2.2); lid.rotation.x = -1.1;   // an opened box stands open, and what was in it still gives off light
          const glow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); glow.position.set(x, 4.2, -2.0); glow.rotation.x = Math.PI; scene.add(glow); glows.push(glow); const pl = new THREE.PointLight(0xffd890, 6, 3, 1.5); pl.position.set(x, 4.0, -1.7); scene.add(pl); } }); }   // the shelf, and six boxes
    E.sigil(0.36, 0, 0.55, 0.37, '#e2a03f');
    // the keeper: a tall dark shape with two points of light, and one hand held out over the counter
    box(1.5, 2.6, 0.5, DARK, 0.2, 2.3, -1.3); const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), DARK); head.position.set(0.2, 3.85, -1.3); scene.add(head);
    const EYE = new THREE.MeshBasicMaterial({ color: 0xffd080 }); for (const x of [-0.14, 0.14]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), EYE); e.position.set(0.2 + x, 3.9, -0.9); scene.add(e); }
    for (const x of [-0.14, 0.14]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 6, 18), EYE); r.position.set(0.2 + x, 3.9, -0.88); scene.add(r); } { const br = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.012), EYE); br.position.set(0.2, 3.92, -0.88); scene.add(br); const col = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.2, 3), mat(0xd8b890, { emissive: 0x6a4a28 })); col.position.set(0.2, 3.42, -1.02); col.rotation.x = Math.PI; scene.add(col); }   // glasses and a collar: enough of a face for the lamp to find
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
    const sizes = []; let tipT = 0, seen = 0, near = 0, turns = 0, dir = 0, peakY = 0, bothT = 0, out = 0, ended = false, pump = 0;
    A.sample('handshake', null, 0);
    E.after(1.2, () => E.say('LB-01'));
    const stage = s => { E.setStage(s); A.sample('chime', A.sfx.tap, 0.5); };
    const over = () => Math.hypot(HP.x - G.x, HP.y - G.y) < 0.6 && HP.z < 0.8;
    return {
      update(dt, tt, live) {
        const st = E.stage, held = st === 'shake';
        glows.forEach((g, i) => { g.material.opacity = 0.35 + 0.15 * Math.sin(tt * 1.7 + i); });
        out += (((st === 'show' || st === 'done') ? 0 : 1) - out) * Math.min(1, dt * 2.5);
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
        if (st === 'both') { bothT = E.other.on ? bothT + dt : 0; if (bothT > 0.7 && !ended) { ended = true; E.setStage('done'); A.sample('seal', A.sfx.solve, 0.8); E.say('LB-04'); E.after(4.6, () => E.done()); } }
      },
      skip() { const o = ['show', 'reach', 'grip', 'shake', 'both'], i = o.indexOf(E.stage); if (i >= 0 && i < 4) E.setStage(o[i + 1]); else if (i === 4 && !ended) { ended = true; E.setStage('done'); E.done(); } },
    };
  },
};
