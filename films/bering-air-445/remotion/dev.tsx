import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Cam, Caravan3D} from './caravan3d';
import {at, LAST_DATA, SpeedTrace, SpeedTraceProps} from './speedtrace';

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

// Hero 2 check: 0 mid-descent with the icing minimum, 1 the autopilot off at 99 with all limits, 2 the end zoomed
// with the stall shift, 3 the whole trace.
export const SpeedTraceCheck: React.FC = () => {
	const f = useCurrentFrame();
	const states: SpeedTraceProps[] = [
		{clock: at(15, 15, 20), icing: 1, notes: [1, 1]},
		{clock: at(15, 19, 35), icing: 1, laa: 1, stall: 1, notes: [0, 0, 0, 0, 1, 1, 1]},
		{clock: at(15, 19, 55), icing: 1, laa: 1, stall: 1, shift: 1, zoom: 3.2, notes: [0, 0, 0, 0, 0, 0, 1, 1]},
		{clock: LAST_DATA, icing: 1, laa: 1, stall: 1, shift: 1, notes: [1, 1, 0, 1, 1, 0, 1, 1]},
	];
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<SpeedTrace {...states[f % states.length]} />
		</AbsoluteFill>
	);
};

// Flight-mode check: 0 chase from behind and above in cruise, 1 side view level, 2 side view nose up 11°.
export const AirCheck: React.FC = () => {
	const f = useCurrentFrame();
	const shots: {cam: Cam; pitch: number}[] = [
		{cam: {pos: [13, 5.5, 13], look: [0, 1.7, 0], fov: 36}, pitch: 2},
		{cam: {pos: [0.4, 1.8, 21], look: [0.4, 1.7, 0], fov: 34}, pitch: 0},
		{cam: {pos: [0.4, 1.8, 21], look: [0.4, 1.7, 0], fov: 34}, pitch: 11},
	];
	const s = shots[f % shots.length];
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<Caravan3D width={1920} height={1080} cam={s.cam} prop={0.4 + f} air={{frame: 600 + f * 40, pitch: s.pitch}} />
		</AbsoluteFill>
	);
};
