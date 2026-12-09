import React from 'react';
import {Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {bump, flash, LAND, lead} from '../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../lib/remotion/motion';

// Potomac film kit. Scenes use ABSOLUTE film frames (timing.ts wf()); components take `f` (the frame).

export const media = (p: string): string => staticFile(`films/potomac-midair/${p}`);
export const mono = fontStacks.mono;
export const sans = fontStacks.display;
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: mono, fontSize: size, letterSpacing: 1.5, ...extra});
/** Visible from `a` (arrives on it) until `b` (leaves after it). */
export const vis = (f: number, a: number, b: number, inF = 12, outF = 14): number => Math.min(lead(f, a, inF), 1 - interpolate(f, [b, b + outF], [0, 1], clamp));
export const outCubic = Easing.out(Easing.cubic);
/** 0 → 1 between two frames, decelerating. */
export const prog = (f: number, a: number, b: number): number => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: outCubic});

export const Chip: React.FC<{text: string; tone?: string; size?: number; style?: React.CSSProperties; o?: number}> = ({text, tone = colors.amber, size = 26, style, o = 1}) => (
	<span style={{display: 'inline-block', fontFamily: mono, fontSize: size, letterSpacing: 1.2, color: tone, border: `1px solid ${tone}`, background: 'rgba(10,13,18,0.88)', padding: '4px 10px 3px', whiteSpace: 'nowrap', opacity: o, ...style}}>{text}</span>
);

/** Arrives on its word (rise + fade, completes on the word), then bumps; leaves after `until`. */
export const Pop: React.FC<{f: number; at: number; children: React.ReactNode; style?: React.CSSProperties; dur?: number; until?: number}> = ({f, at, children, style, dur = 9, until}) => {
	const {fps} = useVideoConfig();
	const k = Math.min(lead(f, at, dur), until === undefined ? 1 : 1 - interpolate(f, [until, until + 12], [0, 1], clamp));
	if (k <= 0) return null;
	return <div style={{position: 'absolute', opacity: k, transform: `translateY(${((1 - Math.min(1, k)) * 14).toFixed(1)}px) scale(${bump(f, fps, at + LAND, 0.06).toFixed(4)})`, transformOrigin: '0 60%', ...style}}>{children}</div>;
};

/** A number that rolls between keys and lands on each on its word (never jumps). */
export const Num: React.FC<{f: number; keys: {frame: number; value: number}[]; fmt: (v: number) => string; size?: number; tone?: string; style?: React.CSSProperties; step?: boolean}> = ({f, keys, fmt, size = 96, tone = colors.ink, style, step}) => {
	const v = keys.length === 1 ? keys[0].value : interpolate(f, keys.map((k) => k.frame), keys.map((k) => k.value), {...clamp, easing: ease.camera});
	const landed = keys.findIndex((k, i) => i > 0 && f >= k.frame && f < k.frame + 24);
	const glow = landed > 0 ? flash(f, keys[landed].frame, 0) : 0;
	return <span style={{fontFamily: mono, fontWeight: 700, fontSize: size, color: tone, letterSpacing: 1, textShadow: `0 0 ${(22 * glow).toFixed(1)}px ${tone}`, fontVariantNumeric: 'tabular-nums', ...style}}>{fmt(step ? Math.round(v) : v)}</span>;
};
export const comma = (v: number): string => Math.round(v).toLocaleString('en-US');

/** Honesty label (PLAYBOOK §9.4), ≥ 36 px (§6.7). */
export const Honesty: React.FC<{text: string; style?: React.CSSProperties; o?: number}> = ({text, style, o = 1}) => (
	<div style={{position: 'absolute', fontFamily: mono, fontWeight: 700, fontSize: 36, letterSpacing: 2, color: colors.amber, border: `2px solid ${colors.amber}`, background: 'rgba(10,13,18,0.85)', padding: '4px 14px 2px', whiteSpace: 'nowrap', opacity: o, ...style}}>{text}</div>
);

