// Lieutenant Hale. An officer's face, forty times too calm, stretched over the front of something that has never been a person.
// It smiles. It moves its mouth when the radio talks. Near you the smile gets too wide, and then the face opens down the middle, and what looks out is what looked in at the window.
import { speaking } from './audio.js';

// an eye as it is with the lids pulled off: wet, and full of blood. The window in the control room uses the same one.
export function bloodEye(S = 1024, iris = false) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), C = 512; g.scale(S / 1024, S / 1024); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const q = g.createRadialGradient(C, C, 60, C, C, C); q.addColorStop(0, '#e6fff0'); q.addColorStop(0.62, '#c4f4d8'); q.addColorStop(0.86, '#5aa884'); q.addColorStop(1, '#1c5a42'); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = '#ff0000'; g.lineCap = 'round';
  const vein = (x, y, a, w, n) => { for (let k = 0; k < n; k++) { const d = Math.hypot(x - C, y - C); if (d < 196) return; const to = Math.atan2(C - y, C - x); a += (rnd() - 0.5) * 1.1; a += Math.atan2(Math.sin(to - a), Math.cos(to - a)) * 0.3; const nx = x + Math.cos(a) * 26, ny = y + Math.sin(a) * 26; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; w = Math.max(8, w * 0.9); if (rnd() < 0.3) vein(x, y, a + (rnd() < 0.5 ? -0.8 : 0.8), w * 0.75, n - k - 2); } };
  for (let k = 0; k < 17; k++) { const a = k / 17 * 6.283 + rnd() * 0.25; vein(C + Math.cos(a) * 500, C + Math.sin(a) * 500, a + Math.PI, 22 + rnd() * 12, 9 + (rnd() * 6 | 0)); }
  if (iris) { g.fillStyle = '#0a3020'; g.beginPath(); g.arc(C, C, 200, 0, 7); g.fill(); g.strokeStyle = '#2f9a6c'; g.lineWidth = 9; for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283; g.beginPath(); g.moveTo(C + Math.cos(a) * 90, C + Math.sin(a) * 90); g.lineTo(C + Math.cos(a) * 180, C + Math.sin(a) * 180); g.stroke(); } g.fillStyle = '#000'; g.beginPath(); g.ellipse(C, C, 52, 150, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(C - 70, C - 90, 30, 0, 7); g.fill(); }
  return cv;
}

