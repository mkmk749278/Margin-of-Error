import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {flash, lead} from '../../../../lib/remotion/Kinetic';
import {Cam, camOn, Caravan3D, project, Vec3} from '../caravan3d';
import {Chip, clamp, comma, Honesty, media, mono, Num, prog, T, vis} from '../kit';
import {at, ktsAt, LAST_DATA, POINTS, SpeedTrace, traceX, traceY} from '../speedtrace';
import {ef, hold, sf, wef, wf} from '../timing';
import {SceneDef} from './types';

// ACT IV, THE CASCADE: the last ten minutes, sentences 115–135 (treatment beats 10:00–12:45; signature 2, the six
// knots). Hero 2 (the airspeed trace) carries the numbers; the 3D airplane carries the attitude; two NTSB photographs
// (fig. 9, the fin with ice; fig. 5, the accident airplane's own autopilot panel) carry the real things. Every value
// is AIR-26-05's (1.1, 1.6, 2.3): times, speeds, the 0.5° difference, pitch 10–12°, the descent rates. Our lines
// between record points and the angle diagram are labelled (RECONSTRUCTION; ILLUSTRATION · ANGLES NOT TO SCALE).

const W = 1920;
const H = 1080;
const TURN = hold(114); // the act turn: Act IV opens in the held silence after "took off from Unalakleet"

// ── Cue frames (measured words, vo/timing.json) ─────────────────────────────────────────────────────────────────
const F = {
	flight: wf(115, 'flight'),
	five: wf(115, 'five'),
	autopilot: wf(116, 'autopilot'),
	engaged: wf(116, 'engaged'),
	takeoff: wf(116, 'takeoff'),
	climbed: wf(116, 'climbed'),
	eightK: wf(116, 'eight'),
	feet: wf(116, 'feet'),
	climb: wf(117, 'climb'),
	cruise: wf(117, 'cruise'),
	performance: wf(117, 'performance'),
	modelLine: wf(117, 'model'),
	matched: wf(117, 'matched'),
	clean: wf(117, 'clean'),
	noIce: wf(117, 'ice'),
	descent: wf(118, 'descent'),
	controller: wf(118, 'controller'),
	advised: wf(118, 'advised'),
	runways: wf(118, 'runways'),
	nome: wf(118, 'nome'),
	close: wf(118, 'close'),
	arrival: wf(118, 'arrival'),
	reopen: wf(118, 'reopen'),
	fifteen: wf(118, 'fifteen'),
	deicing: wf(118, 'deicing'),
	tenMin: wf(118, 'ten'),
	controller2: wf(119, 'controller'),
	pilot119: wf(119, 'pilot'),
	slow: wf(119, 'slow'),
	bit: wf(119, 'bit'),
	wanted: wf(119, 'wanted'),
	arriving: wf(119, 'arriving'),
	reopened: wf(119, 'reopened'),
	reduced: wf(120, 'reduced'),
	airspeed121: wf(121, 'airspeed'),
	fell: wf(121, 'fell'),
	sixty: wf(121, 'sixty'),
	knots121: wf(121, 'knots'),
	fourteen: wf(121, 'fourteen'),
	descending: wf(122, 'descending'),
	six: wf(122, 'six'),
	fifty: wf(122, 'fifty'),
	something: wf(122, 'something'),
	changed: wf(122, 'changed'),
	angle: wf(123, 'angle'),
	angle2: wf(123, 'angle', 1),
	wing123: wf(123, 'wing'),
	oncoming: wf(123, 'oncoming'),
	began123: wf(123, 'began'),
	half: wf(123, 'half'),
	above: wf(123, 'above'),
	model: wf(123, 'model'),
	ntsb124: wf(124, 'n'),
	small: wf(124, 'small'),
	difference: wf(124, 'difference'),
	result: wf(124, 'result'),
	ice: wf(124, 'ice'),
	surfaces: wf(124, 'surfaces'),
	unprotected: wf(124, 'unprotected'),
	added: wf(125, 'added'),
	airspeed125: wf(125, 'airspeed'),
	recovered: wf(125, 'recovered'),
	one125: wf(125, 'one'),
	twentySix: wf(125, 'twentysix'),
	fourK: wf(126, 'four'),
	reduced126: wf(126, 'reduced'),
	second: wf(126, 'second'),
	leveled: wf(127, 'leveled'),
	off127: wf(127, 'off'),
	found127: wf(127, 'found'),
	notAdd: wf(127, 'not'),
	rightTime: wf(127, 'time'),
	attention: wf(127, 'attention'),
	possibly: wf(127, 'possibly'),
	divided: wf(127, 'divided'),
	deicing127: wf(127, 'deicing'),
	approach: wf(127, 'approach'),
	falling: wf(128, 'falling'),
	ninetyNine: wf(129, 'ninetynine'),
	low: wf(129, 'low'),
	warning: wf(129, 'warning'),
	autopilot129: wf(129, 'autopilot'),
	disengaged: wf(129, 'disengaged'),
	designed: wf(129, 'designed'),
	eightyNine: wf(130, 'eightynine'),
	elevator: wf(130, 'elevator'),
	raised: wf(130, 'raised'),
	nose: wf(130, 'nose'),
	tenDeg: wf(130, 'ten'),
	degrees: wf(130, 'degrees'),
	stalls: wf(131, 'stalls'),
	anAngle: wf(131, 'angle'),
	notAt: wf(131, 'not'),
	notSpeed: wf(131, 'speed'),
	stallSpeed: wf(132, 'stall'),
	only: wf(132, 'only'),
	levelFlight: wf(132, 'level'),
	thatAngle: wf(132, 'angle'),
	weight: wf(132, 'weight'),
	raises: wf(132, 'raises'),
	passed: wf(133, 'passed'),
	critical: wf(133, 'critical'),
	attack133: wf(133, 'attack'),
	stall133: wf(133, 'stall'),
	began: wf(133, 'began'),
	airspeed134: wf(134, 'airspeed'),
	fell134: wf(134, 'fell'),
	seventy: wf(134, 'seventy'),
	descent134: wf(134, 'descent'),
	fiveK: wf(134, 'five'),
	minute: wf(134, 'minute'),
	theWeight: wf(135, 'weight'),
	ntsb135: wf(135, 'n'),
	found135: wf(135, 'found'),
	stall135: wf(135, 'stall'),
	reducedM: wf(135, 'reduced'),
	margin: wf(135, 'margin'),
};

// shot boundaries (absolute film frames); each cut sits in a breath between words
const CUT = {
	start: TURN.from,
	cruise: F.autopilot - 10,
	descent: sf(118) - 12,
	trace1: sf(120) - 10,
	aoa: sf(123) - 10,
	fin: F.result - 8,
	trace2: sf(125) - 8,
	side1: sf(130) - 8,
	trace3: sf(132) - 8,
	side2: sf(133) - 8,
	trace4: sf(134) - 8,
	end: sf(136) - 10,
};

