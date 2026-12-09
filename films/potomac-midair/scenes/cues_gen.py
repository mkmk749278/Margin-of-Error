#!/usr/bin/env python3
"""Derive this film's sound cues from its scene code (PLAYBOOK §12: a cue on every visual event).

  python3 films/potomac-midair/scenes/cues_gen.py

scripts/cues_auto.py reads the components of earlier films (RecordPage, Card, Beat); this film's picture is built from
its own kit (Page, Pop, Tag3D, Footage, XShot, Num, GateBoard, the Act IV rail), so the same idea is applied here.
Each cue copies the event's own frame expression out of remotion/scenes/act*.tsx, so a timing change moves the sound
with the picture:
  <Page start=…>                    paper_slide  (the record page lands on the desk)
  hls('…', [w1, w2])                highlighter, 15 frames early on each word (the stroke completes on its word)
  <Footage start=…> / <XShot start=…>  whoosh, very soft (a cut to the footage or the 3D hero)
  Num keys [{frame: …}]             quartz_tick on each key after the first (the counter lands)
  open: / shut:  (the six gates)    relay_click on open, stamp on shut
  keyAt / blockedAt (the 0.8 s key) stamp on the key, pen_scratch on each struck word
  gapsAt / platesAt / gatesAt / pulse, and any other at= / at: (Pop, Tag3D, Bracket, rail events)  relay_click, soft
Only expressions built from the film clock (sf, ef, wf, wef, s2f, numbers) and the clips' own frames (ADV, PB, RP, MCI,
MUR, ADS .gapEndFrame/.startFrame/.endFrame) are taken; anything with a scene-local variable is skipped and counted.
remotion/cues_auto.ts drops a cue inside a released recording or hearing clip (the voice never competes with real
speech; PLAYBOOK §12) and a cue within 10 frames of a stronger one. Re-run after any scene edit, then export
sound/cues.json (remotion/cues_export.ts).
"""
import re
import sys
from pathlib import Path

FILM = Path(__file__).resolve().parents[1]
SCENES = FILM / "remotion" / "scenes"
OUT = FILM / "remotion" / "cues_auto.ts"
CLIPS = {"ADV": "atc_advisory", "PB": "atc_passbehind", "RP": "atc_reply", "MCI": "hearing_mcintosh", "MUR": "hearing_murphy", "ADS": "hearing_adsb"}
ALLOWED = re.compile(r"^(?:\s|\d|[-+*/().,]|'[^']*'|\"[^\"]*\"|\b(?:sf|ef|wf|wef|s2f)\b|\b(?:" + "|".join(CLIPS) + r")\.(?:gapEndFrame|startFrame|endFrame)\b)*$")
# sound, gain dB, offset frames, priority (higher wins a 10-frame clash)
KIND = {
    "page": ("paper_slide", -15, 0, 5),
    "hl": ("highlighter", -19, -15, 4),
    "cut": ("whoosh", -27, 0, 1),
    "num": ("quartz_tick", -17, 0, 6),
    "open": ("relay_click", -14, 0, 7),
    "shut": ("stamp", -12, 0, 8),
    "key": ("stamp", -11, 0, 9),
    "strike": ("pen_scratch", -20, 0, 6),
    "at": ("relay_click", -21, 0, 2),
}


def balanced(src: str, i: int, open_ch: str, close_ch: str) -> tuple[str, int]:
    """src[i] is open_ch; return the text inside the matching close and the index after it."""
    depth, j = 0, i
    while j < len(src):
        c = src[j]
        if c in "'\"`":
            q = c
            j += 1
            while j < len(src) and src[j] != q:
                j += 2 if src[j] == "\\" else 1
        elif c == open_ch:
            depth += 1
        elif c == close_ch:
            depth -= 1
            if depth == 0:
                return src[i + 1:j], j + 1
        j += 1
    raise ValueError("unbalanced")


def split_top(s: str) -> list[str]:
    out, depth, cur = [], 0, ""
    for c in s:
        if c in "([{":
            depth += 1
        elif c in ")]}":
            depth -= 1
        if c == "," and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += c
    if cur.strip():
        out.append(cur)
    return [x.strip() for x in out]


def expr_after(src: str, j: int) -> str:
    """The expression starting at src[j] (after `=` or `:`): {…} in JSX, else up to a top-level , } ]."""
    while src[j] == " ":
        j += 1
    if src[j] == "{":
        return balanced(src, j, "{", "}")[0].strip()
    depth, k = 0, j
    while k < len(src):
        c = src[k]
        if c in "([{":
            depth += 1
        elif c in ")]}":
            if depth == 0:
                break
            depth -= 1
        elif c in ",\n" and depth == 0:
            break
        k += 1
    return src[j:k].strip()


