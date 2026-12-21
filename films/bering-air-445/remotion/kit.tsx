import React from 'react';
import {Easing, interpolate, staticFile, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {bump, flash, LAND, lead} from '../../../lib/remotion/Kinetic';
import {ease} from '../../../lib/remotion/motion';

// Bering Air 445 film kit. Scenes use ABSOLUTE film frames (timing.ts wf()); components take `f` (the frame).

export const media = (p: string): string => staticFile(`films/bering-air-445/${p}`);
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

