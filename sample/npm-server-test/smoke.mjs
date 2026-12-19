// Direct package smoke test (no HTTP). Writes out.wav next to this file.
// Requires Node 20+ and network on first run (model downloads from HF).
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import {
  speak, stream, listVoices, resolveModel, checkOnnxRuntime,
} from '@suarify/kecil-tts-1m';

const TEXT = 'Assalamualaikum, selamat pagi.';
const check = await checkOnnxRuntime();
assert.equal(check.ok, true, `onnxruntime-node unavailable: ${check.error || ''} ${check.suggestion || ''}`);
console.log('runtime:', check.info.backend, check.info.version);

const voices = listVoices();
assert.deepEqual(voices.map((v) => v.key), ['yati', 'michael', 'firdaus', 'nicole', 'sean']);
assert.equal(resolveModel('sean'), 'Suarify/kecil-tts-1m-sean');
console.log('voices:', voices.map((v) => `${v.key}=${v.defaultVersion}`).join(', '));

// one-shot speak
const { wav, audio, sampleRate } = await speak(TEXT, { voice: 'yati' });
assert.equal(sampleRate, 24000);
assert.ok(audio.length > 24000, 'expected >1s of audio');
const bytes = new Uint8Array(wav);
const tag = (b, o) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
const view = new DataView(wav);
assert.equal(tag(bytes, 0), 'RIFF');
assert.equal(tag(bytes, 8), 'WAVE');
assert.equal(view.getUint32(24, true), 24000);
writeFileSync(new URL('./out.wav', import.meta.url), Buffer.from(wav));
console.log(`speak: ${(audio.length / sampleRate).toFixed(2)}s -> out.wav`);

// streaming first chunk
let first = null;
for await (const chunk of stream('Selamat pagi.', { voice: 'sean' })) { first = chunk; break; }
assert.ok(first && first.length > 0, 'stream yielded no audio');
console.log(`stream: first chunk ${first.length} samples OK`);
console.log('npm server smoke test passed');
