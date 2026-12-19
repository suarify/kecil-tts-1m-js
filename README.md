# @suarify/kecil-tts-1m

<img src="sample/client-side-testing/avatar-yati.png" alt="Kecil TTS 1M Yati avatar" width="160" />

[![npm version](https://img.shields.io/npm/v/@suarify/kecil-tts-1m)](https://www.npmjs.com/package/@suarify/kecil-tts-1m)
[![license](https://img.shields.io/npm/l/@suarify/kecil-tts-1m)](LICENSE)

**Links:** [npm](https://www.npmjs.com/package/@suarify/kecil-tts-1m) · [GitHub Pages demo](https://suarify.github.io/kecil-tts-1m-js/) · [Hugging Face 1M Space](https://huggingface.co/spaces/Suarify/kecil-tts-1mb) · [8 MB original](https://github.com/suarify/kecil-tts-js)

Malay text to speech for browsers and Node.js, with sub-1 MB voices. Each voice is one ONNX file under 1 MB (about 0.99 MB), distilled from the 8 MB Kecil TTS voices, so pages load almost instantly and synthesis runs on the device. No API key, no account, no per-request cost.

This package is maintained separately from [`@suarify/kecil-tts`](https://www.npmjs.com/package/@suarify/kecil-tts) (the 8 MB voices). The API is the same; only the default models differ.

## Why Kecil TTS 1M

- Tiny download: under 1 MB per voice, about 88% smaller than the 8.47 MB originals.
- Private by design: synthesis runs locally with WebGPU or WASM, so typed text and audio do not leave the device.
- No GPU needed: one CPU thread is enough for kiosks, edge devices and older laptops.
- Malay, properly localized: normalization and G2P are built in, including everyday Malaysian English words.
- Five speakers: Yati, Michael, Firdaus, Nicole and Sean.

Good fits include IVR and call-centre prompts, voice bots, kiosks, offline helpers, accessible reading, e-learning and Node.js services that need speech without a cloud dependency.

## Try it

[![Kecil TTS 1M GitHub Pages demo](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/screenshot-gh-1m.jpg)](https://suarify.github.io/kecil-tts-1m-js/)

[![Kecil TTS 1M Hugging Face demo](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/screenshot-hf-1m.jpg)](https://huggingface.co/spaces/Suarify/kecil-tts-1mb)

Open the [GitHub Pages demo](https://suarify.github.io/kecil-tts-1m-js/) or the [Hugging Face 1M Space](https://huggingface.co/spaces/Suarify/kecil-tts-1mb) to type Malay text and listen in the browser.

### Sample audio

All five speakers saying the same greeting, **"Assalamualaikum, selamat pagi."** Each clip is the raw output of that voice's 1M model at 24 kHz mono, with no effects applied.

| Voice | Sample |
| --- | --- |
| **Yati** (default, female) | [▶ Listen — 2.3 s](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/audio/assalamualaikum-selamat-pagi-yati.wav) |
| **Michael** (male) | [▶ Listen — 2.2 s](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/audio/assalamualaikum-selamat-pagi-michael.wav) |
| **Firdaus** (male) | [▶ Listen — 2.2 s](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/audio/assalamualaikum-selamat-pagi-firdaus.wav) |
| **Nicole** (female) | [▶ Listen — 2.4 s](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/audio/assalamualaikum-selamat-pagi-nicole.wav) |
| **Sean** (male) | [▶ Listen — 2.2 s](https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/audio/assalamualaikum-selamat-pagi-sean.wav) |

The clips can be regenerated with [`scripts/make-audio-samples.py`](scripts/make-audio-samples.py).

## Get started

```bash
npm i @suarify/kecil-tts-1m
```

```js
import { speak } from '@suarify/kecil-tts-1m';

const { wav, sampleRate } = await speak(
  'Selamat pagi, boleh saya bantu encik hari ini?',
  { voice: 'yati', speed: 1 }
);

// Browser
new Audio(URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))).play();
// Node.js
// import { writeFileSync } from 'node:fs';
// writeFileSync('out.wav', Buffer.from(wav));
```

### Streaming

```js
import { stream, concatFloat32, encodeWav, SAMPLE_RATE } from '@suarify/kecil-tts-1m';

const chunks = [];
for await (const pcm of stream('Assalamualaikum, ini adalah ujian.', { voice: 'sean' })) {
  chunks.push(pcm);
}
const wav = encodeWav(concatFloat32(chunks), SAMPLE_RATE);
```

For a full agent guide with use cases, voice tables, effect knobs and examples, read [SKILL.md](SKILL.md).

## Voices

<p align="center">
  <a href="https://huggingface.co/spaces/Suarify/kecil-tts-1mb?voice=yati"><img src="https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/avatars/avatar-yati.png" alt="Yati" width="72" /></a>
  <a href="https://huggingface.co/spaces/Suarify/kecil-tts-1mb?voice=michael"><img src="https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/avatars/avatar-michael.png" alt="Michael" width="72" /></a>
  <a href="https://huggingface.co/spaces/Suarify/kecil-tts-1mb?voice=nicole"><img src="https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/avatars/avatar-nicole.png" alt="Nicole" width="72" /></a>
  <a href="https://huggingface.co/spaces/Suarify/kecil-tts-1mb?voice=firdaus"><img src="https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/avatars/avatar-firdaus.png" alt="Firdaus" width="72" /></a>
  <a href="https://huggingface.co/spaces/Suarify/kecil-tts-1mb?voice=sean"><img src="https://raw.githubusercontent.com/suarify/kecil-tts-1m-js/main/docs/avatars/avatar-sean.png" alt="Sean" width="72" /></a>
</p>

| Voice key | Model | Size |
| --- | --- | --- |
| `yati` (default) | `Suarify/kecil-tts-1m-yati` | 992 KB |
| `michael` | `Suarify/kecil-tts-1m-michael` | 990 KB |
| `firdaus` | `Suarify/kecil-tts-1m-firdaus` | 992 KB |
| `nicole` | `Suarify/kecil-tts-1m-nicole` | 994 KB |
| `sean` | `Suarify/kecil-tts-1m-sean` | 987 KB |

```js
import { listVoices, listVersions, resolveModel } from '@suarify/kecil-tts-1m';
console.log(listVoices());
console.log(listVersions('yati'));
console.log(resolveModel('sean'));
```

## Effects

Effects mirror the 1M demo knobs. Presets: `No effects`, `Warm + presence`, `Brighter`, `Haas double`, `Chorus thick`, `Drag tail`, `Small room`, `Smooth the robot`.

```js
const { wav } = await speak('Selamat malam.', {
  voice: 'nicole',
  speed: 0.9,
  effects: { preset: 'Small room', prG: 4, rvM: 0.18 },
});
```

## Malay front end

Normalization and G2P are bundled. No lexicon files to serve. Settings match the model cards: stress disabled, `r` preserved, glide diphthongs, final `a`.

```js
import { normalize, createG2P } from '@suarify/kecil-tts-1m';
const text = normalize('Harga RM1,250.50, 3 hari lepas.');
const g2p = createG2P();
const ids = g2p.tokens(g2p.phonemize(text));
```

Sean additionally uses the demo name overrides (`sean` = `ʃon`, `suarify` = `suarifaj`) when loaded through this package.

## API

- `speak`, `stream`, `speakPCM`, `loadTTS`
- `KecilTTS` / `Suaradee`, `from_pretrained`
- `encodeWav`, `concatFloat32`, `downloadWav`
- `applyEffects`, `listFxParameters`, `listFxPresets`, `FX_DEFAULTS`
- `normalize`, `createG2P`, `G2P`, `chunk`
- `listVoices`, `listVersions`, `resolveModel`
- `VOICES`, `VOICE_VERSIONS`
- `runtimeInfo`, `checkOnnxRuntime`

Common options include `voice`, `version`, `model`, `speed`, `effects`, `device`, `dtype`, `progressCallback`.

## Testing samples

- [`sample/client-side-testing`](sample/client-side-testing) browser demo (same page as GitHub Pages).
- [`sample/npm-client-test`](sample/npm-client-test) standalone npm frontend test (`npm i` + `npm start`).
- [`sample/npm-server-test`](sample/npm-server-test) standalone npm server test (`npm i` + `npm test` / `npm start`).
- [`docs/audio`](docs/audio) five WAV samples of all voices saying "Assalamualaikum, selamat pagi."

## Server-side ONNX

Node inference uses the native `onnxruntime-node` binding, Node 20+. Call `checkOnnxRuntime()` at startup. Browsers use WASM or WebGPU and need no native runtime.

## Technical specifications

| Spec | Value |
| --- | --- |
| Model file | ~0.99 MB int8 ONNX per voice |
| Output | 24 kHz mono |
| Inputs | `input_ids` int64 [1, T] and `speed` float32 [1] |
| Runtime | WebGPU or WASM in the browser, ONNX Runtime in Node.js |
| Voices | 5 speakers (1M v2) |
| Cost | one file, fully offline, no server or API cost |
| vs 8 MB originals | about 88% smaller download |

The 1M v2 decoder was trained on hidden states from the matching compact teacher models; timing, pitch and consonant emphasis (C 1.6) are retained from the source voices. Quality is below the 8 MB models — see each model card for measured error rates. Sean 1M v2 measured 9.86% mean CER vs 7.48% for its Sean2 INT8 source on 46 Malay dev prompts (Scicom Tiny STT).

## Known limitations

- Long or rare words, names, acronyms and English loanwords can be mispronounced because the G2P is rule based.
- The 1M models are smaller and less natural than the 8 MB Kecil voices. Use the 8 MB package when quality matters more than download size.
- Sean's source has no separate weights license on its card; see [NOTICE](NOTICE).
- Synthetic speech should be disclosed to listeners.

Built by [Suarify](https://suarify.my). See [NOTICE](NOTICE) for credits and model terms.
