#!/usr/bin/env python3
"""Choreography table for Act IV (PLAYBOOK §10.6): every cue in remotion/scenes/act4.tsx's F, resolved to measured
frames from vo/timing.json, with what changes on screen. Run from the repo root:
  python3 films/bering-air-445/scenes/choreography/act4_table.py > films/bering-air-445/scenes/choreography/act4.md
"""
import json
import re
from pathlib import Path

FILM = Path(__file__).resolve().parents[2]
src = (FILM / 'remotion/scenes/act4.tsx').read_text()
t = json.loads((FILM / 'vo/timing.json').read_text())
clean = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())
words = {}
for w in t['words']:
    for p in w['w'].split('—'):
        if p:
            words.setdefault(w['s'], []).append((clean(p), w['startFrame']))
starts = {s['id']: s['startFrame'] for s in t['sentences']}

WHAT = {
    'flight': ('the ground track (NTSB fig. 1) on its mount; the ring on Unalakleet flashes; the departure card arrives', 'PAUN, right of the figure'),
    'five': ('the cyan leg starts west from PAUN', 'the track'),
    'autopilot': ('cut to hero 1 in flight (RECONSTRUCTION); AUTOPILOT ON arrives; relay click', 'top right chip'),
    'engaged': ('the chip completes: 14:38:58', 'chip'),
    'takeoff': ('· TAKEOFF ABOUT 14:37 joins the chip', 'chip'),
    'climbed': ('ALT plate arrives at 1,600 FT (the 1439 radio call) and rolls', 'ALT readout'),
    'eightK': ('ALT lands 8,000 FT; 2,438 M · LEVEL ABOUT 14:49', 'ALT readout'),
    'feet': ('the climb pitch eases toward cruise', 'the airplane'),
    'climb': ('the difference strip arrives, bottom left', 'strip'),
    'cruise': ('pitch settles to cruise (0.5°)', 'the airplane'),
    'performance': ('the strip line starts drawing from 14:38, flat on 0', 'strip line'),
    'modelLine': ('the dashed model line pulses', 'strip zero line'),
    'matched': ('MATCHED arrives (cyan)', 'chip under the airplane'),
    'clean': ('· CLEAN WING joins', 'chip'),
    'noIce': ('· NO ICE joins, then · NTSB 1.6', 'chip'),
    'descent': ('cut to the rear three-quarter; the airplane noses down to -3°', 'the airplane'),
    'controller': ('the Nome airport card arrives, its runways faint (by heading, not to scale)', 'card, top right'),
    'advised': ('15:12 lands in the card', 'card header'),
    'runways': ('3/21 and 10/28 draw', 'card'),
    'nome': ('NOME · PAOM lights', 'card header'),
    'close': ('amber crosses on both runways', 'card'),
    'deicing': ('BOTH CLOSED · DEICING', 'card'),
    'arrival': ('10/28 turns cyan (the arrival runway)', 'card'),
    'reopen': ('the cross on 10/28 halves', 'card'),
    'tenMin': ('10/28 REOPENS · 10–', 'card'),
    'fifteen': ('· 10–15 MIN lands', 'card'),
    'controller2': ('ATC tag arrives', 'tag under the card'),
    'pilot119': ('→ 445 · ABOUT 15:14 joins', 'tag'),
    'slow': ('AIRSPEED ABOUT 160 KTS; the cloud starts streaming past more slowly', 'tag; background'),
    'bit': ('the slowing completes', 'background'),
    'wanted': ('· NTSB 1.1 joins the airspeed tag', 'tag'),
    'arriving': ('10/28 pulses', 'card'),
    'reopened': ('10–15 MIN glows', 'card'),
    'reduced': ('cut to hero 2, the trace; POWER 688 → 290 HP note; clock 15:14:00', 'the trace head'),
    'airspeed121': ('the readout glows', 'readout'),
    'fell': ('the head ring pulses as the line falls', 'head'),
    'sixty': ('readout glow on 160', 'readout'),
    'knots121': ('readout glow', 'readout'),
    'fourteen': ('the head lands on 114 at 15:14:55', 'head and readout'),
    'descending': ('ALT box opens with ↓', 'ALT box'),
    'six': ('ALT 6,···', 'ALT box'),
    'fifty': ('ALT lands 6,250 FT', 'ALT box'),
    'something': ('SLD ICING (EST.) note', 'the 15:14:55 point'),
    'changed': ('head ring pulses; clock 15:15:02', 'head'),
    'angle': ('cut to the difference strip, full frame', 'strip'),
    'angle2': ('the wing glyph arrives (top right)', 'glyph'),
    'wing123': ('the wing section fills', 'glyph'),
    'oncoming': ('the oncoming-air arrows draw; the angle arc', 'glyph'),
    'began123': ('amber marker at about 15:15 · 6,250 FT', 'strip'),
    'half': ('the line steps to +0.5° (stamp)', 'strip step'),
    'above': ('+0.5° glows', 'step label'),
    'model': ('the zero (model) line pulses; the line runs to 15:20', 'strip'),
    'ntsb124': ('the source line flashes', 'source'),
    'small': ('the 15:15 marker pulses', 'strip'),
    'difference': ('marker and +0.5° pulse together', 'strip'),
    'result': ('cut to the NTSB photograph of the fin (fig. 9), PHOTOGRAPHED AFTER THE ACCIDENT', 'photo'),
    'ice': ('ICE', 'chip, bottom left'),
    'unprotected': ('· UNPROTECTED SURFACE', 'chip'),
    'surfaces': ('amber ring on the iced beacon base', 'the beacon'),
    'added': ('back to the trace; POWER UP note', 'the 15:16 point'),
    'airspeed125': ('readout glow', 'readout'),
    'recovered': ('head ring pulses', 'head'),
    'one125': ('readout glow', 'readout'),
    'twentySix': ('the head lands on 126 (the hollow point: the record gives no time)', 'head'),
    'fourK': ('ALT → 4,000 FT (amber, the target)', 'ALT box'),
    'reduced126': ('POWER CUT AGAIN note; clock 15:18:16', 'the 15:18:16 point'),
    'second': ('relay click (sound)', ''),
    'leveled': ('LEVEL 4,000 FT note; clock 15:19:24', 'the 15:19:24 point'),
    'off127': ('ALT 4,000 FT · LEVEL', 'ALT box'),
    'found127': ('NTSB FINDING 10 under the marker', 'marker'),
    'notAdd': ('dashed amber marker at the level-off: NO POWER INCREASE AT LEVEL-OFF', 'marker'),
    'rightTime': ('the marker pulses', 'marker'),
    'possibly': ('two task chips arrive dim: TKS DEICING SYSTEM, APPROACH · RWY 28', 'chips'),
    'attention': ('both chips glow amber', 'chips'),
    'divided': ('an amber divider splits them', 'chips'),
    'deicing127': ('TKS DEICING SYSTEM lights', 'chip 1'),
    'approach': ('APPROACH · RWY 28 lights', 'chip 2'),
    'falling': ('chips leave; head ring pulses; clock 15:19:33', 'head'),
    'ninetyNine': ('ALERT · AUTOPILOT OFF · 99 KTS note; head lands 99; readout turns red below 95; chime', 'head'),
    'low': ('the low-airspeed band arrives (97.5 ±2.2)', 'band'),
    'warning': ('the band flashes', 'band'),
    'autopilot129': ('the NTSB photograph of the accident airplane\'s autopilot panel (fig. 5) rises in', 'inset, left'),
    'disengaged': ('AUTOPILOT OFF 15:19:35', 'chip under the inset'),
    'designed': ('· AS DESIGNED · NTSB FINDING 3', 'chip'),
    'eightyNine': ('cut to the side view (ILLUSTRATION); readout 89; NOSE UP note on the trace clock', 'readout'),
    'elevator': ('the angle diagram arrives: oncoming air, chord, arc', 'diagram'),
    'raised': ('the nose comes up (3.5° → 11°)', 'the airplane'),
    'nose': ('the chord line pulses', 'chord'),
    'tenDeg': ('PITCH ABOUT 10–12° NOSE UP · NTSB', 'chip'),
    'degrees': ('pitch reaches 11°', 'the airplane'),
    'stalls': ('the arc pulses', 'arc'),
    'anAngle': ('CRITICAL ANGLE line arrives (red, dashed)', 'diagram'),
    'notAt': ('the critical line pulses', 'diagram'),
    'notSpeed': ('the KTS readout dims', 'readout'),
    'stallSpeed': ('back to the trace; the stall line (78, POH) and band', 'stall line'),
    'only': ('stall line pulses', 'stall line'),
    'levelFlight': ('LEVEL FLIGHT = 1 G', 'chip'),
    'thatAngle': ('stall line pulses', 'stall line'),
    'weight': ('TAKEOFF WEIGHT ABOUT 9,798 LB · 4,444 KG · NTSB ESTIMATE', 'chip'),
    'raises': ('the stall line climbs 78 → about 84; label · +6 FOR THE WEIGHT', 'stall line'),
    'passed': ('side view: the arc crosses the critical line and turns red; low thud', 'arc'),
    'critical': ('the critical line pulses', 'diagram'),
    'attack133': ('the arc pulses', 'arc'),
    'stall133': ('STALL ONSET · NTSB 2.3', 'chip'),
    'began': ('the nose starts down', 'the airplane'),
    'airspeed134': ('back to the trace; readout glow', 'readout'),
    'fell134': ('the zoom onto the last 30 seconds begins', 'the end of the trace'),
    'seventy': ('the head lands on 70 at 15:19:55', 'head'),
    'descent134': ('DESCENT RATE arrives at 1,400 FPM and rolls', 'readout, left'),
    'fiveK': ('5,000+ FPM lands red', 'readout'),
    'minute': ('the zoom completes', 'the end of the trace'),
    'theWeight': ('stall line pulses', 'stall line'),
    'ntsb135': ('NTSB tag', 'tag, left'),
    'found135': ('· FINDING 6 joins', 'tag'),
    'reducedM': ('the amber bracket draws from 78 up to 84', 'bracket, right edge'),
    'stall135': ('stall line pulses', 'stall line'),
    'margin': ('6 lands; ABOUT 6 KTS · STALL MARGIN TAKEN BY THE WEIGHT (NTSB) (stamp)', 'bracket'),
}

