# Genera la locución de un guion con una voz ya diseñada (clonación desde voces\<voz>.wav, Qwen3-TTS Base).
# uso: .venv\Scripts\python hablar.py <voz> guion.txt salida.wav
# En el guion, cada línea es un trozo; una línea puede empezar por [tono] (p. ej. [susurrando], [emocionado]) que se ignora en el texto.
# Luego saca tiempos por palabra con faster-whisper -> salida_words.json ({"words":[{text,type,start,end}]})
import sys, os, re, json, torch, numpy as np, soundfile as sf
from qwen_tts import Qwen3TTSModel
voz, guion, out = sys.argv[1], sys.argv[2], sys.argv[3]
ref, ref_text = f'voces/{voz}.wav', open(f'voces/{voz}.txt', encoding='utf-8').read()
lines = [l.strip() for l in open(guion, encoding='utf-8') if l.strip()]
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cuda:0", dtype=torch.bfloat16)
parts, sr = [], 24000
for l in lines:
    t = re.sub(r'^\[[^\]]*\]\s*', '', l)
    wavs, sr = m.generate_voice_clone(text=t, language="Spanish", ref_audio=ref, ref_text=ref_text)
    parts.append(wavs[0]); parts.append(np.zeros(int(sr * .12), dtype=wavs[0].dtype))
sf.write(out, np.concatenate(parts), sr); print('audio', out)
del m; torch.cuda.empty_cache()
from faster_whisper import WhisperModel
w = WhisperModel("large-v3-turbo", device="cuda", compute_type="float16")
import torchaudio.functional as AF
a16 = AF.resample(torch.tensor(np.concatenate(parts)).float(), sr, 16000).numpy()
segs, _ = w.transcribe(a16, language="es", word_timestamps=True, initial_prompt=' '.join(re.sub(r'^\[[^\]]*\]\s*', '', l) for l in lines))
words = [{"text": x.word.strip(), "type": "word", "start": round(x.start, 3), "end": round(x.end, 3)} for s in segs for x in s.words]
json.dump({"words": words}, open(out.rsplit('.', 1)[0] + '_words.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('words', len(words))
