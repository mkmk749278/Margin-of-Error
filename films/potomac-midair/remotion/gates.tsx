import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../lib/remotion/Kinetic';
import {clamp, ClipEntry, Footage, mono, prog, T, vis} from './kit';
import {XShot} from './hero';
import {Cam, X, Y} from './xsection3d';

// ACT III's hero (treatment signature 1, "the column changes mode"): six gates beside the margin column, which stays
// red at −25 FT from Act II. Each gate is a chance the record shows to put margin back: it opens (amber) on its spoken
// number and locks shut (red) on its record line. Labels are the gate's date and part name only (PLAYBOOK §6.8).

export type GateDef = {n: number; date: string; name: string};
export const GATE_DEFS: GateDef[] = [
	{n: 1, date: '2013', name: 'MOVE ROUTE 4'},
	{n: 2, date: '2018–2025', name: 'THE DATA'},
	{n: 3, date: '2022–2023', name: 'THE CHART'},
	{n: 4, date: 'MAY 2023', name: 'SLOW THE FLOW'},
	{n: 5, date: '2023–2024', name: 'HC POSITION'},
	{n: 6, date: '2007–2025', name: 'ADS-B IN'},
];
/** Absolute film frames: when each gate opens and when it locks shut. */
export type GateTimes = {open: number; shut: number}[];

const X0 = 470;
const DX = 228;
const BASE = 640; // the ground line of the gates
const POST = 170;
const SPAN = 132;

const Gate: React.FC<{f: number; d: GateDef; t: {open: number; shut: number}; cx: number; appear: number; focus: boolean; dimOthers: boolean; pulse?: number}> = ({f, d, t, cx, appear, focus, dimOthers, pulse}) => {
	const {fps} = useVideoConfig();
	const a = lead(f, appear, 10);
	if (a <= 0) return null;
	const kOpen = prog(f, t.open - 12, t.open + 10);
	const kShut = interpolate(f, [t.shut - 8, t.shut + 2], [0, 1], {...clamp, easing: (q) => q * q});
	const ang = -78 * kOpen * (1 - kShut);
	const state = kShut > 0.5 ? 'shut' : kOpen > 0.5 ? 'open' : 'idle';
	const tone = state === 'shut' ? colors.red : state === 'open' ? colors.amber : colors.sub;
	const glow = Math.max(state === 'shut' ? flash(f, t.shut + 2, 0) : state === 'open' ? flash(f, t.open + 4, 0) : 0, pulse === undefined ? 0 : flash(f, pulse, 0));
	const o = a * (dimOthers && !focus ? 0.5 : 1);
	const s = (focus ? 1.08 : 1) * bump(f, fps, t.shut + 2, 0.07) * bump(f, fps, t.open + 4, 0.05) * (pulse === undefined ? 1 : bump(f, fps, pulse, 0.06));
	const left = cx - SPAN / 2;
	const top = BASE - POST;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, transform: `scale(${s.toFixed(4)})`, transformOrigin: `${cx}px ${BASE}px`}}>
			<div style={{position: 'absolute', left: cx, top: top - 92, transform: 'translateX(-50%)', fontFamily: mono, fontWeight: 700, fontSize: 56, color: tone, textShadow: `0 0 ${(24 * glow).toFixed(1)}px ${tone}`}}>{d.n}</div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<rect x={left - 6} y={top} width={12} height={POST} fill={tone} />
				<rect x={left + SPAN - 6} y={top} width={12} height={POST} fill={tone} />
				{state === 'open' ? (
					<g opacity={kOpen * (1 - kShut)}>
						<line x1={cx} y1={BASE - 30} x2={cx} y2={top + 26} stroke={colors.amber} strokeWidth={4} strokeDasharray="10 8" />
						<polyline points={`${cx - 16},${top + 44} ${cx},${top + 24} ${cx + 16},${top + 44}`} fill="none" stroke={colors.amber} strokeWidth={4} />
					</g>
				) : null}
				<g transform={`rotate(${ang.toFixed(2)} ${left} ${top + 44})`}>
					<rect x={left} y={top + 36} width={SPAN} height={16} fill={state === 'idle' ? 'none' : tone} stroke={tone} strokeWidth={3} />
				</g>
				{state === 'shut' ? <rect x={cx - 15} y={top + 60} width={30} height={26} fill="none" stroke={colors.red} strokeWidth={3} /> : null}
				<line x1={left - 40} y1={BASE} x2={left + SPAN + 40} y2={BASE} stroke={colors.sub} strokeWidth={2} />
			</svg>
			<div style={{position: 'absolute', left: cx, top: BASE + 16, transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap'}}>
				<div style={T(36, {color: colors.ink, fontWeight: 700})}>{d.date}</div>
				<div style={T(26, {color: tone, marginTop: 4})}>{d.name}</div>
			</div>
		</div>
	);
};