/** A readout box: a big number that is the evidence, a line under it. */
export const Readout: React.FC<{children: React.ReactNode; sub?: React.ReactNode; tone?: string; style?: React.CSSProperties}> = ({children, sub, tone = colors.amber, style}) => (
	<div style={{background: 'rgba(10,13,18,0.86)', border: `1px solid ${tone}`, padding: '14px 24px 12px', ...style}}>
		{children}
		{sub ? <div style={T(26, {color: colors.ink, marginTop: 6})}>{sub}</div> : null}
	</div>
);

// ── Real footage ────────────────────────────────────────────────────────────────────────────────────────────────
type Clip = {file: string; secs: number; what: string; source: string};
/** Excerpts made by render_media.sh: picture only, the mix lays any released audio. */
export const CLIPS = {
	intro: {file: 'c04_intro', secs: 60, what: 'NTSB ANIMATION · DCA25MA108', source: 'NTSB · PUBLIC DOMAIN'},
	routes: {file: 'c04_routes', secs: 125, what: 'NTSB ANIMATION · HELICOPTER ROUTES 1 AND 4', source: 'NTSB · PUBLIC DOMAIN'},
	approach: {file: 'c04_approach', secs: 116, what: 'NTSB ANIMATION · FLIGHT 5342 · RADAR TRACK', source: 'NTSB · PUBLIC DOMAIN'},
	profile: {file: 'c04_profile', secs: 222, what: 'NTSB ANIMATION · TRACKS AND RELEASED ATC TEXT', source: 'NTSB · PUBLIC DOMAIN'},
	shore: {file: 'c04_shore', secs: 71.6, what: 'SURVEILLANCE CAMERA · EAST SHORE · AS RELEASED BY THE NTSB', source: 'NTSB · PUBLIC DOMAIN'},
	traffic: {file: 'c01_traffic', secs: 52, what: 'NTSB ANIMATION · DCA TRAFFIC · 20:45:54 – 20:46:26', source: 'NTSB · PUBLIC DOMAIN'},
	board: {file: 'c05_board', secs: 32, what: 'NTSB BOARD MEETING · 27 JAN 2026', source: 'NTSB · PUBLIC DOMAIN'},
	vis: {file: 'c02_vis', secs: 530, what: 'NTSB AIRCRAFT VISIBILITY STUDY', source: 'NTSB · PUBLIC DOMAIN'},
	tower: {file: 'c03_tower', secs: 162, what: 'NTSB / FAA TOWER VISIBILITY STUDY', source: 'NTSB · FAA TGF · PUBLIC DOMAIN'},
	h06_charting: {file: 'h06_charting', secs: 20.1, what: 'NTSB INVESTIGATIVE HEARING · DAY 1 · 30 JUL 2025', source: 'NTSB · PUBLIC DOMAIN'},
	h08_coo: {file: 'h08_coo', secs: 12.9, what: 'NTSB INVESTIGATIVE HEARING · DAY 3 · 01 AUG 2025', source: 'NTSB · PUBLIC DOMAIN'},
	h08_adsb: {file: 'h08_adsb', secs: 21.5, what: 'NTSB INVESTIGATIVE HEARING · DAY 3 · 01 AUG 2025', source: 'NTSB · PUBLIC DOMAIN'},
	// r3 (09 DEC 2026): cutaways that break the report-page runs (review/gemini_cut-audit_r2_check.md B1)
	c01_alt: {file: 'c01_alt', secs: 30, what: 'NTSB ANIMATION · HELICOPTER ROUTE ALTITUDES', source: 'NTSB · PUBLIC DOMAIN'},
	c01_r4: {file: 'c01_r4', secs: 46, what: 'NTSB ANIMATION · HELICOPTER ROUTES 1 AND 4', source: 'NTSB · PUBLIC DOMAIN'},
	c01_tfc2: {file: 'c01_tfc2', secs: 72, what: 'NTSB ANIMATION · DCA TRAFFIC THAT NIGHT', source: 'NTSB · PUBLIC DOMAIN'},
	c01_circ: {file: 'c01_circ', secs: 26, what: 'NTSB ANIMATION · RELEASED ATC TEXT', source: 'NTSB · PUBLIC DOMAIN'},
	c01_tfc3: {file: 'c01_tfc3', secs: 52, what: 'NTSB ANIMATION · DCA TRAFFIC · 20:46:50 – 20:47:40', source: 'NTSB · PUBLIC DOMAIN'},
	b_staff: {file: 'b_staff', secs: 34, what: 'NTSB BOARD MEETING · 27 JAN 2026 · INVESTIGATIVE STAFF', source: 'NTSB · PUBLIC DOMAIN'},
	b_tcas: {file: 'b_tcas', secs: 28, what: 'NTSB BOARD MEETING PRESENTATION · TCAS II TRAFFIC ADVISORY', source: 'NTSB · PUBLIC DOMAIN'},
	b_cas: {file: 'b_cas', secs: 38, what: 'NTSB BOARD MEETING PRESENTATION · HELICOPTER TABLET ALERTS', source: 'NTSB · PUBLIC DOMAIN'},
	b_tablet: {file: 'b_tablet', secs: 26, what: 'NTSB BOARD MEETING PRESENTATION · TABLET IN A UH-60L SIMULATOR', source: 'NTSB · PUBLIC DOMAIN'},
	b_helmet: {file: 'b_helmet', secs: 36, what: 'NTSB BOARD MEETING PRESENTATION · NIGHT VISION GOGGLES', source: 'NTSB · PUBLIC DOMAIN'},
	b_runway: {file: 'b_runway', secs: 44, what: 'NTSB BOARD MEETING PRESENTATION · DCA RUNWAY 01/19 TRAFFIC', source: 'NTSB · PUBLIC DOMAIN'},
} satisfies Record<string, Clip>;
export type ClipId = keyof typeof CLIPS;

