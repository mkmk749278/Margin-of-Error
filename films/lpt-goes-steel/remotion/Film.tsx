import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Desk} from '../../../lib/remotion/Desk';
import {envelope} from '../../../lib/remotion/motion';
import {SfxCue} from '../../../lib/remotion/sfx';
import {mono} from './kit';
import {Outro} from './scenes/outro';
import {act1} from './scenes/act1';
import {act2} from './scenes/act2';
import {act3} from './scenes/act3';
import {act4} from './scenes/act4';
import {act5} from './scenes/act5';
import {SceneDef} from './scenes/types';

import timing from '../vo/timing.json';
import {FILM_FRAMES, s2f} from './timing';
import {BEATS} from './beats';

// TRANSFORMER STEEL: the whole film on one clock (vo/timing.json). Each scene mounts on absolute frames; scenes fade
// themselves, and neighbours overlap so a cut is always a dissolve on the desk.

export const scenes: SceneDef[] = [...act1, ...act2, ...act3, ...act4, ...act5];

const chapters = timing.chapters.map((c, i, all) => ({title: c.title, from: s2f(c.start), to: i + 1 < all.length ? s2f(all[i + 1].start) : FILM_FRAMES}));

const ActChip: React.FC = () => {
	const f = useCurrentFrame();
	const c = chapters.find((x) => f >= x.from && f < x.to);
	if (!c) return null;
	// on for five seconds after each act opens, then gone: the act title and YouTube's chapters carry the rest
	const o = envelope(f, c.from + 240, Math.min(c.from + 540, c.to, FILM_FRAMES - 14 * 60), 30, 30) * 0.9;
	const [n, t] = c.title.split(' · ');
	// the chip rides on the newest scene's camera, so the chips a scene sets under it keep their gap (no overlap)
	const live = timed.map((s, i) => ({s, i})).filter(({s}) => f >= s.from && f < s.to);
	const top = live.length ? live[live.length - 1] : null;
	return (
		<AbsoluteFill style={{transform: top ? shotCam(f, top.s, top.i) : undefined, transformOrigin: CAM_ORIGIN}}>
			<div style={{position: 'absolute', left: 96, top: 54, opacity: o, fontFamily: mono, fontSize: 20, letterSpacing: 2.4, color: colors.sub, whiteSpace: 'nowrap'}}>{/* floor-ok: the act chip is navigation, the act title carries it */}
				<span style={{color: colors.amber}}>ACT {n}</span>
				<span style={{marginLeft: 14}}>{t.toUpperCase()}</span>
			</div>
		</AbsoluteFill>
	);
};

const XF = 14;
const timed = [...scenes].sort((a, b) => a.from - b.from).map((s, i, all) => ({...s, to: i + 1 < all.length ? Math.max(s.to, all[i + 1].from + XF) : s.to}));

/** r04 (owner, 29 NOV 2026: zero ping-pong): one camera move per shot, strictly one way. The shot tracks along one
 * direction that turns scene by scene (DIRS, so neighbours never share it) and pushes in a little; half of
 * the travel decelerates across the shot (Easing.out(Easing.cubic)), half arrives in steps on the narration's beats
 * (scenes/beats_gen.py), each step a 14-frame ease-out in the SAME direction. Nothing reverses, nothing floats.
 * A 3% → 5% overscan so no edge shows (travel stays inside the margin). */
const outCubic = Easing.out(Easing.cubic);
/** Eight unit directions; stepping by 3 means two neighbouring shots never track the same way. */
const DIRS: [number, number][] = [[1, 0], [0.7071, 0.7071], [0, 1], [-0.7071, 0.7071], [-1, 0], [-0.7071, -0.7071], [0, -1], [0.7071, -0.7071]];
const beatsIn = (from: number, to: number): number[] => BEATS.filter((b) => b >= from && b < to);
const shotCam = (f: number, s: {from: number; to: number}, i: number): string => {
	const u = Math.min(1, Math.max(0, (f - s.from) / Math.max(1, s.to - s.from)));
	const t = 0.55 * outCubic(u) + 0.45 * u; // decelerating, with a floor speed: a long shot never freezes
	const bs = beatsIn(s.from, s.to);
	let k = 0;
	for (const b of bs) {
		if (b > f) break;
		k += outCubic(Math.min(1, (f - b) / 14));
	}
	const p = 0.5 * t + 0.5 * (bs.length ? k / bs.length : t); // 0 → 1, never decreasing
	const [ux, uy] = DIRS[(i * 3) % DIRS.length];
	const A = Math.min(56, Math.max(36, ((s.to - s.from) / 60) * 6)); // ~6 px a second; ±28 px stays inside the 3% overscan (29 px)
	const dx = ux * A * (p - 0.5);
	const dy = uy * A * 0.45 * (p - 0.5);
	return `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${(1.03 + 0.02 * p).toFixed(4)})`;
};
const CAM_ORIGIN = '50% 48%';

const Scenes: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			{timed
				.map((s, i) => ({s, i}))
				.filter(({s}) => f >= s.from && f < s.to)
				.map(({s, i}) => {
					// the film's first frame is already the picture (PLAYBOOK §5.1 picture test): no fade up from black at 0
					const o = Math.min(1, s.from === 0 ? 1 : (f - s.from + 1) / XF, (s.to - f) / XF);
					return (
						<AbsoluteFill key={s.id} style={{opacity: o, transform: shotCam(f, s, i), transformOrigin: CAM_ORIGIN}}>
							<s.C />
						</AbsoluteFill>
					);
				})}
		</>
	);
};

export const LptSteel: React.FC = () => (
	<AbsoluteFill style={{background: colors.void}}>
		<Desk duration={FILM_FRAMES} coords>
			<Scenes />
			<ActChip />
			<Outro />
		</Desk>
	</AbsoluteFill>
);

/** Every hand-placed sound cue of the film, in film frames. */
export const allCues = (): SfxCue[] => scenes.flatMap((s) => s.cues ?? []).filter((c) => c.frame >= 0 && c.frame < FILM_FRAMES).sort((a, b) => a.frame - b.frame);
