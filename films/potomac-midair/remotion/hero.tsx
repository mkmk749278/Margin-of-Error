import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {bump, lead} from '../../../lib/remotion/Kinetic';
import {clamp, Honesty, mono, T, vis} from './kit';
import {Cam, camOn, project, Vec3, XProps, XSection} from './xsection3d';

// The hero on the film's clock: the 3D cross-section with camera keys on words, and HTML overlays that ride on it
// (projected labels, the bracket). Every overlay text is a record value or a part label (PLAYBOOK §6.8).

export type XState = Omit<XProps, 'width' | 'height' | 'cam'>;

export const XShot: React.FC<{
	f: number;
	start: number;
	end: number;
	cams: {frame: number; cam: Cam}[];
	state: (f: number) => XState;
	overlay?: (cam: Cam) => React.ReactNode;
	label?: string;
	inF?: number;
	outF?: number;
	hard?: boolean;
}> = ({f, start, end, cams, state, overlay, label = 'RECONSTRUCTION · AFTER NTSB FIG. 72 · VERTICAL SCALE ×10', inF = 14, outF = 14, hard = false}) => {
	const o = hard ? (f >= start && f < end ? 1 : 0) : vis(f, start, end - outF, inF, outF);
	if (o <= 0) return null;
	const cam = camOn(f, cams);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<XSection width={1920} height={1080} cam={cam} {...state(f)} />
			{overlay ? overlay(cam) : null}
			{label ? <Honesty text={label} style={{left: 96, bottom: 40, fontSize: 30, borderWidth: 1}} /> : null}
		</div>
	);
};

/** A label pinned to a world point: arrives on its word, a leader line from the point. */
export const Tag3D: React.FC<{f: number; cam: Cam; p: Vec3; at: number; until?: number; dx?: number; dy?: number; tone?: string; size?: number; children: React.ReactNode}> = ({f, cam, p, at, until, dx = 40, dy = -60, tone = colors.ink, size = 30, children}) => {
	const {fps} = useVideoConfig();
	const k = until === undefined ? lead(f, at, 10) : Math.min(lead(f, at, 10), 1 - interpolate(f, [until, until + 12], [0, 1], clamp));
	if (k <= 0) return null;
	const [x, y] = project(cam, p);
	const lx = x + dx;
	const ly = y + dy;
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: k}}>
				<line x1={x} y1={y} x2={x + (lx - x) * k} y2={y + (ly - y) * k} stroke={tone} strokeWidth={2} />
				<circle cx={x} cy={y} r={5} fill="none" stroke={tone} strokeWidth={2} />
			</svg>
			<div style={{position: 'absolute', left: lx + (dx >= 0 ? 8 : -8), top: ly, transform: `translate(${dx >= 0 ? '0' : '-100%'}, -50%) scale(${bump(f, fps, at + 2, 0.05).toFixed(4)})`, opacity: k, ...T(size, {color: tone, fontWeight: 700}), background: 'rgba(10,13,18,0.82)', border: `1px solid ${tone}`, padding: '4px 12px 2px', whiteSpace: 'nowrap'}}>
				{children}
			</div>
		</>
	);
};

/** The bracket between two world points (lower, upper): its arms close from `open` px apart onto the points by `at`. */
export const Bracket: React.FC<{f: number; cam: Cam; lo: Vec3; hi: Vec3; from: number; at: number; until?: number; tone?: string; side?: 1 | -1; children?: React.ReactNode}> = ({f, cam, lo, hi, from, at, until, tone = colors.amber, side = -1, children}) => {
	const k = Math.min(lead(f, at, Math.max(1, at - from)), until === undefined ? 1 : 1 - interpolate(f, [until, until + 12], [0, 1], clamp));
	const show = Math.min(1, interpolate(f, [from - 6, from + 6], [0, 1], clamp)) * (until === undefined ? 1 : 1 - interpolate(f, [until, until + 12], [0, 1], clamp));
	if (show <= 0) return null;
	const [x1, y1] = project(cam, lo);
	const [x2, y2] = project(cam, hi);
	const x = Math.min(x1, x2) + side * 70;
	const open = 140 * (1 - k);
	const ya = y2 - open;
	const yb = y1 + open;
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: show}}>
				<line x1={x} y1={ya} x2={x} y2={yb} stroke={tone} strokeWidth={4} />
				<line x1={x - 18} y1={ya} x2={x + 18} y2={ya} stroke={tone} strokeWidth={4} />
				<line x1={x - 18} y1={yb} x2={x + 18} y2={yb} stroke={tone} strokeWidth={4} />
				<line x1={x + 18} y1={ya} x2={x2} y2={y2} stroke={tone} strokeWidth={1.5} strokeDasharray="6 6" opacity={k} />
				<line x1={x + 18} y1={yb} x2={x1} y2={y1} stroke={tone} strokeWidth={1.5} strokeDasharray="6 6" opacity={k} />
			</svg>
			{children ? (
				<div style={{position: 'absolute', left: side < 0 ? x - 34 : x + 34, top: (ya + yb) / 2, transform: `translate(${side < 0 ? '-100%' : '0'}, -50%)`, opacity: show, whiteSpace: 'nowrap'}}>{children}</div>
			) : null}
		</>
	);
};

