// Synthesized sound for The Clockwork Lighthouse: every effect is made
// with WebAudio oscillators and filtered noise. No audio files, no network.
let audioCtx = null;
let ambientNodes = null;

export function ensureAudio(muted) {
  if (muted) return null;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(freq, durMs, type, gainValue, whenMs = 0) {
  if (!audioCtx) return;
  try {
    const t0 = audioCtx.currentTime + whenMs / 1000;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainValue, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + durMs / 1000 + 0.05);
  } catch {
    // Sound is garnish: never let it break the game.
  }
}

export function playClick() {
  tone(620, 60, 'sine', 0.12);
}

export function playPickup() {
  tone(880, 90, 'sine', 0.14);
  tone(1318, 120, 'sine', 0.12, 70);
}

export function playSuccess() {
  tone(523, 120, 'triangle', 0.16);
  tone(659, 120, 'triangle', 0.16, 110);
  tone(784, 200, 'triangle', 0.18, 220);
}

export function playError() {
  tone(180, 160, 'square', 0.07);
}

export function playDoor() {
  tone(220, 90, 'triangle', 0.1);
  tone(330, 140, 'triangle', 0.1, 80);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((freq, i) => {
    tone(freq, 220, 'triangle', 0.16, i * 130);
  });
}

// Quiet looping sea ambience: filtered noise, started once per session.
export function startAmbient(muted) {
  if (muted || ambientNodes || !ensureAudio(muted)) return;
  try {
    const len = audioCtx.sampleRate * 2;
    const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    const gain = audioCtx.createGain();
    gain.gain.value = 0.035;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    src.start();
    ambientNodes = { src, gain };
  } catch {
    ambientNodes = null;
  }
}

export function stopAmbient() {
  if (!ambientNodes) return;
  try {
    ambientNodes.src.stop();
  } catch {
    // Already stopped.
  }
  ambientNodes = null;
}
