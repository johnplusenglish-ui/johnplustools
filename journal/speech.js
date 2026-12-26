/* Turns speech into text on this device. The audio never leaves it:
   the only download is the speech model itself, once, then it is cached. */
const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const MODELS = {
  small: { id: 'onnx-community/whisper-small.en', opts: { device: 'wasm', dtype: 'q8' } },
  base:  { id: 'onnx-community/whisper-base.en',  opts: { device: 'wasm', dtype: 'q8' } }
};
let loading = {};

function load(which) {
  if (!loading[which]) {
    loading[which] = (async () => {
      const { pipeline, env } = await import(LIB);
      env.allowLocalModels = false;
      const files = {};
      return pipeline('automatic-speech-recognition', MODELS[which].id, {
        ...MODELS[which].opts,
        progress_callback: p => {
          if (p.status !== 'progress' || !p.total) return;
          files[p.file] = [p.loaded, p.total];
          let a = 0, b = 0;
          Object.values(files).forEach(f => { a += f[0]; b += f[1]; });
          postMessage({ type: 'loading', done: a, total: b });
        }
      });
    })();
    loading[which].catch(() => { delete loading[which]; });
  }
  return loading[which];
}

onmessage = async e => {
  const { type, id, which, audio } = e.data;
  try {
    const asr = await load(which);
    if (type === 'load') { postMessage({ type: 'ready', id }); return; }
    const out = await asr(audio, { max_new_tokens: 220 });
    postMessage({ type: 'text', id, text: out.text });
  } catch (err) {
    postMessage({ type: 'error', id, message: String(err && err.message || err) });
  }
};
