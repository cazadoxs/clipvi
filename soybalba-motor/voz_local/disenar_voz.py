# Diseña una voz nueva desde una descripción (Qwen3-TTS VoiceDesign) y la guarda como referencia en voces\<nombre>.wav + .txt
# uso: .venv\Scripts\python disenar_voz.py <nombre> "<descripción de la voz>" "<frase de referencia en español>"
import sys, os, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
name, desc, text = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs('voces', exist_ok=True)
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cuda:0", dtype=torch.bfloat16)
for i in range(int(os.environ.get('N', '1'))):
    wavs, sr = m.generate_voice_design(text=text, language="Spanish", instruct=desc)
    out = f'voces/{name}.wav' if i == 0 else f'voces/{name}_{i}.wav'
    sf.write(out, wavs[0], sr); print('ok', out)
open(f'voces/{name}.txt', 'w', encoding='utf-8').write(text)
