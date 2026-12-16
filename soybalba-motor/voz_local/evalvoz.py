import sys, torch, numpy as np, soundfile as sf, torchaudio.functional as AF
from faster_whisper import WhisperModel
w = WhisperModel('large-v3-turbo', device='cuda', compute_type='float16')
for f in sys.argv[1:]:
    a, sr = sf.read(f, dtype='float32'); a16 = AF.resample(torch.tensor(a), sr, 16000).numpy()
    print(f, '|', ' '.join(s.text for s in w.transcribe(a16, language='es')[0]))