// ── The record clock: film frame → seconds after 15:13:00 AKST, one driver for every readout and the trace ───────
// Keys sit on the words that name the value (the head lands on its number as it is said). Between keys the clock
// runs on, so the readout never holds still and never jumps.
const CLOCK: {frame: number; t: number}[] = [
	{frame: CUT.trace1, t: at(15, 13, 52)},
	{frame: F.reduced, t: at(15, 14, 0)},
	{frame: F.fourteen + 6, t: at(15, 14, 55)},
	{frame: F.changed, t: at(15, 15, 2)},
	{frame: CUT.trace2, t: at(15, 15, 46)},
	{frame: F.twentySix + 6, t: at(15, 16, 0)},
	{frame: F.reduced126 + 4, t: at(15, 18, 16)},
	{frame: F.leveled + 4, t: at(15, 19, 24)},
	{frame: F.falling + 10, t: at(15, 19, 33)},
	{frame: F.ninetyNine + 8, t: at(15, 19, 35)},
	{frame: F.eightyNine + 8, t: at(15, 19, 46)},
	{frame: F.seventy + 6, t: at(15, 19, 55)},
	{frame: ef(134), t: LAST_DATA},
];
const clockAt = (f: number): number =>
	interpolate(
		f,
		CLOCK.map((k) => k.frame),
		CLOCK.map((k) => k.t),
		clamp,
	);

/** Notes on the trace by index into POINTS, each arriving on its word. */
const NOTE_AT = [F.reduced, F.something, -1, F.added, F.reduced126, F.leveled, F.ninetyNine, F.eightyNine, -1];

/** A label built part by part, each part arriving on its own word. */
const Parts: React.FC<{f: number; parts: {text: string; at: number; tone?: string}[]; size?: number; border?: string}> = ({f, parts, size = 30, border = colors.amber}) => {
	const o = lead(f, parts[0].at, 9);
	if (o <= 0) return null;
	return (
		<div style={{display: 'inline-block', fontFamily: mono, fontSize: size, letterSpacing: 1.2, border: `1px solid ${border}`, background: 'rgba(10,13,18,0.88)', padding: '4px 10px 3px', whiteSpace: 'nowrap', opacity: o}}>
			{parts.map((p, i) => {
				const k = lead(f, p.at, 8);
				if (k <= 0) return null;
				return (
					<span key={i} style={{color: p.tone ?? colors.ink, opacity: k, textShadow: `0 0 ${(14 * flash(f, p.at, 0)).toFixed(1)}px ${p.tone ?? colors.ink}`}}>
						{p.text}
					</span>
				);
			})}
		</div>
	);
};

const Source: React.FC<{text: string; o?: number; style?: React.CSSProperties}> = ({text, o = 1, style}) => (
	<div style={{position: 'absolute', left: 72, top: 64, opacity: o, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'}), ...style}}>{text}</div>
);

const fadeIn = (f: number, a: number, n = 8): number => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 8): number => 1 - interpolate(f, [b - n, b], [0, 1], clamp);

// ── A · the turn, 10:15: the NTSB's ground track (Fig. 1), the dot on Unalakleet, the clock at departure ────────
const FIG1 = {w: 1002, h: 694, paun: [966, 411] as const, site: [259, 198] as const};
const ShotDepart: React.FC = () => {
	const f = useCurrentFrame();
	const u = prog(f, CUT.start, CUT.cruise);
	const k = 1.5 + 0.12 * u; // the whole figure on its mount, a slow one-way push toward Unalakleet
	const fx = interpolate(u, [0, 1], [FIG1.w * 0.5, FIG1.w * 0.56]);
	const fy = interpolate(u, [0, 1], [FIG1.h * 0.5, FIG1.h * 0.54]);
	const [x0, y0] = FIG1.paun;
	const [x1, y1] = FIG1.site;
	const lead0 = prog(f, F.five, CUT.cruise + 10) * 0.12; // the first few miles west, as 445 leaves
	const o = Math.min(fadeIn(f, CUT.start, 14), fadeOut(f, CUT.cruise + 10, 12));
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<AbsoluteFill style={{perspective: 1000, perspectiveOrigin: '50% 40%'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: FIG1.w, height: FIG1.h, transformOrigin: '0 0', transform: `translate(${W / 2 - fx * k}px, ${H / 2 - fy * k}px) scale(${k}) rotateX(3deg)`}}>
					<Img src={media('fig01_track.png')} style={{width: FIG1.w, height: FIG1.h, display: 'block', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', outline: `1px solid ${colors.border}`}} />
					<svg width={FIG1.w} height={FIG1.h} style={{position: 'absolute', left: 0, top: 0}}>
						<line x1={x0} y1={y0} x2={x0 + (x1 - x0) * lead0} y2={y0 + (y1 - y0) * lead0} stroke={colors.cyan} strokeWidth={4} strokeLinecap="round" />
						<circle cx={x0} cy={y0} r={7 + 5 * flash(f, F.flight, 0)} fill="none" stroke={colors.cyan} strokeWidth={3} />
					</svg>
				</div>
			</AbsoluteFill>
			<Source text="NTSB AIR-26-05 · FIG. 1 · GROUND TRACK" />
			<div style={{position: 'absolute', left: 300, bottom: 150, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '14px 24px 10px', opacity: vis(f, F.flight - 8, CUT.cruise + 20)}}>
				<div style={T(30, {color: colors.ink})}>06 FEB 2025 · UNALAKLEET (PAUN)</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 84, color: colors.ink, letterSpacing: 1}}>ABOUT 14:37</div>
				<div style={T(30, {color: colors.cyan})}>DEPARTED · RUNWAY 33 · NTSB 1.1</div>
			</div>
		</AbsoluteFill>
	);
};

// ── B · 10:20 the climb and cruise on autopilot (hero 1, in flight); the difference strip, flat ───────────────────
const cruiseCam = (f: number): Cam =>
	camOn(f, [
		{frame: CUT.cruise, cam: {pos: [15, 6.5, 15], look: [0.2, 1.7, 0], fov: 36}},
		{frame: CUT.descent, cam: {pos: [10.5, 4.2, 12.5], look: [0.6, 1.9, 0], fov: 35}},
	]);

/** NTSB performance study, the one number it gives: recorded AOA minus the clean-wing simulation, 0 then about
 *  +0.5° from about 1515 to the end of the data (AIR-26-05 1.6; 2.3). Time runs 14:38 → 15:20. */
