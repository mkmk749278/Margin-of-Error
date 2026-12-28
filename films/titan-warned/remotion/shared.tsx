import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Exhibit} from '../../../lib/remotion/Exhibit';
import {colors} from '../../../lib/remotion/brand';
import {ease, tween} from '../../../lib/remotion/motion';
import {lead} from '../../../lib/remotion/Kinetic';
import {Chip, Honesty, media, Pop, T, vis} from './kit';

// Shot pieces every act uses: a record photograph on the lit mount, a point on it, the RECONSTRUCTION label, a pinned
// 3D label.

const W = 1920;
const H = 1080;

/** A record photograph on the lit mount: fills the frame, always moving (a slow push toward `focus`, 0–1 coords). `frame`
 * instead names the first and last view in image px ([left, top, width], 16:9), where a printed label must never be cut. */
export const Photo: React.FC<{src: string; iw: number; ih: number; from: number; to: number; focus?: [number, number]; z0?: number; z1?: number; frame?: [[number, number, number], [number, number, number]]; credit: string; creditStyle?: React.CSSProperties; /** which thing this is, when it could be mistaken (the first hull), on screen for the whole shot */ tag?: string; /** a circle of ours, in image px, drawn on `at` */ ring?: {x: number; y: number; rx: number; ry: number; at: number}}> = ({src, iw, ih, from, to, focus = [0.5, 0.5], z0 = 1.0, z1 = 1.12, frame, credit, creditStyle, tag, ring}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, 10, 10);
	const t = tween(f, from, to, 0, 1, ease.camera);
	const cover = Math.max(W / iw, H / ih);
	const view = frame ? frame[0].map((v, i) => v + (frame[1][i] - v) * t) : null;
	const s = view ? W / view[2] : cover * (z0 + (z1 - z0) * t);
	const dx = (0.5 - focus[0]) * iw * s * t * 0.6;
	const dy = (0.5 - focus[1]) * ih * s * t * 0.6;
	// never past the photograph's own edge
	const left = view ? -view[0] * s : Math.min(0, Math.max(W - iw * s, (W - iw * s) / 2 + dx));
	const top = view ? -view[1] * s : Math.min(0, Math.max(H - ih * s, (H - ih * s) / 2 + dy));
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void, overflow: 'hidden'}}>
			<Img src={src} style={{position: 'absolute', width: iw * s, height: ih * s, left, top}} />
			{ring ? (
				<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: lead(f, ring.at, 14)}}>
					<ellipse cx={left + ring.x * s} cy={top + ring.y * s} rx={ring.rx * s} ry={ring.ry * s} fill="none" stroke="#facc15" strokeWidth={8} />
				</svg>
			) : null}
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(6,9,13,0.5) 100%)'}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), ...creditStyle}}>{credit}</div>
			{tag ? <HullTag text={tag} /> : null}
		</AbsoluteFill>
	);
};

/** Real footage (1920×1080 source, file under public/films/titan-warned/): `at` seconds into the clip at `from`; `crop` (source px) fills the frame, pushing
 * slowly (z0→z1); a credit line names the recording. */
export const Clip: React.FC<{src: string; from: number; to: number; at: number; crop?: [number, number, number, number]; z0?: number; z1?: number; credit: string}> = ({src, from, to, at, crop = [0, 0, 1920, 1080], z0 = 1.0, z1 = 1.06, credit}) => {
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
			<div style={{position: 'absolute', left, top, width: 1920 * s, height: 1080 * s}}>
				<Sequence from={from} layout="none">
					<OffthreadVideo src={media(src)} muted trimBefore={Math.round(at * fps)} style={{width: '100%', height: '100%'}} />
				</Sequence>
			</div>
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(6,9,13,0.45) 100%)'}} />
			{credit ? <div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{credit}</div> : null}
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

/** Which hull this is (PLAYBOOK §6.7: at least 36 px), top left for the whole shot. */
export const HullTag: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) => <div style={{position: 'absolute', left: 96, top: 64, ...T(40, {fontWeight: 700, color: colors.cyan, background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '4px 16px 2px'}), ...style}}>{text}</div>;

export const Illustration: React.FC = () => <Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} />;

