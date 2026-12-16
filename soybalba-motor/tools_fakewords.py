# genera tiempos de palabra aproximados (2.9 palabras/s) para previsualizar escenas antes de tener la voz
import json, re, sys
src, vid = sys.argv[1], sys.argv[2]
text = re.sub(r'\[[^\]]*\]', ' ', open(src, encoding='utf8').read())
t, out = 0.3, []
for w in text.split():
    d = 0.22 + 0.035 * len(w); out.append({'text': w, 'start': round(t, 3), 'end': round(t + d, 3), 'type': 'word'}); t += d + (0.25 if w[-1] in '.?!…»' else 0.05)
json.dump({'words': out}, open(f'voz3d/{vid}_words.json', 'w'), ensure_ascii=False); print(vid, round(t, 1), 's', len(out), 'words')
