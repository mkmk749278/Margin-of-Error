import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {FallingSub} from './sub3d';
import {GAP, MailRack, SLOTS} from './mailrack';
import {Cam, clamp01} from './three';

// Engine checks for the two builds, never shown to anyone: the real scenes are cued on the measured words.
export const SUB_CHECK_FRAMES = 480;
const CAMS: Cam[] = [
	{pos: [7, 2.2, 13], look: [0, -0.2, 0], fov: 34}, // three-quarter front
	{pos: [1, 7.5, 24], look: [0, 0, 0], fov: 34}, // small, in the water column
	{pos: [10.5, 0.4, 4.2], look: [1.6, 0, 0], fov: 34}, // the window
	{pos: [-9, 3.5, 11], look: [-0.6, 0, 0], fov: 34}, // tail
];
export const SubCheck: React.FC = () => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const i = Math.min(3, Math.floor(f / 120));
	return (
		<AbsoluteFill>
			<FallingSub width={width} height={height} cam={CAMS[i]} fall={f * 0.03} deep={[0.05, 0.5, 1, 0.85][i]} lamps={[0, 0.6, 1, 0.8][i]} pitch={-7 + Math.sin(f / 70)} roll={1.5 * Math.sin(f / 90)} />
		</AbsoluteFill>
	);
};

export const RACK_CHECK_FRAMES = 600;
export const RackCheck: React.FC = () => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const order = [0, 1, 2, 4, 5, 6];
	const arrive = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : clamp01((f - order.indexOf(i) * 25) / 50)));
	const forward = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : clamp01((f - 240 - order.indexOf(i) * 12) / 45)));
	const z = 15.5 - 5.5 * clamp01((f - 380) / 90);
	return (
		<AbsoluteFill>
			<MailRack width={width} height={height} cam={{pos: [-1.6 + 1.6 * clamp01(f / 470), 1.1, z], look: [0, 0.1 + 0.9 * clamp01((f - 380) / 90), 0], fov: 36}} arrive={arrive} forward={forward} focus={(f - 370) / 80} late={(f - 520) / 60} />
		</AbsoluteFill>
	);
};
