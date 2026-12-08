import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../lib/remotion/Kinetic';
import {clamp, Honesty, prog, T, vis} from './kit';
import W from './data/pb_wave.json';

// ACT IV's hero (treatment signature 3, "three seats, one minute"): one clock for the last two minutes, a lane per
// seat (the helicopter, the jet, the tower). Each event lands on its lane on its spoken word, at its record time in
// seconds before 20:47:59 (NTSB AIR-26-02; docket Exhibit 23-A). Compact along the top through the act; it opens to
// full size at the end, when the three seats are read together. Labels are record values and part names only.

export type Lane = 0 | 1 | 2;
export const LANES = ['HELICOPTER', 'JET', 'TOWER'] as const;
/** kind: tick (it happened), hollow (it could have, and did not), slot (a dashed empty span: what never came) */
export type SeatEvent = {lane: Lane; t: number; at: number; label: string; tone?: string; kind?: 'tick' | 'hollow'; side?: 1 | -1; t2?: number; row?: number};

const T0 = -120; // 20:45:59
const X0 = 420;
const X1 = 1790;
const tx = (t: number): number => X0 + ((t - T0) / -T0) * (X1 - X0);
const CLOCK = (t: number): string => {
	const s = Math.round(47 * 60 + 59 + t);
	return `20:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

/**
 * The rail. `focus` keys which lane the narration is in (the rest dim). `open` = [a, b]: grows from the compact strip
 * (top of frame) to the full board between two frames. `zero` = the frame the 20:47:59 line draws.
 */
export const SeatRail: React.FC<{f: number; start: number; end: number; events: SeatEvent[]; focus?: {from: number; lane: Lane | undefined}[]; open?: [number, number]; zero?: number; sweep?: number; o?: number; pulses?: {at: number; idx: number[]}[]}> = ({f, start, end, events, focus: keys = [], open, zero, sweep, o: oIn = 1, pulses = []}) => {
	const {fps} = useVideoConfig();
	const o = Math.min(vis(f, start, end - 12, 12, 12), oIn);
	if (o <= 0) return null;
	const k = open ? prog(f, open[0], open[1]) : 0;
	const lane = [...keys].reverse().find((x) => f >= x.from)?.lane;
	const top = 22 + k * 228;
	const gap = 40 + k * 130;
	const ly = (l: number): number => top + 34 + l * gap;
	const lab = 26 + k * 10;
	const axisY = ly(2) + 40 + k * 60;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: interpolate(k, [0, 1], [top + 34 + 2 * gap + 34, 1080]), background: `rgba(10,13,18,${(0.93 + 0.03 * k).toFixed(3)})`, borderBottom: k < 0.5 ? `1px solid ${colors.border}` : 'none'}} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{[0, 1, 2].map((l) => (
					<line key={l} x1={X0} y1={ly(l)} x2={X1} y2={ly(l)} stroke={lane === l ? colors.ink : colors.sub} strokeWidth={lane === l ? 2 : 1.5} opacity={lane === undefined || lane === l ? 1 : 0.55} />
				))}
				{k > 0.02
					? [-120, -90, -60, -30, 0].map((t) => (
							<g key={t} opacity={k}>
								<line x1={tx(t)} y1={ly(0) - 30} x2={tx(t)} y2={axisY} stroke={colors.border} strokeWidth={1.5} />
							</g>
						))
					: null}
				{events.map((e, i) => {
					const a = lead(f, e.at, 10);
					if (a <= 0) return null;
					const tone = e.tone ?? colors.ink;
					const x = tx(e.t);
					const y = ly(e.lane);
					const ps = pulses.filter((p) => p.idx.includes(i)).map((p) => p.at);
					const g = Math.max(flash(f, e.at + 2, 0), ...ps.map((p) => flash(f, p, 0)));
					const s = (8 + 6 * k) * bump(f, fps, e.at + 2, 0.25) * ps.reduce((m, p) => m * bump(f, fps, p, 0.3), 1);
					if (e.t2 !== undefined) {
						const x2 = tx(e.t2);
						return <rect key={i} x={Math.min(x, x2)} y={y - s - 4} width={Math.abs(x2 - x) * a} height={2 * s + 8} fill="none" stroke={tone} strokeWidth={2.5} strokeDasharray="10 8" opacity={a} />;
					}
					return (
						<g key={i} opacity={a}>
							{g > 0.05 ? <circle cx={x} cy={y} r={s * (1.6 + g)} fill="none" stroke={tone} strokeWidth={2} opacity={g} /> : null}
							<rect x={x - s} y={y - s} width={2 * s} height={2 * s} transform={`rotate(45 ${x} ${y})`} fill={e.kind === 'hollow' ? colors.void : tone} stroke={tone} strokeWidth={3} />
						</g>
					);
				})}
				{/* the playhead (picture gate r1 #1): from `sweep` the clock runs from −20 s to the zero line, landing on its word */}
				{sweep !== undefined && zero !== undefined && k > 0.5 && f >= sweep && f < zero + 6 ? (
					<line x1={tx(interpolate(f, [sweep, zero], [-20, 0], clamp))} y1={ly(0) - 40} x2={tx(interpolate(f, [sweep, zero], [-20, 0], clamp))} y2={axisY} stroke={colors.amber} strokeWidth={3} strokeDasharray="10 8" opacity={k * (1 - interpolate(f, [zero - 4, zero + 6], [0, 1], clamp))} />
				) : null}
				{zero !== undefined && f >= zero - 12 ? <line x1={tx(0)} y1={ly(0) - 40} x2={tx(0)} y2={ly(0) - 40 + (axisY - ly(0) + 40) * prog(f, zero - 12, zero + 8)} stroke={colors.red} strokeWidth={4} /> : null}
			</svg>
			{LANES.map((n, l) => (
				<div key={n} style={{position: 'absolute', left: 96, top: ly(l), transform: 'translateY(-50%)', ...T(lab, {color: lane === l ? colors.ink : colors.ink, fontWeight: 700, letterSpacing: 2}), opacity: lane === undefined || lane === l ? 1 : 0.55, whiteSpace: 'nowrap'}}>
					{n}
				</div>
			))}
			{k > 0.02
				? [-120, -60, 0].map((t) => (
						<div key={t} style={{position: 'absolute', left: tx(t), top: axisY + 10, transform: `translateX(${t === 0 ? '-100%' : t === -120 ? '0' : '-50%'})`, ...T(30, {color: t === 0 && zero !== undefined && f >= zero ? colors.red : colors.ink}), opacity: k}}>
							{t === -120 ? '20:46:00' : CLOCK(t)}
						</div>
					))
				: null}
			{k > 0.02 ? <div style={{position: 'absolute', left: 96, top: axisY + 70, ...T(26, {color: colors.ink}), opacity: k}}>NTSB AIR-26-02 · DOCKET EXHIBIT 23-A · TIMES ARE THE RECORD'S</div> : null}
			{events.map((e, i) => {
				const tone = e.tone ?? colors.ink;
				const x = tx(e.t2 !== undefined ? Math.max(e.t, e.t2) : e.t);
				const y = ly(e.lane);
				const leftOf = e.t > -70;
				// compact: the newest label sits under the strip for a while; full: every label, above or below its lane
				const kc = (1 - k) * Math.min(lead(f, e.at, 8), 1 - interpolate(f, [e.at + 200, e.at + 214], [0, 1], clamp));
				const kf = k * lead(f, e.at, 8);
				const side = e.side ?? -1;
				return (
					<React.Fragment key={i}>
						{kc > 0 ? (
							<div style={{position: 'absolute', left: x, top: ly(2) + 36, transform: `translateX(${leftOf ? '-100%' : '0'})`, opacity: kc, ...T(30, {color: tone, fontWeight: 700}), background: 'rgba(10,13,18,0.9)', border: `1px solid ${tone}`, padding: '4px 12px 2px', whiteSpace: 'nowrap'}}>
								{e.label}
							</div>
						) : null}
						{kf > 0 ? (
							<div style={{position: 'absolute', left: leftOf ? x - 22 : x + 22, top: y + side * 42 * (e.row ?? 1), transform: `translate(${leftOf ? '-100%' : '0'}, -50%)`, opacity: kf, ...T(28, {color: tone, fontWeight: 700}), whiteSpace: 'nowrap'}}>
								{e.label}
							</div>
						) : null}
					</React.Fragment>
				);
			})}
		</div>
	);
};

// ── THE 0.8 SECONDS (treatment signature 2) ─────────────────────────────────────────────────────────────────────────
// The released DCA tower recording of 20:47:39–20:47:42.4 as a waveform (data/pb_wave.json, peaks measured from the
// NTSB animation's audio), the words under it at their measured times. The helicopter's 0.8 s key is a red bar laid
// over the words its recorder lost; its own transcript line (Exhibit 23-A) keeps only the first and the last word.

const peaks: number[] = W.peaks;
const WORDS = W.words as [string, number][];
const KEY = W.key as [number, number];

type Box = {x: number; y: number; w: number; h: number};
const mixB = (a: Box, b: Box, t: number): Box => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t});

/**
 * `clip0` = the film frame of the clip's first sample. While the clip plays (`live`) the strip draws behind a playhead
 * at the bottom of the frame; from `grow[0]` to `grow[1]` it rises to the centre and narrows to the second call.
 */
export const KeyWave: React.FC<{
	f: number;
	start: number;
	end: number;
	clip0: number;
	grow: [number, number];
	keyAt: number;
	blockedAt: number[];
	firstAt: number;
	lastAt: number;
	cvrAt: number;
	backdrop?: number;
}> = ({f, start, end, clip0, grow, keyAt, blockedAt, firstAt, lastAt, cvrAt, backdrop = 0}) => {
	const {fps} = useVideoConfig();
	const o = vis(f, start, end - 12, 10, 14);
	if (o <= 0) return null;
	const g = prog(f, grow[0], grow[1]);
	const box = mixB({x: 160, y: 800, w: 1600, h: 120}, {x: 160, y: 300, w: 1600, h: 300}, g);
	const win: [number, number] = [interpolate(g, [0, 1], [0, 3.15]), interpolate(g, [0, 1], [peaks.length / W.rate, 4.85])];
	const px = (s: number): number => box.x + ((s - win[0]) / (win[1] - win[0])) * box.w;
	const head = (f - clip0) / fps; // seconds into the clip
	const mid = box.y + box.h / 2;
	const kKey = interpolate(f, [keyAt - 14, keyAt + 4], [0, 1], {...clamp, easing: (q) => 1 - Math.pow(1 - q, 3)});
	const bars: React.ReactNode[] = [];
	for (let i = 0; i < peaks.length; i++) {
		const s = i / W.rate;
		if (s < win[0] || s > win[1]) continue;
		if (g < 1 && s > head) continue; // live: drawn up to the playhead only
		const inKey = s >= KEY[0] && s <= KEY[1];
		const h = Math.max(2, peaks[i] * box.h * 0.48);
		bars.push(<rect key={i} x={px(s)} y={mid - h} width={Math.max(1.5, (box.w / ((win[1] - win[0]) * W.rate)) * 0.62)} height={2 * h} fill={inKey && kKey > 0.5 ? colors.red : colors.cyan} opacity={0.9} />);
	}
	const kx0 = px(KEY[0]);
	const kx1 = px(KEY[1]);
	const blockedIdx = [1, 2, 3, 4, 5]; // TWO FIVE PASS BEHIND THAT
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			{backdrop > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(10,13,18,${backdrop})`}} /> : null}
			<div style={{position: 'absolute', left: box.x, top: box.y - 50, ...T(26, {color: colors.cyan}), whiteSpace: 'nowrap'}}>RELEASED DCA TOWER RECORDING · {g > 0.5 ? '20:47:41.9' : '20:47:39 – 20:47:42'}</div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<line x1={box.x} y1={mid} x2={box.x + box.w} y2={mid} stroke={colors.border} strokeWidth={1} />
				{bars}
				{g > 0.6 ? WORDS.map(([w, s], i) => <line key={w} x1={px(s)} y1={box.y + box.h + 4} x2={px(s)} y2={box.y + box.h + 18 + (i % 2) * 46} stroke={colors.sub} strokeWidth={2} opacity={interpolate(g, [0.6, 1], [0, 1], clamp)} />) : null}
				{g < 1 && head >= win[0] && head <= win[1] ? <line x1={px(head)} y1={box.y - 10} x2={px(head)} y2={box.y + box.h + 10} stroke={colors.ink} strokeWidth={2} opacity={1 - g} /> : null}
				{kKey > 0 ? (
					<g>
						<rect x={kx0} y={box.y - 30 - (1 - kKey) * 120} width={kx1 - kx0} height={box.h + 60} fill="rgba(239,68,68,0.22)" stroke={colors.red} strokeWidth={4} opacity={kKey} />
					</g>
				) : null}
			</svg>
			{kKey > 0 ? (
				<div style={{position: 'absolute', left: (kx0 + kx1) / 2, top: box.y - 120, transform: `translateX(-50%) scale(${bump(f, fps, keyAt + 4, 0.06).toFixed(4)})`, opacity: kKey, ...T(48, {color: colors.red, fontWeight: 700}), whiteSpace: 'nowrap'}}>
					PAT25 MIC KEY · 0.8 S
				</div>
			) : null}
			{/* the tower's words at their measured times */}
			{g > 0.6
				? WORDS.map(([w, s], i) => {
						const bi = blockedIdx.indexOf(i);
						const gone = bi >= 0 && f >= blockedAt[bi] - 2;
						return (
							<div key={w} style={{position: 'absolute', left: px(s), top: box.y + box.h + 22 + (i % 2) * 46, opacity: interpolate(g, [0.6, 1], [0, 1], clamp), ...T(36, {color: gone ? colors.sub : colors.ink, fontWeight: 700, textDecoration: gone ? 'line-through' : 'none', textDecorationColor: colors.red, textDecorationThickness: 4}), transform: `scale(${bi >= 0 ? bump(f, fps, blockedAt[bi], 0.12).toFixed(4) : 1})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>
								{w}
							</div>
						);
					})
				: null}
			{/* the helicopter's own recorder, as the transcript gives it */}
			{f >= cvrAt - 10 ? (
				<>
					<div style={{position: 'absolute', left: box.x, top: box.y + box.h + 140, ...T(26, {color: colors.ink}), opacity: lead(f, cvrAt, 10)}}>PAT-25 CVR · AS TRANSCRIBED (EXHIBIT 23-A)</div>
					<div style={{position: 'absolute', left: px(WORDS[0][1]), top: box.y + box.h + 180, ...T(48, {color: f >= firstAt ? colors.cyan : colors.sub, fontWeight: 700}), opacity: lead(f, cvrAt, 10), transform: `scale(${bump(f, fps, firstAt, 0.1).toFixed(4)})`, transformOrigin: '0 50%'}}>PAT</div>
					<div style={{position: 'absolute', left: kx0, top: box.y + box.h + 186, width: kx1 - kx0, height: 44, border: `3px solid ${colors.red}`, background: 'rgba(239,68,68,0.18)', opacity: lead(f, cvrAt, 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...T(26, {color: colors.red, fontWeight: 700})}}>0.8 S MIC KEY</div>
					<div style={{position: 'absolute', left: px(WORDS[6][1]), top: box.y + box.h + 180, ...T(48, {color: f >= lastAt ? colors.cyan : colors.sub, fontWeight: 700}), opacity: lead(f, cvrAt, 10), transform: `scale(${bump(f, fps, lastAt, 0.1).toFixed(4)})`, transformOrigin: '0 50%'}}>C-R-J.{/* floor-ok: verbatim, Exhibit 23-A spells C-R-J */}</div>
				</>
			) : null}
			{g > 0.5 ? <Honesty text="RECONSTRUCTION · KEY PLACED FROM THE NTSB TRANSCRIPT" o={interpolate(g, [0.5, 1], [0, 1], clamp)} style={{left: 96, bottom: 40, fontSize: 30, borderWidth: 1}} /> : null}
			<div style={{position: 'absolute', right: 96, top: box.y - 50, ...T(26, {color: colors.ink}), whiteSpace: 'nowrap', opacity: g}}>AUDIO: NTSB ANIMATION · TEXT: DOCKET DCA25MA108</div>
		</div>
	);
};

