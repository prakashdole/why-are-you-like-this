// Tiny Web Audio synth for the site's sound effects.
let ctx;

function audio() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === 'suspended') {
    // Discard effects blocked before the first interaction so they don't all play later.
    if (navigator.userActivation?.hasBeenActive === false) return null;
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone({ freq = 440, to, dur = 0.15, type = 'sine', gain = 0.12, delay = 0 }) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise({ dur = 0.2, gain = 0.1, delay = 0, from = 4000, to = 400 }) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, t0);
  filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(t0);
}

export const SOUNDS = {
  boop: () => tone({ freq: 520, to: 780, dur: 0.09, type: 'triangle' }),
  pop: () => tone({ freq: 900, to: 260, dur: 0.07, type: 'square', gain: 0.05 }),
  bonk: () => tone({ freq: 190, to: 80, dur: 0.14, gain: 0.25 }),
  honk: () => {
    tone({ freq: 220, dur: 0.2, type: 'sawtooth', gain: 0.07 });
    tone({ freq: 277, dur: 0.2, type: 'sawtooth', gain: 0.05 });
  },
  tada: () => [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, dur: 0.18, type: 'triangle', delay: i * 0.09 })),
  sad: () => [392, 370, 349, 294].forEach((f, i) =>
    tone({ freq: f, to: f * 0.96, dur: i === 3 ? 0.7 : 0.28, type: 'sawtooth', gain: 0.05, delay: i * 0.3 })),
  drum: () => {
    for (let i = 0; i < 8; i++) noise({ dur: 0.05, gain: 0.08, delay: i * 0.045, from: 2500, to: 900 });
    tone({ freq: 140, to: 60, dur: 0.35, gain: 0.3, delay: 0.38 });
  },
  whoosh: () => noise({ dur: 0.35, gain: 0.12, from: 300, to: 5000 }),
  huss: () => [0, 0.32, 0.64].forEach((d) => noise({ dur: 0.22, gain: 0.09, delay: d, from: 1800, to: 700 })),
  organ: () => [262, 330, 392, 523].forEach((f) => tone({ freq: f, dur: 1.2, type: 'sine', gain: 0.05 })),
};

export function playSound(name) {
  try {
    SOUNDS[name]?.();
  } catch {
    // Audio is decoration. If the browser refuses, the joke still works silently.
  }
}
