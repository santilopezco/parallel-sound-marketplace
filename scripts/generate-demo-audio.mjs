// Genera 4 audios de demostración (WAV) para los previews de "Sonidos".
// Uso: node scripts/generate-demo-audio.mjs
// Reemplázalos por los previews reales de la productora.
import { mkdirSync, writeFileSync } from "node:fs";

const RATE = 22050;
const SECONDS = 8;

function wav(samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.max(-1, Math.min(1, s)) * 32767, i * 2));
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}

const hz = (n) => 440 * 2 ** ((n - 69) / 12);

function render(fn) {
  return Array.from({ length: RATE * SECONDS }, (_, i) => fn(i / RATE));
}

// 1. Beat urbano (kick + hat a ~95 BPM)
const beat = 60 / 95;
const demo1 = render((t) => {
  const pos = t % beat, half = t % (beat / 2);
  const kick = Math.sin(2 * Math.PI * (50 + 120 * Math.exp(-pos * 30)) * pos) * Math.exp(-pos * 8);
  const hat = (Math.random() * 2 - 1) * Math.exp(-half * 60) * 0.2;
  const bass = Math.sin(2 * Math.PI * hz(33) * t) * 0.25 * Math.exp(-pos * 2);
  return (kick * 0.8 + hat + bass) * 0.8;
});

// 2. Pads de alabanza (acorde mayor con trémolo suave)
const demo2 = render((t) => {
  const chord = [60, 64, 67, 72].map((n) => Math.sin(2 * Math.PI * hz(n) * t) + 0.3 * Math.sin(4 * Math.PI * hz(n) * t));
  const env = Math.min(1, t / 2) * Math.min(1, (SECONDS - t) / 2);
  return (chord.reduce((a, b) => a + b) / 6) * env * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.5 * t));
});

// 3. Riser cinematográfico
const demo3 = render((t) => {
  const f = 80 * 2 ** (t / 2);
  const env = t / SECONDS;
  return (Math.sin(2 * Math.PI * f * t) * 0.5 + (Math.random() * 2 - 1) * 0.15 * env) * env;
});

// 4. Arpegio en La menor
const notes = [57, 60, 64, 69, 64, 60];
const step = 60 / 96 / 2;
const demo4 = render((t) => {
  const idx = Math.floor(t / step) % notes.length, pos = t % step;
  const lead = Math.sin(2 * Math.PI * hz(notes[idx]) * t) * Math.exp(-pos * 6) * 0.5;
  const kickPos = t % (step * 2);
  const kick = Math.sin(2 * Math.PI * (55 + 100 * Math.exp(-kickPos * 30)) * kickPos) * Math.exp(-kickPos * 10) * 0.6;
  return lead + kick;
});

mkdirSync("public/audio", { recursive: true });
[demo1, demo2, demo3, demo4].forEach((s, i) => writeFileSync(`public/audio/demo-${i + 1}.wav`, wav(s)));
console.log("Audios demo generados en public/audio/");
