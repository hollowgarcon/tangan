// TANGAN — unified input: webcam hand tracking (MediaPipe) with a full mouse fallback.
// Every puzzle reads the same `input` object, so each gesture works by hand or by mouse.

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
  vx: 0, vy: 0, speed: 0, // stage units / second
  depth: 1,               // hand size vs calibrated size (mouse: wheel)
  events: [],             // 'swipeL' 'swipeR' 'push'
  hands: [],              // raw landmark arrays (screen px) for the overlay
  calibSize: 0.18,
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
let mouseDown = false, keyFingers = 0, keyUntil = 0, wheelDepth = 1, dragStartX = 0, dragStartT = 0;
export function initMouse() {
  addEventListener('pointermove', e => { if (input.mode === 'mouse') { input.px = e.clientX; input.py = e.clientY; } });
  addEventListener('pointerdown', e => {
    if (input.mode !== 'mouse' || e.target.closest('button,.ui')) return;
    mouseDown = true; dragStartX = e.clientX; dragStartT = performance.now();
  });
  addEventListener('pointerup', e => {
    if (input.mode !== 'mouse') return;
    mouseDown = false;
    const dt = performance.now() - dragStartT, dx = e.clientX - dragStartX;
    if (dt < 350 && Math.abs(dx) > innerWidth * 0.22) input.events.push(dx < 0 ? 'swipeL' : 'swipeR');
  });
  addEventListener('dblclick', e => { if (input.mode === 'mouse' && !e.target.closest('button,.ui')) input.events.push('push'); });
  addEventListener('wheel', e => { if (input.mode === 'mouse') wheelDepth = Math.min(1.6, Math.max(0.5, wheelDepth - e.deltaY * 0.0012)); }, { passive: true });
  addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') { keyFingers = +e.key; keyUntil = performance.now() + 1400; }
    if (e.key === 'ArrowLeft') input.events.push('swipeL');
    if (e.key === 'ArrowRight') input.events.push('swipeR');
    if (e.key === 'Enter') input.events.push('push');
  });
}

/* ---------------- hands ---------------- */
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
  const opts = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 2,
    minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.5 });
  try { landmarker = await vision.HandLandmarker.createFromOptions(files, opts('GPU')); }
  catch { landmarker = await vision.HandLandmarker.createFromOptions(files, opts('CPU')); }
  input.mode = 'hand';
  onStatus('Ready');
}

const d2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function analyse(lm) {
  const size = d2(lm[0], lm[9]) || 0.001;
  const tips = [8, 12, 16, 20], pips = [6, 10, 14, 18];
  let ext = 0;
  tips.forEach((t, i) => { if (d2(lm[t], lm[0]) > d2(lm[pips[i]], lm[0]) * 1.12) ext++; });
  if (d2(lm[4], lm[5]) > size * 0.75 && d2(lm[4], lm[17]) > d2(lm[3], lm[17]) * 1.05) ext++;
  const curl = tips.reduce((s, t) => s + d2(lm[t], lm[0]), 0) / 4 / size;
  const pinchD = d2(lm[4], lm[8]) / size;
  const ang = Math.atan2(lm[17].y - lm[5].y, lm[17].x - lm[5].x);
  return { lm, size, ext, curl, pinchD, ang, cx: lm[9].x, cy: lm[9].y };
}

const hist = []; // [{t,size,x}]
let prevAng = null, prevTwoAng = null, swipeCD = 0, pushCD = 0, graspState = false;
let sx = null, sy = null;

function handFrame(now) {
  if (!landmarker || !video || video.readyState < 2) return;
  if (video.currentTime !== lastVideoT) {
    lastVideoT = video.currentTime;
    const res = landmarker.detectForVideo(video, now);
    raw = (res.landmarks || []).map(analyse).sort((a, b) => b.size - a.size);
  }
  input.present = raw.length > 0;
  input.hands = raw.map(h => h.lm.map(p => mapPt(1 - p.x, p.y)));
  if (!raw.length) { setGrasp(false, now); input.twistDelta = 0; prevAng = null; prevTwoAng = null; input.fingers = 0; return; }
  const h = raw[0];
  // grasp with hysteresis: fist (curled) or pinch
  const fist = graspState ? h.curl < 1.45 : h.curl < 1.2;
  const pinch = graspState ? h.pinchD < 0.5 : h.pinchD < 0.33;
  setGrasp(fist || pinch, now);
  input.open = h.ext >= 4 && h.curl > 1.6;
  input.fingers = raw.reduce((s, r) => s + r.ext, 0);
  input.depth = h.size / input.calibSize;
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
    input.depth = wheelDepth;
    input.hands = [];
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
