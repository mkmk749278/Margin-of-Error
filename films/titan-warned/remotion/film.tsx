// The whole film on one timeline: every built scene by its absolute frame from vo/timing.json. Acts not yet built show
// the void. The runners render this composition (remotion-render.yml); sound is laid at the join.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {act1} from './scenes/act1';
import {act2} from './scenes/act2';
import {act3} from './scenes/act3';
import {FILM_FRAMES} from './timing';

export {FILM_FRAMES};
export const scenes = [...act1, ...act2, ...act3];

export const TitanWarnedFilm: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{scenes
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
