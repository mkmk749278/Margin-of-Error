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

export const scenes = [...open, ...act1, ...act2a, ...act2b, ...act3, ...act4a, ...act4b, ...act5, ...footage].map((s, i) => ({...s, key: `${i}-${s.id}`}));
export {FILM_FRAMES};

export const WestReadingFilm: React.FC = () => {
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
