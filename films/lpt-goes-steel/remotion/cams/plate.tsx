import React from 'react';
import {Easing, Img, interpolate} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {Rect} from '../../../../lib/remotion/Exhibit';
import {mono} from '../kit';

// r04 (owner's spec, 29 NOV 2026): the shared plate of the five document cameras. A record page is shown as the real
// scan, multiplied onto warm archival paper (the scan is never retyped or altered: a tint, a crop, light). Every move
// in these cameras is a pure function of the frame and strictly one way (Easing.out(Easing.cubic)); nothing reverses.

export const outCubic = Easing.out(Easing.cubic);
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** 0 → 1 between two frames, decelerating (the only easing a document camera uses). */
export const prog = (f: number, a: number, b: number): number => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...CL, easing: outCubic});

/** A shot-long move: decelerating (ease-out cubic) but never below a floor speed, so a long shot never freezes at its
 *  tail (PLAYBOOK §6.4: a move has a minimum speed). Strictly increasing. */
export const glideOut = (f: number, a: number, b: number): number => {
	const t = Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
	return 0.55 * outCubic(t) + 0.45 * t;
};
/** A rostrum creep down the page, one way: `pxPerSec` on screen at scale `s`, in page pixels. */
export const creep = (f: number, from: number, s: number, pxPerSec = 9): number => (Math.max(0, f - from) / 60) * (pxPerSec / s);

export const SCREEN = {w: 1920, h: 1080};

/** A highlighted line: its rect in page pixels and the frame its highlighter starts. */
export type Line = {r: Rect; from: number};

/** Everything a document camera needs to know about one shot. */
export type Shot = {
	/** media path of the page scan */
	src: string;
	size: [number, number];
	/** the part of the page that may ever be seen (a fairness crop or window); page pixels */
	view: Rect;
	/** what the narration points at; page pixels */
	focus: Rect;
	lines: Line[];
	start: number;
	end: number;
	/** the spoken cue: the first highlight's start, or the push target on a page with none */
	cue: number;
	label: string;
	source: string;
};

/** The visible page (view-relative coordinates), the scan multiplied onto archival paper, highlights drawn on their words. */
export const Page: React.FC<{f: number; shot: Shot; filter?: string; grain?: boolean}> = ({f, shot, filter, grain = true}) => {
	const {view, size, src, lines} = shot;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: view.w, height: view.h, overflow: 'hidden', background: colors.archival, filter, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
			<Img src={src} style={{position: 'absolute', left: -view.x, top: -view.y, width: size[0], height: size[1], mixBlendMode: 'multiply'}} />
			{grain ? <Grain w={view.w} h={view.h} /> : null}
			{lines.map((l, i) => {
				const k = prog(f, l.from, l.from + 20);
				return k > 0 ? <div key={i} style={{position: 'absolute', left: l.r.x - view.x, top: l.r.y - view.y, width: l.r.w, height: l.r.h, background: colors.highlight_lamp, mixBlendMode: 'multiply', transform: `scaleX(${k.toFixed(4)})`, transformOrigin: '0 50%'}} /> : null;
			})}
		</div>
	);
};

/** Static paper grain (a fixed turbulence: texture, never motion). */
export const Grain: React.FC<{w: number; h: number; o?: number}> = ({w, h, o = 0.07}) => (
	<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, opacity: o, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
		<filter id="r04grain">
			<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} stitchTiles="stitch" />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width={w} height={h} filter="url(#r04grain)" />
	</svg>
);

/** The transform that puts page point (cx, cy) (view-relative) at screen point (sx, sy) at scale s. */
export const place = (s: number, cx: number, cy: number, sx = SCREEN.w / 2, sy = SCREEN.h / 2): React.CSSProperties => ({
	position: 'absolute',
	left: 0,
	top: 0,
	transformOrigin: '0 0',
	transform: `translate(${(sx - cx * s).toFixed(2)}px, ${(sy - cy * s).toFixed(2)}px) scale(${s.toFixed(5)})`,
});

/** Scale that fits the whole visible page; scale at reading distance on the focus (never below the fit). */
export const fitScale = (v: Rect): number => Math.min((SCREEN.w * 0.6) / v.w, (SCREEN.h * 0.86) / v.h);
export const readScale = (shot: Shot): number => Math.max(fitScale(shot.view), Math.min(1.6, (SCREEN.w * 0.8) / shot.focus.w, (SCREEN.h * 0.62) / shot.focus.h));
/** The focus centre, relative to the view. */
export const focusCentre = (shot: Shot): {x: number; y: number} => ({x: shot.focus.x + shot.focus.w / 2 - shot.view.x, y: shot.focus.y + shot.focus.h / 2 - shot.view.y});

/** The shot's fade and its arrival on the desk: up from below, one way, then at rest. */
export const arrival = (f: number, shot: Shot): {o: number; dy: number} => {
	const a = prog(f, shot.start, shot.start + 16);
	const out = interpolate(f, [shot.end - 14, shot.end], [1, 0], CL);
	return {o: Math.min(a, out), dy: (1 - prog(f, shot.start, shot.start + 24)) * 60};
};

/** The record's tag: a label and a source a viewer could look up (every exhibit names its source). */
export const Tag: React.FC<{f: number; shot: Shot}> = ({f, shot}) => (
	<div style={{position: 'absolute', left: 72, top: 84, opacity: prog(f, shot.start + 8, shot.start + 26), fontFamily: mono, background: colors.card, border: `1px solid ${colors.border}`, padding: '12px 18px', display: 'flex', gap: 18, alignItems: 'baseline', maxWidth: 1776, whiteSpace: 'nowrap', overflow: 'hidden'}}>
		<span style={{fontSize: 26, fontWeight: 700, letterSpacing: 1.5, color: colors.amber}}>{shot.label}</span>
		<span style={{fontSize: 26, letterSpacing: 1, color: colors.ink, overflow: 'hidden', textOverflow: 'ellipsis'}}>{shot.source}</span>
	</div>
);

/** The one resting desk pose every page shares: a fixed tilt, never animated. */
export const POSE = 'rotateX(4deg) rotateZ(-0.6deg)';
