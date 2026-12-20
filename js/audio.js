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
  a.onerror = () => { if (current === a) tts(line.text, voice); };
  a.play().catch(() => { if (current === a) tts(line.text, voice); });
}
function tts(text, v) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\s*[-\u2014]\s*/g, ', '));
  u.lang = v.lang || 'en-GB'; u.pitch = v.pitch ?? 1; u.rate = v.rate ?? 0.95; u.volume = 1;
  const pick = speechSynthesis.getVoices().find(x => x.lang.startsWith(u.lang.slice(0, 2)));
  if (pick) u.voice = pick;
  speechSynthesis.speak(u);
}
export function stopVoice() {
  if (current) { current.pause(); current = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