const STRIP = {t0: at(14, 38) , t1: at(15, 20, 3), step: at(15, 15), dmax: 1.0};
const AoaStrip: React.FC<{f: number; x: number; y: number; w: number; h: number; draw: number; stepO: number; big?: boolean; modelPulse?: number; marker?: number; stepPulse?: number}> = ({f, x, y, w, h, draw, stepO, big, modelPulse = 0, marker = 0, stepPulse = 0}) => {
	const X = (t: number): number => x + ((t - STRIP.t0) / (STRIP.t1 - STRIP.t0)) * w;
	const Y = (d: number): number => y + h * 0.72 - (d / STRIP.dmax) * h * 0.62;
	const tEnd = STRIP.t0 + (STRIP.t1 - STRIP.t0) * draw;
	const flatEnd = Math.min(tEnd, STRIP.step);
	const stepped = tEnd > STRIP.step;
	const d = `M${X(STRIP.t0)},${Y(0)} L${X(flatEnd)},${Y(0)}` + (stepped ? ` L${X(STRIP.step)},${Y(0.5 * stepO)} L${X(tEnd)},${Y(0.5 * stepO)}` : '');
	const fs = big ? 30 : 26;
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
			<rect x={x - 24} y={y - 70} width={w + 48} height={h + 130} fill="rgba(10,13,18,0.86)" stroke={colors.border} />
			<line x1={x} x2={x + w} y1={Y(0)} y2={Y(0)} stroke={colors.ink} strokeOpacity={0.35 + 0.6 * modelPulse} strokeWidth={2 + 3 * modelPulse} strokeDasharray="8 8" />
			{marker > 0 ? <line x1={X(STRIP.step)} x2={X(STRIP.step)} y1={y - 6} y2={y + h + 20} stroke={colors.amber} strokeOpacity={0.6 * marker} strokeWidth={2} strokeDasharray="4 6" /> : null}
			<line x1={x} x2={x + w} y1={Y(0.5)} y2={Y(0.5)} stroke={colors.ink} strokeOpacity={0.05} />
			<text x={x} y={y - 30} fill={colors.ink} fontFamily={mono} fontSize={fs}>{big ? 'WING ANGLE OF ATTACK: RECORDED MINUS CLEAN-WING MODEL' : 'RECORDED AOA − CLEAN-WING MODEL'}</text>
			<text x={x + 16} y={Y(0) - 18} fill={colors.ink} fontFamily={mono} fontSize={26}>0° · MATCHED</text>
			<path d={d} fill="none" stroke={colors.cyan} strokeWidth={big ? 6 : 5} strokeLinejoin="round" />
			{stepped ? (
				<g opacity={stepO}>
					<text x={X(STRIP.step) - 14} y={Y(0.5) - 18} fill={colors.amber} fontFamily={mono} fontSize={big ? 44 : 30} fontWeight={700} textAnchor="end" style={{filter: `drop-shadow(0 0 ${(10 * stepPulse).toFixed(1)}px ${colors.amber})`}}>
						+0.5°
					</text>
					<line x1={X(STRIP.step)} x2={X(STRIP.step)} y1={Y(0) + 10} y2={y + h + 20} stroke={colors.amber} strokeOpacity={0.6} strokeWidth={2} />
					<text x={X(STRIP.step) - 14} y={y + h + 50} fill={colors.amber} fontFamily={mono} fontSize={26} textAnchor="end">ABOUT 15:15 · 6,250 FT</text>
				</g>
			) : null}
			<text x={x} y={y + h + 50} fill={colors.sub} fontFamily={mono} fontSize={26}>14:38</text>
			<text x={x + w} y={y + h + 50} fill={colors.sub} fontFamily={mono} fontSize={26} textAnchor="end">15:20</text>
			<circle cx={X(tEnd)} cy={stepped ? Y(0.5 * stepO) : Y(0)} r={7 + 4 * flash(f, F.half, 0) * (big ? 1 : 0)} fill={colors.cyan} opacity={draw > 0 && draw < 1 ? 1 : 0} />
		</svg>
	);
};