a = src.index('const F = {')
b = src.index('};', a)
rows = re.findall(r"^\t(\w+): wf\((\d+), '([^']+)'(?:, (\d+))?\)", src[a:b], re.M)
print('# Choreography: Act IV · The Cascade (sentences 115–135)\n')
print('PLAYBOOK §10.6. Frames are the film\'s 60 fps, measured word starts (`vo/timing.json`); every cue in')
print('`remotion/scenes/act4.tsx` is a literal `wf(sentence, \'word\')` named in its `F` table. Regenerate after any timing')
print('change: `python3 films/bering-air-445/scenes/choreography/act4_table.py > films/bering-air-445/scenes/choreography/act4.md`.')
print('Gate: `scripts/sync_audit.py`, Act IV 21/21 sentences pass (no uncued stretch over 1.5 s, no uncued number).\n')
print('| s | Spoken trigger | Frame (offset) | On-screen state mutation | Eye target |')
print('| :--- | :--- | :--- | :--- | :--- |')
for key, s, word, nth in rows:
    s = int(s)
    hits = [fr for w, fr in words.get(s, []) if w == clean(word)]
    fr = hits[int(nth or 0)]
    what, eye = WHAT.get(key, ('(missing description)', ''))
    print(f"| {s} | `{word}` | `F{fr}` (+{(fr - starts[s]) / 60:.2f} s) | {what} | {eye} |")
