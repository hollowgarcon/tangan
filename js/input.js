// TANGAN — unified input: webcam hand tracking (MediaPipe) with a full mouse fallback.
// Every puzzle reads the same `input` object, so each gesture works by hand or by mouse.

import { face, faceFrame, initFace } from './face.js';

const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

export const input = {
  mode: 'mouse',          // 'hand' | 'mouse'
  x: 800, y: 450,         // cursor in stage units (viewBox 1600x900)
  px: 0, py: 0,           // cursor in screen pixels
  present: true,          // a hand is visible (always true for mouse)
  grasp: false,           // fist OR pinch (mouse: button down)
  justGrasped: false, justReleased: false, graspTime: 0, lastGraspDur: 0,
  open: false,            // open palm
  fingers: 0,             // extended fingers across both hands (mouse: number keys)
  twistDelta: 0,          // radians this frame while grasping (hand mode)
  twoHand: false,
  gesture: null,          // a shape made with both hands: 'bird' (two open hands together), 'frame' (two L shapes apart), 'cup' (two curved hands side by side)
  gmid: [0, 0],           // the point between the two hands, in screen pixels
  other: null,            // a second hand: {x, y} in 0..1 of the screen (mouse: hold Space to leave one where yours is)
  vx: 0, vy: 0, speed: 0, // stage units / second
  depth: 1,               // hand size vs calibrated size (mouse: wheel)
  events: [],             // 'swipeL' 'swipeR' 'push'
  hands: [],              // raw landmark arrays (screen px) for the overlay
  gap: 1,                 // how far apart thumb and first finger are, 0 (touching) to 1 (wide open). Mouse: higher on the screen is wider, pressing shuts it
  jaws: 0,                // how many times lately the hand has opened and shut like a mouth
  flat: false,            // a hand held open (either one)
  wave: 0,                // how much the hand has been moving lately, 0 to 1
  bunny: false,           // first and second fingers up, the rest down: two ears
  real: [],               // where your hands really are in the mirrored picture, 0..1 (the last box draws on the picture itself)
  rsize: 0.18, luma: 110,   // the main hand's size in the picture, and how bright the picture is
  covered: false,         // the camera lens is covered (mouse: hold H)
  shapes: [],             // each hand in three dimensions: {p: 21 points, sigma: which face is the palm}
  calibSize: (() => { try { return +localStorage.getItem('tangan_cal') || 0.18; } catch { return 0.18; } })(),
};

let stageSvg = null;
export function bindStage(svg) { stageSvg = svg; }

function toStage(px, py) {
  if (!stageSvg) return [px, py];
  const m = stageSvg.getScreenCTM();
  if (!m) return [px, py];
  const p = new DOMPoint(px, py).matrixTransform(m.inverse());
  return [p.x, p.y];
}

