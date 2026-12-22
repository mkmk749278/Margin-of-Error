// Exports every sound cue the picture declares (SceneDef.cues in remotion/film.tsx's scenes) to sound/cues.json for
// scripts/mix_film.py (PLAYBOOK §12). Run (from the repo root): npx esbuild films/bering-air-445/sound/export_cues.ts --bundle --platform=node --format=cjs
// --loader:.png=empty --loader:.jpg=empty --external:three --external:@react-three/fiber --external:@remotion/three
// --external:react --external:react-dom --external:remotion --outfile=node_modules/.cache/cues.cjs && node node_modules/.cache/cues.cjs > films/bering-air-445/sound/cues.json
import {scenes, FILM_FRAMES} from '../remotion/film';

type Cue = {frame: number; sfx: string; gainDb: number; pan?: number};
const all: Cue[] = [];
for (const s of scenes) for (const c of s.cues ?? []) if (c.frame >= 0 && c.frame < FILM_FRAMES) all.push({...c});
all.sort((a, b) => a.frame - b.frame);
// two cues of the same sound within 10 frames read as one: keep the first (the 10-frame clash rule, §12)
const out: Cue[] = [];
for (const c of all) {
	const prev = [...out].reverse().find((x) => x.sfx === c.sfx);
	if (prev && c.frame - prev.frame < 10) continue;
	out.push(c);
}
process.stdout.write(JSON.stringify({fps: 60, frames: FILM_FRAMES, cues: out}));
