import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Exhibit} from '../../../lib/remotion/Exhibit';
import {colors} from '../../../lib/remotion/brand';
import {ease, tween} from '../../../lib/remotion/motion';
import {Cam, project, Vec3} from './tee3d';
import {Chip, Honesty, media, Pop, T, vis} from './kit';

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

/** Real footage (1280×720 source): `at` seconds into the clip at `from`; `crop` (source px) fills the frame, pushing
 * slowly (z0→z1); a credit line names the recording. */
export const Clip: React.FC<{src: string; from: number; to: number; at: number; crop?: [number, number, number, number]; z0?: number; z1?: number; credit: string}> = ({src, from, to, at, crop = [0, 0, 1280, 720], z0 = 1.0, z1 = 1.06, credit}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = vis(f, from, to, 10, 10);
	const t = tween(f, from, to, 0, 1, ease.camera);
	const [cx, cy, cw, ch] = crop;
	const s = Math.max(W / cw, H / ch) * (z0 + (z1 - z0) * t);
	const left = W / 2 - (cx + cw / 2) * s;
	const top = H / 2 - (cy + ch / 2) * s;
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left, top, width: 1280 * s, height: 720 * s}}>
				<Sequence from={from} layout="none">
					<OffthreadVideo src={media(`clips/${src}`)} muted trimBefore={Math.round(at * fps)} style={{width: '100%', height: '100%'}} />
				</Sequence>
			</div>
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(6,9,13,0.45) 100%)'}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{credit}</div>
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
	// the chip stays inside the 90% safe area whatever the camera does
	const cw = text.length * size * 0.63 + 34;
	const want = dx >= 0 ? x + dx + 8 : x + dx - 8 - cw;
	const cx = Math.max(96, Math.min(W - 96 - cw, want));
	return (
		<>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
				<line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={tone} strokeWidth={2} />
				<circle cx={x} cy={y} r={5} fill={tone} />
			</svg>
			<div style={{position: 'absolute', left: dx >= 0 ? cx : undefined, right: dx >= 0 ? undefined : W - cx - cw, top: y + dy - size * 0.75, opacity: o}}>
				<Chip text={text} tone={tone} size={size} />
			</div>
		</>
	);
};

// ── Record pages ──
export const PAGE = {w: 1700, h: 2200};
export const K = 1700 / 612;
export type Box = {x: number; y: number; w: number; h: number};
export const box = (x0: number, y0: number, x1: number, y1: number): Box => ({x: x0 * K - 6, y: y0 * K - 4, w: (x1 - x0) * K + 12, h: (y1 - y0) * K + 8});
export const around = (a: Box, b: Box): Box => ({x: Math.min(a.x, b.x) - 30, y: a.y - 40, w: Math.max(a.x + a.w, b.x + b.w) - Math.min(a.x, b.x) + 60, h: b.y + b.h - a.y + 80});

/** One record page on the desk: a rostrum push to `focus`, the highlights drawn on their words. */
// One printed line of the report pages at 200 dpi: 15.7 pt pitch.
const LINE = 15.7 * K;
const byLine = (h: Box & {start: number; draw: number; steps?: number[]; pitch?: number}): (Box & {start: number; draw: number})[] => {
	if (!h.steps || h.steps.length === 0) return [h];
	const n = Math.max(1, Math.round(h.h / (h.pitch ? h.pitch * K : LINE)));
	const lh = h.h / n;
	const st = h.steps;
	return Array.from({length: n}, (_, j) => {
		const a = st[Math.min(st.length - 1, Math.floor((j * st.length) / n))];
		return {x: h.x, y: h.y + j * lh, w: h.w, h: lh, start: a - 14, draw: 22};
	});
};

export const Doc: React.FC<{
	src: string;
	from: number;
	to: number;
	pushTo: number;
	focus: Box;
	/** a highlight; with `steps` (measured word frames) it is cut into its printed lines, each line landing on its word */
	hl: (Box & {start: number; draw: number; steps?: number[]; pitch?: number})[];
	label: string;
	source: string;
	note?: string;
	page?: {w: number; h: number};
	children?: React.ReactNode;
	inF?: number;
	/** dark margin at the bottom for a timeline or a label (px at 1080) */
	foot?: number;
	/** at least this dark margin at the top, for labels that are not PopChips */
	head?: number;
}> = ({src, from, to, pushTo, focus, hl, label, source, note, page = PAGE, children, inF = 12, foot = 0, head = 92}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, inF, 10);
	// each label chip gets its own row in the dark margin above the page, never on the paper
	let rows = 0;
	const kids = React.Children.map(children, (c) => (React.isValidElement<{top?: number}>(c) && c.type === PopChip ? React.cloneElement(c, {top: 92 + 60 * rows++}) : c));
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit bezel={{top: Math.max(head, 92 + 60 * rows), bottom: foot}} page={page} start={from} push={{from: from + 4, to: pushTo, focus}} highlights={hl.flatMap(byLine)} label={label} source={source} note={note} move="rostrum">
				<Img src={media(src)} style={{width: page.w, height: page.h}} />
			</Exhibit>
			{kids}
		</AbsoluteFill>
	);
};

export const PopChip: React.FC<{at: number; text: string; tone?: string; top?: number}> = ({at, text, tone = colors.amber, top = 120}) => {
	const f = useCurrentFrame();
	return (
		<Pop f={f} at={at} style={{right: 110, top}}>
			<Chip text={text} tone={tone} size={30} />
		</Pop>
	);
};
