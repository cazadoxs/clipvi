# python3 conv_local.py <vid>: salida local (wav + words) -> voz3d/<vid>.mp3 (atempo 1.12) + words /1.12
import sys, json, subprocess
vid = sys.argv[1]; S = '/mnt/user-data/uploads/Claudeproyect/voz_local/salida'; K = 1.12
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{S}/{vid}.wav', '-af', f'atempo={K}', '-b:a', '160k', f'voz3d/{vid}.mp3'], check=True)
d = json.load(open(f'{S}/{vid}_words.json', encoding='utf-8')); ws = d['words'] if isinstance(d, dict) else d
out = [{'text': w['text'].strip(), 'type': 'word', 'start': round(w['start'] / K, 3), 'end': round(w['end'] / K, 3)} for w in ws if w.get('type', 'word') == 'word' and w['end'] - w['start'] > .005]
json.dump({'words': out}, open(f'voz3d/{vid}_words.json', 'w'), ensure_ascii=False)
print(vid, len(out), out[-1]['end'], ' '.join(w['text'] for w in out))