/* ---------------- mouse ---------------- */
let spaceHand = null, depthKey = 0, mouseDown = false, keyFingers = 0, keyUntil = 0, wheelDepth = 1, dragStartX = 0, dragStartT = 0;
export function initMouse() {
  addEventListener('pointermove', e => { if (input.mode === 'mouse') { input.px = e.clientX; input.py = e.clientY; } });
  addEventListener('pointerdown', e => {
    if (input.mode !== 'mouse' || e.target.closest('button') || (e.target.closest('.ui') && !e.target.closest('.lesson'))) return;
    mouseDown = true; dragStartX = e.clientX; dragStartT = performance.now();
  });
  addEventListener('pointerup', e => {
    if (input.mode !== 'mouse') return;
    mouseDown = false;
    const dt = performance.now() - dragStartT, dx = e.clientX - dragStartX;
    if (dt < 350 && Math.abs(dx) > innerWidth * 0.22) input.events.push(dx < 0 ? 'swipeL' : 'swipeR');
  });
  addEventListener('dblclick', e => { if (input.mode === 'mouse' && !e.target.closest('button,.ui')) input.events.push('push'); });
  // wheel, trackpad two-finger scroll and trackpad pinch all move the hand toward/away from the lamp.
  // Each event is capped, so a mouse notch is a small step and a trackpad swipe adds up smoothly.
  addEventListener('wheel', e => {
    if (input.mode !== 'mouse') return;
    e.preventDefault();
    const d = Math.max(-0.035, Math.min(0.035, -e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)));
    wheelDepth = Math.min(1.6, Math.max(0.5, wheelDepth + d));
  }, { passive: false });
  addEventListener('keyup', e => { if (e.code === 'Space') spaceHand = null; if ('bfc'.includes(e.key.toLowerCase())) gKey = null; if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') depthKey = Math.min(depthKey, 0); if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') depthKey = Math.max(depthKey, 0); });
  addEventListener('keydown', e => { if (e.code === 'KeyH') coverKey = true; });
  addEventListener('keyup', e => { if (e.code === 'KeyH') coverKey = false; });
  // test keys for a face: N blinks, E shuts the eyes, T turns the head away, J / L lean
  addEventListener('keydown', e => { if (input.mode !== 'mouse' || e.repeat) return; if (e.code === 'KeyN') face.blinks++; if (e.code === 'KeyE') face.shut = true; if (e.code === 'KeyT') face.away = true; if (e.code === 'KeyJ') leanKey = -1; if (e.code === 'KeyL') leanKey = 1; });
  addEventListener('keyup', e => { if (input.mode !== 'mouse') return; if (e.code === 'KeyE') { face.shut = false; face.shutT = 0; face.blinks++; } if (e.code === 'KeyT') face.away = false; if (e.code === 'KeyJ' || e.code === 'KeyL') leanKey = 0; });
  addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') { keyFingers = +e.key; keyUntil = performance.now() + 1400; }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { depthKey = 1; e.preventDefault(); }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { depthKey = -1; e.preventDefault(); }
    if (e.key === 'ArrowLeft') input.events.push('swipeL');
    if (e.key === 'ArrowRight') input.events.push('swipeR');
    if (e.key === 'Enter') input.events.push('push');
    if (input.mode === 'mouse' && 'bfc'.includes(e.key.toLowerCase()) && e.key.length === 1) gKey = { b: 'bird', f: 'frame', c: 'cup' }[e.key.toLowerCase()];
    if (e.code === 'Space') { e.preventDefault(); if (!spaceHand && input.mode === 'mouse') spaceHand = { px: input.px, py: input.py, depth: wheelDepth, pinned: true }; }
  });
}

/* ---------------- hands ---------------- */
let lastC = [], leanKey = 0, jawT = [], jawWas = null;
let landmarker = null, video = null, lastVideoT = -1, raw = [];
export async function initHands(videoEl, onStatus = () => {}) {
  video = videoEl;
  onStatus('Asking for your camera…');
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
  video.srcObject = stream;
  await video.play();
  onStatus('Loading hand tracking…');
  const vision = await import(`${MP}/vision_bundle.mjs`);
  const files = await vision.FilesetResolver.forVisionTasks(`${MP}/wasm`);
  const opts = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: /[?&]cpu/.test(location.search) ? 'CPU' : d }, runningMode: 'VIDEO', numHands: 2,
    minHandDetectionConfidence: 0.45, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.5 });
  try { landmarker = await vision.HandLandmarker.createFromOptions(files, opts('GPU')); }
  catch { landmarker = await vision.HandLandmarker.createFromOptions(files, opts('CPU')); }
  input.mode = 'hand';
  onStatus('Ready');
  initFace(vision, files);                                          // not waited for: the hands are enough to start with
}

