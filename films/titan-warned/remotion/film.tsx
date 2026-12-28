// The whole film on one timeline: every built scene by its absolute frame from vo/timing.json.
// The runners render this composition (remotion-render.yml); sound is laid at the join.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {act1} from './scenes/act1';
import {act2} from './scenes/act2';
import {act3} from './scenes/act3';
import {act4} from './scenes/act4';
import {act5} from './scenes/act5';
import {act6} from './scenes/act6';
import {act7} from './scenes/act7';
import {FILM_FRAMES} from './timing';
import {BEATS} from './beats';

export {FILM_FRAMES};
export const scenes = [...act1, ...act2, ...act3, ...act4, ...act5, ...act6, ...act7];

export const TitanWarnedFilm: React.FC = () => {
	const f = useCurrentFrame();
	const {scale, x} = beatCamera(f);
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<AbsoluteFill style={{transform: `translateX(${x.toFixed(2)}px) scale(${scale.toFixed(4)})`, transformOrigin: '50% 50%'}}>
			{scenes
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id} style={{transform: `scale(${(1 + (0.035 * (f - s.from)) / (s.to - s.from)).toFixed(5)})`, transformOrigin: '50% 50%'}}>
						<s.C />
					</AbsoluteFill>
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Every shot also creeps in by 3.5% over its whole length, so a finished move never leaves a frozen picture (round 1: 11 holds). */
/** The word-beat camera: on each beat the picture pushes in about 1.6% and slides 6 px (alternating sides), landing on
 * the word's first frame, then settles over about 1.6 s. A pure function of the frame; overlaps sum, capped at 2.2%. */
export const beatCamera = (f: number): {scale: number; x: number} => {
	let sc = 0;
	let x = 0;
	for (let i = 0; i < BEATS.length; i++) {
		const d = f - (BEATS[i] - 12);
		if (d < 0) break;
		if (d > 110) continue;
		const rise = Math.min(1, d / 12);
		const up = rise * rise * (3 - 2 * rise);
		const fall = d <= 12 ? 1 : 1 - (d - 12) / 98;
		const k = up * fall * fall;
		sc += 0.016 * k;
		x += (i % 2 === 0 ? 6 : -6) * k;
	}
	return {scale: 1 + Math.min(0.022, sc), x: Math.max(-8, Math.min(8, x))};
};
