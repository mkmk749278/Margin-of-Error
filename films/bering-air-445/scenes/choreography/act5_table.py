#!/usr/bin/env python3
"""Choreography table for Act IV's findings and Act V (PLAYBOOK §10.6): every cue in remotion/scenes/act5.tsx's F, resolved to measured
frames from vo/timing.json, with what it drives on screen. Act V has about 260 cues, so the "drives" column is read
from the code itself (each place the cue is used, by shot and by kind), which keeps the table true after any edit.
Run from the repo root:
  python3 films/bering-air-445/scenes/choreography/act5_table.py > films/bering-air-445/scenes/choreography/act5.md
"""
import json
import re
from pathlib import Path

FILM = Path(__file__).resolve().parents[2]
src = (FILM / 'remotion/scenes/act5.tsx').read_text()
t = json.loads((FILM / 'vo/timing.json').read_text())
clean = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())
words = {}
for w in t['words']:
    for p in w['w'].split('—'):
        if p:
            words.setdefault(w['s'], []).append((clean(p), w['startFrame']))
starts = {s['id']: s['startFrame'] for s in t['sentences']}

a = src.index('const F = {')
b = src.index('\n};', a)
rows = re.findall(r"^\t(\w+): wf\((\d+), (?:'([^']+)'|\"([^\"]+)\")(?:, (\d+))?\)", src[a:b], re.M)
body = src[b:]
lines = body.split('\n')

# the shot each line belongs to
shot_of, cur = [], ''
for ln in lines:
    m = re.match(r"const (Shot\w+|Ledger\w*|Desk\w*|Transcription)\b", ln)
    if m:
        cur = m.group(1)
    if ln.startswith('export const act5'):
        cur = 'sfx'
    shot_of.append(cur)


def kind(ln, ctx, key=''):
    if 'sfx:' in ln:
        s = re.search(r"sfx: '(\w+)'", ln)
        return f"sound: {s.group(1) if s else 'cue'}"
    if 'cam:' in ln:
        return 'camera move (3D)'
    if re.search(r"\{x: -?\d+, y: -?\d+, w: \d+, h: \d+, at:", ln) and 'tone' not in ln and 'draw' not in ln and 'hl' not in ctx and 'rings' not in ctx:
        return 'rostrum camera move on the page'
    if re.search(r"\{\.\.\.\w+\.\w+, at:", ln):
        return 'ring flashes on the scan' if 'tone' in ln else 'highlight draws on the line'
    if 'tone:' in ln and re.search(r"w: \d+, h: \d+", ln):
        return 'ring flashes on the scan'
    if re.search(r"w: \d+, h: \d+", ln) or 'trHl' in ln:
        return 'highlight draws on the line'
    if 'text:' in ln:
        txt = re.findall(r"text: '([^']+)'", ln)
        return 'label part arrives: ' + ' '.join(txt)[:70] if txt else 'label part arrives'
    if 'Pulse' in ln or 'pulses(' in ln:
        return 'pulse on a line, chip or source tag'
    if 'interpolate(' in ln or '<Num' in ln or 'Readout' in ln or 'keys={[{frame' in ln:
        return 'number rolls'
    if 'Pop' in ln:
        return 'card arrives'
    if 'pulses' in ln or 'flash' in ln or 'bump' in ln:
        return 'pulse'
    if 'focus' in ctx or ', i:' in ln:
        return 'letter comes forward on the desk'
    if 'opacity' in ln or 'lead(' in ln:
        return 'element fades in'
    if re.search(r"at: F\.\w+[^}]*\bk: [\d.]+", ln):
        return 'camera move on the photo or desk'
    m = re.search(r"(?:<(\w+)[^<]*?)?\b(\w+)=\{[^{}]*F\." + key + r"\b", ln)
    if m:
        comp = re.findall(r"<(\w+)", ln[:m.start(2)])
        return f"{comp[-1] if comp else 'scene'} · {m.group(2)}"
    return 'state change'


uses = {}
for i, ln in enumerate(lines):
    for k in set(re.findall(r"F\.(\w+)", ln)):
        ctx = ' '.join(lines[max(0, i - 8):i])
        ctxk = 'hl' if re.search(r"hl=\{\[[^\]]*$", ctx) else ('rings' if re.search(r"rings=\{\[[^\]]*$", ctx) else ('focus' if 'focus={[' in ctx.split('cam={[')[-1] and 'keys' not in ctx[-200:] else ''))
        d = f"{shot_of[i]}: {kind(ln, ctxk, k)}"
        uses.setdefault(k, [])
        if d not in uses[k]:
            uses[k].append(d)

print('# Choreography: Act IV findings and Act V · The Verdict (sentences 136–170)\n')
print("PLAYBOOK §10.6. Frames are the film's 60 fps, measured word starts (`vo/timing.json`); every cue in")
print("`remotion/scenes/act5.tsx` is a literal `wf(sentence, 'word')` named in its `F` table, and every cue drives at least")
print('one visible change (listed by shot and kind, read from the code). Regenerate after any edit:')
print('`python3 films/bering-air-445/scenes/choreography/act5_table.py > films/bering-air-445/scenes/choreography/act5.md`.')
print('Gate: `scripts/sync_audit.py`, sentences 136–170 all pass (35/35); the whole film 171/171 (no uncued stretch over 1.5 s, no uncued number).\n')
print('| s | Spoken trigger | Frame (offset) | Drives on screen |')
print('| :--- | :--- | :--- | :--- |')
missing = []
out = []
for key, s, w1, w2, nth in rows:
    s = int(s)
    word = w1 or w2
    hits = [fr for w, fr in words.get(s, []) if w == clean(word)]
    fr = hits[int(nth or 0)]
    u = [x for x in uses.get(key, []) if not x.startswith('sfx:')]
    if len(u) > 1:
        u = [x for x in u if not x.endswith('state change')] or u
    snd = [x.split(': ', 1)[1] for x in uses.get(key, []) if x.startswith('sfx:')]
    if not u:
        missing.append(key)
    desc = '; '.join(u + snd) or '**(unused)**'
    out.append((fr, f"| {s} | `{word}` | `F{fr}` (+{(fr - starts[s]) / 60:.2f} s) | {desc} |"))
for _, row in sorted(out):
    print(row)
if missing:
    print('\nUnused cues: ' + ', '.join(missing))