def main() -> None:
    cues: list[tuple[str, str, str]] = []  # (kind, expr, where)
    skipped = 0
    for path in sorted([*SCENES.glob("act*.tsx"), SCENES / "relief.tsx"]):
        src = path.read_text()
        used: set[int] = set()

        def take(kind: str, expr: str, pos: int) -> None:
            nonlocal skipped
            used.add(pos)
            if ALLOWED.match(expr) and re.search(r"\b(?:sf|ef|wf|wef|s2f)\b|\.\w+Frame\b", expr):
                cues.append((kind, expr, f"{path.name}:{src.count(chr(10), 0, pos) + 1}"))
            else:
                skipped += 1

        for m in re.finditer(r"<(Page|Footage|XShot|Mount)\b", src):
            tag_end = src.find(">", m.end())
            s = src.find("start={", m.end(), tag_end if tag_end > 0 else None)
            if s > 0:
                take("page" if m.group(1) == "Page" else "cut", expr_after(src, s + 6), s)
        for m in re.finditer(r"\bhls\('\w+',\s*\[", src):
            inner, _ = balanced(src, m.end() - 1, "[", "]")
            for e in split_top(inner):
                take("hl", e, m.start())
        for m in re.finditer(r"keys=\{\[", src):
            inner, _ = balanced(src, m.end() - 1, "[", "]")
            for i, fm in enumerate(re.finditer(r"frame:\s*", inner)):
                if i > 0:
                    take("num", expr_after(inner, fm.end()), m.start() + i)
        for m in re.finditer(r"\b(open|shut):\s*", src):
            take(m.group(1), expr_after(src, m.end()), m.start())
        for m in re.finditer(r"\bkeyAt=\{", src):
            take("key", expr_after(src, m.end() - 1), m.start())
        for m in re.finditer(r"\bblockedAt=\{\[", src):
            inner, _ = balanced(src, m.end() - 1, "[", "]")
            for e in split_top(inner):
                take("strike", e, m.start())
        for m in re.finditer(r"\b(?:gapsAt|platesAt|gatesAt|pulse)=\{", src):
            take("at", expr_after(src, m.end() - 1), m.start())
        for m in re.finditer(r"\bat(?:=|:\s*)", src):
            if m.start() in used or src[m.start() - 1].isalnum() or src[m.start() - 1] == ".":
                continue
            take("at", expr_after(src, m.end()), m.start())

    lines = [
        "// Generated by scenes/cues_gen.py from remotion/scenes/act*.tsx; do not edit by hand (PLAYBOOK §12).",
        "import {SfxCue, SfxName} from '../../../lib/remotion/sfx';",
        "import {ClipEntry} from './kit';",
        "import {clipOf} from './clips';",
        "import {sf, ef, wf, wef, s2f} from './timing';",
        "import timing from '../vo/timing.json';",
        "",
        *[f"const {k} = clipOf('{v}');" for k, v in CLIPS.items()],
        "void sf; void ef; void wf; void wef; void s2f;",
        *[f"void {k};" for k in CLIPS],
        "",
        "type Raw = [frame: number, sfx: SfxName, gainDb: number, priority: number];",
        "const RAW = (): Raw[] => [",
    ]
    for kind, expr, where in cues:
        sfx, gain, off, pri = KIND[kind]
        e = f"({expr}) + {off}" if off else f"({expr})"
        lines.append(f"\t[Math.round({e}), '{sfx}', {gain}, {pri}], // {where} {kind}")
    lines += [
        "];",
        "",
        "/** The film's cues: none inside a real recording (pad 6 frames), none within 10 frames of a stronger cue. */",
        "export const autoCues = (): SfxCue[] => {",
        "\tconst clips = timing.clips as ClipEntry[];",
        "\tconst inClip = (fr: number) => clips.some((c) => fr >= c.startFrame - 6 && fr <= c.endFrame + 6);",
        "\tconst raw = RAW().filter(([fr]) => !inClip(fr)).sort((a, b) => b[3] - a[3] || a[0] - b[0]);",
        "\tconst kept: Raw[] = [];",
        "\tfor (const r of raw) if (!kept.some((k) => Math.abs(k[0] - r[0]) < 10)) kept.push(r);",
        "\treturn kept.map(([frame, sfx, gainDb]) => ({frame, sfx, gainDb})).sort((a, b) => a.frame - b.frame);",
        "};",
        "",
    ]
    OUT.write_text("\n".join(lines))
    print(f"{len(cues)} cues written to {OUT.relative_to(FILM)}, {skipped} skipped (scene-local variables)")


if __name__ == "__main__":
    sys.exit(main())
