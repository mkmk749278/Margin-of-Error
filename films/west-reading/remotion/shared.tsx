import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {ease, tween} from '../../../lib/remotion/motion';
import {Cam, project, Vec3} from './tee3d';
import {Chip, Honesty, T, vis} from './kit';

// Shot pieces every act uses: a record photograph on the lit mount, a point on it, the RECONSTRUCTION label, a pinned
// 3D label.

const W = 1920;
const H = 1080;

/** A record photograph on the lit mount: fills the frame, always moving (a slow push toward `focus`, 0–1 coords). */
export const Photo: React.FC<{src: string; iw: number; ih: number; from: number; to: number; focus: [number, number]; z0?: number; z1?: number; credit: string; creditStyle?: React.CSSProperties}> = ({src, iw, ih, from, to, focus, z0 = 1.0, z1 = 1.12, credit, creditStyle}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, 10, 10);
	const t = tween(f, from, to, 0, 1, ease.camera);
	const cover = Math.max(W / iw, H / ih);
	const s = cover * (z0 + (z1 - z0) * t);
	const dx = (0.5 - focus[0]) * iw * s * t * 0.6;
	const dy = (0.5 - focus[1]) * ih * s * t * 0.6;
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void, overflow: 'hidden'}}>
			<Img src={src} style={{position: 'absolute', width: iw * s, height: ih * s, left: (W - iw * s) / 2 + dx, top: (H - ih * s) / 2 + dy}} />
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(6,9,13,0.5) 100%)'}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), ...creditStyle}}>{credit}</div>
		</AbsoluteFill>
	);
};

/** Screen position of a photo point under the same push as <Photo>. */
export const photoPt = (f: number, iw: number, ih: number, from: number, to: number, focus: [number, number], px: number, py: number, z0 = 1.0, z1 = 1.12): [number, number] => {
	const t = tween(f, from, to, 0, 1, ease.camera);
	const cover = Math.max(W / iw, H / ih);
	const s = cover * (z0 + (z1 - z0) * t);
	const dx = (0.5 - focus[0]) * iw * s * t * 0.6;
	const dy = (0.5 - focus[1]) * ih * s * t * 0.6;
	return [(W - iw * s) / 2 + dx + px * s, (H - ih * s) / 2 + dy + py * s];
};

export const Recon: React.FC = () => <Honesty text="RECONSTRUCTION" style={{left: 96, top: 64}} />;

/** A label pinned to a 3D point: a short leader and a chip. */
export const Pin: React.FC<{cam: Cam; at: Vec3; text: string; o: number; dx?: number; dy?: number; tone?: string; size?: number}> = ({cam, at, text, o, dx = 40, dy = -60, tone = colors.amber, size = 30}) => {
	if (o <= 0) return null;
	const [x, y] = project(cam, at);
	return (
		<>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
				<line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={tone} strokeWidth={2} />
				<circle cx={x} cy={y} r={5} fill={tone} />
			</svg>
			<div style={{position: 'absolute', left: x + dx + (dx >= 0 ? 8 : -8), top: y + dy - size * 0.75, transform: dx >= 0 ? 'none' : 'translateX(-100%)', opacity: o}}>
				<Chip text={text} tone={tone} size={size} />
			</div>
		</>
	);
};

