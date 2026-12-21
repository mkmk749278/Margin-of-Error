import React from 'react';
import {interpolate} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {clamp, mono, T} from './kit';

// HERO 2 (Act IV): the airspeed of flight 445 from the power cut to the last avionics data point, against the three
// speeds that mattered. Every marked point is a value the NTSB states (AIR-26-05, 1.1 and 2.x); the line between
// two points is drawn by us (straight segments, labelled RECONSTRUCTION in the scene). No value here is invented:
// where the report gives no time for a value ("subsequently increased to about 126 kts") the point sits at the
// report's next stated time and is drawn hollow.

/** Seconds after 15:13:00 AKST. */
export const at = (hh: number, mm: number, ss = 0): number => (hh - 15) * 3600 + (mm - 13) * 60 + ss;

export type SpeedPoint = {t: number; kts: number; exact: boolean; note?: string; /** the note's text row, absolute px (1080 frame) */ ny?: number};

// NTSB AIR-26-05 section 1.1: "airspeed increased from about 150 kts to about 160 kts" (descent), "About 1514 ...
// engine power was reduced from 688 hp to 290 hp, and the airplane airspeed began to decrease from about 160 kts to
// about 114 kts"; SLD "about 1514:55"; "About 1515:30 ... leveled off at 6,000 ft ... About 15 seconds later, the
// airspeed had decreased to about 110 kts. About 1515:50, the engine power increased ... airspeed subsequently
// increased to about 126 kts"; "At 1518:16, at an airspeed of about 126 kts, engine power decreased"; "Between
// 1519:20 and 1519:24 ... leveled off at 4,000 ft ... airspeed was about 118 kts"; "At 1519:35 ... airspeed was 99
// kts"; "At 1519:46 ... 89 kts"; "Over the next 8 to 9 seconds ... decreased to about 70 kts"; last data 1520:03.
export const POINTS: SpeedPoint[] = [
	{t: at(15, 14), kts: 160, exact: true, note: 'POWER 688 → 290 HP', ny: 175},
	{t: at(15, 14, 55), kts: 114, exact: true, note: 'SLD ICING (EST.)', ny: 470},
	{t: at(15, 15, 45), kts: 110, exact: true},
	{t: at(15, 16, 0), kts: 126, exact: false, note: 'POWER UP', ny: 370},
	{t: at(15, 18, 16), kts: 126, exact: true, note: 'POWER REDUCED AGAIN', ny: 370},
	{t: at(15, 19, 24), kts: 118, exact: true, note: 'LEVEL 4,000 FT', ny: 310},
	{t: at(15, 19, 35), kts: 99, exact: true, note: 'ALERT · AUTOPILOT OFF · 99 KTS', ny: 260},
	{t: at(15, 19, 46), kts: 89, exact: true, note: 'NOSE UP 10–12° · 89 KTS', ny: 210},
	{t: at(15, 19, 55), kts: 70, exact: true},
];
export const LAST_DATA = at(15, 20, 3);

/** Airspeed at record time `t` along our straight segments. */
export const ktsAt = (t: number): number =>
	interpolate(
		t,
		POINTS.map((p) => p.t),
		POINTS.map((p) => p.kts),
		clamp,
	);

