import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Cam, EAST_BANK, X, XSection, Y} from './xsection3d';

// Hero check (dev only): frame 0 the low river view, 1 the section square-on (Fig. 72's view), 2 from above the bank.
export const XCheck: React.FC = () => {
	const f = useCurrentFrame();
	const cams: Cam[] = [
		{pos: [X(EAST_BANK) - 6, Y(120), 34], look: [X(2600), Y(190), 0], fov: 34},
		{pos: [0, Y(175), 112], look: [0, Y(175), 0], fov: 30},
		{pos: [X(EAST_BANK) + 4, Y(420), 26], look: [X(EAST_BANK) + 6, Y(220), 0], fov: 32},
	];
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<XSection width={1920} height={1080} cam={cams[f % 3]} jetFt={4700} heliFt={EAST_BANK - 100} heliAlt={200} rotor={0.4} corridor={f === 1 ? 1 : 0} band={f === 2 ? 1 : 0} />
		</AbsoluteFill>
	);
};