const CAM_BOARD: Cam = {pos: [X(3700), Y(240), 74], look: [X(3650), Y(200), 0], fov: 32};

/**
 * The board over the dimmed cross-section: the column at −25 FT (OUR SUM, Act II), the six gates. `gatesAt` is when
 * they appear (staggered); `focus` keys the gate the narration is on (dims the rest); `span` draws the 2007 → 29 JAN 2025 rail.
 */
export const GateBoard: React.FC<{f: number; start: number; end: number; gates: GateTimes; gatesAt?: number; focus?: {from: number; i: number | undefined}[]; span?: [number, number]; showGates?: boolean; label?: string; pulse?: number; children?: React.ReactNode}> = ({f, start, end, gates, gatesAt, focus: keys = [], span, showGates = true, label, pulse, children}) => {
	const o = vis(f, start, end - 14, 12, 14);
	if (o <= 0) return null;
	const ap = gatesAt ?? start - 60;
	const allShut = gates.every((g) => f >= g.shut);
	const focus = [...keys].reverse().find((k) => f >= k.from)?.i;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			{/* the ceiling and the path stay off under the board: their lines ran through the gates and read as a strike line that
			    stopped short of gate 6 (r3 cut audit) */}
			<XShot f={f} start={start} end={end} cams={[{frame: start, cam: CAM_BOARD}, {frame: end, cam: {...CAM_BOARD, pos: [X(3700), Y(236), 66]}}]} state={() => ({jetFt: 5600, jet: 0, heliFt: 4340, heli: 0, heliAlt: 200, rotor: 0, ceilingRed: 1, ceiling: 0, path: 0, grid: 0.6})} label={label ?? ''} />
			<div style={{position: 'absolute', inset: 0, background: 'rgba(10,13,18,0.5)'}} />
			{/* the column, red at −25 FT since Act II */}
			<div style={{position: 'absolute', left: 150, top: BASE - 180, ...T(26, {color: colors.ink, letterSpacing: 3})}}>MARGIN</div>
			<div style={{position: 'absolute', left: 150, top: BASE - 146, fontFamily: mono, fontWeight: 700, fontSize: 60, color: colors.red, whiteSpace: 'nowrap'}}>−25 FT</div>
			<div style={{position: 'absolute', left: 150, top: BASE - 70, ...T(30, {color: colors.ink})}}>(−8 m)</div>
			<div style={{position: 'absolute', left: 150, top: BASE, width: 150, height: 2, background: colors.sub}} />
			<div style={{position: 'absolute', left: 165, top: BASE + 2, width: 120, height: 25 * 3.2, background: 'rgba(239,68,68,0.32)', border: `2px solid ${colors.red}`}} />
			<div style={{position: 'absolute', left: 150, top: BASE + 100, ...T(26, {color: colors.ink})}}>OUR SUM · NTSB FIGURES</div>
			{showGates ? GATE_DEFS.map((d, i) => <Gate key={d.n} f={f} d={d} t={gates[i]} cx={X0 + i * DX} appear={ap + i * 6} focus={focus === i} dimOthers={focus !== undefined && !allShut} pulse={pulse === undefined ? undefined : pulse + i * 4} />) : null}
			{span ? <Span f={f} a={span[0]} b={span[1]} /> : null}
			{children}
		</div>
	);
};