const GRADE = 'contrast(1.06) saturate(0.9) brightness(0.86)';

/** A clip as the picture, full bleed, from `from` s into the excerpt, real time; a slow push; its credit strip. */
export const Footage: React.FC<{f: number; start: number; end: number; clip: ClipId; from?: number; rate?: number; focus?: [number, number]; push?: [number, number]; hard?: boolean; strip?: boolean; grade?: string; children?: React.ReactNode}> = ({
	f,
	start,
	end,
	clip,
	from = 0,
	rate = 1,
	focus = [0.5, 0.5],
	push = [1.0, 1.06],
	hard = false,
	strip = true,
	grade = GRADE,
	children,
}) => {
	const {fps} = useVideoConfig();
	const o = hard ? (f >= start && f < end ? 1 : 0) : Math.min(lead(f, start, 10), 1 - interpolate(f, [end - 12, end], [0, 1], clamp));
	if (o <= 0) return null;
	const s = tween(f, start, end, push[0], push[1], ease.camera);
	const c: Clip = CLIPS[clip];
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, overflow: 'hidden', background: colors.void}}>
			<Sequence from={start} durationInFrames={end - start + 2} layout="none">
				<OffthreadVideo src={media(`footage/${c.file}.mp4`)} muted trimBefore={Math.round(from * fps)} playbackRate={rate} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover', filter: grade, transform: `scale(${s.toFixed(4)})`, transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%`}} />
			</Sequence>
			{children}
			{strip ? <FootStrip clip={clip} /> : null}
		</div>
	);
};

export const FootStrip: React.FC<{clip: ClipId; o?: number}> = ({clip, o = 1}) => {
	const c: Clip = CLIPS[clip];
	return (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: 'linear-gradient(to top, rgba(10,13,18,0.92), rgba(10,13,18,0))', opacity: o}}>
			<div style={{position: 'absolute', left: 96, right: 96, bottom: 22, display: 'flex', gap: 16, fontFamily: mono, fontSize: 26, letterSpacing: 1.5, color: colors.ink, whiteSpace: 'nowrap'}}>
				<span style={{overflow: 'hidden', textOverflow: 'ellipsis'}}>{c.what}</span>
				<span style={{marginLeft: 'auto', paddingLeft: 24}}>{c.source}</span>
			</div>
		</div>
	);
};

// ── Report pages (the real scan, never retyped) ─────────────────────────────────────────────────────────────────
export type R = {x: number; y: number; w: number; h: number};
/** Page images are 1870 px wide (render_media.sh); the report's pages are US letter, so 2420 px tall. */
export const PAGE_W = 1870;
export const PAGE_H = 2420;
const mixR = (a: R, b: R, t: number): R => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w * Math.pow(b.w / a.w, t), h: a.h * Math.pow(b.h / a.h, t)});

