import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Cam, Tee3D} from './tee3d';

// Engine check for the hero: one camera per second (frames 0, 60, 120, 180).
const CAMS: Cam[] = [
	{pos: [-6, 6, -16], look: [0, 2.2, 0], fov: 32}, // the tee, close, three-quarter
	{pos: [-14, 12, -70], look: [-12, 8, 0], fov: 34}, // the section: tee and steam pipe
	{pos: [-60, 30, -110], look: [-10, 8, 0], fov: 32}, // the whole cut
	{pos: [8, 3.5, -9], look: [0, 2.6, 0], fov: 30}, // the crack face
];
export const TeeCheck: React.FC = () => {
	const f = useCurrentFrame();
	const i = Math.min(CAMS.length - 1, Math.floor(f / 60));
	return (
		<AbsoluteFill style={{background: '#0a0d12'}}>
			<Tee3D width={1920} height={1080} cam={CAMS[i]} crack={i === 3 ? 1 : 0.6} heat={i === 1 ? 0.7 : 0.3} steamLit={i === 1 ? 1 : 0} ball={1} gas={0.6} />
		</AbsoluteFill>
	);
};