const d2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const BN = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
const TPL = [[0, -1], [-0.34, -0.78], [-0.6, -0.52], [-0.78, -0.3], [-0.92, -0.1], [-0.28, 0], [-0.33, 0.4], [-0.35, 0.65], [-0.36, 0.86], [0, 0.04], [0, 0.48], [0, 0.76], [0, 0.98], [0.25, -0.02], [0.29, 0.4], [0.31, 0.64], [0.32, 0.83], [0.47, -0.14], [0.54, 0.16], [0.58, 0.36], [0.6, 0.52]];   // the one hand everybody gets
const span = {};
const chir = {};   // which side of each hand is the palm, learned from the way its fingers bend
// The hand in three dimensions, as you would see your own: your right stays right, up stays up, and whatever points at the camera points into the screen.
// Points are measured from the middle knuckle, in hand-lengths (wrist to middle knuckle = 1).
function shapeOf(lm, w, key) {
  const asp = video && video.videoHeight ? video.videoWidth / video.videoHeight : 4 / 3;
  const src = w && w.length === 21 ? w : lm.map(q => ({ x: q.x * asp, y: q.y, z: (q.z || 0) * asp }));
  const o = src[9], L = d3(src[0], o) || 1e-3;
  const p = src.map(q => [-(q.x - o.x) / L, -(q.y - o.y) / L, (q.z - o.z) / L]);
  // how big the hand is in the picture, whichever way it is turned: picture length over true length, summed over every bone
  let si = 0, sw = 0; for (const [i, j] of BN) { si += Math.hypot((lm[i].x - lm[j].x) * asp, lm[i].y - lm[j].y); sw += Math.hypot(src[i].x - src[j].x, src[i].y - src[j].y); }
  const ref = span[key] = Math.max(L, (span[key] || 0) * 0.9995);   // the hand's true length is the longest it has been seen; tipped at the camera it only looks shorter
  const rsize = sw > 1e-6 && w ? si / sw * ref : sw > 1e-6 ? si / sw * L : d2(lm[0], lm[9]);
  // fingers only bend toward the palm, so the bend says which face is which
  const sub = (i, j) => [p[i][0] - p[j][0], p[i][1] - p[j][1], p[i][2] - p[j][2]], dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const u = sub(5, 0), v = sub(17, 0), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], nl = Math.hypot(...n) || 1;
  let e = 0; for (let f = 1; f < 5; f++) { const a = sub(4 * f + 2, 4 * f + 1), al = Math.hypot(...a) || 1, bb = sub(4 * f + 4, 4 * f + 2), k = dot(bb, a) / al / al; const pr = [bb[0] - a[0] * k, bb[1] - a[1] * k, bb[2] - a[2] * k]; if (Math.hypot(...pr) > 0.1) e += dot(pr, n) / nl; }   // a nearly straight finger says nothing
  const c = chir[key] = Math.max(-4, Math.min(4, (chir[key] || 0) * 0.985 + e * 0.25 - Math.sign(n[2]) * 0.03));   // until the fingers bend, assume the palm is toward the camera
  // Every bone has a fixed length. The camera only decides which way each one points, so the hand can bend and turn but never stretch or swell.
  const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const Fd = nrm(sub(9, 0)), a0 = sub(17, 5), ad = dot(a0, Fd), Ad = nrm([a0[0] - Fd[0] * ad, a0[1] - Fd[1] * ad, a0[2] - Fd[2] * ad]);
  const r = []; for (const i of [0, 1, 5, 9, 13, 17]) { const x = TPL[i][0], y = TPL[i][1] + 1; r[i] = [Ad[0] * x + Fd[0] * y, Ad[1] * x + Fd[1] * y, Ad[2] * x + Fd[2] * y]; }   // the palm is one stiff piece
  for (let f = 0; f < 5; f++) for (let q = 1; q < 4; q++) { const i = f * 4 + q, j = i + 1, d = nrm(sub(j, i)), l = Math.hypot(TPL[j][0] - TPL[i][0], TPL[j][1] - TPL[i][1]); r[j] = [r[i][0] + d[0] * l, r[i][1] + d[1] * l, r[i][2] + d[2] * l]; }
  // A closing hand is where the camera is at its worst: the fingers hide each other and their depth is a guess, so a fist came out as a tangle.
  // So the more a finger is curled, the more its joints are taken from a proper curl (knuckle, middle joint and tip each bending toward the palm) and the less from the guess. An open finger is left exactly as tracked.
  const cr3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], rs = (i, j) => [r[i][0] - r[j][0], r[i][1] - r[j][1], r[i][2] - r[j][2]], sm = (lo, hi, x) => { const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo))); return t * t * (3 - 2 * t); };
  const palmD = nrm(cr3(rs(5, 0), rs(17, 0))).map(q => q * (c > 0 ? 1 : -1)), tl = (i, j) => Math.hypot(TPL[j][0] - TPL[i][0], TPL[j][1] - TPL[i][1]), curls = [0, 0, 0, 0, 0];
  for (let f = 1; f < 5; f++) { const i0 = 4 * f + 1, L = [tl(i0, i0 + 1), tl(i0 + 1, i0 + 2), tl(i0 + 2, i0 + 3)], reach = Math.hypot(...rs(i0 + 3, i0)) / (L[0] + L[1] + L[2]), cf = Math.max(0, Math.min(1, (1 - reach) / 0.6)), w = sm(0.35, 0.7, cf); curls[f] = cf; if (w <= 0) continue;
    const tx = TPL[i0 + 1][0] - TPL[i0][0], ty = TPL[i0 + 1][1] - TPL[i0][1], tn = Math.hypot(tx, ty), u = [0, 1, 2].map(k => (Ad[k] * tx + Fd[k] * ty) / tn); let ang = 0, q = r[i0];
    [1.35, 1.75, 1.15].forEach((a, k) => { ang += a * cf; q = [0, 1, 2].map(m => q[m] + L[k] * (u[m] * Math.cos(ang) + palmD[m] * Math.sin(ang))); const j = i0 + 1 + k; r[j] = [0, 1, 2].map(m => r[j][m] + (q[m] - r[j][m]) * w); }); }
  { const fist = (curls[1] + curls[2] + curls[3] + curls[4]) / 4, own = Math.max(0, Math.min(1, (1 - Math.hypot(...rs(4, 1)) / (tl(1, 2) + tl(2, 3) + tl(3, 4))) / 0.45)), w = sm(0.55, 0.85, fist) * sm(0.2, 0.6, own); curls[0] = own;   // the thumb only folds over a fist if it is itself folded: a thumbs-up stays a thumbs-up
    if (w > 0) { const u0 = nrm(rs(2, 1)), tgt = nrm([0, 1, 2].map(k => Ad[k] * 0.8 + Fd[k] * 0.3 + palmD[k] * 0.5)); let q = r[1]; [0.5, 0.85, 1].forEach((a, k) => { const d = nrm([0, 1, 2].map(m => u0[m] + (tgt[m] - u0[m]) * a)), L = tl(1 + k, 2 + k); q = [0, 1, 2].map(m => q[m] + d[m] * L); const j = 2 + k; r[j] = [0, 1, 2].map(m => r[j][m] + (q[m] - r[j][m]) * w); }); } }
  const o9 = r[9].slice(); for (let i = 0; i < 21; i++) { r[i][0] -= o9[0]; r[i][1] -= o9[1]; r[i][2] -= o9[2]; p[i] = r[i]; }
  let curl3 = 0; for (const t of [8, 12, 16, 20]) curl3 += Math.hypot(p[t][0] - p[0][0], p[t][1] - p[0][1], p[t][2] - p[0][2]) / 4 / 1.04;
  return { p, sigma: c > 0 ? -1 : 1, rsize, curl3, key, curls };
}
function analyse(lm, w, key) {
  const size = d2(lm[0], lm[9]) || 0.001;
  const tips = [8, 12, 16, 20], pips = [6, 10, 14, 18];
  let ext = 0; const up = [false, false, false, false, false];        // thumb, index, middle, ring, little
  tips.forEach((t, i) => { if (d2(lm[t], lm[0]) > d2(lm[pips[i]], lm[0]) * 1.12) { ext++; up[i + 1] = true; } });
  if (d2(lm[4], lm[5]) > size * 0.75 && d2(lm[4], lm[17]) > d2(lm[3], lm[17]) * 1.05) { ext++; up[0] = true; }
  const shape = shapeOf(lm, w, key);
  // a hand pointing at the camera looks short in the picture; in three dimensions it is still open
  const curl = Math.max(tips.reduce((s, t) => s + d2(lm[t], lm[0]), 0) / 4 / size, w ? shape.curl3 : 0);
  const pinchD = d2(lm[4], lm[8]) / size;
  const ang = Math.atan2(lm[17].y - lm[5].y, lm[17].x - lm[5].x);
  return { lm, size, rsize: shape.rsize, shape, ext, up, curl, pinchD, ang, cx: lm[9].x, cy: lm[9].y };
}
// each hand's shape is eased from frame to frame so that it does not shiver
const ease = [null, null];
function settle(i, h) {
  const prev = ease[i], cur = h.shape.p;
  if (prev && prev.key === h.shape.key) { let move = 0; for (let j = 0; j < 21; j++) move = Math.max(move, Math.abs(cur[j][0] - prev.p[j][0]) + Math.abs(cur[j][1] - prev.p[j][1]));
    // seen edge-on or end-on the camera is guessing, so the hand is eased harder in exactly those poses
    const w0 = cur[0], u5 = [cur[5][0] - w0[0], cur[5][1] - w0[1], cur[5][2] - w0[2]], u17 = [cur[17][0] - w0[0], cur[17][1] - w0[1], cur[17][2] - w0[2]], nz = Math.abs(u5[0] * u17[1] - u5[1] * u17[0]) / (Math.hypot(u5[1] * u17[2] - u5[2] * u17[1], u5[2] * u17[0] - u5[0] * u17[2], u5[0] * u17[1] - u5[1] * u17[0]) || 1);
    const a = Math.min(1, 0.45 + move * 1.6) * (0.4 + 0.6 * Math.min(1, nz * 1.4)); for (let j = 0; j < 21; j++) for (let k = 0; k < 3; k++) cur[j][k] = prev.p[j][k] + (cur[j][k] - prev.p[j][k]) * (k === 2 ? a * 0.7 : a); }
  ease[i] = { p: cur, key: h.shape.key };
}

