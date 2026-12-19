# SKILL.md — @suarify/kecil-tts-1m

Agent guide for Malay text-to-speech with the sub-1 MB Kecil TTS 1M voices in browsers and Node.js. No API key, no server; synthesis runs locally.

## Install

```bash
npm i @suarify/kecil-tts-1m
```

Node 20+ for server-side inference (`onnxruntime-node`). Browsers use WASM/WebGPU.

## One-shot speech

```js
import { speak } from '@suarify/kecil-tts-1m';

const { wav, audio, sampleRate } = await speak(
  'Selamat pagi, boleh saya bantu encik hari ini?',
  { voice: 'yati', speed: 1 }
);

// Browser playback
new Audio(URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))).play();

// Node.js save
import { writeFileSync } from 'node:fs';
writeFileSync('out.wav', Buffer.from(wav));
```

## Voices

| Key | Gender | Model | Note |
| --- | --- | --- | --- |
| `yati` | female | `Suarify/kecil-tts-1m-yati` | Default. Distilled from Yati v0.5. |
| `michael` | male | `Suarify/kecil-tts-1m-michael` | Distilled from Michael v0.3.1. |
| `firdaus` | male | `Suarify/kecil-tts-1m-firdaus` | Distilled from Firdaus v0.1. |
| `nicole` | female | `Suarify/kecil-tts-1m-nicole` | Distilled from Nicole v0.2. |
| `sean` | male | `Suarify/kecil-tts-1m-sean` | Distilled from Sean2 Malay. Name overrides applied. |

Each voice file is ~0.99 MB int8 ONNX, 24 kHz mono. Quality is below the 8 MB `@suarify/kecil-tts` models; prefer that package when quality matters more than download size.

```js
import { listVoices, listVersions, resolveModel } from '@suarify/kecil-tts-1m';
listVoices();            // all speakers + versions
listVersions('sean');    // [{ id, label }]
resolveModel('yati');    // 'Suarify/kecil-tts-1m-yati'
```

## Streaming (lowest latency)

```js
import { stream, concatFloat32, encodeWav, SAMPLE_RATE } from '@suarify/kecil-tts-1m';

const chunks = [];
for await (const pcm of stream('Assalamualaikum, selamat pagi.', { voice: 'sean' })) {
  chunks.push(pcm);       // play each chunk immediately for live playback
}
const wav = encodeWav(concatFloat32(chunks), SAMPLE_RATE);
```

## Repeated calls

```js
import { loadTTS } from '@suarify/kecil-tts-1m';
const tts = await loadTTS({ voice: 'nicole', progressCallback: (p) => console.log(p) });
const { audio, sampleRate } = await tts.speak('Selamat malam.', { speed: 0.95 });
```

## Options

Common options: `voice`, `version`, `model` (explicit HF repo id), `speed` (0.5–2, default 1), `pause`, `firstMax`, `effects`, `device` (`auto`/`webgpu`/`wasm`/`cpu`), `dtype` (default `q8`), `progressCallback`.

## Effects

```js
const { wav } = await speak('Selamat malam.', {
  voice: 'nicole', speed: 0.9,
  effects: { preset: 'Small room', prG: 4, rvM: 0.18 },
});
```

Presets: `No effects`, `Warm + presence`, `Brighter`, `Haas double`, `Chorus thick`, `Drag tail`, `Small room`, `Smooth the robot`. Knobs include `bdG`, `prG`, `aiG`, `exM`, `l2G`, `l2D`, `l2M`, `l2R`, `l2P`, `ecM`, `ecT`, `ecF`, `rvM`, `rvD`, `mG`. Use `listFxPresets()` / `listFxParameters()` to discover them. Effects are stateful: use `speak`/`speakPCM`, not `stream`, when applying them, or collect chunks and call `applyEffects` yourself.

## Malay front end

```js
import { normalize, createG2P } from '@suarify/kecil-tts-1m';
const text = normalize('Harga RM1,250.50, 3 hari lepas.');
const g2p = createG2P();
const phonemes = g2p.phonemize(text);
const ids = g2p.tokens(phonemes);   // int ids, 0 at both ends
```

Settings must match training: stress off, `r` preserved, glide diphthongs, final `a`. Keep sentences short; spell names the way they should be read.

## Download helper (browser)

```js
import { speak, downloadWav } from '@suarify/kecil-tts-1m';
const { wav } = await speak('Selamat pagi.');
downloadWav(wav, { filename: 'selamat-pagi.wav' });
```

## Runtime check (Node)

```js
import { checkOnnxRuntime } from '@suarify/kecil-tts-1m';
const r = await checkOnnxRuntime();
if (!r.ok) throw new Error(r.suggestion);
```

## Limits

- Synthetic speech: disclose to listeners.
- Names, amounts, English words and long sentences are the weak spots.
- Sean source weights have no separate license stated on the card; see NOTICE in the repo before redistribution.