export type PageHL = {r: R; at: number; tone?: string};
/**
 * A report page on the desk in the channel's one pose (resting tilt, paper, same shadow): it arrives, the camera pulls
 * from the whole page (`wide`) to the line the narration points at (`focus`) by `pushAt`, then creeps one way.
 * Highlights draw across their lines, starting 15 frames before their word (`at` is the word's frame).
 */
export const Page: React.FC<{f: number; page: number; start: number; end: number; wide?: R; focus: R; pushAt: number; hl?: PageHL[]; tag: string; source?: string; o?: number; img?: string; ph?: number; pageLabel?: string; children?: (k: {sx: (x: number) => number; sy: (y: number) => number; s: number}) => React.ReactNode}> = ({
	f,
	page,
	start,
	end,
	img,
	ph = PAGE_H,
	pageLabel,
	wide = {x: 0, y: 0, w: PAGE_W, h: ph},
	focus,
	pushAt,
	hl = [],
	tag,
	source = 'NTSB AIR-26-02',
	o: oIn = 1,
	children,
}) => {
	const o = Math.min(vis(f, start, end - 14, 14, 14), oIn);
	if (o <= 0) return null;
	const t = prog(f, start, pushAt);
	const creep = tween(f, pushAt, end, 0, 1, (x) => x);
	const r0 = mixR(wide, focus, t);
	// after the push, a one-way creep: 4% tighter over the rest of the shot (motion a viewer can see, §6.4)
	const r = mixR(r0, {x: r0.x + r0.w * 0.02, y: r0.y + r0.h * 0.02, w: r0.w * 0.96, h: r0.h * 0.96}, creep);
	const BOX = {x: 110, y: 70, w: 1700, h: 900};
	const s = Math.min(BOX.w / r.w, BOX.h / r.h);
	const ox = BOX.x + BOX.w / 2 - (r.x + r.w / 2) * s;
	const oy = BOX.y + BOX.h / 2 - (r.y + r.h / 2) * s;
	const arrive = prog(f, start, start + 30);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, perspective: 1000, perspectiveOrigin: '50% 40%'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - arrive) * 50}px) rotateX(${(1 - arrive) * 8 + 1.5}deg) rotateZ(${-0.6 + arrive * 0.3}deg)`, transformOrigin: '50% 60%'}}>
				<div style={{position: 'absolute', left: ox, top: oy, width: PAGE_W * s, height: ph * s, background: colors.archival, boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
					<Img src={media(`pages/${img ?? `p${String(page).padStart(3, '0')}`}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'multiply'}} />
					{hl.map((h, i) => {
						const k = prog(f, h.at - 15, h.at + 3);
						return k > 0 ? <div key={i} style={{position: 'absolute', left: h.r.x * s, top: h.r.y * s, width: h.r.w * s, height: h.r.h * s, background: h.tone ?? colors.highlight_lamp, mixBlendMode: 'multiply', transform: `scaleX(${k.toFixed(4)})`, transformOrigin: '0 50%'}} /> : null;
					})}
				</div>
				{children ? children({sx: (x) => ox + x * s, sy: (y) => oy + y * s, s}) : null}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 96, background: 'linear-gradient(to top, rgba(10,13,18,0.96) 55%, rgba(10,13,18,0))'}} />
			<div style={{position: 'absolute', left: 96, right: 96, bottom: 26, display: 'flex', fontFamily: mono, fontSize: 26, letterSpacing: 1.5, color: colors.ink}}>
				<span style={{color: colors.amber}}>{tag}</span>
				<span style={{marginLeft: 'auto'}}>{source} · {pageLabel ?? `PDF P. ${page}`}</span>
			</div>
		</div>
	);
};

// ── Released audio and sworn hearing lines: the picture under a clip (the mix plays the sound) ──────────────────────
export type ClipEntry = {clip: string; startFrame: number; endFrame: number; gapStartFrame: number; gapEndFrame: number; caption?: string; lower_third?: string; credit?: string};