const hist = []; // [{t,size,x}]
let prevAng = null, prevTwoAng = null, swipeCD = 0, pushCD = 0, graspState = false;
const seenAt = [0, 0]; let graspAt = -1e9, lumaCtx = null, lumaN = 0, lumaBase = 110, coverKey = false;
let sx = null, sy = null, lastMain = null, ox = null, oy = null, gHold = 0, gKey = null;

function handFrame(now) {
  if (!landmarker || !video || video.readyState < 2) return;
  if (video.currentTime !== lastVideoT) {
    lastVideoT = video.currentTime;
    // a palm laid over the lens: the picture goes dark. Rooms can use that (Depth 300 hides this way).
    if (!lumaCtx) { const c = document.createElement('canvas'); c.width = 16; c.height = 12; lumaCtx = c.getContext('2d', { willReadFrequently: true }); }
    if ((lumaN++ & 1) === 0) { try { lumaCtx.drawImage(video, 0, 0, 16, 12); const d = lumaCtx.getImageData(0, 0, 16, 12).data; let l = 0; for (let i = 0; i < d.length; i += 4) l += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; l /= 192;
        const cut = Math.max(14, Math.min(55, lumaBase * 0.38)); input.covered = input.covered ? l < cut * 1.5 : l < cut; if (!input.covered) lumaBase += (l - lumaBase) * 0.02; input.luma = lumaBase; } catch { /* a frame that cannot be read changes nothing */ } }
    const res = input.covered ? { landmarks: [] } : landmarker.detectForVideo(video, now), hd = res.handedness || res.handednesses || [];
    let got = (res.landmarks || []).map((lm, i) => analyse(lm, res.worldLandmarks?.[i], hd[i]?.[0]?.categoryName || 'h' + i)).sort((a, b) => b.size - a.size);
    // the tracker sometimes reports one hand twice
    if (got.length > 1 && Math.hypot(got[0].cx - got[1].cx, got[0].cy - got[1].cy) < got[0].size * 0.6) got.length = 1;
    const near = (r, q) => Math.hypot(r.cx - q.cx, r.cy - q.cy);
    // a hand lost for a moment is held where it was, so it does not blink out and snap back
    if (got.length < raw.length && now - seenAt[raw.length - 1] < 200) {
      if (!got.length) got = raw; else if (raw.length > 1) got = near(got[0], raw[1]) < near(got[0], raw[0]) ? [raw[0], got[0]] : [got[0], raw[1]];
    } else if (got.length) for (let i = 0; i < got.length; i++) seenAt[i] = now;
    // keep the same hand as the main one from frame to frame: whichever is nearest to where the main hand just was
    if (got.length > 1 && lastMain) { const d = r => Math.hypot(r.cx - lastMain[0], r.cy - lastMain[1]); if (d(got[1]) < d(got[0])) got.reverse(); }
    raw = got; raw.forEach((h, i) => settle(i, h)); for (let i = raw.length; i < 2; i++) ease[i] = null;
    lastMain = raw[0] ? [raw[0].cx, raw[0].cy] : null;
    if (!input.covered) faceFrame(video, now, raw);
  }
  input.present = raw.length > 0;
  input.real = raw.map(h => h.lm.map(q => [1 - q.x, q.y]));
  input.hands = raw.map(h => h.lm.map(p => mapFree(1 - p.x, p.y)));
  input.shapes = raw.map(h => h.shape);   // the hand's shape is never clamped to the screen, or its fingers stretch at the edges
  if (!raw.length) { setGrasp(false, now); input.twistDelta = 0; prevAng = null; prevTwoAng = null; input.fingers = 0; input.other = null; input.gap += (0 - input.gap) * 0.2; input.bunny = input.flat = false; input.jaws = 0; jawT = []; return; }
  if (raw[1]) { const [qx, qy] = mapPt(1 - raw[1].cx, raw[1].cy); ox = ox == null ? qx : ox + (qx - ox) * 0.35; oy = oy == null ? qy : oy + (qy - oy) * 0.35; input.other = { px: ox, py: oy, depth: raw[1].rsize / input.calibSize, grasp: raw[1].curl < 1.3 }; }
  else { input.other = null; ox = oy = null; }
  { let g = null;
    if (raw[1]) { const a = raw[0], b = raw[1], gap = Math.hypot(a.cx - b.cx, a.cy - b.cy) / ((a.size + b.size) / 2);   // distance between the hands, in hand-lengths
      const ell = q => q.up[1] && !q.up[2] && !q.up[3], open = q => q.ext >= 4;
      if (ell(a) && ell(b) && gap > 1.4) g = 'frame'; else if (open(a) && open(b) && gap < 2.4) g = 'bird'; else if (!open(a) && !open(b) && a.curl > 1.15 && b.curl > 1.15 && gap < 3.2) g = 'cup';
      const [mx, my] = mapPt(1 - (a.cx + b.cx) / 2, (a.cy + b.cy) / 2); input.gmid = [mx, my]; }
    if (g) { input.gesture = g; gHold = now + 280; } else if (now > gHold) input.gesture = null; }
  const h = raw[0];
  // grasp with hysteresis: fist (curled) or pinch
  const fist = graspState ? h.curl < 1.45 : h.curl < 1.2;
  const pinch = graspState ? h.pinchD < 0.5 : h.pinchD < 0.33;
  if (fist || pinch) graspAt = now;
  setGrasp(fist || pinch || now - graspAt < 170, now);   // one bad frame from the tracker does not make you drop what you are holding
  input.open = h.ext >= 4 && h.curl > 1.6;
  input.fingers = h.ext;                                             // fingers are counted on the main hand only
  { const g = Math.max(0, Math.min(1, (h.pinchD - 0.22) / 0.85)); input.gap += (g - input.gap) * 0.45;
    const ears = q => q.up[1] && q.up[2] && !(q.up[3] && q.up[4]) && q.curl < 2.02; input.bunny = raw.some(ears);          // either hand will do, and one stray finger is forgiven
    input.flat = raw.some(q => q.ext >= 4 && q.curl > 1.55); input.wave = Math.min(1, input.wave * 0.94 + Math.min(0.12, Math.hypot(h.cx - (lastC[0] ?? h.cx), h.cy - (lastC[1] ?? h.cy)) * 3)); lastC = [h.cx, h.cy];
    const shut = h.pinchD < 0.55 || h.curl < 1.25, wide = h.pinchD > 0.7 && h.curl > 1.3; if (shut && jawWas !== 0) { if (jawWas === 1) jawT.push(now); jawWas = 0; } else if (wide) jawWas = 1; while (jawT.length && now - jawT[0] > 2600) jawT.shift(); input.jaws = jawT.length; }
  input.rsize = h.rsize; input.depth = h.rsize / input.calibSize;
  // cursor: middle knuckle, mirrored, with gain toward the frame centre
  const [tx, ty] = mapPt(1 - h.cx, h.cy);
  const a = 0.35;
  sx = sx == null ? tx : sx + (tx - sx) * a;
  sy = sy == null ? ty : sy + (ty - sy) * a;
  input.px = sx; input.py = sy;
  // twist
  let td = 0;
  if (raw.length >= 2 && input.grasp && raw[1].curl < 1.35) {
    const b = raw[1];
    const ta = Math.atan2(b.cy - h.cy, (1 - b.cx) - (1 - h.cx));
    if (prevTwoAng != null) td = wrap(ta - prevTwoAng);
    prevTwoAng = ta; input.twoHand = true; prevAng = null;
  } else {
    input.twoHand = false; prevTwoAng = null;
    const ang = -h.ang; // mirror
    if (prevAng != null && input.grasp) td = wrap(ang - prevAng) * 1.6;
    prevAng = ang;
  }
  input.twistDelta = Math.abs(td) < 0.004 ? 0 : td;
  // swipe + push detection
  hist.push({ t: now, size: h.size, x: sx / innerWidth });
  while (hist.length && now - hist[0].t > 420) hist.shift();
  const o = hist[0];
  if (o && now > swipeCD && !input.grasp && h.ext >= 3) {
    const v = (sx / innerWidth - o.x) / ((now - o.t) / 1000 || 1);
    if (Math.abs(v) > 1.7 && now - o.t > 120) { input.events.push(v < 0 ? 'swipeL' : 'swipeR'); swipeCD = now + 750; hist.length = 0; }
  }
  if (o && now > pushCD && input.open && h.size / o.size > 1.25) { input.events.push('push'); pushCD = now + 900; hist.length = 0; }
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function mapFree(nx, ny) { return [(nx - 0.14) / 0.72 * innerWidth, (ny - 0.08) / 0.7 * innerHeight]; }
function mapPt(nx, ny) {
  const gx = (nx - 0.14) / 0.72, gy = (ny - 0.08) / 0.7;
  return [Math.min(1, Math.max(0, gx)) * innerWidth, Math.min(1, Math.max(0, gy)) * innerHeight];
}
function setGrasp(g, now) {
  input.justGrasped = g && !graspState;
  input.justReleased = !g && graspState;
  if (input.justGrasped) input.graspTime = now;
  if (input.justReleased) input.lastGraspDur = now - input.graspTime;
  graspState = g; input.grasp = g;
}

/* ---------------- per-frame ---------------- */
let lastX = null, lastY = null;
export function inputFrame(now, dt) {
  if (input.mode === 'hand') handFrame(now);
  else {
    setGrasp(mouseDown, now);
    input.present = true; input.open = !mouseDown; input.twoHand = false; input.twistDelta = 0;
    input.fingers = now < keyUntil ? keyFingers : 0;
    if (depthKey) wheelDepth = Math.min(1.6, Math.max(0.5, wheelDepth + depthKey * dt * 0.45));
    input.depth = wheelDepth;
    if (face.shut) face.shutT += dt; face.lean.x += (leanKey - face.lean.x) * Math.min(1, dt * 5); input.gap += ((mouseDown ? 0 : Math.max(0, Math.min(1, 1.15 - input.py / innerHeight * 1.3))) - input.gap) * Math.min(1, dt * 10); input.bunny = input.fingers === 2; input.flat = !mouseDown && !input.fingers; input.wave = Math.min(1, input.wave * 0.94 + Math.min(0.12, Math.hypot(input.px - (lastC[0] ?? input.px), input.py - (lastC[1] ?? input.py)) / 300)); lastC = [input.px, input.py];
    if (input.justGrasped) jawT.push(now); while (jawT.length && now - jawT[0] > 2600) jawT.shift(); input.jaws = jawT.length;
    input.hands = []; input.real = []; input.shapes = []; input.covered = coverKey; input.gesture = gKey; input.gmid = [input.px + (gKey ? 55 : 0), input.py];
    input.other = spaceHand || (gKey ? { px: input.px + (gKey === 'frame' ? 240 : 110), py: input.py + (gKey === 'frame' ? -120 : 0), depth: wheelDepth } : null);
  }
  const [x, y] = toStage(input.px, input.py);
  input.x = x; input.y = y;
  if (lastX != null && dt > 0) {
    const vx = (x - lastX) / dt, vy = (y - lastY) / dt;
    input.vx += (vx - input.vx) * 0.4; input.vy += (vy - input.vy) * 0.4;
    input.speed = Math.hypot(input.vx, input.vy);
  }
  lastX = x; lastY = y;
}
export function endFrame() { input.events.length = 0; input.justGrasped = false; input.justReleased = false; }

/* ---------------- overlay: glowing hand + cursor ---------------- */
const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
export function drawOverlay(cv, accent = '#fff', hidden = false) {
  const c = cv.getContext('2d');
  if (cv.width !== innerWidth) cv.width = innerWidth;
  if (cv.height !== innerHeight) cv.height = innerHeight;
  c.clearRect(0, 0, cv.width, cv.height);
  if (hidden) return;
  c.lineCap = 'round';
  for (const h of input.hands) {
    c.strokeStyle = accent; c.globalAlpha = 0.28; c.lineWidth = 7; c.shadowColor = accent; c.shadowBlur = 18;
    c.beginPath(); for (const [a, b] of BONES) { c.moveTo(...h[a]); c.lineTo(...h[b]); } c.stroke();
    c.globalAlpha = 0.6; c.lineWidth = 2; c.stroke();
  }
  c.shadowBlur = 0; c.globalAlpha = 1;
  if (input.mode === 'hand' && !input.present) return;
  const r = input.grasp ? 10 : 18;
  c.strokeStyle = accent; c.lineWidth = 3;
  c.beginPath(); c.arc(input.px, input.py, r, 0, Math.PI * 2); c.stroke();
  if (input.grasp) { c.fillStyle = accent; c.globalAlpha = 0.5; c.fill(); c.globalAlpha = 1; }
}