/** One subtraction in the margin column: a bar of `ft` that slides off on its word. */
export type Take = {ft: number; label: string; at: number; tone?: string};

/**
 * THE MARGIN COLUMN (signature 1): an amber column whose height is the margin in feet (`scale` px per ft). Each take
 * slides out of it on its spoken number and the column drops by that much; at or below zero it turns red. The
 * running value rolls (never jumps). OUR SUM · NTSB FIGURES when anything is subtracted (picture lock F22–F28).
 */
export const MarginColumn: React.FC<{f: number; x: number; y: number; start: number; end: number; base?: number; takes?: Take[]; scale?: number; w?: number; title?: string}> = ({f, x, y, start, end, base = 75, takes = [], scale = 3.2, w = 150, title = 'MARGIN'}) => {
	const o = vis(f, start, end, 14, 14);
	if (o <= 0) return null;
	const grow = interpolate(f, [start, start + 30], [0, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
	let v = base;
	const gone: {ft: number; label: string; k: number; top: number; tone: string}[] = [];
	for (const t of takes) {
		const k = interpolate(f, [t.at - 6, t.at + 18], [0, 1], {...clamp, easing: (q) => 1 - Math.pow(1 - q, 3)});
		const before = v;
		v = v - t.ft * k;
		if (k > 0) gone.push({ft: t.ft, label: t.label, k, top: before, tone: t.tone ?? colors.amber});
	}
	const zeroY = y; // the zero line, on screen
	const val = v * grow;
	const red = val <= 0.5;
	const tone = red ? colors.red : colors.amber;
	const hPx = Math.abs(val) * scale;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<div style={{position: 'absolute', left: x - 30, top: zeroY, width: w + 60, height: 2, background: colors.sub}} />
			<div style={{position: 'absolute', left: x + w + 40, top: zeroY - 18, ...T(26, {color: colors.ink})}}>0 FT</div>
			<div style={{position: 'absolute', left: x, top: val >= 0 ? zeroY - hPx : zeroY, width: w, height: hPx, background: red ? 'rgba(239,68,68,0.32)' : 'rgba(245,158,11,0.3)', border: `2px solid ${tone}`}} />
			{gone.map((g, i) => (
				<div key={i} style={{position: 'absolute', left: x + w * 0.0 + g.k * 260, top: zeroY - g.top * scale, width: w, height: g.ft * scale, border: `2px dashed ${g.tone}`, opacity: Math.max(0, 1 - g.k * 0.35), display: 'flex', alignItems: 'center', justifyContent: 'flex-start'}}>
					<span style={{...T(26, {color: g.tone, fontWeight: 700}), marginLeft: w + 14, whiteSpace: 'nowrap', background: 'rgba(10,13,18,0.85)', padding: '2px 8px'}}>{g.label}</span>
				</div>
			))}
			<div style={{position: 'absolute', left: x - 6, top: zeroY - Math.max(hPx, 0) * (val >= 0 ? 1 : 0) - 120, ...T(26, {color: colors.ink, letterSpacing: 3})}}>{title}</div>
			<div style={{position: 'absolute', left: x - 6, top: zeroY - Math.max(hPx, 0) * (val >= 0 ? 1 : 0) - 86, fontFamily: mono, fontWeight: 700, fontSize: 64, color: tone, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>
				{`${Math.round(val) > 0 ? '' : Math.round(val) < 0 ? '−' : ''}${Math.abs(Math.round(val))} FT`}
				<span style={{fontSize: 34, marginLeft: 12, color: colors.ink}}>({Math.round(val * 0.3048) < 0 ? '−' : ''}{Math.abs(Math.round(val * 0.3048))} m)</span>
			</div>
			{takes.length && f >= takes[0].at ? <div style={{position: 'absolute', left: x - 6, top: zeroY + 30, ...T(26, {color: colors.ink})}}>OUR SUM · NTSB FIGURES</div> : null}
		</div>
	);
};
