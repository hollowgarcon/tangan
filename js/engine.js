// TANGAN engine — one renderer, one hand, and a per-room "look".
// Every room is real 3D drawn small, then redrawn by a single post pass in that room's own technique:
//   look 0  ordered dither on a 5-colour ramp      (Omah Dalang: lamp-lit batik)
//   look 1  phosphor line-screen + scanlines       (Depth 300: a sonar tube)
//   look 2  scratchboard cross-hatching            (Ashgrove: an engraving that moves)
//   look 3  flat colour + ink outline, no shading  (kept in the engine, unused)
//   look 4  hidden-line wireframe with bloom       (kept in the engine, unused)
//   look 6  clean white room, black tools, red threat  (kept in the engine, unused)
//   look 5  text mode: the scene redrawn in type    (kept in the engine, unused)
//   look 7  an infrared camera in a dark room       (the fourth box: your own room)
import * as THREE from '../vendor/three.module.js';
import { input, initMouse, initHands, inputFrame, endFrame } from './input.js';
import { face, learnShut } from './face.js';
import * as A from './audio.js';

export const $ = id => document.getElementById(id);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
const post = new THREE.ShaderMaterial({
  uniforms: { t: { value: null }, res: { value: new THREE.Vector2(1, 1) }, pal: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector3()) }, acc: { value: new THREE.Vector3(1, 0, 0) },
    fade: { value: 0 }, lift: { value: 0 }, cut: { value: 0 }, mode: { value: 0 }, time: { value: 0 }, tD: { value: null }, nf: { value: new THREE.Vector2(0.1, 80) }, tG: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D t, tD, tG; uniform vec2 res, nf; uniform vec3 pal[5]; uniform vec3 acc; uniform float fade, lift, time, cut; uniform int mode; varying vec2 vUv;
    float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
    float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); }
    vec3 P(float i){ return i < .5 ? pal[0] : i < 1.5 ? pal[1] : i < 2.5 ? pal[2] : i < 3.5 ? pal[3] : pal[4]; }
    float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }
    vec3 flat3(vec2 uv){ vec3 s = pow(clamp(texture2D(t, uv).rgb, 0., 1.), vec3(1. / 2.2)); float v = max(max(s.r, s.g), s.b); if (v < cut) return vec3(.03, .025, .04);   /* a room can ask for its shadows to be solid black (the vault) */ float qv = v < .12 ? .1 : v < .34 ? .34 : v < .62 ? .64 : 1.; return s / max(v, .001) * qv; }
    void main(){
      vec2 px = floor(vUv * res);
      vec3 c = texture2D(t, (px + .5) / res).rgb;
      float l = sqrt(clamp(dot(c, vec3(.3, .59, .11)), 0., 1.));
      float red = step(.12, c.r - max(c.g, c.b) * 1.7);           // pure-red things are the room's one accent
      vec2 q = vUv - .5; l *= 1. - dot(q, q) * .65;
      l = clamp(l * fade + lift, 0., .999);
      vec3 col;
      if (mode == 0) { float p = l * 4., i = floor(p); if (p - i > b4(px) + .03) i += 1.; col = P(i); }
      else if (mode == 1) {
        float row = mod(px.y, 3.), p = l * 4., i = floor(p);
        if (p - i > (row < 1. ? .2 : row < 2. ? .5 : .8)) i += 1.;
        col = red > .5 ? acc * (.35 + l) : P(i);
        col *= row < 1. ? .62 : 1.;                               // scanlines
        col += pal[2] * .05 * step(.985, fract(px.y / res.y * 1.7 - time * .11));   // a slow rolling band
      } else if (mode == 3) {
        // every surface is one flat tone; a pen line falls wherever depth or colour breaks
        vec2 e = 1.3 / res; vec3 m = flat3(vUv);
        float d0 = lin(vUv), dd = abs(lin(vUv + vec2(e.x, 0.)) - d0) + abs(lin(vUv - vec2(e.x, 0.)) - d0) + abs(lin(vUv + vec2(0., e.y)) - d0) + abs(lin(vUv - vec2(0., e.y)) - d0);
        float dc = length(flat3(vUv + vec2(e.x, 0.)) - m) + length(flat3(vUv + vec2(0., e.y)) - m);
        float ink = max(step(.045, dd / d0), step(.42, dc));
        col = mix(m, pal[0], ink) * clamp(fade + lift, 0., 1.6);
      } else if (mode == 5) {
        // one character per cell, chosen by how bright the scene is there; two inks only
        vec2 cell = vec2(10., 18.), pf = vUv * res, id = floor(pf / cell), cu = (id + .5) * cell / res, o = cell / res * .27;
        vec3 a = (texture2D(t, cu).rgb * 2. + texture2D(t, cu + o).rgb + texture2D(t, cu - o).rgb + texture2D(t, cu + vec2(o.x, -o.y)).rgb + texture2D(t, cu + vec2(-o.x, o.y)).rgb) / 6.;
        float la = sqrt(clamp(dot(a, vec3(.3, .59, .11)), 0., 1.)); vec2 qq = cu - .5; la = clamp(la * (1. - dot(qq, qq) * .5) * fade + lift, 0., .999);
        // outline: where depth breaks between this cell and its neighbours, the cell is drawn bright, so shapes have edges
        vec2 cs = cell / res; float d0 = lin(cu), dd = max(lin(cu + vec2(cs.x, 0.)) + lin(cu - vec2(cs.x, 0.)) - 2. * d0, lin(cu + vec2(0., cs.y)) + lin(cu - vec2(0., cs.y)) - 2. * d0);   // second difference, near side only: a slanted floor is not an edge, and outlines sit on the object, not around it
        float edge = step(.045, dd / d0); la = max(la, edge * .5 * clamp(fade, 0., 1.));
        float hot = step(.1, a.r - max(a.g, a.b) * 1.5), gi = floor(la * 11.99);
        float m = texture2D(tG, vec2((gi + fract(pf.x / cell.x)) / 12., fract(pf.y / cell.y))).r;
        vec3 inkc = hot > .5 ? acc : mix(pal[3], pal[4], la);
        col = mix(pal[0] + pal[1] * la * .55, inkc, m);
        col *= .9 + .1 * sin(pf.y * 1.5708);
      } else if (mode == 6) {
        // clean room: the picture as lit, smooth, nothing dithered or hatched; a soft pencil line where surfaces meet
        vec3 s6 = pow(clamp(texture2D(t, vUv).rgb, 0., 1.), vec3(1. / 2.2)); vec2 e6 = 1.2 / res; float z0 = lin(vUv);
        float k6 = max(lin(vUv + vec2(e6.x, 0.)) + lin(vUv - vec2(e6.x, 0.)) - 2. * z0, lin(vUv + vec2(0., e6.y)) + lin(vUv - vec2(0., e6.y)) - 2. * z0) / z0;
        s6 *= 1. - .3 * smoothstep(.008, .04, k6);
        col = mix(pal[4], s6, clamp(fade, 0., 1.)) + lift;                 // losing the light here means whiting out, not blacking out
      } else if (mode == 7) {
        // what a cheap camera sees with the lights off: no colour, a hot middle that falls away to nothing, noise that crawls, every other line a little late
        float ln = mod(px.y, 2.), tw = floor(time * 24.); vec2 o7 = vec2((ln < 1. ? .6 : -.6) / res.x, 0.);
        float g7 = dot(texture2D(t, vUv + o7).rgb, vec3(.33)); vec3 hz = vec3(0.); for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; hz += texture2D(t, vUv + vec2(cos(a), sin(a)) * 5. / res).rgb; }
        g7 = pow(clamp(g7 * .86 + max(0., dot(hz, vec3(.055)) - .45) * .7, 0., 1.), .4545);
        float n7 = fract(sin(dot(px + vec2(tw * 7.13, tw * 3.77), vec2(12.9898, 78.233))) * 43758.5453), n8 = fract(sin(dot(floor(px / 3.) + tw, vec2(39.3, 11.1))) * 24634.63);
        float v7 = 1. - smoothstep(.25, .78, length(q * vec2(1., .86))); g7 = g7 * (.35 + .75 * v7) * fade + lift; g7 += (n7 - .5) * (.2 - .1 * g7) + (n8 - .5) * .05; g7 *= ln < 1. ? .9 : 1.;
        g7 += .06 * step(.994, fract(px.y / res.y * .8 + time * .13)); col = mix(pal[0], pal[4], clamp(g7, 0., 1.)); if (red > .5) col = mix(col, acc, .7 * l);
      } else if (mode == 4) {
        // lines of light: the raw image plus its own blur
        vec3 g = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 o = vec2(cos(a), sin(a)) / res; g += texture2D(t, vUv + o * 2.5).rgb + texture2D(t, vUv + o * 6.).rgb * .7 + texture2D(t, vUv + o * 12.).rgb * .4; }
        col = pow(clamp(c * 1.5 + g * .17, 0., 1.), vec3(1. / 2.2)) * (1. - dot(q, q) * .5) * fade + pal[0];
        col *= .93 + .07 * sin(px.y * 3.14159);
      } else {
        float a = mod(px.x + px.y, 4.), b = mod(px.x - px.y, 4.), d = mod(px.x + px.y + 2., 4.), e = mod(px.y, 2.);
        float ink = 0.;
        if (l > .14 && a < 1.) ink = 1.; if (l > .34 && b < 1.) ink = 1.; if (l > .54 && d < 1.) ink = 1.; if (l > .7 && e < 1.) ink = 1.; if (l > .86) ink = 1.;
        col = mix(pal[0], red > .5 ? acc : pal[4], ink);
        if (red > .5 && l > .3) col = acc;
      }
      gl_FragColor = vec4(pow(col, vec3(2.2)), 1.);
      #include <colorspace_fragment>
    }`,
});
const postScene = new THREE.Scene(); postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
let rt = null, room = null, R = null;
{ // glyph ramp for text mode, darkest to brightest
  const G = ' .:-=+*x%#&@', cv = document.createElement('canvas'); cv.width = 20 * G.length; cv.height = 36; const c = cv.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = '#fff'; c.font = 'bold 30px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
  [...G].forEach((ch, i) => c.fillText(ch, i * 20 + 10, 19));
  const tx = new THREE.CanvasTexture(cv); tx.minFilter = tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = false; post.uniforms.tG.value = tx; }
function resize() {
  const base = room?.px || 2, w = innerWidth, h = innerHeight, px = base + (h > 1000 && base > 1 ? 1 : 0);
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  rt?.dispose();
  rt = new THREE.WebGLRenderTarget(Math.ceil(w / px), Math.ceil(h / px), { type: THREE.HalfFloatType, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter });
  rt.depthTexture = new THREE.DepthTexture(rt.width, rt.height); post.uniforms.tD.value = rt.depthTexture;
  post.uniforms.t.value = rt.texture; post.uniforms.res.value.set(rt.width, rt.height);
  cam.aspect = w / h; cam.fov = w / h < 1.5 ? 44 : 36; cam.updateProjectionMatrix();
}
addEventListener('resize', resize);

/* ---------- your hand ---------- */
const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17], [0, 9], [0, 13], [1, 5]];
const OPEN = [[0, -1], [-0.34, -0.78], [-0.6, -0.52], [-0.78, -0.3], [-0.92, -0.1], [-0.28, 0], [-0.33, 0.4], [-0.35, 0.65], [-0.36, 0.86], [0, 0.04], [0, 0.48], [0, 0.76], [0, 0.98], [0.25, -0.02], [0.29, 0.4], [0.31, 0.64], [0.32, 0.83], [0.47, -0.14], [0.54, 0.16], [0.58, 0.36], [0.6, 0.52]];
const handMat = new THREE.MeshLambertMaterial({ color: 0xffe2a8, emissive: 0xb07a30, transparent: true, opacity: 0.86 });
handMat.side = THREE.DoubleSide; const HM = handMat;
// a hand is 21 joints, the bones between them, and a solid back, so it reads as the back of a hand reaching into the room
function makeHand(handMat = HM) {
  const g = new THREE.Group();
  const joints = OPEN.map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(i === 0 ? 0.07 : i % 4 === 1 ? 0.058 : 0.045, 8, 6), handMat); m.castShadow = true; g.add(m); return m; });
  const bones = BONES.map(([a, b]) => { const palm = a === 0 || (a % 4 === 1 && b % 4 === 1) || (b === 5 && a === 1); const m = new THREE.Mesh(new THREE.CylinderGeometry(palm ? 0.06 : 0.044, palm ? 0.06 : 0.044, 1, 6), handMat); m.castShadow = true; g.add(m); return m; });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(18), 3)); geo.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5]);
  const back = new THREE.Mesh(geo, handMat); back.castShadow = true; back.frustumCulled = false; g.add(back);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.22, 10), handMat); cuff.castShadow = true; cuff.visible = false; g.add(cuff);
  // fingernails: the plainest sign that you are looking at the back of a hand
  const nailMat = new THREE.MeshLambertMaterial({ color: handMat.color.clone().lerp(new THREE.Color(0xffffff), 0.45), emissive: handMat.emissive.clone().lerp(new THREE.Color(0xffffff), 0.3) });
  const nails = [4, 8, 12, 16, 20].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), nailMat); m.matrixAutoUpdate = false; g.add(m); return m; });
  return { g, joints, bones, back, cuff, nails, lean: 0.38, pts: OPEN.map(() => new THREE.Vector3()), curl: [0, 0, 0, 0, 0] };
}
const H1 = makeHand(), H2 = makeHand(), hand = H1.g, BACK = [0, 1, 5, 9, 13, 17];
const vA = new THREE.Vector3(), vF = new THREE.Vector3(), vD = new THREE.Vector3(), vT = new THREE.Vector3(), vN = new THREE.Vector3(), vX = new THREE.Vector3(), m4 = new THREE.Matrix4(), vS = new THREE.Vector3();
// Put a hand's 21 points around C. `shape` is the tracked hand in three dimensions (see input.js); without one the hand is drawn from a pose.
// Either way it is a real solid seen from where you sit: palm to the camera shows you its back, and a fist hides its fingers behind it.
function poseHand(H, C, shape, grasp, n, dt, flat, k, rot) {
  const P = H.pts, u = 0.4 * k;
  if (shape) for (let i = 0; i < 21; i++) P[i].set(shape.p[i][0], shape.p[i][1], shape.p[i][2]);
  else {
    const gr = +grasp || 0, want = Array.isArray(grasp) ? grasp : gr ? [gr * 0.6, gr, gr, gr, gr] : n ? [n < 5, n < 1, n < 2, n < 3, n < 4].map(Number) : [0, 0, 0, 0, 0];
    for (let f = 0; f < 5; f++) H.curl[f] += (want[f] - H.curl[f]) * Math.min(1, dt * 14);
    for (let i = 0; i < 21; i++) {
      let [x, y] = OPEN[i], z = 0;
      if (i > 0) { const f = Math.floor((i - 1) / 4), q = (i - 1) % 4, b = OPEN[1 + f * 4], c = H.curl[f];
        if (q > 0) { const fx = f === 0 ? -0.2 + q * 0.05 : b[0], fy = f === 0 ? -0.2 : b[1] - 0.06 * q * (q - 1); x += (fx + (x - b[0]) * 0.25 - x) * c; y += (fy + (q === 1 ? (y - b[1]) * 0.3 : 0) - y) * c; z = -c * (f === 0 ? 0.1 * q : [0, 0.3, 0.36 + 0.3 * (1 - c), 0.2 + 0.6 * (1 - c)][q]) /* a finger only ever bends toward the palm */; } }
      P[i].set(x, y, z);
    }
  }
  // On a table (the séance) the hand always rests palm down, whichever way your real hand is tilted: only its turn in the picture and the bend of its fingers are kept.
  if (flat && shape && !rot) {
    vF.copy(P[0]).negate().normalize(); vD.copy(P[5]).sub(P[0]).cross(tmp.copy(P[17]).sub(P[0])).normalize().multiplyScalar(shape.sigma); vX.copy(vF).cross(vD);
    if (Math.hypot(vF.x, vF.y) > 0.35) { const a = Math.atan2(vF.x, vF.y); let d = H.yaw == null ? 0 : a - H.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); H.yaw = H.yaw == null ? a : H.yaw + d * Math.min(1, dt * 10); }
    const yw = H.yaw || 0, c = Math.cos(yw), sn = Math.sin(yw);
    for (let i = 0; i < 21; i++) { const p = P[i], lx = p.dot(vX), ly = p.dot(vF), lz = p.dot(vD); p.set(lx * c + ly * sn, ly * c - lx * sn, lz * 0.7 + (ly + 1) * 0.3); }   // wrist on the table, fingertips a little raised so the hand reads from where you sit
  }
  const lean = H.lean, cl = Math.cos(lean), sl = Math.sin(lean);
  for (let i = 0; i < 21; i++) { const p = P[i];
    if (rot) p.applyQuaternion(rot); else if (flat) p.set(p.x, Math.max(p.z, -0.1), -p.y); else p.set(p.x, p.y * cl + p.z * sl, p.z * cl - p.y * sl);   // unless told otherwise, fingertips lean away from you, into the screen
    p.multiplyScalar(u).add(C); }
  const st = H.style || hstyle, th = st.th * k;
  const cu = shape ? shape.curls : H.curl;   // knuckles stand out as the fingers close, the way they do on a real fist
  H.joints.forEach((m, i) => { m.position.copy(P[i]); m.scale.setScalar(th * (i > 4 && i % 4 === 1 ? 1 + 0.4 * (cu?.[(i - 1) >> 2] || 0) : 1)); });
  BONES.forEach(([a, b], i) => { const m = H.bones[i]; tmp.copy(P[b]).sub(P[a]); const len = tmp.length() || 1e-3; m.position.copy(P[a]).addScaledVector(tmp, 0.5); m.scale.set(th, len, th); m.quaternion.setFromUnitVectors(UP, tmp.divideScalar(len)); });
  if (H.cuff.visible) { tmp.copy(P[9]).sub(P[0]).normalize(); H.cuff.position.copy(P[0]).addScaledVector(tmp, -0.17 * k); H.cuff.scale.setScalar(k); H.cuff.quaternion.setFromUnitVectors(UP, tmp); }
  // which way the back of the hand faces
  vD.copy(P[5]).sub(P[0]).cross(tmp.copy(P[17]).sub(P[0])).normalize().multiplyScalar(shape ? shape.sigma : -1);
  const pa = H.back.geometry.attributes.position, lift = 0.05 * th; BACK.forEach((j, i) => pa.setXYZ(i, P[j].x + vD.x * lift, P[j].y + vD.y * lift, P[j].z + vD.z * lift)); pa.needsUpdate = true; H.back.geometry.computeVertexNormals();
  vA.copy(P[17]).sub(P[5]).normalize(); vF.copy(P[9]).sub(P[0]).normalize();
  const sF = Math.sign(tmp.copy(vF).cross(vA).dot(vD)) || 1, sT = Math.sign(tmp.copy(vF).cross(vA).dot(vD)) || 1, on = st.back !== false;
  H.nails.forEach((m, f) => { m.visible = on; if (!on) return; const tip = P[4 + f * 4];
    vT.copy(tip).sub(P[3 + f * 4]).normalize();
    if (f === 0) vN.copy(vT).cross(vF).multiplyScalar(sT); else vN.copy(vT).cross(vA).multiplyScalar(sF);
    if (vN.lengthSq() < 1e-4) vN.copy(vD); vN.normalize(); vX.copy(vT).cross(vN).normalize();
    m4.makeBasis(vX, vT, vN); m4.scale(vS.set(0.036 * th, 0.05 * th, 0.014 * th)); m4.setPosition(tmp.copy(tip).addScaledVector(vT, -0.028 * k).addScaledVector(vN, 0.038 * th)); m.matrix.copy(m4); });
}
// every box dresses your hand differently: th = thickness, back = solid back of the hand, op = opacity, cuff = a glove's cuff
let hstyle = { th: 1, back: true, op: 0.9, cuff: false };
function applyStyle(st = {}) { hstyle = { th: 1, back: true, op: 0.9, cuff: false, ...st }; if (hstyle.col != null) { HM.color.setHex(hstyle.col); HM.emissive.setHex(hstyle.em || 0); } HM.opacity = hstyle.op; HM.transparent = hstyle.op < 1; for (const H of [H1, H2]) { H.back.visible = hstyle.back; H.cuff.visible = hstyle.cuff; } }
// reaching toward the screen sends the hand INTO the room: further from the glass, so smaller. Pulling back brings it up to the glass.
const depthZ = d => 0.15 + (1 - clamp((d - 0.7) / 0.8, 0, 1)) * 1.25;
const sizeAt = z => (room?.constHand ? 1 : 0.78 + 0.5 * clamp((z - 0.15) / 1.25, 0, 1)) * (room?.handS || 1);
const HP = V3(0, 1.6, 0.8), HT = V3(), HV = V3(), UP = V3(0, 1, 0), tmp = V3(), tmp2 = V3();
let pending = null, paused = false, peeks = 0, labels = [];
const QS = new URLSearchParams(location.search), TEST = QS.has('test');   // add ?test to the address to allow the sixth-box shortcut
const MOUSE_OK = TEST || QS.has('mouse');                            // the game needs a camera; ?mouse is a developer switch for testing without one
const ready = () => input.mode === 'hand' || MOUSE_OK;
const clearLabels = () => { labels = []; $('labels').innerHTML = ''; };
// leaving a box: the X in the corner or Esc. A live room pauses and asks first; a finished one just leaves.
function askLeave() {
  if (!R) return;
  if (paused) return resume();
  if (E.stage === 'won' || E.stage === 'lost') return hub();
  paused = true; A.duck(true); A.stopVoice(); $('subs').classList.remove('on'); $('story').classList.remove('on');
  showCard(`<h1 class="small">Leave this box?</h1><p class="tag">It will be sealed again when you come back.</p><div class="row"><button data-act="resume">Keep playing</button><button data-act="hub" class="ghost">Back to the shelf</button></div>`);
}
function resume() { paused = false; A.duck(false); $('card').classList.add('off'); }
function updateHand(dt) {
  HT.set((input.px / innerWidth - 0.5) * 5.4, 3.35 - (input.py / innerHeight) * 3.1, depthZ(input.depth));
  room?.mapHand?.(HT);
  E.raw.lerp(HT, 1 - Math.pow(0.0005, dt)); if (E.snapTo) HT.copy(E.snapTo);   // when you take hold of something fixed (a pipe), your hand goes to it; E.raw is where your hand really is
  // while you are being carried from one room to the next your hand stays in front of your eyes, wherever they are looking
  carryW += ((trav?.carry ? trav.carry(trav.k) : 0) - carryW) * Math.min(1, dt * 7); if (carryW > 0.01) { const nx = input.px / innerWidth - 0.5, ny = 0.5 - input.py / innerHeight, dz = 2.6 - (depthZ(input.depth) - 0.8) * 0.8; tmp2.set(nx * dz * 1.05, ny * dz * 0.62, -dz).applyQuaternion(cam.quaternion).add(cam.position); HT.lerp(tmp2, Math.min(1, carryW * 1.4)); if (carryW > 0.6) HP.lerp(HT, Math.min(1, dt * 14)); carryQ.copy(cam.quaternion).multiply(tmpQ.setFromAxisAngle(vX.set(1, 0, 0), -0.38)); }
  const flat = !!room?.flatHand, prev = HP.clone(); HP.lerp(HT, 1 - Math.pow(0.0005, dt)); HV.copy(HP).sub(prev).divideScalar(Math.max(dt, 1e-3));
  hand.visible = input.present && !!R && !room?.noHand;
  // the instant a grab registers the hand tightens and flares, so you always know the game saw your fist
  if (input.grasp && !wasGrasp) pulse = 1; wasGrasp = input.grasp; pulse = Math.max(0, pulse - dt * 5); HM.emissiveIntensity = 1 + pulse * 0.9;
  // a hand the camera has lost leaves a mark where it went, so you know which way to bring it back
  lostT = input.present || E.eyes.hidden || !R || paused ? 0 : lostT + dt; const lm = $('lost'); if (lm) { const on = lostT > 0.35 && input.mode === 'hand' && E.stage !== 'stairs'; lm.classList.toggle('on', on); if (on) { lm.style.left = Math.min(innerWidth - 46, Math.max(46, input.px)) + 'px'; lm.style.top = Math.min(innerHeight - 46, Math.max(46, input.py)) + 'px'; } }
  const pin = E.pin;   // a room may take your hand and hold it in a pose of its own (a handshake)
  if (pin) poseHand(H1, pin.pos, null, pin.curl || 1, 0, dt, false, pin.k || 1, pin.quat); else if (carryW > 0.35) poseHand(H1, HP, input.shapes[0], input.grasp, input.fingers, dt, false, 0.62, carryQ); else poseHand(H1, HP, input.shapes[0], input.grasp, input.fingers, dt, flat, flat ? (room.handK || 1) : sizeAt(HP.z) * (1 - pulse * 0.07));
  // the other hand: tracked for real on camera; with a mouse, Space leaves one where yours is
  const o = input.other, O = E.other;
  if (o && R) {
    tmp2.set((o.px / innerWidth - 0.5) * 5.4, 3.35 - (o.py / innerHeight) * 3.1, depthZ(o.depth ?? input.depth)); room?.mapHand?.(tmp2);
    if (!O.on) { O.on = true; O.pos.copy(tmp2); E.scene.add(H2.g); if (o.pinned) A.sfx.tap?.(); }
    O.pos.lerp(tmp2, 1 - Math.pow(0.0005, dt)); H2.g.visible = !room?.noHand;
    tmp2.set((input.gmid[0] / innerWidth - 0.5) * 5.4, 3.35 - (input.gmid[1] / innerHeight) * 3.1, depthZ((input.depth + (o.depth ?? input.depth)) / 2)); room?.mapHand?.(tmp2); E.gpos.lerp(tmp2, 1 - Math.pow(0.0005, dt));
    poseHand(H2, O.pos, input.shapes[1], !!o.grasp, 0, dt, flat, flat ? (room.handK || 1) : sizeAt(O.pos.z));
  } else if (O.on) { O.on = false; H2.g.removeFromParent(); }
}

/* ---------- the hand that shows you ---------- */
// Nothing is explained in words if it can be shown. The first time a box needs a new movement, a hand that is not yours makes it once or twice in the right place,
// and goes as soon as you start doing it yourself. It comes back if you have been stuck for a while. Each room says what the hand does: demo: { stage: t => ({ p: [x, y, z], g: how closed, n: fingers, ... }) }
const GM = new THREE.MeshLambertMaterial({ color: 0x000000, emissive: 0xffffff, side: THREE.DoubleSide }); GM.alphaHash = true; GM.opacity = 0;
const G1 = makeHand(GM), G2 = makeHand(GM), dem = { t: 0, a: 0, seen: 0, done: false, wait: 0 }; for (const G of [G1, G2]) { G.style = { th: 0.95, back: true }; G.nails.forEach(m => { m.material = GM; }); G.g.traverse(m => { m.castShadow = false; }); }
const EYES = document.createElement('div'); EYES.id = 'eyes'; EYES.innerHTML = [0, 1].map(() => '<svg viewBox="0 0 120 70"><path class="lid" d=""/><circle class="iris" cx="60" cy="35" r="13"/><path class="lash" d=""/></svg>').join(''); document.body.appendChild(EYES);
function drawEyes(open, a) { EYES.style.opacity = a; if (a < 0.01) return; const h = 30 * open, lid = `M4 38 Q60 ${38 - h * 1.5} 116 38 Q60 ${38 + h * 1.1} 4 38Z`; EYES.querySelectorAll('.lid').forEach(e => e.setAttribute('d', lid)); EYES.querySelectorAll('.iris').forEach(e => { e.setAttribute('r', 13 * Math.min(1, open * 1.3)); e.setAttribute('cy', 36); });
  EYES.querySelectorAll('.lash').forEach(e => e.setAttribute('d', open < 0.35 ? [22, 41, 60, 79, 98].map(x => `M${x} ${44 + 4 * Math.sin((x - 4) / 112 * Math.PI)} l${(x - 60) * 0.12} 11`).join('') : '')); }
function demo(dt) {
  const f = !paused && R && !trav && (R.demo?.[E.stage] || room.demo?.[E.stage]), on = f && !dem.done && dem.wait <= 0 && !E.eyes.hidden; dem.wait -= dt; if (f && dem.done && idle > 11) { dem.done = false; dem.t = 0; dem.wait = 0; }
  dem.a += ((on ? 1 : 0) - dem.a) * Math.min(1, dt * (on ? 3 : 7)); if (dem.a < 0.02 || !f) { G1.g.removeFromParent(); G2.g.removeFromParent(); drawEyes(1, 0); if (!f) dem.a = 0; return; }
  dem.t += dt; const per = f.dur || 3.4, t = (dem.t % per) / per, d = f(t, E) || {}, end = Math.min(1, Math.min(t, 1 - t) * 8);   // each showing fades in and out by itself
  GM.emissive.set(d.c || room.ghost || room.css?.cream || '#ffffff'); GM.opacity = (d.o ?? 0.62) * dem.a * end;
  const put = (G, p, g, n, rot) => { if (!p) return G.g.removeFromParent(); if (G.g.parent !== E.scene) E.scene.add(G.g); G.g.visible = true; poseHand(G, tmp2.set(...p), null, g || 0, n || 0, dt, !!room.flatHand && !d.up, d.k || (room.flatHand ? (room.handK || 1) : sizeAt(p[2])), rot); };
  put(G1, d.p, d.g, d.n, d.rot); put(G2, d.p2, d.g2 ?? d.g, d.n2, d.rot2); drawEyes(d.eyes ?? 1, d.eyes == null ? 0 : dem.a * end * 0.9);
}
/* ---------- your eyes ---------- */
// Hiding is not looking. Any honest way of not looking counts: your eyes shut, your hands over your eyes, your palm over the camera, your head turned away.
// If the camera cannot find your face, taking your hand out of sight counts too, so nobody is ever stuck.
let blinksSeen = 0, flickT = 5, flickOn = 0;
function eyes(dt) {
  const Y = E.eyes; Y.ok = face.state === 'ready' && face.seen > 0.45; Y.shut = face.shut; Y.hidden = input.covered || face.shut || face.over || (Y.ok ? face.away : !input.present); Y.t = Y.hidden ? Y.t + dt : 0; Y.open = Y.hidden ? 0 : Y.open + dt;
  Y.blink = face.blinks !== blinksSeen && !face.blocked; blinksSeen = face.blinks;
  // some things move only while you blink. If your blinks cannot be seen, the light in the room does the blinking instead
  if (E.blinky && !Y.ok && input.mode === 'hand' || E.blinky && input.mode !== 'hand' && !QS.has('noflick')) { flickT -= dt; if (flickT < 0) { flickT = 3.2 + Math.random() * 2.6; flickOn = 0.13; Y.blink = true; } } flickOn = Math.max(0, flickOn - dt);
}
/* ---------- your face at the worst moment ---------- */
// One small picture, taken from the camera a moment after something comes at you, kept in this tab and nowhere else. The most frightened one is the one you are shown.
const shots = {}; let shotAt = [];
function snap() { const v = $('cam'), b = face.box; if (!v || v.readyState < 2 || !v.videoWidth || E.eyes.hidden) return; const c = document.createElement('canvas'); c.width = 300; c.height = 360; const x = c.getContext('2d'), W = v.videoWidth, H = v.videoHeight, d = b ? b.d * H : H * 0.2;
  const h = Math.min(H, d * 3.6), w = h * 300 / 360, cx = b ? (1 - b.x) * W : W / 2, cy = b ? b.y * H + d * 0.35 : H / 2, sx = clamp(cx - w / 2, 0, W - w), sy = clamp(cy - h / 2, 0, H - h);
  try { x.translate(300, 0); x.scale(-1, 1); x.filter = 'grayscale(1) contrast(1.35) brightness(1.1)'; x.drawImage(v, sx, sy, w, h, 0, 0, 300, 360); } catch { return; }
  const s = { c, f: face.fright + (face.present ? 0.2 : 0), t: performance.now(), room: room?.id }, k = room?.id || 'x'; if (!shots[k] || s.f >= shots[k].f || s.t - shots[k].t > 4000 && s.f > shots[k].f * 0.6) shots[k] = s; }
export const bestShot = () => Object.values(shots).sort((a, b) => b.f - a.f)[0] || null;
/* ---------- going from one room to the next ---------- */
// Nothing in a box is a cut. The camera is carried along a path, through something that is really there (a cloth, a mirror, a hatch), and the next room is put up while that thing fills your view.
// If the passage has a push(), it goes at full speed only while you do that; otherwise it creeps, so it cannot get stuck.
let trav = null; const camBase = V3(), lookBase = V3();
function travelStep(dt) {
  const T = trav; if (!T) return false; const go = !T.push || T.push(); T.k = Math.min(1, T.k + dt / T.dur * (go ? 1 : 0.3)); T.go = go; if (go) E.progress();
  const e = T.k * T.k * (3 - 2 * T.k); T.cp.getPoint(e, camBase); T.cl.getPoint(e, lookBase); T.step?.(T.k, dt, go);
  if (!T.swapped && T.k >= T.at) { T.swapped = true; T.swap?.(); }
  if (T.dark) { const q = Math.min(1, Math.abs(T.k - T.at) / T.dark); post.uniforms.fade.value = q * q; E.fade = 1; }
  if (T.k >= 1) { trav = null; T.done?.(); } return true;
}
/* ---------- what a room gets to work with ---------- */
let resumeAt = null, hintsUsed = 0, idle = 0, hintTier = 0, held = null, timers = [], jolt = 0, flash = 0, lastStep = '';
let carryW = 0; const carryQ = new THREE.Quaternion(), tmpQ = new THREE.Quaternion();
let graspAge = 0, sticky = {}, pulse = 0, wasGrasp = false, lostT = 0;
const load = () => { try { return { solved: {}, ...JSON.parse(localStorage.getItem('tangan3') || '{}') }; } catch { return { solved: {} }; } };
const save = v => { try { localStorage.setItem('tangan3', JSON.stringify(v)); } catch {} };
export const E = {
  THREE, V3, clamp, input, A, HP, HV, cam, hand, face, learnShut, eyes: { ok: false, shut: false, hidden: false, blink: false, t: 0, open: 0 }, blinky: false, view: null, mercy: 1,
  travel(o) { trav = { k: 0, dur: 5, at: 0.5, dark: 0, ...o, cp: new THREE.CatmullRomCurve3(o.path.map(q => V3(...q[0]))), cl: new THREE.CatmullRomCurve3(o.path.map(q => V3(...q[1]))) }; return trav; }, get travelling() { return trav; },
  // Out of one room and into the next: along one path into something dark that fills the view, then along another out of it. swap() is called in between, when there is nothing to see.
  through(o) { E.E0 = E.stage; const F = v => { if (o.white) post.uniforms.lift.value = (1 - v) * 0.98; else post.uniforms.fade.value = v; }; E.fade = 1; E.fadeRate = 0;
    E.travel({ path: o.out, dur: o.dur || 4, at: 9, push: o.push && (() => o.push === true ? E.reaching() : o.push()), carry: k => o.quick ? 0 : clamp((k - 0.3) * 4, 0, 1), step: (k, dt, go) => { o.step?.(k, dt, go); const q = o.edge ?? 0.86; if (k > q) F(Math.max(0, 1 - (k - q) / (1 - q) * 1.25)); }, done: () => { o.swap(); F(0); E.travel({ path: o.in, dur: o.durIn || 3, at: 9, carry: k => o.quick ? 0 : clamp((0.8 - k) * 5, 0, 1), step: (k, dt) => { o.stepIn?.(k, dt); F(Math.min(1, k * 2.6)); }, done: () => { E.fade = 1; o.done?.(); } }); } }); },
  // the way your hand sits in the room (flat on a table, upright, close to the glass) can change from one part of a box to the next
  raw: new THREE.Vector3(), snapTo: null,
  // Pulling, hand over hand. A stroke starts when the hand closes and counts any movement down or toward you from there. It only ever adds up, it survives the camera losing
  // your grip for a moment, and pumping a closed hand works as well as letting go each time. step() returns how much of a stroke was pulled this frame.
  puller(len = 0.6) { const P = { on: false, t: 0, best: 0, openT: 0, lostT: 0, justGrip: false, y0: 0, z0: 0, x0: 0,
    step(dt) { P.justGrip = false; const r = E.raw, seen = input.present; if (!P.on) { if (input.grasp && seen) { P.on = true; P.t = P.best = P.openT = P.lostT = 0; P.justGrip = true; P.y0 = r.y; P.z0 = r.z; P.x0 = r.x; } return 0; }
      P.t += dt; P.openT = seen && !input.grasp ? P.openT + dt : 0; P.lostT = seen ? 0 : P.lostT + dt; if (P.openT > (input.open ? 0.08 : 0.35) || P.lostT > 0.5) { P.on = false; return 0; } if (!seen) return 0;
      if (P.t < 0.1) { P.y0 = r.y; P.z0 = r.z; P.x0 = r.x; return 0; }                              // closing the hand moves it a little by itself
      if (P.best < 0.08) { P.y0 = Math.max(P.y0, r.y); P.z0 = Math.min(P.z0, r.z); }                 // until the pull begins, the start follows your reach
      const d = Math.max(0, P.y0 - r.y) + Math.max(0, r.z - P.z0) * 1.5 + Math.abs(r.x - P.x0) * 0.35; if (d < P.best - 0.3) { P.best = 0; P.y0 = r.y; P.z0 = r.z; P.x0 = r.x; return 0; }   // the hand has gone back for another
      const was = Math.min(len, P.best); P.best = Math.max(P.best, d); return (Math.min(len, P.best) - was) / len; } }; return P; },
  hands(o) { Object.assign(room, { flatHand: false, mapHand: null, handS: 1 }, o); H1.yaw = H2.yaw = null; }, rest() { return camBase.toArray(); },
  // going through something: reaching toward it, or raising your hand to it, are both a way of saying forward
  reaching: () => input.present && (depthZ(input.depth) < 0.78 || input.py < innerHeight * 0.42),
  // the demonstration again, from the start (a stage may have more than one thing to show)
  show(after = 0.3) { Object.assign(dem, { t: 0, done: false, wait: after }); },
  // how to hide: two eyes that shut, or, when the camera cannot find your face, a palm that comes up over the lens
  shutDemo: t => E.eyes.ok || input.mode === 'mouse' ? { eyes: t < 0.2 ? 1 : t < 0.32 ? 1 - (t - 0.2) / 0.12 : t < 0.9 ? 0 : (t - 0.9) / 0.1 } : { p: [0, 1.9 + Math.min(1, t * 2) * 0.75, 1.4], k: 1 + Math.min(1, t * 2) * 2.4, up: true, g: 0 },
  handMat, other: { on: false, pos: new THREE.Vector3(), cap: new THREE.Vector3(), z: 0 }, scene: null, stage: 'hub', clock: 0, fade: 1, lift: 0,
  mat: (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra }),
  box(w, h, d, m, x, y, z, cast = true) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; E.scene.add(o); return o; },
  // turning things: circular drag (or wrist twist) around a centre gives radians, clockwise positive
  spin(key, C, R, R0 = 0.08) { const d = Math.hypot(HP.x - C.x, HP.y - C.y), S = E._sp || (E._sp = {}); if (!(input.grasp && d < R && d > R0)) { S[key] = null; return 0; } const a = Math.atan2(HP.y - C.y, HP.x - C.x); let dA = S[key] == null ? 0 : S[key] - a; dA = Math.atan2(Math.sin(dA), Math.cos(dA)); S[key] = a; return dA + input.twistDelta * 0.5; },
  // hidden-line wireframe: a black body that hides what is behind it, and its edges drawn in light
  wire(geo, color, x = 0, y = 0, z = 0, parent) { const g = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x000000, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); g.position.set(x, y, z);
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), new THREE.LineBasicMaterial({ color })); g.add(l); g.userData.line = l; (parent || E.scene).add(g); return g; },
  say(id) { const l = room.lines[id]; if (l) A.say(room.voiceDir || room.id, id, l, { label: room.voices[l.v], lang: room.lang || 'en-GB', silent: l.silent }); },
  progress() { idle = 0; if (dem.t > 0.9) dem.done = true; $('nudge').classList.remove('on'); },
  setStage(s) { E.stage = s; hintTier = 0; E.progress(); Object.assign(dem, { t: 0, done: false, wait: 1.1 }); if (room?.goal?.[s]) lastStep = s; const g = room?.goal?.[s]; if (g !== undefined || s === 'won' || s === 'lost') { $('goal').textContent = g || ''; $('goal').classList.toggle('on', !!g); } },
  // A target you are on stays yours until you clearly leave it: in at r, out at 1.5 r. Tracking wobble at the edge of a target no longer drops it.
  stick(x, y, r, P = HP, useZ = false) { const k = (P === HP ? 'a' : 'b') + x.toFixed(2) + ',' + y.toFixed(2), d = Math.hypot(P.x - x, (useZ ? P.z : P.y) - y), on = d < (sticky[k] ? r * 1.5 : r); sticky[k] = on; return on; },
  calibrate(size) { input.calibSize = size / 0.95; try { localStorage.setItem('tangan_cal', String(input.calibSize)); } catch {} },
  // A thing that was a person. A real sculpted head, not a picture: sunken sockets with a pinprick of light in each, a nose gone to two holes, a jaw that can drop much further than a jaw should,
  // teeth, wet hair, a neck, shoulders, and two long arms. Every box that needs something to come at you builds one of these and lights it from below.
  creature(o = {}) {
    const g = new THREE.Group(), SK = new THREE.MeshLambertMaterial({ color: o.skin ?? 0xd8ccb0 }), BK = new THREE.MeshBasicMaterial({ color: 0x000000 }), RD = new THREE.MeshBasicMaterial({ color: o.blood ?? 0xb00000 }), HR = new THREE.MeshLambertMaterial({ color: o.hairCol ?? 0x14100e }), TH = new THREE.MeshLambertMaterial({ color: 0xe8e0c8 });
    const head = new THREE.Group(); g.add(head);
    const geo = new THREE.SphereGeometry(0.5, 36, 28), P = geo.attributes.position, dent = (x, y, z, cx, cy, cz, r, d) => { const q = ((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) / (r * r); return d * Math.exp(-q); };
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const front = Math.max(0, z);
      x *= y < 0 ? 1 + y * 0.75 : 1 + y * 0.08; y *= 1.28; if (y < -0.2) z -= (y + 0.2) * -0.25 * front;                 // a long skull, narrowing hard to the chin
      let push = 0; for (const sx of [-1, 1]) { push += dent(x, y, z, sx * 0.17, 0.1, 0.45, 0.115, 0.16); push += dent(x, y, z, sx * 0.25, -0.2, 0.36, 0.13, 0.09); push += dent(x, y, z, sx * 0.42, 0.18, 0.1, 0.14, 0.05); }   // sockets, hollow cheeks, temples
      push += dent(x, y, z, 0, -0.07, 0.5, 0.05, 0.05); push -= dent(x, y, z, 0, 0.24, 0.47, 0.2, 0.035); for (const sx of [-1, 1]) push -= dent(x, y, z, sx * 0.26, -0.03, 0.4, 0.09, 0.04);   // nose cavity; brow ridge and cheekbones stand out
      if (y < -0.2 && z > 0.05 && Math.abs(x) < 0.2) push += 0.5 * Math.min(1, (-0.2 - y) * 6);                              // the mouth is a hole straight through the lower face
      const l = Math.hypot(x, y, z) || 1; P.setXYZ(i, x - x / l * push, y - y / l * push, z - z / l * push); }
    geo.computeVertexNormals(); const skull = new THREE.Mesh(geo, SK); head.add(skull);
    const eyes = [-1, 1].map(sx => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), BK); e.position.set(sx * 0.17, 0.12, 0.34); e.scale.set(1, 1.15, 0.7); const pin = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); pin.position.set(sx * 0.17, 0.12, 0.41); head.add(e, pin); return pin; });
    for (const sx of [-1, 1]) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), BK); n.position.set(sx * 0.035, -0.09, 0.44); n.scale.set(1, 1.6, 0.6); head.add(n); }
    const maw = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), BK); maw.position.set(0, -0.42, 0.2); maw.scale.set(0.85, 1, 0.8); head.add(maw);
    const tooth = (par, x, y, z, up, k = 1) => { const t = new THREE.Mesh(new THREE.ConeGeometry(0.022 * k, 0.09 * k, 5), TH); t.position.set(x, y, z); if (!up) t.rotation.x = Math.PI; par.add(t); };
    for (let i = -4; i <= 4; i++) tooth(head, i * 0.04, -0.3 - Math.abs(i) * 0.006, 0.38 - Math.abs(i) * 0.02, false, 1 + (i * i % 3) * 0.25);
    const jaw = new THREE.Group(); jaw.position.set(0, -0.3, 0.02); head.add(jaw);
    { const jg = new THREE.SphereGeometry(0.27, 18, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), j = new THREE.Mesh(jg, SK); j.scale.set(0.82, 1.1, 1.25); j.position.set(0, 0, 0.1); jaw.add(j); const in2 = new THREE.Mesh(new THREE.CircleGeometry(0.2, 14), BK); in2.rotation.x = -Math.PI / 2; in2.position.set(0, -0.14, 0.12); in2.scale.set(0.9, 1.25, 1); jaw.add(in2);
      for (let i = -3; i <= 3; i++) tooth(jaw, i * 0.045, -0.12, 0.34 - Math.abs(i) * 0.03, true, 1 + (i * i % 2) * 0.3); }
    const drips = []; for (const [x, y, z, len] of [[-0.19, 0.02, 0.42, 0.5], [-0.14, 0.02, 0.44, 0.24], [0.16, 0.02, 0.43, 0.62], [0.21, 0.02, 0.41, 0.3], [-0.05, -0.5, 0.36, 0.5], [0.07, -0.5, 0.36, 0.34]]) { if (o.blood === null) break; const d = new THREE.Mesh(new THREE.BoxGeometry(0.02, len, 0.012), RD); d.position.set(x, y - len / 2, z); (y < -0.3 ? jaw : head).add(d); drips.push(d); }
    const hair = []; if (o.hair !== false) for (let i = 0; i < (o.long ? 0 : 34); i++) { const an = -0.35 + (i / 33) * (Math.PI + 0.7), len = 0.9 + (i * 37 % 10) * 0.08, h = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.006, len, 4), HR), r = 0.47 + (i % 3) * 0.03; h.position.set(Math.cos(an) * r * 0.95, 0.3 - len / 2, Math.sin(an) * -r * 0.5 + (i % 4 === 0 ? 0.42 : 0.0)); h.userData = { x: h.position.x, ph: i * 1.7 }; head.add(h); hair.push(h); }
    // hair to the waist: a solid fall of it down the back, and loose lengths in front that cover most of the face
    if (o.long) { const fall = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.72, 2.7, 26, 6, true, Math.PI * 0.42, Math.PI * 1.16), new THREE.MeshLambertMaterial({ color: o.hairCol ?? 0x14100e, side: THREE.DoubleSide })); fall.position.set(0, -0.95, -0.06); { const P2 = fall.geometry.attributes.position; for (let i = 0; i < P2.count; i++) { const a = Math.atan2(P2.getX(i), P2.getZ(i)), f = 1 + 0.045 * Math.sin(a * 23) + 0.03 * Math.sin(a * 41 + P2.getY(i) * 3); P2.setX(i, P2.getX(i) * f); P2.setZ(i, P2.getZ(i) * f * 0.8); } fall.geometry.computeVertexNormals(); } head.add(fall);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.53, 30, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), HR); cap.scale.set(1, 1.28, 1.02); cap.position.set(0, 0.035, -0.03); head.add(cap);
      for (let i = 0; i < 46; i++) { const u = i / 45 * 2 - 1, ab = Math.abs(u), len = 1.9 + ((i * 29) % 17) * 0.05, bare = u > 0.02 && u < 0.4; if (bare && i % 4) continue; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.007, len, 4), HR); h.position.set(u * 0.5, 0.36 - ab * 0.14 - len / 2, 0.47 - ab * ab * 0.42 + (i % 3) * 0.012); h.userData = { x: h.position.x, ph: i * 1.3 }; head.add(h); hair.push(h); } }
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.6, 10), SK); neck.position.y = -0.85; const body = new THREE.Mesh(o.long ? new THREE.CylinderGeometry(0.16, 1.15, 5.2, 34, 12, true) : new THREE.ConeGeometry(0.75, 2.4, 12, 1, true), new THREE.MeshLambertMaterial({ color: o.dress ?? 0x8a8070, side: THREE.DoubleSide })); body.position.y = o.long ? -3.55 : -2.25; if (o.long) { const P3 = body.geometry.attributes.position; for (let i = 0; i < P3.count; i++) { const a = Math.atan2(P3.getX(i), P3.getZ(i)), dn = clamp((2.6 - P3.getY(i)) / 5.2, 0, 1), sh = Math.max(0, 1 - Math.abs(dn - 0.07) * 9) * 0.34, f = 1 + (0.09 * Math.sin(a * 9) + 0.05 * Math.sin(a * 17 + 1)) * dn; P3.setX(i, P3.getX(i) * f + Math.sin(a) * sh); P3.setZ(i, P3.getZ(i) * f * 0.8); } body.geometry.computeVertexNormals(); }   /* a long gown in folds, with shoulders under it */ g.add(neck, body);
    const arms = [-1, 1].map(sx => { const a = new THREE.Group(); a.position.set(sx * 0.42, -1.15, 0); const up = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 1.0, 6), SK); up.position.y = -0.5; const fore = new THREE.Group(); fore.position.y = -1.0; const f = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 1.0, 6), SK); f.position.y = -0.5; fore.add(f);
      for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.34, 4), SK); c.position.set((k - 2) * 0.035, -1.15, 0); c.rotation.z = (k - 2) * 0.16; c.rotation.x = Math.PI; fore.add(c); } a.add(up, fore); g.add(a); return { a, fore, sx }; });
    const glow = new THREE.PointLight(o.light ?? 0xffd8a0, 0, 4, 1.4); glow.position.set(0, -0.9, 1.1); g.add(glow);
    if (o.long) for (const { a, fore } of arms) { const sl = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.15, 12, 1, true), new THREE.MeshLambertMaterial({ color: o.dress ?? 0x8a8070, side: THREE.DoubleSide })); sl.position.y = -0.5; a.add(sl); const s2 = sl.clone(); s2.scale.set(0.9, 0.62, 0.9); s2.position.y = -0.3; fore.add(s2); }
    let open = 0, reach = 0;
    return { g, head, jaw, glow, eyes,
      // open: how far the jaw has dropped (0 to 1). reach: how far the arms have come up toward you (0 to 1).
      pose(wantOpen, wantReach, dt, tt) { open += (wantOpen - open) * Math.min(1, dt * 14); reach += (wantReach - reach) * Math.min(1, dt * 6); jaw.rotation.x = open * 1.15; jaw.position.y = -0.3 - open * 0.1;
        head.rotation.z = Math.sin(tt * 1.3) * 0.06 + open * 0.18 * Math.sin(tt * 31); head.rotation.x = -0.1 + open * 0.12; eyes.forEach(e => e.scale.setScalar(1 + open * 0.5));
        hair.forEach(h => { h.position.x = h.userData.x + Math.sin(tt * 1.7 + h.userData.ph) * 0.012; h.rotation.z = Math.sin(tt * 1.3 + h.userData.ph) * 0.05; });
        arms.forEach(({ a, fore, sx }) => { a.rotation.x = -reach * 1.75; a.rotation.z = sx * (0.12 + reach * 0.25); fore.rotation.x = -reach * 0.5 + Math.sin(tt * 9 + sx) * 0.04 * reach; }); } };
  },
  // What lives at three hundred metres. Nothing about it is a person: a long blind head that is mostly mouth, needle teeth that do not fit inside it, clusters of dead white eyes,
  // a lure on a stalk that is the only light it gives off, and arms that are not arms. Same handles as creature(): pose(open, reach, dt, tt).
  seaThing(o = {}) {
    const g = new THREE.Group(), SK = new THREE.MeshLambertMaterial({ color: o.skin ?? 0x6a9a88 }), BK = new THREE.MeshBasicMaterial({ color: 0x000000 }), TH = new THREE.MeshLambertMaterial({ color: 0xe8fff0 }), EY = new THREE.MeshBasicMaterial({ color: 0xd6ffe6 }), LU = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const head = new THREE.Group(); g.add(head);
    const shape = (geo, top) => { const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const f = Math.max(0, z); x *= 1 + f * 0.9; z *= 1.9; y *= top ? 0.55 + f * 0.5 : 0.4 + f * 0.7; y += Math.sin(z * 9 + x * 5) * 0.018 + Math.sin(x * 17) * 0.012; P.setXYZ(i, x, y, z); } geo.computeVertexNormals(); return geo; };   // a wedge that widens toward the mouth, ridged like something grown, not built
    const upper = new THREE.Mesh(shape(new THREE.SphereGeometry(0.42, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2), true), SK); head.add(upper);
    const jaw = new THREE.Group(); jaw.position.set(0, -0.02, -0.55); head.add(jaw); const lower = new THREE.Mesh(shape(new THREE.SphereGeometry(0.42, 30, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), false), SK); lower.position.z = 0.55; jaw.add(lower);
    const gullet = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), BK); gullet.scale.set(1.5, 0.5, 1.6); gullet.position.set(0, -0.02, 0.2); head.add(gullet);
    const fang = (par, an, up, k) => { const r = 0.74, t = new THREE.Mesh(new THREE.ConeGeometry(0.016 + k * 0.006, 0.2 + k * 0.22, 5), TH); t.position.set(Math.sin(an) * r, up ? -0.02 : 0.02, Math.cos(an) * r * 1.05 - (par === jaw ? -0.55 : 0)); t.rotation.x = up ? Math.PI : 0; t.rotation.z = Math.sin(an * 7) * 0.25; t.position.y += (up ? -1 : 1) * (0.1 + k * 0.11); par.add(t); };
    for (let i = 0; i < 19; i++) { const an = -1.15 + i / 18 * 2.3; fang(head, an, true, (i * 7 % 5) / 4); fang(jaw, an + 0.06, false, (i * 5 % 4) / 3); }
    for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.02 + (k % 3) * 0.012, 6, 5), EY); e.position.set(sx * (0.3 + k * 0.06), 0.2 - k * 0.012 + (k % 2) * 0.05, 0.2 - k * 0.14); head.add(e); }   // too many eyes, and none of them looking
    const stalk = []; let par = head, prev = null; for (let k = 0; k < 6; k++) { const sgm = new THREE.Group(); sgm.position.set(0, k ? 0.22 : 0.24, k ? 0 : 0.1); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.22, 4), SK); c.position.y = 0.11; sgm.add(c); par.add(sgm); par = sgm; stalk.push(sgm); }
    const lure = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), LU); lure.position.y = 0.25; par.add(lure); const lureL = new THREE.PointLight(o.light ?? 0x9affd0, 0, 5, 1.5); lure.add(lureL);
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.62, 3.2, 12), SK); body.rotation.x = -Math.PI / 2; body.position.set(0, -0.05, -2.2); body.scale.set(1.2, 1, 0.8); g.add(body);
    const tent = []; for (let i = 0; i < 6; i++) { const root = new THREE.Group(), sx = i < 3 ? -1 : 1, row = i % 3; root.position.set(sx * (0.5 + row * 0.08), -0.25 - row * 0.1, -0.6 - row * 0.35); g.add(root); let p2 = root; const segs = []; for (let k = 0; k < 7; k++) { const sgm = new THREE.Group(); sgm.position.z = k ? 0.32 : 0; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.03 - k * 0.0035, 0.036 - k * 0.0035, 0.32, 5), SK); c.rotation.x = Math.PI / 2; c.position.z = 0.16; sgm.add(c); p2.add(sgm); p2 = sgm; segs.push(sgm); } tent.push({ root, segs, sx, row, ph: i * 1.9 }); }
    let open = 0, reach = 0;
    return { g, head, jaw, glow: lureL, lure,
      pose(wantOpen, wantReach, dt, tt) { open += (wantOpen - open) * Math.min(1, dt * 12); reach += (wantReach - reach) * Math.min(1, dt * 5);
        jaw.rotation.x = 0.12 + open * 1.0; upper.rotation.x = -open * 0.35; head.rotation.z = Math.sin(tt * 0.9) * 0.08 + open * 0.1 * Math.sin(tt * 37); head.rotation.y = Math.sin(tt * 0.6) * 0.12 * (1 - open);
        stalk.forEach((sgm, k) => { sgm.rotation.x = 0.42 + Math.sin(tt * 1.4 + k * 0.7) * 0.1; sgm.rotation.z = Math.sin(tt * 1.1 + k) * 0.08; }); lure.scale.setScalar(1 + 0.25 * Math.sin(tt * 5.3));
        tent.forEach(t => { t.root.rotation.y = t.sx * (0.9 - reach * 0.75); t.root.rotation.x = -0.1 - t.row * 0.12 + reach * 0.2; t.segs.forEach((sgm, k) => { sgm.rotation.y = Math.sin(tt * 1.7 + t.ph + k * 0.8) * (0.22 - reach * 0.1) - t.sx * reach * 0.1; sgm.rotation.x = Math.cos(tt * 1.3 + t.ph + k * 0.6) * 0.16; }); }); } };
  },
  goal(text) { $('goal').textContent = text; $('goal').classList.add('on'); },
  tell(tier = 1) { hintTier = tier; nudge(tier); idle = 0; },
  after(sec, fn) { const r = room; timers.push(setTimeout(() => { if (room === r && R) fn(); }, sec * 1000)); },
  get held() { return held; },
  // grab the nearest thing, carry it with a little weight, drop it. Rooms decide what a drop means.
  carry(items, dt, { yOff = 0.12, minY = 0, minZ = 0.1, reach = 0.6, grabY = 0.25 } = {}) {
    const near = items.map(p => ({ p, d: Math.hypot(p.position.x - HP.x, p.position.y + grabY - HP.y) })).sort((a, b) => a.d - b.d)[0];
    const hot = near && near.d < reach ? near.p : null;
    graspAge = input.grasp ? graspAge + dt : 0;   // a grab counts for half a second after the hand closes, so closing a moment early or a little to one side still picks the thing up
    if (input.grasp && graspAge < 0.55 && hot && !held) { held = hot; held.userData.held = true; A.sample(room.grab || 'grab', A.sfx.tap, 0.7); E.progress(); }
    if (held && !input.grasp) { const h = held; held = null; h.userData.held = false; h.userData.drop?.(h); }
    if (held) { tmp.set(HP.x, Math.max(minY, HP.y - yOff), Math.max(minZ, HP.z)); held.position.lerp(tmp, 1 - Math.pow(0.0002, dt)); held.rotation.z += (clamp(-HV.x * 0.09, -0.5, 0.5) - held.rotation.z) * Math.min(1, dt * 8); }
    return hot;
  },
  drop() { if (held) { held.userData.held = false; held = null; } },
  // a jolt, a white-out and a sting: the engine's one jump-scare, scaled by s
  // change the whole picture mid-room (the sixth box borrows every other box's look)
  setLook(r) { room = { ...room, look: r.look, px: r.px, pal: r.pal, acc: r.acc }; applyLook(); theme({ uibg: 'transparent', ...r.css, fh: r.fonts[0], fb: r.fonts[1] }); handMat.color.set(r.hand?.[0] ?? 0xffe2a8); handMat.emissive.set(r.hand?.[1] ?? 0xb07a30); applyStyle(r.handStyle); E.scene.background = new THREE.Color(r.pal[0]); flash = 0.8; },
  // the shop's mark: an open hand in a square. It is hidden once in every box.
  sigil(size = 0.5, x = 0, y = 0, z = 0, color = '#ffffff', lit = false) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.strokeStyle = g.fillStyle = color; g.lineWidth = 7; g.strokeRect(10, 10, 108, 108);
    g.beginPath(); g.ellipse(64, 82, 22, 20, 0, 0, 7); g.fill(); g.lineCap = 'round'; g.lineWidth = 10; [[-22, 50, -30, 36], [-9, 44, -12, 24], [5, 44, 6, 22], [18, 50, 24, 32], [-30, 78, -44, 66]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(64 + a * 0.8, b + 22); g.lineTo(64 + c2, d); g.stroke(); });
    const M = lit ? THREE.MeshLambertMaterial : THREE.MeshBasicMaterial, o = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new M({ map: new THREE.CanvasTexture(c), transparent: true, alphaTest: 0.4 })); o.position.set(x, y, z); E.scene.add(o); return o;
  },
  // a caption pinned to a place in the world (the station's own labels). when() decides if it shows.
  label(text, pos, when = () => true, cls = '') { const el = document.createElement('div'); el.className = 'wlabel ' + cls; el.textContent = text; $('labels').appendChild(el); labels.push({ el, pos, when }); return el; },
  snap, shots, get gesture() { return input.gesture; }, gpos: new THREE.Vector3(),
  // whether your hand throws a shadow (it stops when its shadow has become something else)
  shade(on) { if (E._sh === on) return; E._sh = on; for (const H of [H1, H2]) H.g.traverse(m => { m.castShadow = on; }); },
  // someone else's hand (the shopkeeper's): build it at the origin, then move and turn the group
  spareHand(color = 0xd8b890, emissive = 0x6a4a28) { const H = makeHand(new THREE.MeshLambertMaterial({ color, emissive, side: THREE.DoubleSide })); H.style = { th: 1.25 }; H.lean = 0; E.scene.add(H.g); const O0 = new THREE.Vector3(); return { g: H.g, pose(grasp, dt, k = 1.5) { poseHand(H, O0, null, grasp, 0, dt, false, k); } }; },
  // the opening scene is over: remember that, then go on to the box the player picked (or the shelf)
  done() { const sv = load(); sv.tut = 1; save(sv); const nx = pending; pending = null; nx ? openBox(nx) : hub(); },
  // the lid of a box, seen from the shop: what it needs to know about the box it is opening
  nextBox: null, solved: id => load().solved[id], boxLook: id => { const r = ROOMS.find(q => q.id === id) || ROOMS[0]; return { pal: r.pal, acc: r.acc, css: r.css }; }, into() { startRoom(E.nextBox, true); },
  tint(T, k) { post.uniforms.pal.value.forEach((v, i) => { const a = new THREE.Color(room.pal[i]).lerp(new THREE.Color(T.pal[i]), k); v.set(a.r, a.g, a.b); }); },
  scare(s = 1) { if (s >= 0.6 && input.mode === 'hand') shotAt = [0.22, 0.45, 0.8].map(q => performance.now() + q * 1000); jolt = Math.max(jolt, s); flash = Math.max(flash, s * 0.9); A.sample('scare', A.sfx.scare, Math.min(1, 0.5 + s * 0.5)); },
  shake(s = 0.5) { jolt = Math.max(jolt, s); },
  die(cause) { E.end(false, cause); },
  winTag(t) { E.wtag = t; },
  end(win, cause) {
    if (E.stage === 'won' || E.stage === 'lost') return;
    const o = win ? { ...room.win, ...(E.wtag ? { tag: E.wtag } : {}) } : (room.deaths?.[cause] || room.lose), secs = Math.round(E.clock), steps = Object.keys(room.goal || {}), at = Math.max(0, steps.indexOf(lastStep)) + 1;
    { const sv = load(); sv.tries = sv.tries || {}; sv.stats = sv.stats || {}; if (win) { if (!sv.solved[room.id] || secs < sv.solved[room.id]) sv.solved[room.id] = secs; sv.stats[room.id] = { t: secs, deaths: sv.tries[room.id] || 0, hints: hintsUsed }; sv.tries[room.id] = 0; } else sv.tries[room.id] = (sv.tries[room.id] || 0) + 1; save(sv); }
    if (!win && !o.quiet) E.scare(o.scare ?? 0.7);
    E.setStage(win ? 'won' : 'lost'); $('story').classList.remove('on'); E.endT = performance.now(); $('hint').hidden = true; E.drop();
    if (o.line) setTimeout(() => room && E.say(o.line), o.lineDelay ?? 400);
    const tm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, r = room, fell = lastStep, canResume = !!R?.jump && at > 1 && (!R.canJump || R.canJump(fell));
    E.after(o.delay ?? (win ? 5 : 3.2), () => { const pic = !win && !o.quiet && shots[r.id] && performance.now() - shots[r.id].t < 60000 ? shots[r.id] : null; showCard(`${pic ? `<figure class="shot"><img src="${pic.c.toDataURL('image/jpeg', 0.85)}" alt="Your face, just now"><figcaption>you, just now</figcaption></figure>` : ''}<h1>${o.title}</h1><p class="tag">${o.tag}</p><p class="fine">${win ? `Opened in ${tm}` : `You lasted ${tm} \u00b7 step ${at} of ${steps.length}`}</p><div class="row">${!win && canResume ? `<button data-room="${r.id}" data-at="${fell}" data-clock="${secs}">From where you fell</button><button data-room="${r.id}" class="ghost">From the start</button>` : `<button data-room="${r.id}">${win ? 'Play again' : 'Try again'}</button>`}<button data-act="hub" class="ghost">Back to the shelf</button></div>`); $('card').classList.toggle('death', !win && !o.quiet); });
  },
};
function nudge() { const n = room?.nudge[E.stage]; if (!n) return; $('nudge').textContent = (input.mode === 'mouse' && n[2]) ? n[2] : n[1]; $('nudge').classList.add('on'); }
function showCard(html) { const c = $('card'); c.innerHTML = html; c.classList.remove('off'); }

/* ---------- rooms + hub ---------- */
let ROOMS = [];
const HUBCSS = { uibg: 'transparent', night: '#0b0916', plum: '#3a2146', sogan: '#7a3b1e', gold: '#e2a03f', cream: '#fff0c8', fh: "'Amarante',serif", fb: "'Cormorant Garamond',serif" };
function theme(c) { const s = document.documentElement.style; for (const k in c) s.setProperty('--' + k, c[k]); }
const KEEPER = { 'LB-01': { text: 'Ah. A visitor, at this hour. Show me your hands. Both of them.' }, 'LB-02': { text: 'Good hands. Steady. Now close them, like you are holding something precious.' }, 'LB-03': { text: 'Every object on this shelf is a locked room. Pick one up, if you dare.' },
  'LB-14': { text: 'One open. Did you feel something go past you?' }, 'LB-15': { text: 'Two. It is colder in here, now that they are out.' }, 'LB-16': { text: 'Three. I should have told you. The boxes were not keeping you out.' }, 'LB-17': { text: 'The shop is yours now. Somebody has to keep them in.' } };
const keeper = id => A.say('lobby', id, KEEPER[id], { label: 'The Shopkeeper', silent: true });
// The card you can keep: every box, how long it took, how many times it killed you, how many hints you asked for.
function resultCard() {
  const sv = load(), c = document.createElement('canvas'), W = 1200, H = 630; c.width = W; c.height = H; const x = c.getContext('2d'), list = ROOMS.filter(r => !r.intro && !r.lid);
  x.fillStyle = '#120d0a'; x.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(226,160,63,${Math.random() * 0.05})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  x.strokeStyle = '#e2a03f'; x.lineWidth = 2; x.strokeRect(28, 28, W - 56, H - 56); x.strokeRect(38, 38, W - 76, H - 76);
  x.fillStyle = '#e2a03f'; x.font = '700 84px Georgia, serif'; x.textBaseline = 'alphabetic'; x.fillText('TANGAN', 84, 150); x.font = 'italic 26px Georgia, serif'; x.fillStyle = '#c9b48a'; x.fillText('opened by hand, at night', 88, 192);
  const opened = list.filter(r => sv.solved[r.id]).length; x.textAlign = 'right'; x.font = '700 84px Georgia, serif'; x.fillStyle = '#f4ead0'; x.fillText(`${opened}/${list.length}`, W - 84, 150); x.font = '22px Georgia, serif'; x.fillStyle = '#c9b48a'; x.fillText('boxes opened', W - 86, 192);
  x.font = '18px Georgia, serif'; x.fillStyle = '#8a7652'; let cx = 700; for (const h of ['TIME', 'DEATHS', 'HINTS']) { x.fillText(h, cx, 250); cx += 190; } x.textAlign = 'left';
  list.forEach((r, i) => { const y = 288 + i * 40, st = sv.stats?.[r.id], t = sv.solved[r.id], hid = r.secret && !t; x.fillStyle = t ? '#f4ead0' : '#5a4a36'; x.font = '30px Georgia, serif'; x.fillText(hid ? '?  ?  ?' : r.title, 88, y);
    x.textAlign = 'right'; x.font = '30px Georgia, serif'; const cols = t ? [`${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, st ? String(st.deaths) : '\u2013', st ? String(st.hints) : '\u2013'] : ['\u2013', '\u2013', '\u2013']; cols.forEach((v, k) => x.fillText(v, 700 + k * 190, y)); x.textAlign = 'left';
    x.fillStyle = 'rgba(226,160,63,0.18)'; x.fillRect(88, y + 14, W - 176, 1); });
  { const b = bestShot(); if (b) { x.save(); x.translate(985, 498); x.rotate(0.07); x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(-74, -88, 158, 196); x.fillStyle = '#f3e7dd'; x.fillRect(-80, -94, 160, 196); x.drawImage(b.c, -70, -84, 140, 160); x.fillStyle = '#2a1410'; x.font = 'italic 15px Georgia, serif'; x.textAlign = 'center'; x.fillText('the worst moment', 0, 95); x.restore(); x.textAlign = 'left'; } }
  x.fillStyle = '#8a7652'; x.font = 'italic 20px Georgia, serif'; x.fillText('Played with a webcam and two hands. No controller.', 88, H - 64);
  return c.toDataURL('image/png');
}
function showResult(ending) {
  const url = resultCard();
  showCard(`${ending ? '<h1>The shop is yours</h1><p class="tag">The lamp is still lit. The shelf is empty. The shopkeeper has left his key on the counter, and gone wherever he goes in the daytime.</p>' : '<h1 class="small">Your card</h1>'}<img src="${url}" alt="Your TANGAN results" style="width:min(86vw,720px);border-radius:6px;display:block;margin:10px auto">
    <div class="row"><a href="${url}" download="tangan.png"><button type="button">Save the picture</button></a><button data-act="hub" class="ghost">Back to the shelf</button></div>`);
}
function hub(first) {
  paused = false; $('exit').hidden = true; clearLabels();
  timers.forEach(clearTimeout); timers = []; A.stopMusic(); A.stopVoice(); R = null; room = null; E.stage = 'hub'; $('hint').hidden = true; $('nudge').classList.remove('on'); $('subs').classList.remove('on'); $('goal').classList.remove('on'); $('story').classList.remove('on');
  theme(HUBCSS); $('card').classList.remove('death');
  { const sv0 = load(), mains = ROOMS.filter(r => !r.intro && !r.lid); if (mains.every(r => sv0.solved[r.id]) && sv0.ended !== 2) { sv0.ended = 2; save(sv0); E.stage = 'hub'; A.music('shop', 0.3, 'none'); keeper('LB-17'); return showResult(true); } }   // the first time every box is open, the game says so
  const MAIN = ROOMS.filter(r => !r.secret && !r.intro && !r.lid), SECRET = ROOMS.find(r => r.secret), sv = load(), n = MAIN.filter(r => sv.solved[r.id]).length, all = n === MAIN.length, t = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  showCard(`<h1>TANGAN</h1><p class="tag">${SECRET && sv.solved[SECRET.id] ? 'Every box is open. The shop is yours.' : all ? 'The shelf is empty. There is one more box on the counter, and the shopkeeper says it is not his.' : n ? `${n} of ${MAIN.length} boxes opened. The shopkeeper is watching your hands.` : 'A shop that is only open at night. Three boxes on a shelf. Each one is a locked room.'}</p>
    <div class="row shelf${ready() ? '' : ' nocam'}">${MAIN.map(r => `<button data-room="${r.id}" class="${sv.solved[r.id] ? 'done' : ''}">${r.title}<small>${sv.solved[r.id] ? 'opened \u00b7 ' + t(sv.solved[r.id]) : r.tag}</small></button>`).join('')}${SECRET ? (all ? `<button data-room="${SECRET.id}" class="sixth ${sv.solved[SECRET.id] ? 'done' : ''}">${SECRET.title}<small>${sv.solved[SECRET.id] ? 'opened \u00b7 ' + t(sv.solved[SECRET.id]) : SECRET.tag}</small></button>` : `<button class="locked" data-act="peek">\u00b7 \u00b7 \u00b7<small>${MAIN.length - n} to go</small></button>`) : ''}</div>
    <div class="row"><button data-act="cam" class="${ready() ? 'ghost' : 'big'}" id="camBtn">${input.mode === 'hand' ? 'Camera is on' : 'Turn on your camera'}</button>${n ? '<button data-act="card" class="ghost">Your card</button>' : ''}<button data-act="tut" class="ghost"${ready() ? '' : ' hidden'} id="tutBtn">Show me how</button></div>
    <p class="fine" id="status">${input.mode === 'hand' ? 'Sit an arm\u2019s length from the screen and pick a box.' : MOUSE_OK ? 'Test mode: the mouse is your hand. Hold to grab, \u2191 / \u2193 to reach in, keys 1\u20135 for fingers, Space for a second hand.' : 'TANGAN is played with your hands. Turn on your camera to pick up a box. Nothing is recorded or sent anywhere. If something frightens you it may keep one picture of your face in this tab, to show you; it is gone when you close it.'}</p>`);
  A.skin({}); ['shopbell', 'scare', 'chime'].forEach(n => A.sample(n, null, 0));
  if (!first) { A.unlock(); A.sample('shopbell', null, 0.6); A.music('shop', 0.3, 'none'); const nw = n > (sv.heard || 0); if (nw) { sv.heard = n; save(sv); } keeper(nw ? ['LB-14', 'LB-15', 'LB-16'][Math.min(3, n) - 1] : 'LB-03'); }
  else addEventListener('pointerdown', () => { if (E.stage === 'hub' && !R) { A.unlock(); A.music('shop', 0.3, 'none'); } }, { once: true });
}
// a one-minute lesson that is also the first lock: open hand, closed hand, reach in
let tutTimer = 0;
function tutorial(then) {
  if (!ready()) return hub(true);
  const intro = ROOMS.find(r => r.intro); if (intro) { pending = then; A.unlock(); return startRoom(intro.id); }   // the lesson is a scene now: the shopkeeper wants to shake your hand
  A.unlock(); const mouse = input.mode !== 'hand';
  const STEPS = [[mouse ? 'Move the pointer. That is your hand.' : 'Show me your open hand.', () => { moved += Math.hypot(input.px - lx, input.py - ly); lx = input.px; ly = input.py; return input.present && (mouse ? moved > 260 : input.open); }, 'LB-01'],
    [mouse ? 'Hold the button down. That is a closed hand.' : 'Close it into a fist.', () => input.grasp, 'LB-02'],
    [mouse ? 'Press \u2191 (or scroll up) to reach in. Your hand gets smaller as it goes into the room.' : 'Now reach toward the screen. Your hand goes into the room.', () => input.depth > Math.max(1.2, d0 + 0.18), null],
    [mouse ? 'Hold Space. That leaves a second hand where yours is.' : 'Now show me your other hand as well.', () => !!input.other, null]];
  let k = 0, hold = 0, moved = 0, lx = input.px, ly = input.py; const d0 = input.depth; clearInterval(tutTimer);
  const draw = () => showCard(`<div class="lesson"><h1 class="small">Hands</h1><div class="tut">${STEPS.map((s, i) => `<p class="${i < k ? 'ok' : i === k ? 'now' : ''}">${i < k ? '\u2713' : i + 1}&nbsp; ${s[0]}</p>`).join('')}</div><div class="row"><button data-act="skiptut" class="ghost">Skip</button></div></div>`);
  const done = () => { clearInterval(tutTimer); const sv = load(); sv.tut = 1; save(sv); A.stopVoice(); then ? startRoom(then) : hub(); };
  draw(); keeper('LB-01'); tutorial.done = done;
  tutTimer = setInterval(() => { if (k >= STEPS.length) return; hold = STEPS[k][1]() ? hold + 1 : 0; if (hold >= 4) { k++; hold = 0; A.sfx.solve(); if (k === 1) keeper('LB-02'); draw(); if (k === STEPS.length) setTimeout(done, 900); } }, 100);
}
function applyLook() {
  post.uniforms.pal.value.forEach((v, i) => { const c = new THREE.Color(room.pal[i]); v.set(c.r, c.g, c.b); });
  { const c = new THREE.Color(room.acc || '#ff0000'); post.uniforms.acc.value.set(c.r, c.g, c.b); }
  post.uniforms.mode.value = room.look; post.uniforms.cut.value = room.blackCut || 0; resize();
}
function openBox(id) { if (!ready()) return hub(true); E.nextBox = id; startRoom('lid'); }
function startRoom(id, arrive) {
  if (!ready()) return hub(true);
  timers.forEach(clearTimeout); timers = []; A.unlock(); A.stopVoice();
  room = ROOMS.find(r => r.id === id);
  theme({ uibg: 'transparent', ...room.css, fh: room.fonts[0], fb: room.fonts[1] });
  E.scene = new THREE.Scene(); E.scene.background = new THREE.Color(room.pal[0]); E.scene.add(hand);
  handMat.color.set(room.hand?.[0] ?? 0xffe2a8); handMat.emissive.set(room.hand?.[1] ?? 0xb07a30);
  applyLook(); applyStyle(room.handStyle); post.uniforms.fade.value = 0;
  sticky = {}; E.danger = 0; A.stopTension(); E.clock = 0; E.fade = 1; E.fadeRate = 0; E.lift = 0; held = null; idle = 0; E.pin = null; E.other.on = false; H2.g.removeFromParent();
  E.view = null; E.wtag = null; E.snapTo = null; E.shade(true); trav = null; carryW = 0; E.blinky = false; shotAt = []; blinksSeen = face.blinks; { const k = load().tries?.[id] || 0; E.mercy = 1 + 0.3 * clamp(k - 1, 0, 2); }   // after two deaths in a row the box quietly gives you more time
  camBase.set(...room.cam.pos); lookBase.set(...room.cam.look); cam.position.copy(camBase);
  A.skin(room.sfx || {}); clearLabels();
  R = room.build(E); E.setStage(room.first);
  const back = resumeAt && R.jump ? resumeAt : null; resumeAt = null; if (!back) hintsUsed = 0;
  $('card').classList.add('off'); $('card').classList.remove('death'); $('hint').hidden = false; $('exit').hidden = false; paused = false; clearInterval(tutTimer); jolt = 0; flash = 0; lastStep = room.first;
  const st = $('story'); st.innerHTML = `<b>${room.title}</b>${room.story || ''}`; st.classList.toggle('on', !room.quietStory); clearTimeout(st._t); st._t = setTimeout(() => st.classList.remove('on'), 13000);
  A.music(room.music || room.id, 0.45, room.music || room.id);
  // coming in from the lid: you arrive from above, going down into the box until you are sitting at it
  if (arrive) { const [x, y, z] = room.cam.pos, l = room.cam.look, a = room.cam.from || [x * 0.6, y + 4.6, z + 3.4]; E.travel({ dur: 3.6, at: 0, path: [[a, [l[0], l[1] - 1.2, l[2]]], [[(a[0] + x) / 2, y + (a[1] - y) * 0.3, z + (a[2] - z) * 0.45], l], [[x, y, z], l]] }); }
  // going again from where you fell: the box's opening is skipped, and the clock carries on from where it stopped
  if (back) { timers.forEach(clearTimeout); timers = []; st.classList.remove('on'); E.clock = back[1]; R.jump(back[0]); lastStep = back[0]; }
}
export function boot(rooms) {
  ROOMS = rooms; initMouse(); resize(); hub(true);
  document.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'tut') return ready() ? tutorial(null) : null;
    if (b.dataset.act === 'skiptut') return tutorial.done();
    if (b.dataset.room) { resumeAt = b.dataset.at ? [b.dataset.at, +b.dataset.clock || 0] : null; if (!ready()) { $('status').textContent = 'Turn on your camera first. The boxes only open for hands.'; $('camBtn')?.classList.add('shake'); setTimeout(() => $('camBtn')?.classList.remove('shake'), 500); return; } if (E.stage !== 'hub') return startRoom(b.dataset.room); return load().tut ? openBox(b.dataset.room) : tutorial(b.dataset.room); }
    if (b.dataset.act === 'card') return showResult(false);
    if (b.dataset.act === 'peek') { if (TEST && ++peeks >= 3) { peeks = 0; const x = ROOMS.find(r => r.secret); if (x) startRoom(x.id); } else A.sfx.tap(); return; }
    if (b.dataset.act === 'resume') return resume();
    if (b.dataset.act === 'hub') return hub();
    if (b.dataset.act === 'cam' && input.mode !== 'hand') {
      b.disabled = true;
      try { await initHands($('cam'), s => $('status').textContent = s); hub(true); $('status').textContent = 'Camera ready. Sit an arm\u2019s length from the screen and pick a box.'; }
      catch (err) { b.disabled = false; const n = err?.name || ''; $('status').textContent = n === 'NotAllowedError' ? 'Camera access was blocked. Allow the camera for this site in your browser\u2019s address bar, then try again.' : n === 'NotFoundError' ? 'No camera was found. Plug one in, then try again.' : !navigator.mediaDevices ? 'This page cannot use a camera here. Open it over https in Chrome, Edge or Safari.' : 'The camera or hand tracking could not start. Check your connection and try again.'; }
    }
  });
  $('exit').addEventListener('click', askLeave);
  addEventListener('keydown', e => { if (TEST && e.key === '6' && !R && E.stage === 'hub' && !document.querySelector('.lesson')) { const x = ROOMS.find(r => r.secret); if (x) { A.unlock(); startRoom(x.id); } }
    if (e.key === 'Escape') { if (R) askLeave(); else if (tutorial.done && !$('card').classList.contains('off') && document.querySelector('.lesson')) tutorial.done(); } });
  $('hint').addEventListener('click', () => { hintsUsed++; hintTier = Math.min(1, hintTier + ($('nudge').classList.contains('on') ? 1 : 0)); nudge(hintTier); idle = 0; });
  window.T3 = { get stage() { return E.stage; }, HP, input, E, face, get R() { return R; }, skip: () => R?.skip(), start: startRoom };
  let last = performance.now(), seen = 0, cal = false;
  let leanAmt = 0;
  (function frame(now) {
    requestAnimationFrame(frame);
    const dt = paused ? 0 : Math.min(0.05, (now - last) / 1000), tt = now / 1000; last = now;
    inputFrame(now, dt); eyes(dt);
    while (shotAt.length && now > shotAt[0]) { shotAt.shift(); snap(); }
    if (input.mode === 'hand' && input.present && !cal && (seen += dt) > 1) { input.calibSize *= input.depth; cal = true; }
    if (R) {
      updateHand(dt);
      const live = E.stage !== 'won' && E.stage !== 'lost';
      if (live) { E.clock += dt; idle += dt; if (idle > 25 && !$('nudge').classList.contains('on')) nudge(); if (E.clock > room.total) E.end(false); }
      R.update(dt, tt, live); demo(live ? dt : 0);
      A.tension(room.id, live ? (E.danger || 0) : 0);
      for (const L of labels) { const v = tmp.copy(L.pos).project(cam), on = live && v.z < 1 && L.when(); L.el.style.opacity = on ? 1 : 0; if (on) L.el.style.transform = `translate(-50%,-50%) translate(${((v.x + 1) / 2 * innerWidth).toFixed(0)}px,${((1 - v.y) / 2 * innerHeight).toFixed(0)}px)`; }
      const c = E.view || room.cam, zoom = E.stage === 'won' ? (c.zoom ?? 1) : 0;
      if (!travelStep(dt)) { camBase.lerp(tmp.set(c.pos[0] + HP.x * (c.par ?? 0.3), c.pos[1] + HP.y * 0.08, c.pos[2] - zoom), Math.min(1, dt * (c.rate || 2.5))); lookBase.lerp(tmp.set(...c.look), Math.min(1, dt * (c.rate || 5))); }
      // your head moves the camera: lean to the side and you see round things, lean in and you come closer
      const lk = (c.lean ?? 1) * leanAmt; leanAmt += ((E.eyes.ok || input.mode === 'mouse' ? 1 : 0) - leanAmt) * Math.min(1, dt); cam.position.set(camBase.x + face.lean.x * lk * 1.25, camBase.y + face.lean.y * lk * 0.5, camBase.z - Math.max(0, face.lean.z) * lk * 0.9); cam.lookAt(lookBase);
      post.uniforms.fade.value += (E.fade - post.uniforms.fade.value) * Math.min(1, dt * (E.fadeRate || 2));
      post.uniforms.lift.value += (E.lift + flash - post.uniforms.lift.value) * Math.min(1, dt * (flash > 0.05 ? 30 : 1.5)); flash *= Math.pow(0.004, dt);
      if (jolt > 0.01) { jolt *= Math.pow(0.015, dt); cam.position.x += (Math.random() - 0.5) * 0.3 * jolt; cam.position.y += (Math.random() - 0.5) * 0.22 * jolt; cam.rotation.z += (Math.random() - 0.5) * 0.03 * jolt; }
      if (flickOn > 0) post.uniforms.fade.value = 0.02;
      post.uniforms.time.value = tt;
      renderer.setRenderTarget(rt); renderer.render(E.scene, cam);
      renderer.setRenderTarget(null); renderer.render(postScene, postCam);
    } else { renderer.setRenderTarget(null); renderer.setClearColor(0x0b0916); renderer.clear(); }
    endFrame();
  })(last);
}