const ShotCruise: React.FC = () => {
	const f = useCurrentFrame();
	const climbU = prog(f, F.climbed - 10, F.feet + 10);
	const alt = interpolate(climbU, [0, 1], [1600, 8000]); // 1,600 ft at 1439 (radio call) → 8,000 ft (NTSB 1.1)
	const pitch = interpolate(f, [CUT.cruise, F.feet, F.cruise], [5, 4, 0.5], clamp);
	const o = Math.min(fadeIn(f, CUT.cruise, 10), fadeOut(f, CUT.descent + 8, 10));
	const stripDraw = prog(f, F.performance - 4, F.matched + 20) * ((at(15, 13) - STRIP.t0) / (STRIP.t1 - STRIP.t0));
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Caravan3D width={W} height={H} cam={cruiseCam(f)} air={{frame: f, pitch, speed: 55}} />
			<div style={{position: 'absolute', right: 96, top: 110, textAlign: 'right'}}>
				<Parts f={f} border={colors.cyan} parts={[{text: 'AUTOPILOT ON', at: F.autopilot, tone: colors.cyan}, {text: ' · 14:38:58', at: F.engaged, tone: colors.cyan}, {text: ' · TAKEOFF ABOUT 14:37', at: F.takeoff}]} />
				<div style={{marginTop: 18, opacity: lead(f, F.climbed - 10, 9), background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '10px 20px 8px'}}>
					<span style={T(28, {color: colors.sub})}>ALT </span>
					<Num f={f} keys={[{frame: F.climbed - 10, value: 1600}, {frame: F.eightK + 4, value: 8000}]} fmt={(v) => `${comma(Math.round(v / 10) * 10)} FT`} size={72} tone={colors.ink} />
					<div style={T(26, {color: colors.ink})}>{alt >= 7990 ? '2,438 M · LEVEL ABOUT 14:49' : 'CLIMBING'}</div>
				</div>
			</div>
			{f >= F.climb - 6 ? (
				<div style={{opacity: lead(f, F.climb - 6, 10)}}>
					<AoaStrip f={f} x={120} y={800} w={820} h={120} draw={stripDraw} stepO={0} modelPulse={flash(f, F.modelLine, 0)} />
				</div>
			) : null}
			<div style={{position: 'absolute', left: 1000, top: 902}}>
				<Parts f={f} size={28} border={colors.cyan} parts={[{text: 'MATCHED', at: F.matched, tone: colors.cyan}, {text: ' · CLEAN WING', at: F.clean, tone: colors.cyan}, {text: ' · NO ICE', at: F.noIce, tone: colors.cyan}, {text: ' · NTSB 1.6', at: F.noIce + 10}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── C · 10:30 the descent toward Nome, the runways closing; the controller's suggestion ─────────────────────────
const descentCam = (f: number): Cam =>
	camOn(f, [
		{frame: CUT.descent, cam: {pos: [-17, 4.2, 19], look: [0.2, 1.4, 0], fov: 36}},
		{frame: CUT.trace1, cam: {pos: [-14, 3.4, 16.5], look: [0.6, 1.5, 0], fov: 35}},
	]);
/** Nome (PAOM) as the record gives it (AIR-26-05 1.1, 1.10): two runways, 3/21 and 10/28; both closed for deicing
 *  at 1512; 10/28, the arrival runway, expected to reopen in 10 to 15 minutes. Runways drawn by heading, not to scale. */
const AirportCard: React.FC<{f: number}> = ({f}) => {
	const cx = 260;
	const cy = 200;
	const rw = (hdg: number, len: number): [number, number, number, number] => {
		const a = ((hdg - 90) * Math.PI) / 180; // runway heading, degrees from north, on screen
		return [cx - (Math.cos(a) * len) / 2, cy - (Math.sin(a) * len) / 2, cx + (Math.cos(a) * len) / 2, cy + (Math.sin(a) * len) / 2];
	};
	const r1 = rw(100, 330); // 10/28
	const r2 = rw(30, 250); // 3/21
	// the card never arrives empty: the runways come in faint with it, then light on "runways"
	const shown = 0.3 * lead(f, F.controller, 10) + 0.7 * lead(f, F.runways - 4, 10);
	const closed = lead(f, F.close, 8);
	const deice = lead(f, F.deicing, 8);
	const arrival = lead(f, F.arrival, 8) * (1 + 0.8 * flash(f, F.arriving, 0));
	const reopened = flash(f, F.reopened, 0);
	const X = (l: [number, number, number, number], o: number): React.ReactNode => {
		const mx = (l[0] + l[2]) / 2;
		const my = (l[1] + l[3]) / 2;
		return (
			<g opacity={o} stroke={colors.amber} strokeWidth={6}>
				<line x1={mx - 26} y1={my - 26} x2={mx + 26} y2={my + 26} />
				<line x1={mx - 26} y1={my + 26} x2={mx + 26} y2={my - 26} />
			</g>
		);
	};
	return (
		<svg width={540} height={470} style={{position: 'absolute', right: 96, top: 110, opacity: lead(f, F.controller, 10)}}>
			<rect x={1} y={1} width={538} height={468} fill="rgba(10,13,18,0.88)" stroke={colors.border} />
			<text x={24} y={46} fill={colors.ink} fontFamily={mono} fontSize={30} opacity={lead(f, F.nome - 4, 8)}>NOME · PAOM</text>
			<text x={516} y={46} fill={colors.amber} fontFamily={mono} fontSize={30} textAnchor="end" opacity={lead(f, F.advised, 8)}>15:12</text>
			<g opacity={shown}>
				<line x1={r2[0]} y1={r2[1]} x2={r2[2]} y2={r2[3]} stroke={colors.ink} strokeOpacity={0.55} strokeWidth={22} />
				<line x1={r1[0]} y1={r1[1]} x2={r1[2]} y2={r1[3]} stroke={arrival > 0 ? colors.cyan : colors.ink} strokeOpacity={0.55 + 0.4 * Math.min(1, arrival)} strokeWidth={22} />
				<text x={r1[2] + 8} y={r1[3] + 44} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="end">10/28</text>
				<text x={r2[2] + 12} y={r2[3] + 22} fill={colors.ink} fontFamily={mono} fontSize={26}>3/21</text>
			</g>
			{X(r1, closed * (1 - 0.5 * lead(f, F.reopen, 10)))}
			{X(r2, closed)}
			<text x={24} y={370} fill={colors.amber} fontFamily={mono} fontSize={30} fontWeight={700} opacity={deice}>BOTH CLOSED · DEICING</text>
			<g opacity={lead(f, F.tenMin - 4, 8)}>
				<text x={24} y={412} fill={colors.cyan} fontFamily={mono} fontSize={30} fontWeight={700} style={{textShadow: `0 0 ${(14 * reopened).toFixed(1)}px ${colors.cyan}`}}>
					10/28 REOPENS · {f >= F.fifteen ? '10–15 MIN' : '10–'}
				</text>
			</g>
			<text x={24} y={452} fill={colors.ink} fontFamily={mono} fontSize={24} opacity={shown}>NTSB AIR-26-05 · 1.1 · NOT TO SCALE</text>
		</svg>
	);
};

const ShotDescent: React.FC = () => {
	const f = useCurrentFrame();
	const o = Math.min(fadeIn(f, CUT.descent, 10), fadeOut(f, CUT.trace1 + 8, 10));
	// "slow down a little bit": the cloud streams past more slowly from "slow" (the distance is integrated, so no jump)
	const slowK = prog(f, F.slow, F.bit + 20);
	const travel = f - 0.35 * Math.max(0, f - F.slow) * slowK;
	const pitch = interpolate(f, [CUT.descent, F.descent + 30], [0, -3], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Caravan3D width={W} height={H} cam={descentCam(f)} air={{frame: travel, pitch, speed: 60}} />
			<AirportCard f={f} />
			<div style={{position: 'absolute', right: 96, top: 610, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14}}>
				<Parts f={f} parts={[{text: 'ATC', at: F.controller2}, {text: ' → 445', at: F.pilot119}, {text: ' · ABOUT 15:14', at: F.pilot119 + 10}]} border={colors.border} />
				<Parts f={f} parts={[{text: 'AIRSPEED ABOUT 160 KTS', at: F.slow}, {text: ' · NTSB 1.1', at: F.wanted, tone: colors.ink}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── D/F/H/J · hero 2, the airspeed trace: one component, four passes, one clock ─────────────────────────────────
const pulses = (f: number, frames: number[]): number => Math.max(0, ...frames.map((x) => flash(f, x, 0)));
const ALT_T: {from: number; text: string; tone?: string}[] = [
	{from: F.descending, text: '↓'},
	{from: F.six, text: '6,···'},
	{from: F.fifty, text: '6,250 FT'},
	{from: CUT.trace2, text: '6,000 FT · LEVEL 15:15:30'},
	{from: F.fourK, text: '→ 4,000 FT', tone: colors.amber},
	{from: F.off127, text: '4,000 FT · LEVEL'},
];
const altAt = (f: number): {text: string; tone?: string; at: number} | null => {
	const hit = [...ALT_T].reverse().find((a) => f >= a.from && f < CUT.side1);
	return hit ? {text: hit.text, tone: hit.tone, at: hit.from} : null;
};
const LEVEL_T = at(15, 19, 24);

// The trace never sits on the bare desk: the airplane flies behind it, on the same clock. The cloud streams past at
// the recorded speed (distance integrated, so it never jumps) and the nose rises as the speed bleeds, to the
// record's 10–12° at 89 kts (AIR-26-05 1.1). Dimmed to a backdrop; the chart reads over it.
const BACK_CAM: Cam = {pos: [-17, 5.5, 29], look: [-0.6, 2.4, 0], fov: 34};
const backPitch = (kts: number): number => interpolate(kts, [70, 89, 99, 114, 160], [11, 11, 7, 3, -2], clamp);
const FlightBackdrop: React.FC<{from: number; dim?: number}> = ({from, dim = 0.5}) => {
	const f = useCurrentFrame();
	let travel = 0;
	for (let i = from; i < f; i++) travel += ktsAt(clockAt(i)) / 160;
	const kts = ktsAt(clockAt(f));
	const cam = camOn(f, [
		{frame: from, cam: BACK_CAM},
		{frame: from + 900, cam: {pos: [-15, 5.0, 25.5], look: [-0.6, 2.4, 0], fov: 34}},
	]);
	return (
		<AbsoluteFill style={{filter: `brightness(${dim}) saturate(0.85)`}}>
			<Caravan3D width={W} height={H} cam={cam} air={{frame: from + travel, pitch: backPitch(kts), speed: 55}} />
		</AbsoluteFill>
	);
};
const TRACE_TEXT = '.a4trace text{paint-order:stroke;stroke:#0a0d12;stroke-width:6px;stroke-linejoin:round}';

const TraceShot: React.FC<{from: number; to: number}> = ({from, to}) => {
	const f = useCurrentFrame();
	const clock = clockAt(f);
	const o = Math.min(fadeIn(f, from, 8), to === CUT.end ? 1 : fadeOut(f, to + 8, 8));
	const notes = POINTS.map((_, i) => (NOTE_AT[i] > 0 ? lead(f, NOTE_AT[i] - 6, 9) : 0));
	const laa = lead(f, F.low - 8, 10) * (1 + 0.6 * flash(f, F.warning, 0));
	const stall = lead(f, F.stallSpeed - 8, 10);
	const shift = prog(f, F.raises - 10, F.raises + 14);
	const zoom = 1 + 2.2 * prog(f, F.fell134, F.minute);
	const bracket = prog(f, F.reducedM - 12, F.margin + 10);
	const pulse = pulses(f, [F.airspeed121, F.sixty, F.knots121, F.airspeed125, F.one125, F.twentySix, F.airspeed134, F.seventy]);
	const ring = pulses(f, [F.fell, F.changed, F.recovered, F.falling]);
	const stallPulse = pulses(f, [F.only, F.thatAngle, F.theWeight, F.stall135]);
	// descent rate (NTSB 1.1): about 2,000 fpm at 15:19:46, 1,400 three seconds later, then past 5,000
	const vsO = vis(f, F.descent134 - 8, CUT.end + 40);
	const alt = altAt(f);
	// finding 10: no power added at the level-off (a marker on the trace at 15:19:24)
	const lx = traceX(LEVEL_T);
	const noPower = from === CUT.trace2 ? lead(f, F.notAdd - 6, 9) * (1 + 0.6 * flash(f, F.rightTime, 0)) : 0;
	const tasks = from === CUT.trace2 ? lead(f, F.possibly - 6, 10) * (1 - lead(f, F.falling - 4, 10)) : 0;
	const taskRing = pulses(f, [F.attention]);
	return (
		<AbsoluteFill className="a4trace" style={{background: colors.void, opacity: o}}>
			<style>{TRACE_TEXT}</style>
			<FlightBackdrop from={from} />
			<SpeedTrace clock={clock} icing={1} laa={Math.min(1, laa)} stall={stall} shift={shift} notes={notes} zoom={zoom} bracket={bracket} pulse={pulse} ring={ring} stallPulse={stallPulse} />
			{alt ? (
				<div style={{position: 'absolute', left: 1290, top: 78, ...T(36, {color: alt.tone ?? colors.ink}), background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '6px 14px 4px', textShadow: `0 0 ${(16 * flash(f, alt.at, 0)).toFixed(1)}px ${colors.cyan}`}}>
					<span style={T(26, {color: colors.ink})}>ALT </span>
					{alt.text}
				</div>
			) : null}
			{noPower > 0 ? (
				<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, noPower)}}>
					<line x1={lx} x2={lx} y1={traceY(150)} y2={traceY(70)} stroke={colors.amber} strokeWidth={2 + 2 * Math.max(0, noPower - 1)} strokeDasharray="6 8" />
					<text x={lx - 12} y={traceY(80)} fill={colors.amber} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">POWER NOT ADDED IN TIME AT LEVEL-OFF</text>
					<text x={lx - 12} y={traceY(80) + 36} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="end" opacity={lead(f, F.found127, 8)}>NTSB FINDING 10</text>
				</svg>
			) : null}
			{tasks > 0 ? (
				<div style={{position: 'absolute', left: 420, top: 590, display: 'flex', gap: 18, opacity: tasks, filter: `drop-shadow(0 0 ${(14 * taskRing).toFixed(1)}px ${colors.amber})`}}>
					<Chip text="TKS DEICING SYSTEM" tone={colors.cyan} size={30} o={0.35 + 0.65 * lead(f, F.deicing127, 8)} />
					<Chip text="APPROACH · RWY 28" tone={colors.cyan} size={30} o={0.35 + 0.65 * lead(f, F.approach, 8)} />
					<div style={{width: 3, background: colors.amber, opacity: lead(f, F.divided, 8), position: 'absolute', left: '50%', top: -10, bottom: -10}} />
				</div>
			) : null}
			{from === CUT.trace3 ? (
				<div style={{position: 'absolute', left: 300, top: 225, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14}}>
					<Parts f={f} parts={[{text: 'LEVEL FLIGHT = 1 G', at: F.levelFlight}]} border={colors.red} />
					<Parts f={f} parts={[{text: 'TAKEOFF WEIGHT ABOUT 9,798 LB', at: F.weight, tone: colors.amber}, {text: ' · 4,444 KG · NTSB ESTIMATE', at: F.weight + 12}]} />
				</div>
			) : null}
			{vsO > 0 ? (
				<div style={{position: 'absolute', left: 230, top: 210, opacity: vsO}}>
					<div style={T(26, {color: colors.ink})}>DESCENT RATE</div>
					<Num f={f} keys={[{frame: F.descent134 - 8, value: 1400}, {frame: F.fiveK + 4, value: 5000}]} fmt={(v) => `${comma(Math.round(v / 50) * 50)}${f >= F.fiveK + 4 ? '+' : ''} FPM`} size={60} tone={f >= F.fiveK + 4 ? colors.red : colors.ink} />
				</div>
			) : null}
			{from === CUT.trace4 ? (
				<div style={{position: 'absolute', left: 230, top: 330}}>
					<Parts f={f} parts={[{text: 'NTSB', at: F.ntsb135, tone: colors.amber}, {text: ' FINDING 6', at: F.found135, tone: colors.amber}]} />
				</div>
			) : null}
			<Source text="NTSB AIR-26-05 · 1.1 · VALUES AS STATED; LINES BETWEEN THEM OURS" style={{top: 960, left: 72}} />
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 40}} />
		</AbsoluteFill>
	);
};
const ShotTrace1: React.FC = () => <TraceShot from={CUT.trace1} to={CUT.aoa} />;
const ShotTrace2: React.FC = () => <TraceShot from={CUT.trace2} to={CUT.side1} />;
const ShotTrace3: React.FC = () => <TraceShot from={CUT.trace3} to={CUT.side2} />;
const ShotTrace4: React.FC = () => <TraceShot from={CUT.trace4} to={CUT.end} />;

// ── E · 11:05 the half degree: the NTSB's difference, full frame ────────────────────────────────────────────────
/** What "angle of attack" means, in one glyph: a wing section, the oncoming air, the angle between them. */
const WingGlyph: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => {
	const o = lead(f, F.angle2 - 6, 10);
	if (o <= 0) return null;
	const wing = lead(f, F.wing123 - 4, 8);
	const air = prog(f, F.oncoming - 6, F.oncoming + 16);
	const a = 16; // drawn, not the airplane's value
	const cx = 270;
	const cy = 118;
	const rot = (px: number, py: number): [number, number] => {
		const r = (a * Math.PI) / 180; // leading edge (left, into the air) tilted up
		return [cx + px * Math.cos(r) - py * Math.sin(r), cy + px * Math.sin(r) + py * Math.cos(r)];
	};
	const foil = [[-110, 0], [-92, -13], [-40, -20], [40, -13], [110, 0], [40, 6], [-40, 8], [-92, 6]].map(([px, py]) => rot(px, py));
	const d = foil.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(' ') + ' Z';
	return (
		<svg width={420} height={250} style={{position: 'absolute', left: x, top: y, opacity: o}}>
			<rect x={1} y={1} width={418} height={248} fill="rgba(10,13,18,0.86)" stroke={colors.border} />
			<path d={d} fill={colors.ink} fillOpacity={0.25 + 0.5 * wing} stroke={colors.ink} strokeWidth={2} />
			{[60, 176].map((yy) => (
				<g key={yy} opacity={air}>
					<line x1={16} y1={yy} x2={16 + 120 * air} y2={yy} stroke={colors.cyan} strokeWidth={4} />
					<path d={`M${16 + 120 * air},${yy} l-14,-8 M${16 + 120 * air},${yy} l-14,8`} stroke={colors.cyan} strokeWidth={4} fill="none" />
				</g>
			))}
			<line x1={cx - 250} y1={cy} x2={cx + 140} y2={cy} stroke={colors.cyan} strokeWidth={2} strokeDasharray="6 6" opacity={air} />
			<line x1={rot(-215, 0)[0]} y1={rot(-215, 0)[1]} x2={rot(140, 0)[0]} y2={rot(140, 0)[1]} stroke={colors.ink} strokeWidth={2} opacity={wing} />
			<path d={`M${cx - 180},${cy} A180,180 0 0 1 ${cx - 180 * Math.cos((a * Math.PI) / 180)},${cy - 180 * Math.sin((a * Math.PI) / 180)}`} fill="none" stroke={colors.amber} strokeWidth={7} opacity={air} />
			<text x={20} y={232} fill={colors.amber} fontFamily={mono} fontSize={28} fontWeight={700} opacity={air}>ANGLE OF ATTACK</text>
		</svg>
	);
};

const ShotAoa: React.FC = () => {
	const f = useCurrentFrame();
	const o = Math.min(fadeIn(f, CUT.aoa, 8), fadeOut(f, CUT.fin + 4, 4));
	const draw = interpolate(f, [CUT.aoa, F.half - 8, F.model + 20, CUT.fin], [(at(15, 10) - STRIP.t0) / (STRIP.t1 - STRIP.t0), (at(15, 15, 2) - STRIP.t0) / (STRIP.t1 - STRIP.t0), 1, 1], clamp);
	const stepO = lead(f, F.half - 8, 10);
	return (
		<AbsoluteFill className="a4trace" style={{background: colors.void, opacity: o}}>
			<style>{TRACE_TEXT}</style>
			<FlightBackdrop from={CUT.aoa} dim={0.45} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{Array.from({length: 20}, (_, i) => <line key={i} x1={i * 100} x2={i * 100} y1={0} y2={H} stroke={colors.ink} strokeOpacity={0.05} />)}
			</svg>
			<div style={{opacity: lead(f, F.angle - 8, 10)}}>
				<AoaStrip f={f} x={200} y={390} w={1520} h={420} draw={draw} stepO={stepO} big modelPulse={pulses(f, [F.model])} marker={lead(f, F.began123 - 4, 8) * (1 + 0.8 * pulses(f, [F.small, F.difference]))} stepPulse={pulses(f, [F.above, F.difference])} />
			</div>
			<WingGlyph f={f} x={1300} y={40} />
			<Source text="NTSB AIR-26-05 · 1.6 PERFORMANCE STUDY · CURVE DRAWN BY US FROM ITS STATED DIFFERENCE" style={{top: 940, left: 200, boxShadow: `0 0 ${(18 * flash(f, F.ntsb124, 0)).toFixed(1)}px ${colors.cyan}`}} />
			<Honesty text="RECONSTRUCTION" style={{left: 200, top: 64}} />
		</AbsoluteFill>
	);
};

// ── G · 11:25 ice on an unprotected surface: the NTSB's photograph of the fin (Fig. 9) ────────────────────────────
const FIG9 = {w: 885, h: 588, light: [0.7, 0.5] as const};
const ShotFin: React.FC = () => {
	const f = useCurrentFrame();
	const o = Math.min(fadeIn(f, CUT.fin, 4), fadeOut(f, CUT.trace2 + 8, 8));
	const u = prog(f, CUT.fin, CUT.trace2 + 8);
	const k = (W / FIG9.w) * (1.04 + 0.18 * u);
	const cx = FIG9.w * interpolate(u, [0, 1], [0.5, FIG9.light[0]]);
	const cy = FIG9.h * interpolate(u, [0, 1], [0.5, FIG9.light[1]]);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o, overflow: 'hidden'}}>
			<Img src={media('fig09_fin_ice.png')} style={{position: 'absolute', left: 0, top: 0, width: FIG9.w, height: FIG9.h, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * k}px, ${H / 2 - cy * k}px) scale(${k})`}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 24%, rgba(10,13,18,0) 78%, rgba(10,13,18,0.6) 100%)'}} />
			{(() => {
				const bx = W / 2 + (FIG9.w * 0.69 - cx) * k;
				const by = H / 2 + (FIG9.h * 0.5 - cy) * k;
				const r = lead(f, F.surfaces - 4, 10);
				return r > 0 ? (
					<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
						<circle cx={bx} cy={by} r={(150 + 30 * (1 - r)) * (k / (W / FIG9.w))} fill="none" stroke={colors.amber} strokeWidth={5} opacity={r} />
					</svg>
				) : null;
			})()}
			<Source text="NTSB AIR-26-05 · FIG. 9 · THE FIN, PHOTOGRAPHED AFTER THE ACCIDENT" />
			<div style={{position: 'absolute', left: 72, bottom: 72, opacity: lead(f, F.unprotected - 6, 9)}}>
				<Parts f={f} size={36} parts={[{text: 'ICE', at: F.ice, tone: colors.amber}, {text: ' · UNPROTECTED SURFACE', at: F.unprotected, tone: colors.amber}]} />
			</div>
		</AbsoluteFill>
	);
};

// ── I/K · the side view: attitude, the oncoming air, the angle between them (ILLUSTRATION) ──────────────────────
const SIDE: Cam = {pos: [0.4, 1.9, 19], look: [0.6, 1.7, 0], fov: 36};
const sideCam = (f: number, from: number): Cam =>
	camOn(f, [
		{frame: from, cam: SIDE},
		{frame: from + 360, cam: {pos: [0.4, 1.9, 17.2], look: [0.2, 1.7, 0], fov: 36}},
	]);
// Drawn angles (degrees on screen): the flight path dips as the airplane sinks; the critical line sits a fixed
// angle above the oncoming air. Not the airplane's numbers: the record gives pitch 10–12° and "exceeded its critical
// AOA", no AOA in degrees, so the diagram is labelled ILLUSTRATION · ANGLES NOT TO SCALE.
const CRIT = 20;
const attitude = (f: number): {pitch: number; path: number} => {
	const pitch = interpolate(f, [CUT.side1, F.raised - 6, F.degrees + 6, CUT.side2, F.began + 20], [3, 3.5, 11, 11, 9], clamp);
	const path = interpolate(f, [CUT.side1, F.degrees, CUT.side2, F.passed - 10, F.passed + 8, F.began + 20], [-6, -6.5, -6.5, -7, -12, -15], clamp);
	return {pitch, path};
};
const ShotSide: React.FC<{from: number; to: number}> = ({from, to}) => {
	const f = useCurrentFrame();
	const {pitch, path} = attitude(f);
	const cam = sideCam(f, from);
	const o = Math.min(fadeIn(f, from, 8), fadeOut(f, to + 8, 8));
	// the pivot (centre of gravity) and screen directions; nose is +X, screen y grows down
	const P: Vec3 = [0.4, 1.6, 0];
	const [px, py] = project(cam, P);
	const dir = (deg: number): [number, number] => [Math.cos((deg * Math.PI) / 180), -Math.sin((deg * Math.PI) / 180)];
	const R = 520;
	const [cx1, cy1] = dir(pitch);
	const [wx, wy] = dir(path);
	const [kx, ky] = dir(path + CRIT);
	const aoa = pitch - path;
	const over = aoa > CRIT;
	const arcR = 300;
	const a0 = path;
	const a1 = pitch;
	const arc = `M${px + arcR * Math.cos((a0 * Math.PI) / 180)},${py - arcR * Math.sin((a0 * Math.PI) / 180)} A${arcR},${arcR} 0 0 0 ${px + arcR * Math.cos((a1 * Math.PI) / 180)},${py - arcR * Math.sin((a1 * Math.PI) / 180)}`;
	const diagO = lead(f, from === CUT.side1 ? F.elevator - 8 : from, 12);
	const critO = from === CUT.side1 ? lead(f, F.anAngle - 8, 10) : 1;
	const tone = over ? colors.red : colors.amber;
	const kts = ktsAt(clockAt(f));
	const speedDim = from === CUT.side1 ? 1 - 0.6 * prog(f, F.notSpeed - 4, F.notSpeed + 10) : 1;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Caravan3D width={W} height={H} cam={cam} air={{frame: f, pitch, speed: 46}} />
			<svg className="a4side" width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: diagO}}>
				<style>{'.a4side text{paint-order:stroke;stroke:#0a0d12;stroke-width:7px;stroke-linejoin:round}'}</style>
				{/* the oncoming air: arrows streaming in along the flight path */}
				{[-120, -40, 40].map((off, i) => {
					const nx = -wy;
					const ny = wx;
					const sx = px + wx * 980 + nx * off;
					const sy = py + wy * 980 + ny * off;
					const run = ((f - from) * 6 + i * 70) % 220;
					return (
						<g key={i}>
							<line x1={sx - wx * run} y1={sy - wy * run} x2={sx - wx * (run + 140)} y2={sy - wy * (run + 140)} stroke={colors.cyan} strokeWidth={4} strokeOpacity={0.8} />
							<path d={`M${sx - wx * (run + 140)},${sy - wy * (run + 140)} l${(-wx * 18 + -wy * 10).toFixed(1)},${(-wy * 18 + wx * 10).toFixed(1)} M${sx - wx * (run + 140)},${sy - wy * (run + 140)} l${(-wx * 18 + wy * 10).toFixed(1)},${(-wy * 18 - wx * 10).toFixed(1)}`} stroke={colors.cyan} strokeWidth={4} fill="none" strokeOpacity={0.8} />
						</g>
					);
				})}
				<line x1={px} y1={py} x2={px + wx * R * 1.5} y2={py + wy * R * 1.5} stroke={colors.cyan} strokeWidth={3} strokeDasharray="10 8" />
				<line x1={px - cx1 * 120} y1={py - cy1 * 120} x2={px + cx1 * R * 1.5} y2={py + cy1 * R * 1.5} stroke={colors.ink} strokeWidth={3 + 4 * pulses(f, [F.nose])} />
				<g opacity={critO}>
					<line x1={px} y1={py} x2={px + kx * R * 1.45} y2={py + ky * R * 1.45} stroke={colors.red} strokeWidth={3 + 4 * pulses(f, [F.notAt, F.critical])} strokeDasharray="4 8" />
					<text x={px + kx * R * 1.45 - 8} y={py + ky * R * 1.45 - 16} fill={colors.red} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">CRITICAL ANGLE</text>
				</g>
				<path d={arc} fill="none" stroke={tone} strokeWidth={8 + 6 * pulses(f, [F.passed, F.attack133, F.stalls])} />
				<text x={px + (arcR + 26) * Math.cos((((a0 + a1) / 2) * Math.PI) / 180)} y={py - (arcR + 26) * Math.sin((((a0 + a1) / 2) * Math.PI) / 180) + 10} fill={tone} fontFamily={mono} fontSize={36} fontWeight={700}>
					ANGLE OF ATTACK
				</text>
				<text x={px + wx * R * 1.5 - 10} y={py + wy * R * 1.5 + 44} fill={colors.cyan} fontFamily={mono} fontSize={28} textAnchor="end">ONCOMING AIR</text>
			</svg>
			<div style={{position: 'absolute', right: 96, top: 110, textAlign: 'right'}}>
				<div style={{opacity: speedDim}}>
					<span style={{fontFamily: mono, fontWeight: 700, fontSize: 84, color: kts < 95 ? colors.red : colors.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(kts)}</span>
					<span style={T(36, {color: colors.sub})}> KTS</span>
				</div>
				<div style={{marginTop: 10, opacity: lead(f, from === CUT.side1 ? F.tenDeg - 6 : from, 9)}}>
					<Chip text="PITCH ABOUT 10–12° NOSE UP · NTSB" tone={colors.amber} size={30} />
				</div>
				{from === CUT.side2 ? (
					<div style={{marginTop: 14, opacity: lead(f, F.stall133 - 4, 9)}}>
						<Chip text="STALL ONSET · NTSB 2.3" tone={colors.red} size={34} />
					</div>
				) : null}
			</div>
			<Honesty text="ILLUSTRATION · ANGLES NOT TO SCALE" style={{left: 72, bottom: 72}} />
		</AbsoluteFill>
	);
};
const ShotSide1: React.FC = () => <ShotSide from={CUT.side1} to={CUT.trace3} />;
const ShotSide2: React.FC = () => <ShotSide from={CUT.side2} to={CUT.trace4} />;

// ── H inset · 12:10 the autopilot lets go: the accident airplane's own mode controller (Fig. 5) ─────────────────
const ApInset: React.FC = () => {
	const f = useCurrentFrame();
	const o = vis(f, F.autopilot129 - 4, F.designed + 50, 10, 12);
	if (o <= 0) return null;
	const w = 660;
	return (
		<div style={{position: 'absolute', left: 230, top: 420, width: w, opacity: o, transform: `translateY(${(1 - Math.min(1, o)) * 16}px)`}}>
			<div style={{border: `2px solid ${colors.amber}`, background: colors.card, padding: 10, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
				<Img src={media('fig05_ap.png')} style={{width: w - 20, display: 'block'}} />
			</div>
			<div style={T(26, {color: colors.ink, marginTop: 10, background: 'rgba(10,13,18,0.9)', padding: '4px 8px 2px', display: 'inline-block', whiteSpace: 'nowrap'})}>NTSB AIR-26-05 · FIG. 5 · FROM THE ACCIDENT AIRPLANE</div>
			<div style={{marginTop: 8}}>
				<Parts f={f} size={28} parts={[{text: 'AUTOPILOT OFF 15:19:35', at: F.disengaged, tone: colors.amber}, {text: ' · AS DESIGNED · NTSB FINDING 3', at: F.designed}]} />
			</div>
		</div>
	);
};
const ShotTrace2Ap: React.FC = () => (
	<>
		<ShotTrace2 />
		<ApInset />
	</>
);

export const act4: SceneDef[] = [
	{id: 'a4-depart', from: CUT.start, to: CUT.cruise + 12, C: ShotDepart, cues: [{frame: F.flight - 6, sfx: 'quartz_tick', gainDb: -14}]},
	{
		id: 'a4-cruise',
		from: CUT.cruise - 2,
		to: CUT.descent + 10,
		C: ShotCruise,
		cues: [
			{frame: F.autopilot, sfx: 'relay_click', gainDb: -14},
			{frame: F.eightK, sfx: 'quartz_tick', gainDb: -16},
			{frame: F.climb - 6, sfx: 'pen_scratch', gainDb: -18},
			{frame: F.matched, sfx: 'relay_click', gainDb: -16},
		],
	},
	{
		id: 'a4-descent',
		from: CUT.descent - 2,
		to: CUT.trace1 + 10,
		C: ShotDescent,
		cues: [
			{frame: F.runways, sfx: 'relay_click', gainDb: -16},
			{frame: F.tenMin, sfx: 'quartz_tick', gainDb: -18},
			{frame: F.slow, sfx: 'relay_click', gainDb: -16},
		],
	},
	{id: 'a4-trace1', from: CUT.trace1 - 2, to: CUT.aoa + 10, C: ShotTrace1, cues: [{frame: CUT.trace1, sfx: 'whoosh', gainDb: -22}, {frame: F.reduced, sfx: 'relay_click', gainDb: -14}, {frame: F.fourteen, sfx: 'quartz_tick', gainDb: -14}]},
	{id: 'a4-aoa', from: CUT.aoa - 2, to: CUT.fin + 10, C: ShotAoa, cues: [{frame: CUT.aoa, sfx: 'pen_scratch', gainDb: -16}, {frame: F.half, sfx: 'stamp', gainDb: -12}]},
	{id: 'a4-fin', from: CUT.fin - 2, to: CUT.trace2 + 10, C: ShotFin, cues: [{frame: CUT.fin, sfx: 'paper_slide', gainDb: -14}]},
	{
		id: 'a4-trace2',
		from: CUT.trace2 - 2,
		to: CUT.side1 + 10,
		C: ShotTrace2Ap,
		cues: [
			{frame: F.twentySix, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.second, sfx: 'relay_click', gainDb: -14},
			{frame: F.leveled, sfx: 'quartz_tick', gainDb: -16},
			{frame: F.ninetyNine, sfx: 'cockpit_chime', gainDb: -12},
			{frame: F.disengaged - 10, sfx: 'paper_slide', gainDb: -16},
		],
	},
	{id: 'a4-side1', from: CUT.side1 - 2, to: CUT.trace3 + 10, C: ShotSide1, cues: [{frame: F.eightyNine, sfx: 'quartz_tick', gainDb: -14}, {frame: F.raised, sfx: 'pressure_drop', gainDb: -20}, {frame: F.anAngle, sfx: 'relay_click', gainDb: -16}]},
	{id: 'a4-trace3', from: CUT.trace3 - 2, to: CUT.side2 + 10, C: ShotTrace3, cues: [{frame: F.stallSpeed, sfx: 'relay_click', gainDb: -14}, {frame: F.raises, sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'a4-side2', from: CUT.side2 - 2, to: CUT.trace4 + 10, C: ShotSide2, cues: [{frame: F.passed, sfx: 'metal_snap_sub', gainDb: -16}]},
	{
		id: 'a4-trace4',
		from: CUT.trace4 - 2,
		to: CUT.end,
		C: ShotTrace4,
		cues: [
			{frame: F.seventy, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.fiveK, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.reducedM - 12, sfx: 'pen_scratch', gainDb: -14},
			{frame: F.margin, sfx: 'stamp', gainDb: -10},
		],
	},
];

/** Act IV, 115–135, on the film clock (dev and review): the composition runs from film frame 0, so render with
 *  --frames=ACT4_FROM-ACT4_TO; every scene reads the absolute film frame, as in the master. */
export const ACT4_FROM = CUT.start;
export const ACT4_TO = CUT.end;
export const Act4: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{act4
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
void wef;
