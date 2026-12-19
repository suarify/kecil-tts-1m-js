# npm server test — Kecil TTS 1M

Standalone Node.js test that installs `@suarify/kecil-tts-1m` from the public
npm registry (not from this repo) and exercises server-side synthesis.

```bash
npm install
npm test     # direct speak/stream smoke test -> out.wav
npm start    # HTTP server: POST /speak { "text": "...", "voice": "sean" }
```

Requires Node 20+ and network on first run (the ~1 MB voice model downloads
from Hugging Face, then runs fully offline).

Demo: [GitHub Pages](https://suarify.github.io/kecil-tts-1m-js/) ·
[HF Space](https://huggingface.co/spaces/Suarify/kecil-tts-1mb) ·
[npm](https://www.npmjs.com/package/@suarify/kecil-tts-1m)
