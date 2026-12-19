// Client-side consumer test: everything comes from the npm package.
import {
  speak, stream, concatFloat32, encodeWav, SAMPLE_RATE,
  listVoices, downloadWav,
} from '@suarify/kecil-tts-1m';

const $ = (id) => document.getElementById(id);
const log = (m) => { $('log').textContent = m; };

for (const v of listVoices()) {
  const o = document.createElement('option');
  o.value = v.key; o.textContent = `${v.name} — ${v.sub}`;
  $('voice').appendChild(o);
}
$('voice').value = 'yati';

let currentWav = null;
function show(audio, sampleRate) {
  currentWav = encodeWav(audio, sampleRate);
  $('player').src = URL.createObjectURL(new Blob([currentWav], { type: 'audio/wav' }));
  $('downloadBtn').disabled = false;
  $('player').play().catch(() => log('Autoplay blocked — press play.'));
}

$('speakBtn').onclick = async () => {
  const btn = $('speakBtn');
  btn.disabled = true; log('Loading model…');
  try {
    const voice = $('voice').value, speed = Number($('speed').value);
    if ($('useStream').checked) {
      const chunks = [];
      for await (const c of stream($('text').value, { voice, speed })) {
        chunks.push(c);
        currentWav = encodeWav(concatFloat32(chunks), SAMPLE_RATE);
        $('downloadBtn').disabled = false;
      }
      show(concatFloat32(chunks), SAMPLE_RATE);
      log(`Streamed ${chunks.length} chunks OK`);
    } else {
      const r = await speak($('text').value, { voice, speed });
      show(r.audio, r.sampleRate);
      log(`Spoke ${(r.audio.length / r.sampleRate).toFixed(2)}s OK`);
    }
  } catch (e) {
    log('ERROR: ' + (e.message || e));
    console.error(e);
  } finally { btn.disabled = false; }
};

$('downloadBtn').onclick = () => {
  if (!currentWav) return;
  const name = `kecil-tts-1m-${$('voice').value}-client-test.wav`;
  downloadWav(currentWav, { filename: name });
  log(`Downloaded ${name}`);
};
