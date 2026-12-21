import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Cam, Caravan3D} from './caravan3d';

// Hero check (dev only): 0 low front three-quarter on the ramp (0:04), 1 side view, 2 high rear three-quarter,
// 3 the wing's leading edge close (TKS, Act II), 4 top view (proportions against a three-view drawing).
export const CaravanCheck: React.FC = () => {
	const f = useCurrentFrame();
	const cams: Cam[] = [
		{pos: [11, 1.6, 8.5], look: [0, 1.9, 0], fov: 38},
		{pos: [0, 2.0, 22], look: [-0.6, 2.0, 0], fov: 34},
		{pos: [-14, 7, -10], look: [0, 1.8, 0], fov: 36},
		{pos: [3.4, 3.0, 5.2], look: [0.6, 2.8, 4.6], fov: 34},
		{pos: [-0.6, 36, 0.01], look: [-0.6, 0, 0], fov: 40},
	];
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<Caravan3D width={1920} height={1080} cam={cams[f % cams.length]} prop={0.4} tks={f === 3 ? 1 : 0} snowFrame={f === 0 ? 120 : undefined} />
		</AbsoluteFill>
	);
};