// ── Record pages ──
export const PAGE = {w: 1870, h: 2420};
export const K = 1870 / 612;
export type Box = {x: number; y: number; w: number; h: number};
export const box = (x0: number, y0: number, x1: number, y1: number): Box => ({x: x0 * K - 6, y: y0 * K - 4, w: (x1 - x0) * K + 12, h: (y1 - y0) * K + 8});
export const around = (a: Box, b: Box): Box => ({x: Math.min(a.x, b.x) - 30, y: a.y - 40, w: Math.max(a.x + a.w, b.x + b.w) - Math.min(a.x, b.x) + 60, h: b.y + b.h - a.y + 80});

/** One record page on the desk: a rostrum push to `focus`, the highlights drawn on their words. */
// One printed line of the report pages at 220 dpi: 14.9 pt pitch.
const LINE = 14.9 * K;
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
}> = ({src, from, to, pushTo, focus, hl, label, source, note, page = PAGE, children, inF = 12, foot = 0, head = 124}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, inF, 10);
	// each label chip gets its own row in the dark margin above the page, never on the paper
	let rows = 0;
	const kids = React.Children.map(children, (c) => (React.isValidElement<{top?: number}>(c) && c.type === PopChip ? React.cloneElement(c, {top: 92 + 60 * rows++}) : c));
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit bezel={{top: Math.max(head, 92 + 60 * rows), bottom: foot}} page={page} start={from - 26} push={{from: from + 4, to: pushTo, focus}} highlights={hl.flatMap(byLine)} label={label} source={source} note={note} move="rostrum">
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

/** A witness's words under hearing footage, following the sound. */
export const Caption: React.FC<{lines: {at: number; text: string}[]; who: string; until: number}> = ({lines, who, until}) => {
	const f = useCurrentFrame();
	const cur = [...lines].reverse().find((l) => f >= l.at);
	return f > until || !cur ? null : (
		<div style={{position: 'absolute', left: 96, bottom: 120, maxWidth: 1728}}>
			<div style={T(28, {color: colors.amber, background: 'rgba(10,13,18,0.86)', padding: '6px 16px', display: 'inline-block'})}>{who}</div>
			<div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 48, lineHeight: 1.25, textWrap: 'balance', width: 'fit-content', color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '10px 18px', marginTop: 6}}>{cur.text}</div>
		</div>
	);
};

/** Two real places side by side; each lights on its own word. The gap between them opens on `part`. */
export const TwoPlaces: React.FC<{from: number; to: number; litL: number; litR: number; darkL?: number; darkR?: number; part?: number; children?: React.ReactNode}> = ({from, to, litL, litR, darkL, darkR, part, children}) => {
	const f = useCurrentFrame();
	const k = (f - from) / (to - from);
	const gap = part === undefined ? 90 : 10 + 80 * lead(f, part, 16);
	const side = (src: string, iw: number, ih: number, fx: number, right: boolean, at: number, dark?: number): React.ReactNode => {
		const w = W / 2 - gap / 2;
		const s = Math.max(w / iw, H / ih) * (1.04 + 0.1 * k);
		return (
			<div style={{position: 'absolute', left: right ? W / 2 + gap / 2 : 0, top: 0, width: w, height: H, overflow: 'hidden', filter: `brightness(${(0.38 + 0.62 * lead(f, at, 16) - (dark === undefined ? 0 : 0.85 * lead(f, dark, 20))).toFixed(3)})`}}>
				<Img src={media(src)} style={{position: 'absolute', width: iw * s, height: ih * s, left: w / 2 - iw * s * (fx + (right ? -0.03 : 0.03) * k), top: (H - ih * s) / 2}} />
			</div>
		);
	};
	return (
		<AbsoluteFill style={{background: colors.void, opacity: vis(f, from, to, 12, 12)}}>
			{side('photos/dol_sign.jpg', 3000, 2000, 0.3, false, litL, darkL)}
			{side('photos/cg_hq.jpg', 3000, 2002, 0.52, true, litR, darkR)}
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>U.S. DEPARTMENT OF LABOR · CC BY 2.0</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>COAST GUARD HEADQUARTERS · USCG</div>
			{children}
		</AbsoluteFill>
	);
};
