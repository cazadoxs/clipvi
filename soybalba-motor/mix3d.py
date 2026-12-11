# python3 mix3d.py <vid> [music_gain] — mezcla voz ElevenLabs + música suave + SFX y saca out/<vid>.mp4
import sys, json, subprocess, os, glob
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio
SR = audio.SR
vid = sys.argv[1]; gain = float(sys.argv[2]) if len(sys.argv) > 2 else .45; music = sys.argv[3] if len(sys.argv) > 3 else 'tender'
meta = json.load(open(f'build/{vid}_meta.json'))
mp3 = [f for f in glob.glob(f'voz3d/{vid.split("_")[0]}_*.mp3')][0]
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True)
v = np.frombuffer(r.stdout, dtype=np.float32)
n = int(meta['dur'] * SR)
voice = np.zeros(n, np.float32); i = int(meta['lead'] * SR); voice[i:i + len(v)] = v[:n - i]
voice.tofile(f'build/{vid}_voice.f32')
ev = json.load(open(f'build/{vid}_sfx.json'))
audio.mix(vid, music, ev, gain)
os.makedirs('out', exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'build/{vid}_video.mp4', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', f'build/{vid}_mix.f32',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart', f'out/{vid}.mp4'], check=True)
print('OK', f'out/{vid}.mp4')