// mouth: 0 a small polite smile, 1 speaking, 2 a smile with far too much room in it
function faceSkin(mouth) {
  const cv = document.createElement('canvas'); cv.width = 560; cv.height = 720; const g = cv.getContext('2d'); g.fillStyle = '#dfe8dc'; g.fillRect(0, 0, 560, 720); g.lineCap = 'round';
  // pulled tight: creases running from the features out to where it is fastened
  g.strokeStyle = 'rgba(70,96,84,.75)'; for (let k = 0; k < 22; k++) { const a = k / 22 * 6.283 + 0.1, r = k % 2 ? 150 : 190; g.lineWidth = 3 + k % 3; g.beginPath(); g.moveTo(280 + Math.cos(a) * r, 370 + Math.sin(a) * r * 1.25); g.quadraticCurveTo(280 + Math.cos(a + 0.05) * 230, 370 + Math.sin(a + 0.05) * 290, 280 + Math.cos(a) * 300, 370 + Math.sin(a) * 380); g.stroke(); }
  for (const s of [-1, 1]) { const x = 280 + s * 92;
    let q = g.createRadialGradient(x, 306, 20, x, 306, 92); q.addColorStop(0, 'rgba(30,48,40,.95)'); q.addColorStop(0.6, 'rgba(60,84,72,.7)'); q.addColorStop(1, 'rgba(60,84,72,0)'); g.fillStyle = q; g.fillRect(x - 95, 215, 190, 190);      // deep sockets
    q = g.createLinearGradient(x + s * 40, 0, x + s * 190, 0); q.addColorStop(0, 'rgba(60,84,72,0)'); q.addColorStop(1, 'rgba(50,72,62,.8)'); g.fillStyle = q; g.beginPath(); g.ellipse(x + s * 110, 470, 95, 150, s * 0.25, 0, 7); g.fill();   // hollow cheeks
    g.save(); g.beginPath(); g.moveTo(x - 56, 308); g.quadraticCurveTo(x, 262, x + 56, 304); g.quadraticCurveTo(x, 350, x - 56, 308); g.closePath(); g.fillStyle = '#fbfffb'; g.fill(); g.clip(); g.fillStyle = '#2a3f36'; g.beginPath(); g.arc(x, 299, 21, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(x, 299, 9, 0, 7); g.fill(); g.restore();   // open a little too far: there is white all the way round
    g.strokeStyle = '#0c1411'; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 58, 308); g.quadraticCurveTo(x, 260, x + 58, 304); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 54, 312); g.quadraticCurveTo(x, 352, x + 54, 308); g.stroke(); g.beginPath(); g.moveTo(x - 46, 346); g.quadraticCurveTo(x, 378, x + 46, 342); g.stroke();
    g.strokeStyle = '#1a2420'; g.lineWidth = 15; g.beginPath(); g.moveTo(x - s * 52, 240); g.quadraticCurveTo(x + s * 10, 226, x + s * 64, 246); g.stroke();
    g.fillStyle = '#1a2420'; g.beginPath(); g.ellipse(280 + s * 22, 428, 11, 7, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#6f8a7c'; g.lineWidth = 7; g.beginPath(); g.moveTo(262, 320); g.quadraticCurveTo(250, 390, 246, 412); g.stroke();
  const W = [118, 112, 205][mouth], up = [500, 498, 430][mouth], H = [0, 46, 92][mouth], y0 = 506;                                                                                               // the mouth
  g.fillStyle = '#000'; g.beginPath(); g.moveTo(280 - W, up); g.quadraticCurveTo(280, y0 + 46, 280 + W, up); g.quadraticCurveTo(280, y0 + 74 + H * 1.5, 280 - W, up); g.fill();
  if (mouth) { g.save(); g.clip(); g.fillStyle = '#f4fff4'; const n = mouth === 2 ? 17 : 9, tw = W * 2 / n; for (let i = 0; i < n; i++) { const x = 280 - W + i * tw, u = (x + tw / 2 - 280) / W, y = up + (y0 + 46 - up) * (1 - u * u) * 0.5; g.fillRect(x + 2, y - 8, tw - 4, mouth === 2 ? 50 : 26); if (mouth === 2) { const yb = up + (y0 + 74 + H * 1.5 - up) * (1 - u * u) * 0.5; g.fillRect(x + 2, yb - 38, tw - 4, 60); } } g.restore(); }
  g.strokeStyle = '#33463c'; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(280 + s * (W + 12), up - 26); g.quadraticCurveTo(280 + s * (W + 30), up + 4, 280 + s * (W + 6), up + 34); g.stroke(); }
  if (mouth === 2) { g.strokeStyle = '#ff0000'; g.lineWidth = 9; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(280 + s * (W - 8 + k * 9), up + 6 + k * 5); g.lineTo(280 + s * (W + 4 + k * 12), up + 60 + k * 34); g.stroke(); } }                 // it has torn at the corners
  return cv;
}

