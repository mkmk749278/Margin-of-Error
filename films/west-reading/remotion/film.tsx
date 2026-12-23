// The whole film on one timeline: every built scene, by its absolute frame from vo/timing.json. Acts not yet built
// show the void. The runners render this composition (remotion-render.yml); sound is laid at the join.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {open} from './scenes/open';
import {act1} from './scenes/act1';
import {act2a} from './scenes/act2a';
import {act2b} from './scenes/act2b';
import {act3} from './scenes/act3';
import {act4a} from './scenes/act4a';
import {act4b} from './scenes/act4b';
import {act5} from './scenes/act5';
import {footage} from './scenes/footage';
import {FILM_FRAMES} from './film_frames';
import {BEATS} from './beats';

export const scenes = [...open, ...act1, ...act2a, ...act2b, ...act3, ...act4a, ...act4b, ...act5, ...footage].map((s, i) => ({...s, key: `${i}-${s.id}`}));
export {FILM_FRAMES};

export const WestReadingFilm: React.FC = () => {
	const f = useCurrentFrame();
	const {scale, x} = beatCamera(f);
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<AbsoluteFill style={{transform: `translateX(${x.toFixed(2)}px) scale(${scale.toFixed(4)})`, transformOrigin: '50% 50%'}}>
			{scenes
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.key}>
						<s.C />
					</AbsoluteFill>
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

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
