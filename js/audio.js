// TANGAN — synthesized SFX, ambient beds, and voice (ElevenLabs MP3 if present, else browser TTS).
let ac = null, master = null, amb = null;
export function unlock() {
  if (ac) { ac.resume(); return; }
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = 0.8; master.connect(ac.destination);
}
const now = () => ac.currentTime;

function tone(freq, dur = 0.3, { type = 'sine', vol = 0.3, attack = 0.005, slide = 0, delay = 0, dest } = {}) {
  if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = now() + delay;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur = 0.4, { vol = 0.3, freq = 1200, q = 1, type = 'bandpass', delay = 0, attack = 0.005 } = {}) {
  if (!ac) return;
  const len = Math.ceil(ac.sampleRate * dur), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = now() + delay;
  s.buffer = buf; f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}

export const sfx = {
  click: () => tone(1800, 0.05, { type: 'square', vol: 0.08 }),
  tick: () => tone(2600, 0.03, { type: 'square', vol: 0.05 }),
  clank: () => { tone(90, 0.6, { type: 'triangle', vol: 0.5, slide: 0.6 }); noise(0.25, { vol: 0.3, freq: 600 }); },
  grind: () => noise(0.7, { vol: 0.25, freq: 220, q: 0.7, attack: 0.1 }),
  rumble: () => { tone(45, 2.2, { type: 'sawtooth', vol: 0.25, attack: 0.4 }); noise(2, { vol: 0.2, freq: 120, type: 'lowpass', attack: 0.5 }); },
  hiss: (d = 1) => noise(d, { vol: 0.2, freq: 5000, type: 'highpass', attack: 0.1 }),
  spark: () => { for (let i = 0; i < 6; i++) noise(0.05, { vol: 0.35, freq: 3000 + Math.random() * 3000, delay: i * 0.06 }); },
  whoosh: () => noise(0.6, { vol: 0.2, freq: 800, q: 0.5, attack: 0.2 }),
  solve: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.6, { vol: 0.12, delay: i * 0.09 })),
  wrong: () => tone(140, 0.35, { type: 'sawtooth', vol: 0.15, slide: 0.7 }),
  bell: (vol = 0.25) => [1, 2.76, 5.4, 8.93].forEach((m, i) => tone(1180 * m, 2.2 / (i + 1), { vol: vol / (i + 1) })),
  gong: () => { tone(98, 4, { vol: 0.4 }); tone(196.5, 3, { vol: 0.15 }); tone(104, 4, { vol: 0.2 }); },
  saron: f => { tone(f, 1.2, { type: 'triangle', vol: 0.3 }); tone(f * 2.01, 0.6, { vol: 0.08 }); },
  note: f => { tone(f, 0.9, { vol: 0.2 }); tone(f * 2, 0.5, { vol: 0.05 }); },
  ping: () => { tone(1400, 1.6, { vol: 0.15 }); tone(1400, 1.6, { vol: 0.05, delay: 0.35 }); },
  thud: () => { tone(60, 0.5, { vol: 0.6, slide: 0.5 }); noise(0.2, { vol: 0.3, freq: 200, type: 'lowpass' }); },
  tap: () => { tone(320, 0.08, { type: 'square', vol: 0.15 }); noise(0.05, { vol: 0.2, freq: 900 }); },
  heartbeat: () => { tone(55, 0.18, { vol: 0.5 }); tone(50, 0.2, { vol: 0.4, delay: 0.22 }); },
  scare: () => { noise(1.2, { vol: 0.9, freq: 900, q: 0.3 }); tone(80, 1.2, { type: 'sawtooth', vol: 0.5, slide: 3 }); tone(1100, 0.8, { type: 'square', vol: 0.2, slide: 0.4 }); },
  beep: () => tone(880, 0.12, { type: 'square', vol: 0.08 }),
  hum: () => tone(220, 0.4, { type: 'sawtooth', vol: 0.06, slide: 1.5 }),
  death: () => { tone(200, 2.5, { type: 'sawtooth', vol: 0.3, slide: 0.15 }); noise(2, { vol: 0.4, freq: 300, attack: 0.02 }); },
};

