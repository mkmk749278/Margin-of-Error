// The whole film on one timeline: every built scene, by its absolute frame from vo/timing.json. Acts not yet built
// show the void. The runners render this composition (remotion-render.yml); sound is laid at the join.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {open} from './scenes/open';
import {act1} from './scenes/act1';
import {act2} from './scenes/act2';
import {act3} from './scenes/act3';
import {act4} from './scenes/act4';
import {act5} from './scenes/act5';
import timing from '../vo/timing.json';

export const scenes = [...open, ...act1, ...act2, ...act3, ...act4, ...act5].map((s, i) => ({...s, key: `${i}-${s.id}`}));
export const FILM_FRAMES: number = timing.durationInFrames;

export const BeringFilm: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{scenes
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.key}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
