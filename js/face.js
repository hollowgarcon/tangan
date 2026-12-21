// TANGAN — your face. Three things are read from it: whether your eyes are open, where your head is, and (for one photograph) how frightened you look.
// It runs beside the hand tracker on the same camera picture, less often than the hands do, and slows itself down on a slow machine. If it cannot start, the game carries on without it:
// everything that can be done by closing your eyes can also be done by covering the camera.
// The two models come with the game, and from Google if they were left out of the copy you are running.
const here = f => new URL('../models/' + f, import.meta.url).href;
const FACE_MODEL = [here('face_landmarker.task'), 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'];
const PERSON_MODEL = [here('selfie_segmenter.tflite'), 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite'];
const load = async (make, urls) => { for (const u of urls) for (const d of /[?&]cpu/.test(location.search) ? ['CPU'] : ['GPU', 'CPU']) { try { return await make({ modelAssetPath: u, delegate: d }); } catch { /* try the next */ } } return null; };

export const face = {
  state: 'off',          // 'off' | 'loading' | 'ready' | 'failed'
  present: false,        // a face is in the picture
  seen: 0,               // 0..1, how reliably it has been there lately. Below about a half, nothing should depend on it
  score: 0,              // how shut the eyes look, 0..1
  shut: false,           // eyes shut right now
  shutT: 0,              // for how many seconds
  blinks: 0,             // total blinks so far (rooms compare this with the last number they saw)
  lean: { x: 0, y: 0, z: 0 },   // where your head is, -1..1: right, up, toward the screen
  yaw: 0,                // turned to your right (+) or left (-)
  away: false,           // looking over your shoulder, or out of the picture
  over: false,           // a hand laid over your own eyes
  blocked: false,        // a hand held up between your face and the camera: your eyes cannot be read, so nothing is concluded from them
  box: null,             // {x, y, d}: point between your eyes and the distance between their outer corners, in the mirrored picture (0..1)
  fright: 0,             // open mouth, raised brows, wide eyes
  ms: 0,                 // how long one reading takes
  every: 2,              // read one camera frame in this many
};
let lm = null, seg = null, segBusy = false, base = 0.12, shutAt = null, c0 = null, lastT = 0, lostT = 0, smooth = null, yawHold = 0, n = 0;
try { shutAt = +localStorage.getItem('tangan_eyes') || null; } catch {}

export async function initFace(vision, files) {
  face.state = 'loading';
  lm = await load(baseOptions => vision.FaceLandmarker.createFromOptions(files, { baseOptions, runningMode: 'VIDEO', numFaces: 1, outputFaceBlendshapes: true, minFaceDetectionConfidence: 0.5, minFacePresenceConfidence: 0.5, minTrackingConfidence: 0.5 }), FACE_MODEL);
  face.state = lm ? 'ready' : 'failed';
  initFace.v = [vision, files];
}
// The last box needs to know which part of the picture is you, so that something can stand behind you. Loaded only when that box is opened.
export async function initPerson() {
  if (seg || segBusy || !initFace.v) return !!seg; segBusy = true;
  const [vision, files] = initFace.v; seg = await load(baseOptions => vision.ImageSegmenter.createFromOptions(files, { baseOptions, runningMode: 'VIDEO', outputCategoryMask: false, outputConfidenceMasks: true }), PERSON_MODEL);
  segBusy = false; return !!seg;
}
// calls back with (Float32Array, width, height), or not at all
export function person(video, now, cb) { if (!seg) return false; try { seg.segmentForVideo(video, now, r => { const m = r.confidenceMasks?.[0]; if (m) cb(m.getAsFloat32Array(), m.width, m.height); }); return true; } catch { return false; } }

// how shut the eyes must look to count as shut: halfway between this person's open and closed, once the shopkeeper has seen both
const cut = () => shutAt ? base + (shutAt - base) * 0.55 : Math.max(0.38, base + 0.26);
export function learnShut(v) { if (v > base + 0.15) { shutAt = v; try { localStorage.setItem('tangan_eyes', String(v)); } catch {} } }

export function faceFrame(video, now, hands) {
  if (!lm || (n++ % face.every)) return;
  const dt = Math.min(0.5, (now - lastT) / 1000 || 0.03); lastT = now;
  const t0 = performance.now(); let res; try { res = lm.detectForVideo(video, now); } catch { return; }
  face.ms += ((performance.now() - t0) - face.ms) * 0.1; face.every = face.ms > 45 ? 6 : face.ms > 24 ? 4 : face.ms > 13 ? 3 : 2;
  const L = res.faceLandmarks?.[0], asp = (video.videoWidth || 4) / (video.videoHeight || 3);
  { const bx = L ? { x: 1 - (L[33].x + L[263].x) / 2, y: (L[33].y + L[263].y) / 2, d: Math.hypot((L[33].x - L[263].x) * asp, L[33].y - L[263].y) || 0.1 } : face.box; face.over = !!bx && !!hands && hands.some(h => near(h.lm, bx, asp)); face.blocked = !face.over && !!bx && !!hands && hands.some(h => h.lm.some(q => Math.abs(1 - q.x - bx.x) * asp < bx.d * 0.8 && Math.abs(q.y - bx.y) < bx.d * 0.45)); }
  if (face.blocked) { face.away = false; face.shut = false; face.shutT = 0; if (!L) return; }
  face.present = !!L; face.seen += ((L ? 1 : 0) - face.seen) * Math.min(1, dt / 3);
  if (!L) { lostT += dt; face.away = lostT > 0.25 && face.seen > 0.3; if (lostT > 0.8) { face.shut = false; face.shutT = 0; } return; }
  lostT = 0;
  const p = i => [1 - L[i].x, L[i].y], a = p(33), b = p(263), nose = p(1), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot((a[0] - b[0]) * asp, a[1] - b[1]) || 0.1;
  face.box = { x: mx, y: my, d };
  // turned: the nose slides away from the middle of the eyes. Held for a moment, so that a glance is not a turn
  const yaw = (nose[0] - mx) * asp / d; face.yaw += (yaw - face.yaw) * 0.5; yawHold = Math.abs(face.yaw) > 0.42 ? yawHold + dt : 0; face.away = !face.blocked && yawHold > 0.15;
  // eyes
  const B = {}; for (const c of res.faceBlendshapes?.[0]?.categories || []) B[c.categoryName] = c.score;
  const s = ((B.eyeBlinkLeft || 0) + (B.eyeBlinkRight || 0)) / 2; face.score = s;
  if (!face.away && !face.blocked) { base += (s - base) * (s < base ? 0.12 : s < base + 0.12 ? 0.015 : 0); base = Math.min(0.4, base);
    const was = face.shut; face.shut = was ? s > cut() * 0.78 : s > cut(); if (face.shut) face.shutT = was ? face.shutT + dt : dt / 2; else { if (was) face.blinks++; face.shutT = 0; } }
  face.fright = (B.jawOpen || 0) + ((B.eyeWideLeft || 0) + (B.eyeWideRight || 0)) * 0.8 + (B.browInnerUp || 0) * 0.6 + (B.mouthStretchLeft || 0) * 0.5;
  // lean: measured against where you usually sit, which drifts slowly with you
  const q = { x: mx * asp, y: my, d }; c0 ??= { ...q }; for (const k in c0) c0[k] += (q[k] - c0[k]) * Math.min(1, dt / 22);
  const c = v => Math.max(-1, Math.min(1, v)), w = { x: c((q.x - c0.x) / d / 1.5), y: c(-(q.y - c0.y) / d / 1.2), z: c((q.d / c0.d - 1) * 3) };
  smooth ??= { ...w }; for (const k in w) { const e = w[k] - smooth[k]; smooth[k] += e * Math.min(1, 0.18 + Math.abs(e) * 1.4); } Object.assign(face.lean, smooth);
}
// a hand over your own eyes: at your face's distance (so no bigger than a hand beside a face is) and lying across the eye line
function near(P, F, asp) { const size = Math.hypot((P[0].x - P[9].x) * asp, P[0].y - P[9].y); if (size > F.d * 1.3) return false; let k = 0; for (const i of [5, 6, 7, 9, 10, 11, 13, 14, 17, 18]) if (Math.abs(1 - P[i].x - F.x) * asp < F.d * 1.1 && Math.abs(P[i].y - F.y) < F.d * 0.6) k++; return k >= 3; }
export function recentre() { c0 = null; smooth = null; }
