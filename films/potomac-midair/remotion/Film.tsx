import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Desk} from '../../../lib/remotion/Desk';
import {envelope} from '../../../lib/remotion/motion';
import {SfxCue} from '../../../lib/remotion/sfx';
import {mono} from './kit';
import {act1} from './scenes/act1';
import {act2} from './scenes/act2';
import {act3} from './scenes/act3';
import {act4, Act4Rail} from './scenes/act4';
import {act5} from './scenes/act5';
import {relief} from './scenes/relief';
import {autoCues} from './cues_auto';
import {SceneDef} from './scenes/types';
import timing from '../vo/timing.json';
import {FILM_FRAMES, s2f} from './timing';
import {BEATS} from './beats';

// POTOMAC: the whole film on one clock (vo/timing.json). Each scene mounts on absolute frames and fades itself;
// neighbours overlap, so a cut is a dissolve unless a scene cuts hard (the shore camera, owner 03 DEC 2026).

export const scenes: SceneDef[] = [...act1, ...act2, ...act3, ...act4, ...act5];

const chapters = timing.chapters.map((c, i, all) => ({title: c.title, from: s2f(c.start), to: i + 1 < all.length ? s2f(all[i + 1].start) : FILM_FRAMES}));

/** The act chip, top left, for five seconds after acts II–V open (Act I opens on the record, no chip). */
const ActChip: React.FC = () => {
	const f = useCurrentFrame();
	const c = chapters.find((x, i) => i > 0 && f >= x.from && f < x.to);
	if (!c) return null;
	const o = envelope(f, c.from + 30, Math.min(c.from + 330, c.to), 24, 24) * 0.95;
	const [n, t] = c.title.split(' · ');
	return (
		<div style={{position: 'absolute', left: 96, top: 40, opacity: o, fontFamily: mono, fontSize: 26, letterSpacing: 2.6, color: colors.ink, whiteSpace: 'nowrap', background: 'rgba(10,13,18,0.8)', padding: '6px 14px 4px', border: `1px solid ${colors.border}`}}>
			<span style={{color: colors.amber}}>ACT {n}</span>
			<span style={{marginLeft: 14}}>{t.toUpperCase()}</span>
		</div>
	);
};

/** The desk camera (PLAYBOOK §10.6, owner 29 NOV 2026: one way, never ping-pong): each scene drifts along one
 * direction (turning scene by scene) and half its travel arrives in 14-frame steps on the narration's words
 * (scenes/beats_gen.py), always the same way. A 3% → 5% overscan so no edge shows. */
const outCubic = Easing.out(Easing.cubic);
const DIRS: [number, number][] = [[1, 0], [0.7071, 0.7071], [0, 1], [-0.7071, 0.7071], [-1, 0], [-0.7071, -0.7071], [0, -1], [0.7071, -0.7071]];
const stepCam = (f: number, s: {from: number; to: number}, i: number): string => {
	const u = Math.min(1, Math.max(0, (f - s.from) / Math.max(1, s.to - s.from)));
	const t = 0.55 * outCubic(u) + 0.45 * u;
	const bs = BEATS.filter((b) => b >= s.from && b < s.to);
	let k = 0;
	for (const b of bs) {
		if (b > f) break;
		k += outCubic(Math.min(1, (f - b) / 14));
	}
	const p = 0.5 * t + 0.5 * (bs.length ? k / bs.length : t);
	const [ux, uy] = DIRS[(i * 3) % DIRS.length];
	const A = Math.min(56, Math.max(30, ((s.to - s.from) / 60) * 6));
	return `translate(${(ux * A * (p - 0.5)).toFixed(2)}px, ${(uy * A * 0.45 * (p - 0.5)).toFixed(2)}px) scale(${(1.03 + 0.02 * p).toFixed(4)})`;
};
/** The r3 cutaways (scenes/relief.tsx), one layer above every act so a page that starts under one never shows through. */
const Relief: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			{relief
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</>
	);
};

const ORDER = [...scenes].sort((a, b) => a.from - b.from).map((s) => s.id);

const Scenes: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			{scenes
				.filter((s) => f >= s.from && f < s.to)
				.sort((a, b) => a.from - b.from)
				.map((s) => (
					<AbsoluteFill key={s.id} style={{transform: stepCam(f, s, ORDER.indexOf(s.id)), transformOrigin: '50% 48%'}}>
						<s.C />
					</AbsoluteFill>
				))}
		</>
	);
};

export const Potomac: React.FC = () => (
	<AbsoluteFill style={{background: colors.void}}>
		<Desk duration={FILM_FRAMES} coords={false}>
			<Scenes />
			<Relief />
			<Act4Rail />
			<ActChip />
		</Desk>
	</AbsoluteFill>
);

/** Every hand-placed sound cue of the film, in film frames. */
export const allCues = (): SfxCue[] => {
	const hand = [...scenes, ...relief].flatMap((s) => s.cues ?? []);
	const auto = autoCues().filter((a) => !hand.some((h) => Math.abs(h.frame - a.frame) < 10));
	return [...hand, ...auto].filter((c) => c.frame >= 0 && c.frame < FILM_FRAMES).sort((a, b) => a.frame - b.frame);
};