const fmtClock = (t: number): string => {
	const s = Math.max(0, Math.round(t)) + 13 * 60;
	const mm = Math.floor(s / 60);
	const ss = s % 60;
	return `15:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
};

// Chart frame in 1920×1080 composition pixels.
const C = {x0: 190, x1: 1730, y0: 150, y1: 900, t0: at(15, 13, 50), t1: at(15, 20, 12), k0: 60, k1: 170};
const X = (t: number): number => C.x0 + ((t - C.t0) / (C.t1 - C.t0)) * (C.x1 - C.x0);
const Y = (k: number): number => C.y1 - ((k - C.k0) / (C.k1 - C.k0)) * (C.y1 - C.y0);
/** Screen position of a record time and a speed at zoom 1 (for overlays drawn by the scene). */
export const traceX = X;
export const traceY = Y;

export type SpeedTraceProps = {
	/** record clock (seconds after 15:13:00) the trace has reached */
	clock: number;
	/** 0..1 visibility of each limit line and of the stall shift (78 → about 84 kts) */
	icing?: number;
	laa?: number;
	stall?: number;
	shift?: number;
	/** 0..1 visibility of the event notes, by index into POINTS */
	notes?: number[];
	/** horizontal zoom: 1 the whole span, >1 pushes toward the end (the last 30 s) */
	zoom?: number;
	/** 0..1 the amber bracket on the six knots between the book's 78 and the NTSB's about 84 (signature 2) */
	bracket?: number;
	/** 0..1 word pulses: the readout's glow, the head ring, the stall line */
	pulse?: number;
	ring?: number;
	stallPulse?: number;
};

export const SpeedTrace: React.FC<SpeedTraceProps> = ({clock, icing = 0, laa = 0, stall = 0, shift = 0, notes = [], zoom = 1, bracket = 0, pulse = 0, ring = 0, stallPulse = 0}) => {
	const shown = POINTS.filter((p) => p.t <= clock);
	const head = Math.min(clock, POINTS[POINTS.length - 1].t);
	const headK = ktsAt(head);
	const path = [...shown.map((p) => [X(p.t), Y(p.kts)]), [X(head), Y(headK)]].map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
	const B = X(LAST_DATA);
	const A = B + (C.x1 - 90 - B) * Math.min(1, Math.max(0, zoom - 1));
	const zX = (x: number): number => A + (x - B) * zoom; // plot x after the zoom
	const stallK = 78 + 6 * shift;
	const below = headK < 95 && clock >= POINTS[6].t;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<defs>
				<clipPath id="stplot">
					<rect x={C.x0} y={C.y0 - 30} width={C.x1 - C.x0} height={C.y1 - C.y0 + 90} />
				</clipPath>
			</defs>
			<g clipPath="url(#stplot)">
			<g transform={`translate(${A} 0) scale(${zoom} 1) translate(${-B} 0)`}>
				{/* grid: every 10 kts and every minute, at the brand's 0.05 */}
				{Array.from({length: 12}, (_, i) => C.k0 + i * 10).map((k) => (
					<line key={k} x1={C.x0} x2={C.x1} y1={Y(k)} y2={Y(k)} stroke={colors.ink} strokeOpacity={0.05} vectorEffect="non-scaling-stroke" />
				))}
				{[14, 15, 16, 17, 18, 19, 20].map((m) => (
					<g key={m}>
						<line x1={X(at(15, m))} x2={X(at(15, m))} y1={C.y0} y2={C.y1} stroke={colors.ink} strokeOpacity={0.05} vectorEffect="non-scaling-stroke" />
						<text x={X(at(15, m))} y={C.y1 + 44} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="middle" transform={`translate(${X(at(15, m))} 0) scale(${1 / zoom} 1) translate(${-X(at(15, m))} 0)`}>{`15:${m}`}</text>
					</g>
				))}
				{/* the three speeds */}
				<g opacity={icing}>
					<line x1={C.x0} x2={C.x1} y1={Y(95)} y2={Y(95)} stroke={colors.amber} strokeWidth={3} strokeDasharray="12 8" vectorEffect="non-scaling-stroke" />
				</g>
				<g opacity={laa}>
					<rect x={C.x0} width={C.x1 - C.x0} y={Y(97.5 + 2.2)} height={Y(97.5 - 2.2) - Y(97.5 + 2.2)} fill={colors.amber} opacity={0.16} />
				</g>
				<g opacity={stall}>
					<rect x={C.x0} width={C.x1 - C.x0} y={Y(stallK)} height={C.y1 - Y(stallK)} fill={colors.red} opacity={0.1} />
					<line x1={C.x0} x2={C.x1} y1={Y(stallK)} y2={Y(stallK)} stroke={colors.red} strokeWidth={3 + 4 * stallPulse} vectorEffect="non-scaling-stroke" />
					<line x1={C.x0} x2={C.x1} y1={Y(78)} y2={Y(78)} stroke={colors.red} strokeWidth={2} strokeDasharray="6 8" opacity={shift} vectorEffect="non-scaling-stroke" />
				</g>
				{/* the trace, its record points, the head */}
				<path d={path} fill="none" stroke={colors.cyan} strokeWidth={5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
				{shown.map((p, i) => (
					<ellipse key={i} cx={X(p.t)} cy={Y(p.kts)} rx={9 / zoom} ry={9} fill={p.exact ? colors.cyan : colors.void} stroke={colors.cyan} strokeWidth={3} vectorEffect="non-scaling-stroke" />
				))}
				<ellipse cx={X(head)} cy={Y(headK)} rx={(14 + 12 * ring) / zoom} ry={14 + 12 * ring} fill="none" stroke={below ? colors.red : colors.cyan} strokeWidth={3} vectorEffect="non-scaling-stroke" />
				{clock >= LAST_DATA - 1 ? <line x1={X(LAST_DATA)} x2={X(LAST_DATA)} y1={C.y0} y2={C.y1} stroke={colors.red} strokeWidth={3} vectorEffect="non-scaling-stroke" /> : null}
			</g>
			</g>
			{/* labels outside the zoom group, so their type never stretches */}
			<text x={C.x0 - 18} y={Y(160) + 9} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="end">160</text>
			<text x={C.x0 - 18} y={Y(120) + 9} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="end">120</text>
			<text x={C.x0 - 18} y={Y(80) + 9} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="end">80</text>
			<text x={C.x0 - 18} y={C.y0 - 24} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="end">KIAS</text>
			<g opacity={icing}>
				<text x={C.x0 + 16} y={Y(95) + 38} fill={colors.amber} fontFamily={mono} fontSize={28} fontWeight={700}>ICING MINIMUM 95 KIAS · POH TKS SUPPLEMENT</text>
			</g>
			<g opacity={laa}>
				<text x={C.x0 + 16} y={Y(97.5 + 2.2) - 12} fill={colors.amber} fontFamily={mono} fontSize={28} fontWeight={700}>LOW-AIRSPEED ALERT 97.5 ±2.2 KTS</text>
			</g>
			<g opacity={stall}>
				<text x={C.x0 + 16} y={Y(stallK) + (shift > 0.5 ? 66 : 40)} fill={colors.red} fontFamily={mono} fontSize={30} fontWeight={700}>
					{shift > 0.5 ? 'STALL SPEED 78 + ABOUT 6 KTS FOR THE WEIGHT · NTSB' : 'STALL SPEED 78 KTS · 1 G · MAX WEIGHT (POH)'}
				</text>
			</g>
			{POINTS.map((p, i) => {
				const o = notes[i] ?? 0;
				if (!p.note || o <= 0) return null;
				const zxp = zX(X(p.t));
				const ny = p.ny ?? Y(p.kts) - 70;
				const up = ny < Y(p.kts);
				if (zxp < C.x0 || zxp > C.x1 + 4) return null;
				return (
					<g key={i} opacity={o}>
						<line x1={zxp} x2={zxp} y1={Y(p.kts) + (up ? -16 : 16)} y2={up ? ny + 10 : ny - 30} stroke={colors.ink} strokeOpacity={0.6} strokeWidth={2} />
						<text x={zxp + (zxp > 1400 ? 8 : -8)} y={ny} fill={colors.ink} fontFamily={mono} fontSize={28} textAnchor={zxp > 1400 ? 'end' : 'start'}>{p.note}</text>
					</g>
				);
			})}
			{bracket > 0 ? (
				<g opacity={Math.min(1, bracket * 1.4)}>
					{/* drawn from the 78 line up to the 84 line as `bracket` goes 0 → 1 */}
					<path d={`M${C.x1 + 18},${Y(78)} h22 V${Y(78) + (Y(84) - Y(78)) * Math.min(1, bracket)} h-22`} fill="none" stroke={colors.amber} strokeWidth={5} />
					<text x={C.x1 + 52} y={(Y(78) + Y(84)) / 2 + 12} fill={colors.amber} fontFamily={mono} fontSize={36} fontWeight={700} opacity={Math.max(0, bracket * 2 - 1)}>6</text>
					<text x={C.x0 + 16} y={C.y1 - 22} fill={colors.amber} fontFamily={mono} fontSize={30} fontWeight={700} opacity={Math.max(0, bracket * 2 - 1)}>ABOUT 6 KTS · STALL MARGIN TAKEN BY THE WEIGHT (NTSB)</text>
				</g>
			) : null}
			{/* the readout: clock and airspeed, one driver with the trace */}
			<g>
				<text x={1040} y={58} fill={colors.sub} fontFamily={mono} fontSize={30} textAnchor="middle">{fmtClock(head)} AKST</text>
			</g>
			<foreignObject x={840} y={62} width={400} height={120}>
				<div style={{textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 96, color: below ? colors.red : colors.ink, fontVariantNumeric: 'tabular-nums', ...T(96, {letterSpacing: 1}), textShadow: `0 0 ${(26 * pulse).toFixed(1)}px ${below ? colors.red : colors.cyan}`}}>
					{Math.round(headK)}
					<span style={{fontSize: 40, color: colors.sub}}> KTS</span>
				</div>
			</foreignObject>
		</svg>
	);
};
