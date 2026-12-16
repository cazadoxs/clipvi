# prepara voz local: atempo 1.1 + loudnorm -> voz3d/<prefix>_<name>.mp3 y tiempos /1.1 -> voz3d/<vid>_words.json
import json, subprocess, sys
vid, name = sys.argv[1], sys.argv[2]; src = f'/mnt/user-data/uploads/Claudeproyect/voz_local/salida/{vid}'
pre = vid.split('_')[0]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src + '.wav', '-af', 'atempo=1.1,loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-b:a', '192k', f'voz3d/{pre}_{name}.mp3'], check=True)
d = json.load(open(src + '_words.json', encoding='utf8')); ws = d['words'] if isinstance(d, dict) else d
out = [{'text': w['text'].strip(), 'start': round(w['start'] / 1.1, 3), 'end': round(w['end'] / 1.1, 3), 'type': 'word'} for w in ws if w['text'].strip()]
json.dump({'words': out}, open(f'voz3d/{vid}_words.json', 'w'), ensure_ascii=False)
print(len(out), 'words, ends', out[-1]['end']); print(' '.join(w['text'] for w in out))