export function makeHale(THREE, o = {}) {
  const g = new THREE.Group(), L = (c, x = {}) => new THREE.MeshLambertMaterial({ color: c, ...x }), B = c => new THREE.MeshBasicMaterial({ color: c }), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const HIDE = L(o.hide ?? 0x4a7462), SKIN = L(0xcfd8cc), COAT = L(o.coat ?? 0x24382f, { side: THREE.DoubleSide }), BK = B(0), RED = B(o.blood ?? 0xff0000), TOOTH = L(0xf0fff0, { emissive: 0x506058 });
  const mesh = (par, geo, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); par.add(q); return q; }, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const head = new THREE.Group(); g.add(head);
  // what the face is stretched over: a head as wide as a doorway, ribbed and lumpy, with no features of its own
  { const q = new THREE.SphereGeometry(1.08, 36, 26), P = q.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(y, x), k = 1 + 0.035 * Math.sin(a * 14) + 0.05 * Math.sin(a * 5 + z * 6); P.setXYZ(i, x * k, y * k * 0.98, z * 0.7); } q.computeVertexNormals(); mesh(head, q, HIDE, 0, 0.02, -0.62); }
  // under the face: a pit, a ring of teeth, and the eye
  const in1 = new THREE.Group(); head.add(in1); const pit = mesh(in1, new THREE.SphereGeometry(0.6, 24, 18), BK, 0, 0, -0.02); pit.scale.set(1, 1.28, 0.42);
  const et = new THREE.CanvasTexture(bloodEye(512, true)); et.colorSpace = THREE.SRGBColorSpace; const eg = new THREE.SphereGeometry(0.29, 28, 20); { const P = eg.attributes.position, U = eg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) / 0.6, 0.5 + P.getY(i) / 0.6); }
  const eye = mesh(in1, eg, new THREE.MeshBasicMaterial({ map: et }), 0, 0.02, 0.12);
  const fangs = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, len = 0.26 + (i * 7 % 5) * 0.05, p = new THREE.Group(); p.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.64, 0.12); p.rotation.order = 'ZXY'; p.rotation.z = a + Math.PI / 2; in1.add(p); const t = mesh(p, new THREE.ConeGeometry(0.036, len, 6), TOOTH, 0, len / 2, 0); t.userData.k = i; fangs.push(p); }
  const MEAT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); q.fillStyle = '#1a0000'; q.fillRect(0, 0, 256, 256); q.strokeStyle = o.blood === undefined ? '#ff0000' : '#8a8a8a'; for (let i = 0; i < 46; i++) { q.lineWidth = 2 + i % 5; q.beginPath(); q.moveTo(128 + (i % 2 ? 1 : -1) * 128, i * 5.6); q.quadraticCurveTo(128, i * 5.6 + ((i * 37) % 50) - 25, 128, i * 5.6 + ((i * 17) % 30)); q.stroke(); } return new THREE.CanvasTexture(c); })();
  // THE FACE, in two halves, hung on hinges at the ears
  const tex = [0, 1, 2].map(k => { const t = new THREE.CanvasTexture(faceSkin(k)); t.colorSpace = THREE.SRGBColorSpace; return t; }), FM = new THREE.MeshLambertMaterial({ map: tex[0] });
  const RX = 0.62, RY = 0.76, RZ = 0.46, front = (x, y) => RZ * Math.sqrt(Math.max(0, 1 - (x / RX) ** 2 - (y / RY) ** 2)), bump = (x, y, z, cx, cy, r, d) => d * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r)) * (z > 0 ? 1 : 0), eyes = [];
  const halves = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * RX, 0, 0); head.add(h);
    const q = new THREE.SphereGeometry(1, 26, 34, s < 0 ? -0.12 : Math.PI / 2, Math.PI / 2 + 0.12), P = q.attributes.position, U = q.attributes.uv;
    for (let i = 0; i < P.count; i++) { let x = P.getX(i) * RX, y = P.getY(i) * RY, z = P.getZ(i) * RZ; U.setXY(i, clamp(0.5 + x / 1.26, 0, 1), clamp(0.5 + y / 1.56, 0, 1));
      const nose = Math.exp(-((x / 0.075) ** 2)) * (y > -0.16 && y < 0.2 ? (0.2 - y) / 0.36 : y <= -0.16 ? Math.max(0, 1 - (-0.16 - y) / 0.05) : 0); z += z > 0 ? nose * 0.13 : 0; z += bump(x, y, z, s * 0.27, -0.06, 0.13, 0.05) + bump(x, y, z, 0, -0.5, 0.16, 0.06) - bump(x, y, z, s * 0.2, 0.12, 0.1, 0.05); if (y < -0.2) x *= 1 - (-0.2 - y) * 0.42;
      P.setXYZ(i, x - s * RX, y, z); }
    q.computeVertexNormals(); mesh(h, q, FM); const inside = mesh(h, q, new THREE.MeshBasicMaterial({ map: MEAT, side: THREE.BackSide })); inside.scale.setScalar(0.995);
    const pin = mesh(h, new THREE.SphereGeometry(0.017, 8, 6), B(0xffffff), s * 0.207 - s * RX, 0.132, front(0.207, 0.132) - 0.035); eyes.push(pin);
    for (let k = 0; k < 5; k++) { const a = (-1.0 + k / 4 * 1.75), ex = Math.cos(a) * RX * s, ey = Math.sin(a) * RY, c = mesh(head, new THREE.CylinderGeometry(0.02, 0.05, 0.4, 6), SKIN, ex * 1.24, ey * 1.18, -0.02); c.rotation.z = Math.atan2(ey, ex) - Math.PI / 2; mesh(head, new THREE.SphereGeometry(0.04, 7, 6), BK, ex * 1.5, ey * 1.42, 0.03); }   // cords of its own skin, tied back
    return h; });
  // his cap
  const cap = new THREE.Group(); cap.position.set(0, 0.52, 0.02); cap.scale.setScalar(1.08); head.add(cap); { const top = mesh(cap, new THREE.CylinderGeometry(0.66, 0.5, 0.2, 34), L(0xf0f4ee, { emissive: 0x2c3a32 }), 0, 0.27, 0.02); top.scale.z = 0.86; const band = mesh(cap, new THREE.CylinderGeometry(0.5, 0.5, 0.17, 34), L(0x101a16), 0, 0.1, 0.02); band.scale.z = 0.88; const v = mesh(cap, new THREE.CylinderGeometry(0.5, 0.5, 0.035, 30, 1, false, -1.25, 2.5), L(0x18241f), 0, 0.02, 0.17); v.rotation.x = 0.32; mesh(cap, new THREE.OctahedronGeometry(0.085), B(0xeafff0), 0, 0.15, 0.48).scale.z = 0.4; for (const s of [-1, 1]) { const w = mesh(cap, new THREE.BoxGeometry(0.15, 0.03, 0.03), B(0xeafff0), s * 0.12, 0.13, 0.46); w.rotation.z = s * 0.4; } }
  // a greatcoat it has filled, and what the sleeves let out
  { const q = new THREE.CylinderGeometry(0.42, 1.35, 3.4, 30, 8, true), P = q.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getX(i), P.getZ(i)), f = 1 + 0.06 * Math.sin(a * 8); P.setX(i, P.getX(i) * f); P.setZ(i, P.getZ(i) * f * 0.6); } q.computeVertexNormals(); mesh(g, q, COAT, 0, -2.35, -0.55); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) mesh(g, new THREE.SphereGeometry(0.05, 8, 6), B(0xbfe8d0), s * (0.17 + k * 0.03), -1.05 - k * 0.34, -0.1 + k * 0.1); }
  const seg = (par, a, r0, r1, m) => { const c = mesh(par, new THREE.CylinderGeometry(r1, r0, a, 8), m, 0, 0, a / 2); c.rotation.x = Math.PI / 2; return c; };
  const arms = []; for (const s of [-1, 1]) for (const row of [0, 1]) { const a = new THREE.Group(); a.position.set(s * (0.62 + row * 0.1), -0.55 - row * 0.5, -0.75); g.add(a); seg(a, 1.25, 0.12, 0.075, row ? HIDE : COAT); const f = new THREE.Group(); f.position.z = 1.25; a.add(f); seg(f, 1.3, 0.065, 0.042, SKIN); mesh(f, new THREE.SphereGeometry(0.075, 8, 6), SKIN);
    const hd = new THREE.Group(); hd.position.z = 1.3; f.add(hd); mesh(hd, new THREE.SphereGeometry(0.09, 10, 8), SKIN, 0, 0, 0.05).scale.set(1.15, 0.5, 1.3); const fingers = []; for (let k = 0; k < 5; k++) { const p = new THREE.Group(); p.position.set((k - 2) * 0.042, 0, 0.12 - (k === 0 || k === 4 ? 0.05 : 0)); p.rotation.y = (k - 2) * 0.2; hd.add(p); seg(p, 0.24, 0.02, 0.016, SKIN); const p2 = new THREE.Group(); p2.position.z = 0.24; p.add(p2); seg(p2, 0.24, 0.016, 0.006, SKIN); fingers.push([p, p2]); }
    arms.push({ a, f, hd, fingers, s, row }); }
  const glow = new THREE.PointLight(o.light ?? 0xb8ffe0, 0, 5, 1.4); glow.position.set(0, -0.15, 1.35); g.add(glow);
  let open = 0, reach = 0, mouth = 0, mt = 0;
  return { g, head, glow,
    // open: 0 a polite face, 0.35 a smile too wide, 1 the face hanging open in two halves. reach: how far the arms have come up toward you
    pose(wantOpen, wantReach, dt, tt) { open += (wantOpen - open) * Math.min(1, dt * 12); reach += (wantReach - reach) * Math.min(1, dt * 5); const split = clamp((open - 0.4) / 0.6, 0, 1), s2 = split * split * (3 - 2 * split);
      if ((mt -= dt) < 0) { mt = 0.07 + Math.random() * 0.09; mouth = open > 0.3 || reach > 0.45 ? 2 : speaking() && Math.random() < 0.6 ? 1 : 0; if (FM.map !== tex[mouth]) FM.map = tex[mouth]; }
      halves.forEach((h, i) => { const s = i ? 1 : -1; h.rotation.y = s * s2 * 1.12; h.rotation.z = -s * s2 * 0.12 + Math.sin(tt * 27 + i) * 0.03 * s2; h.position.x = s * (RX + s2 * 0.2); }); in1.visible = s2 > 0.02; eye.rotation.set(Math.sin(tt * 3.1) * 0.12, Math.sin(tt * 2.3) * 0.2, 0); eye.position.z = 0.02 + s2 * 0.14; fangs.forEach((p, i) => { p.rotation.x = 0.9 - s2 * (1.25 + 0.2 * Math.sin(tt * 19 + i)); });
      cap.rotation.x = -s2 * 0.5; cap.position.y = 0.52 + s2 * 0.2; eyes.forEach(e => e.scale.setScalar(1 + reach * 0.35)); head.rotation.z = Math.sin(tt * 0.7) * 0.1 * (1 - s2) + s2 * 0.06 * Math.sin(tt * 33) + (1 - reach) * 0.16; head.rotation.y = Math.sin(tt * 0.5) * 0.06;                       // he holds it a little to one side, as if listening
      arms.forEach(({ a, f, hd, fingers, s, row }, i) => { const w = Math.sin(tt * (1.1 + row * 0.3) + i * 2) * 0.06; a.rotation.set(0.35 - row * 0.5 + w - reach * 0.35, s * (1.15 - reach * 0.75 + row * 0.1), 0); f.rotation.set(-0.5 + row * 0.75 + reach * 0.3, -s * (0.85 - reach * 0.35), 0); hd.rotation.x = 0.35 - reach * 0.5; fingers.forEach(([p, p2], k) => { p.rotation.x = 0.1 + Math.sin(tt * 2.2 + k + i) * 0.09; p2.rotation.x = 0.55 - reach * 0.25 + Math.sin(tt * 2.2 + k * 0.8 + i) * 0.12; }); }); } };
}