/** 2007 → 29 JAN 2025 under the gates, drawn left to right between two words. */
const Span: React.FC<{f: number; a: number; b: number}> = ({f, a, b}) => {
	const k = prog(f, a, b);
	if (k <= 0) return null;
	const x1 = X0 - SPAN / 2 - 40;
	const x2 = X0 + 5 * DX + SPAN / 2 + 40;
	const y = BASE + 150;
	return (
		<>
			<div style={{position: 'absolute', left: x1, top: y, width: (x2 - x1) * k, height: 3, background: colors.red}} />
			<div style={{position: 'absolute', left: x1, top: y + 14, ...T(36, {color: colors.ink, fontWeight: 700}), opacity: lead(f, a, 8)}}>2007</div>
			<div style={{position: 'absolute', left: x2, top: y + 14, transform: 'translateX(-100%)', ...T(36, {color: colors.red, fontWeight: 700}), opacity: lead(f, b, 8), whiteSpace: 'nowrap'}}>29 JAN 2025</div>
		</>
	);
};

// ── Sworn hearing lines (holds.json clips): the speaker framed so the desk placards fall outside the crop (the
// fairness pass keeps individuals unnamed, role only; the footage itself is not altered). Captions by sentence. ─────
export type HearingClip = 'h06_charting' | 'h08_coo' | 'h08_adsb';
const PAD = 3.0; // render_media.sh cuts 3 s of picture either side of the audio
const CROP: Record<HearingClip, {s: number; o: [number, number]}> = {
	h06_charting: {s: 2.0, o: [0.3333, 0.1667]},
	h08_coo: {s: 2.6, o: [0.2457, 0.2561]},
	h08_adsb: {s: 1.5, o: [0.4375, 0.0556]},
};

export const Hearing: React.FC<{f: number; c: ClipEntry; clip: HearingClip; roles: string[]}> = ({f, c, clip, roles}) => {
	const start = c.gapStartFrame - 12;
	const end = c.gapEndFrame + 12;
	if (f < start - 2 || f > end + 2) return null;
	const from = PAD + (start - c.startFrame) / 60;
	const cr = CROP[clip];
	// captions: the clip's own sentences, timed by length across the spoken span (Q / A split by " / ")
	const parts = (c.caption ?? '').split(/\s+\/\s+|(?<!\bMr\.)(?<!U\.S\.)(?<=[.?!])\s+/).filter(Boolean);
	const total = parts.reduce((n, p) => n + p.length, 0);
	let acc = 0;
	const timed = parts.map((p) => {
		const a = c.startFrame + ((c.endFrame - c.startFrame) * acc) / total;
		acc += p.length;
		return {p, a, b: c.startFrame + ((c.endFrame - c.startFrame) * acc) / total};
	});
	const qa = (c.caption ?? '').includes(' / ');
	const answerAt = qa ? timed[timed.length - 1].a : Infinity;
	const role = f >= answerAt && roles[1] ? roles[1] : roles[0];
	return (
		<Footage f={f} start={start} end={end} clip={clip} from={from} focus={cr.o} push={[cr.s, cr.s * 1.04]} grade="contrast(1.04) saturate(0.95) brightness(0.92)">
			<div style={{position: 'absolute', left: 96, top: 96, opacity: vis(f, c.startFrame - 6, end - 20)}}>
				<div key={role} style={{...T(36, {color: colors.ink, fontWeight: 700}), background: 'rgba(10,13,18,0.85)', borderLeft: `4px solid ${colors.cyan}`, padding: '8px 16px 6px', whiteSpace: 'nowrap'}}>{role}</div>
			</div>
			<div style={{position: 'absolute', left: 160, right: 160, bottom: 120, textAlign: 'center'}}>
				{timed.map((t, i) => {
					// a caption leaves before the next one arrives (r3 cut audit: the answer was drawn over the question);
					// only the last one lingers after its words
					const last = i === timed.length - 1;
					const out = last ? [t.b + 6, t.b + 14] : [t.b - 14, t.b - 8];
					const k = Math.min(lead(f, t.a, 6), 1 - interpolate(f, out, [0, 1], clamp));
					if (k <= 0 || (!last && f > t.b - 8)) return null;
					return (
						<div key={i} style={{position: 'absolute', left: 0, right: 0, bottom: 0, opacity: k}}>
							<span style={{fontFamily: mono, fontSize: 36, lineHeight: 1.35, color: colors.ink, background: 'rgba(10,13,18,0.82)', padding: '4px 14px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>“{t.p}”</span>
						</div>
					);
				})}
			</div>
		</Footage>
	);
};