/* ambient: a few detuned oscillators + filtered noise, per room */
export function ambient(spec) {
  stopAmbient();
  if (!ac || !spec) return;
  const g = ac.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(spec.vol || 0.12, now() + 3); g.connect(master);
  const nodes = [];
  for (const f of spec.drones || []) {
    const o = ac.createOscillator(); o.type = spec.wave || 'sine'; o.frequency.value = f;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.05 + Math.random() * 0.15; lg.gain.value = f * 0.01;
    lfo.connect(lg); lg.connect(o.frequency); o.connect(g); o.start(); lfo.start(); nodes.push(o, lfo);
  }
  if (spec.noise) {
    const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = spec.noise;
    const ng = ac.createGain(); ng.gain.value = 0.5; s.connect(f); f.connect(ng); ng.connect(g); s.start(); nodes.push(s);
  }
  amb = { g, nodes, timer: spec.pulse ? setInterval(spec.pulse, spec.pulseEvery || 6000) : null };
}
export function stopAmbient() {
  if (!amb) return;
  const a = amb; amb = null;
  clearInterval(a.timer);
  a.g.gain.linearRampToValueAtTime(0, now() + 1);
  setTimeout(() => a.nodes.forEach(n => { try { n.stop(); } catch {} }), 1200);
}

/* voice: try audio/<room>/<ID>.mp3, fall back to speechSynthesis; always subtitle */
let subsEl = null, subsTimer = 0, current = null;
export function bindSubs(el) { subsEl = el; }
export function say(room, id, line, voice = {}) {
  if (!line) return;
  const shown = line.sub ? `${line.text}<em>${line.sub}</em>` : line.text;
  if (subsEl) {
    subsEl.innerHTML = `<b>${voice.label || ''}</b>${shown}`;
    subsEl.classList.add('on');
    clearTimeout(subsTimer);
    subsTimer = setTimeout(() => subsEl.classList.remove('on'), Math.max(3500, line.text.length * 85));
  }
  stopVoice();
  const a = new Audio(`audio/${room}/${id}.mp3`);
  current = a;
  const fb = () => {};   // silent: subtitle only until its recording exists
  a.onerror = fb; a.onplay = () => duck(true); a.onended = a.onpause = () => duck(false); a.play().catch(fb);
}
function tts(text, v) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\s*[-\u2014]\s*/g, ', '));
  u.lang = v.lang || 'en-GB'; u.pitch = v.pitch ?? 1; u.rate = v.rate ?? 0.95; u.volume = 1;
  const pick = speechSynthesis.getVoices().find(x => x.lang.startsWith(u.lang.slice(0, 2)));
  if (pick) u.voice = pick;
  speechSynthesis.speak(u);
}
export const speaking = () => !!current && !current.paused && !current.ended && current.currentTime > 0;
export function stopVoice() {
  if (current) { current.pause(); current = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/* music: a real track if audio/music/<name>.mp3 exists, else a sparse generative slendro pattern (never a drone) */
let mus = null;
export function music(name, vol = 0.45, bed = 'dalang') {
  stopMusic();
  const a = new Audio(`audio/music/${name}.mp3`); a.loop = true; a.volume = 0;
  const m = mus = { a, timer: null };
  const fade = () => { let v = 0; const iv = setInterval(() => { v = Math.min(vol, v + 0.02); a.volume = v; if (v >= vol || mus !== m) clearInterval(iv); }, 80); };
  const fallback = () => {
    if (mus !== m || m.timer || bed === 'none') return;
    let i = 0;
    if (bed === 'sub') m.timer = setInterval(() => { if (!ac) return; i++; if (i % 9 === 0) { tone(1320, 2.4, { vol: 0.05 }); tone(1320, 2.4, { vol: 0.018, delay: 0.5 }); } if (i % 5 === 0) noise(2.5, { vol: 0.07, freq: 90, type: 'lowpass', attack: 0.8 }); if (Math.random() < 0.12) tone(48 + Math.random() * 20, 2.5, { type: 'sawtooth', vol: 0.05, slide: 0.8, attack: 0.5 }); }, 900);
    else if (bed === 'seance') { const N = [220, 261.6, 329.6, 311.1, 392, 440, 523.2]; m.timer = setInterval(() => { if (!ac) return; i++; if (i % 12 === 0) { tone(55, 6, { vol: 0.08, attack: 1.5 }); tone(82.4, 6, { vol: 0.04, attack: 2 }); } if (Math.random() < 0.3) { const f = N[Math.floor(Math.random() * N.length)] * 2; tone(f, 1.8, { vol: 0.03 }); tone(f * 2.76, 0.7, { vol: 0.008 }); } }, 800); }
    else if (bed === 'vault') m.timer = setInterval(() => { if (!ac) return; i++; if (i % 8 === 0) { tone(55, 3.5, { vol: 0.14, attack: 0.3 }); tone(82.5, 3, { vol: 0.06 }); } if (i % 8 === 4) noise(0.5, { vol: 0.08, freq: 140, type: 'lowpass' }); if (Math.random() < 0.18) { const f = [660, 880, 990][Math.floor(Math.random() * 3)]; tone(f, 1.4, { vol: 0.025 }); tone(f * 2.7, 0.5, { vol: 0.008 }); } }, 700);
    else if (bed === 'halcyon') { const N = [220, 277.2, 329.6, 415.3, 493.9]; m.timer = setInterval(() => { if (!ac) return; i++; if (i % 16 === 0) tone(55, 7, { vol: 0.07, attack: 2 }); tone(N[(i * 3) % 5] * (i % 8 < 4 ? 1 : 2), 0.5, { type: 'triangle', vol: 0.022 }); if (i % 7 === 0) tone(1760, 1.2, { vol: 0.012 }); }, 380); }
    else { const S = [147, 169, 194, 223, 256, 294, 338, 388];
    m.timer = setInterval(() => {
      if (!ac) return; i++;
      if (i % 16 === 0) { tone(73.5, 5, { vol: 0.16 }); tone(147.6, 4, { vol: 0.05 }); }
      if (i % 4 === 0) tone(S[(i / 4 * 3) % 5], 2.2, { type: 'triangle', vol: 0.05 });
      if (Math.random() < 0.55) { const f = S[3 + Math.floor(Math.random() * 5)]; tone(f * 2, 1.6, { vol: 0.035 }); tone(f * 4.02, 0.8, { vol: 0.012 }); }
    }, 620); }
  };
  a.onerror = fallback;
  a.play().then(fade).catch(fallback);
}
export function stopMusic() { if (!mus) return; const m = mus; mus = null; clearInterval(m.timer); m.a.pause(); }
export function duck(on) { if (mus && !mus.timer) mus.a.volume = on ? 0.18 : 0.45; }

/* recorded one-shots: audio/sfx/<name>.mp3 if present, otherwise the synth stand-in */
const samples = {};
// give a room its own recorded versions of the shared effects (each falls back to the synth if the file is missing)
let ORIG = null;
export function skin(map = {}) {
  ORIG ??= { ...sfx };
  for (const k in ORIG) sfx[k] = map[k] ? (...a) => sample(map[k], () => ORIG[k](...a), typeof a[0] === 'number' ? Math.min(1, 0.35 + a[0]) : 0.9) : ORIG[k];
  Object.values(map).forEach(n => sample(n, null, 0));
}
export function sample(name, fallback, vol = 0.9, rate = 1) {
  let e = samples[name];
  if (!e) { e = samples[name] = { ok: null, a: new Audio(`audio/sfx/${name}.mp3`) }; e.a.oncanplaythrough = () => e.ok = true; e.a.onerror = () => e.ok = false; e.a.load(); }
  if (e.ok) { const c = e.a.cloneNode(); c.volume = vol; c.preservesPitch = false; c.playbackRate = rate; c.play().catch(() => {}); return c; }
  fallback?.(); return null;
}

/* a controllable hiss (radio static stand-in) */
export function noiseLoop() {
  if (!ac) return null;
  const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.4; g.gain.value = 0.2;
  s.connect(f); f.connect(g); g.connect(master); s.start();
  return { set volume(v) { g.gain.value = v * 0.5; }, pause() { try { s.stop(); } catch {} } };
}

// A second layer of music that is only heard when something is close. Rooms set a danger level from 0 to 1 each frame; this fades the layer to match.
// Just before a big scare a room can call hush(): everything but the scare itself drops away for a moment.
let threat = null, hushT = 0;
export function tension(id, level) {
  if (!threat || threat.id !== id) { if (threat) threat.el.pause(); const el = new Audio(`audio/music/${id}_threat.mp3`); el.loop = true; el.volume = 0; threat = { id, el, ok: true, v: 0 }; el.addEventListener('error', () => { threat.ok = false; }); }
  if (!threat.ok) return; const now = performance.now(), quiet = now < hushT;
  threat.v += ((quiet ? 0 : Math.max(0, Math.min(1, level))) - threat.v) * (quiet ? 0.5 : 0.04); threat.el.volume = Math.min(1, threat.v * 0.85);
  if (threat.v > 0.02 && threat.el.paused) threat.el.play().catch(() => {}); else if (threat.v <= 0.02 && !threat.el.paused && level <= 0) threat.el.pause();
  if (master) master.gain.value += ((quiet ? 0.12 : 0.8) - master.gain.value) * (quiet ? 0.4 : 0.05);
}
export function hush(ms = 1200) { hushT = performance.now() + ms; }
export function stopTension() { if (threat) { threat.el.pause(); threat.v = 0; } }
