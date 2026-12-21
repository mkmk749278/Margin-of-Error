import React from 'react';
import {AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../../lib/remotion/Kinetic';
import {Cam, camOn, Caravan3D, project, Vec3} from '../caravan3d';
import {clamp, comma, Honesty, media, mono, Num, prog, T} from '../kit';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT II, THE MECHANISM: the airplane as designed, sentences 19–41 (treatment beats 1:45–4:50; film 1:31–3:31).
// Real pictures carry the airplane and the ice: a sister 208B at Nome (Commons, CC BY 4.0, labelled NOT THE ACCIDENT
// AIRPLANE), NASA Glenn's icing-tunnel animation of supercooled large droplets, and the FAA training film's ice on a
// real airframe (both US government works). The 3D airplane carries the TKS panels and the two weight limits; the
// airspeed tape carries the stall band, the six knots and the low airspeed awareness band. Every number on screen is
// the record's (claims C02, C10, C12, C14, C26, C33, C34, C77, C87, C97, C105); the tape and the panel glyphs are ours
// and say RECONSTRUCTION.

const W = 1920;
const H = 1080;
const TURN = hold(18); // Act II opens in the held silence after the open question

// ── Cue frames (measured words, vo/timing.json) ─────────────────────────────────────────────────────────────────
const F = {
	start: wf(19, 'start'),
	built: wf(19, 'built'),
	textron: wf(20, 'textron'),
	twoOhEight: wf(20, 'two-oh-eight'),
	caravan: wf(20, 'caravan'),
	engine: wf(20, 'engine'),
	nine: wf(20, 'nine'),
	seats: wf(20, 'seats'),
	leading: wf(21, 'leading'),
	wings: wf(21, 'wings'),
	tail: wf(21, 'tail'),
	porous: wf(21, 'porous'),
	titanium: wf(21, 'titanium'),
	pump: wf(22, 'pump'),
	pushes: wf(22, 'pushes'),
	fluid: wf(22, 'fluid'),
	prevent: wf(22, 'prevent'),
	ice22: wf(22, 'ice'),
	n23: wf(23, 'n'),
	worked: wf(23, 'worked'),
	protected: wf(23, 'protected'),
	free: wf(23, 'free'),
	not24: wf(24, 'not'),
	supercooled: wf(24, 'supercooled'),
	large: wf(24, 'large'),
	droplets: wf(24, 'droplets'),
	drizzle: wf(24, 'drizzle'),
	rain: wf(24, 'rain'),
	certification: wf(24, 'certification'),
	met: wf(25, 'met'),
	worse: wf(25, 'worse'),
	two26: wf(26, 'two'),
	maximum26: wf(26, 'maximum'),
	approved27: wf(27, 'approved'),
	raised27: wf(27, 'raised'),
	sixtyTwo: wf(27, 'sixty-two'),
	ice28: wf(28, 'ice'),
	forecast28: wf(28, 'forecast'),
	handbook28: wf(28, 'handbook'),
	original: wf(28, 'original'),
	eight28: wf(28, 'eight'),
	seven28: wf(28, 'seven'),
	investigators: wf(29, 'investigators'),
	flew: wf(29, 'flew'),
	higher: wf(29, 'higher'),
	afternoon: wf(30, 'afternoon'),
	forecast30: wf(30, 'forecast'),
	lower: wf(31, 'lower'),
	paperworks: wf(31, "paperwork's"),
	two31: wf(31, 'two'),
	thirtySeven: wf(31, 'thirty-seven'),
	over31: wf(31, 'over'),
	weight32: wf(32, 'weight'),
	price: wf(32, 'price'),
	airspeed32: wf(32, 'airspeed'),
	stall33: wf(33, 'stall'),
	seventyEight: wf(33, 'seventy-eight'),
	level: wf(33, 'level'),
	maximum33: wf(33, 'maximum'),
	performance: wf(34, 'performance'),
	thousand34: wf(34, 'thousand'),
	raised34: wf(34, 'raised'),
	six34: wf(34, 'six'),
	knots34: wf(34, 'knots'),
	watches: wf(35, 'watches'),
	airspeed35: wf(35, 'airspeed'),
	certified: wf(36, 'certified'),
	low: wf(36, 'low'),
	awareness: wf(36, 'awareness'),
	ninetySeven: wf(37, 'ninety-seven'),
	two37: wf(37, 'two'),
	horn: wf(37, 'horn'),
	light: wf(37, 'light'),
	panel: wf(37, 'panel'),
	disconnects: wf(37, 'disconnects'),
	autopilot: wf(37, 'autopilot'),
	fixed: wf(38, 'fixed'),
	moves: wf(39, 'moves'),
	weight39: wf(39, 'weight'),
	six40: wf(40, 'six'),
	margin: wf(40, 'margin'),
	gone: wf(40, 'gone'),
	warning40: wf(40, 'warning'),
	hands: wf(40, 'hands'),
	ninetyNine: wf(40, 'ninety-nine'),
	beyond: wf(24, 'beyond'),
	nine27: wf(27, 'nine'),
	airplanes28: wf(28, "airplane's"),
	company: wf(29, 'company'),
	inspector: wf(29, 'inspector'),
	icing30: wf(30, 'icing'),
	figure: wf(31, 'figure'),
	paid: wf(32, 'paid'),
	handbook33: wf(33, 'handbook'),
	icing34: wf(34, 'icing'),
	extra: wf(34, 'extra'),
	stall36: wf(36, 'stall'),
	half: wf(37, 'half'),
	give: wf(37, 'give'),
	stall39: wf(39, 'stall'),
	airplane40: wf(40, 'airplane'),
	pilot40: wf(40, 'pilot'),
	hundred28: wf(28, 'hundred'),
	staff: wf(29, 'staff'),
	price2: wf(32, 'price', 1),
	airplanes33: wf(33, "airplane's"),
	study: wf(34, 'study'),
	almost: wf(34, 'almost'),
	sounds: wf(37, 'sounds'),
	bering29: wf(29, 'bering'),
	one29: wf(29, 'one'),
	now: wf(41, 'now'),
	paper: wf(41, 'paper'),
};

// shot boundaries (absolute frames); a cut lands between words
const END = hold(41).from + hold(41).frames;
const CUT = {
	start: TURN.from,
	wing: sf(21) - 10,
	sldSmall: sf(24) - 12,
	sldLarge: F.droplets + 8,
	ice: sf(25) - 8,
	ramp: sf(26) - 10,
	tape: sf(32) - 12,
	laa: sf(35) - 10,
	margin: sf(38) - 10,
	end: END,
};

// ── Shared pieces ───────────────────────────────────────────────────────────────────────────────────────────────
const fadeIn = (f: number, a: number, n = 8): number => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 8): number => 1 - interpolate(f, [b - n, b], [0, 1], clamp);
const shotO = (f: number, from: number, to: number): number => Math.min(from === CUT.start ? 1 : fadeIn(f, from, 8), to === CUT.end ? 1 : fadeOut(f, to + 8, 8));
const pulses = (f: number, frames: number[]): number => Math.max(0, ...frames.map((x) => flash(f, x, 0)));

const Source: React.FC<{text: string; o?: number; style?: React.CSSProperties}> = ({text, o = 1, style}) => (
	<div style={{position: 'absolute', left: 72, top: 64, opacity: o, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'}), ...style}}>{text}</div>
);

/** A label built part by part, each part arriving on its own word (only arrived parts render). */
const Parts: React.FC<{f: number; parts: {text: string; at: number; tone?: string}[]; size?: number; border?: string; o?: number}> = ({f, parts, size = 30, border = colors.amber, o = 1}) => {
	const k0 = lead(f, parts[0].at, 9) * o;
	if (k0 <= 0) return null;
	return (
		<div style={{display: 'inline-block', fontFamily: mono, fontSize: size, letterSpacing: 1.2, border: `1px solid ${border}`, background: 'rgba(10,13,18,0.88)', padding: '4px 10px 3px', whiteSpace: 'nowrap', opacity: k0}}>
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

/** A part label on a leader line: the dot sits on the part, the chip at (x, y). */
const Callout: React.FC<{f: number; at: number; px: number; py: number; x: number; y: number; text: string; tone?: string; until?: number}> = ({f, at, px, py, x, y, text, tone = colors.cyan, until}) => {
	const o = Math.min(lead(f, at, 10), until === undefined ? 1 : 1 - interpolate(f, [until, until + 10], [0, 1], clamp));
	if (o <= 0) return null;
	const draw = prog(f, at - 10, at + 6);
	const ex = px + (x - px) * draw;
	const ey = py + (y + 22 - py) * draw;
	return (
		<>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
				<line x1={px} y1={py} x2={ex} y2={ey} stroke={tone} strokeWidth={2.5} />
				<circle cx={px} cy={py} r={7 + 5 * flash(f, at, 0)} fill="none" stroke={tone} strokeWidth={3} />
			</svg>
			<div style={{position: 'absolute', left: x, top: y, opacity: o * draw}}>
				<span style={{display: 'inline-block', ...T(30, {color: tone}), border: `1px solid ${tone}`, background: 'rgba(10,13,18,0.88)', padding: '4px 10px 3px', whiteSpace: 'nowrap', boxShadow: `0 0 ${(16 * flash(f, at, 0)).toFixed(1)}px ${tone}`}}>{text}</span>
			</div>
		</>
	);
};

// ── A · 1:31 the airplane as built: a sister 208B at Nome (real photograph) ───────────────────────────────────────
// N215BA, Commons, 4032×2520: the engine cover's front at (3119, 1386), the cabin windows from x 1386 to 2678 at y 1276.
const N215 = {w: 4032, h: 2520, engine: [3080, 1390] as const, win0: [1380, 1262] as const, win1: [2690, 1262] as const};
const ShotPhoto: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.start, CUT.wing);
	const t = prog(f, CUT.start, CUT.wing + 20);
	const k = interpolate(t, [0, 1], [0.5, 0.6]); // one-way push toward the cabin and the engine
	const cx = interpolate(t, [0, 1], [2070, 2300]);
	const cy = interpolate(t, [0, 1], [1290, 1240]);
	const sx = (x: number): number => W / 2 + (x - cx) * k;
	const sy = (y: number): number => H / 2 + (y - cy) * k;
	const seatO = lead(f, F.nine - 8, 10);
	const y0 = sy(N215.win0[1]) - 62;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o, overflow: 'hidden'}}>
			<Img src={media('n215ba.jpg')} style={{position: 'absolute', left: 0, top: 0, width: N215.w, height: N215.h, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * k}px, ${H / 2 - cy * k}px) scale(${k})`, filter: 'saturate(0.85) contrast(1.04)'}} />
			<AbsoluteFill style={{opacity: 1 - 0.35 * flash(f, F.built, 0), background: 'linear-gradient(180deg, rgba(10,13,18,0.5) 0%, rgba(10,13,18,0) 22%, rgba(10,13,18,0) 74%, rgba(10,13,18,0.55) 100%)'}} />
			<Callout f={f} at={F.engine} px={sx(N215.engine[0])} py={sy(N215.engine[1])} x={sx(N215.engine[0]) - 330} y={sy(N215.engine[1]) + 150} text="ONE ENGINE" tone={colors.cyan} />
			{seatO > 0 ? (
				<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: seatO}}>
					<path d={`M${sx(N215.win0[0])},${y0 + 24} L${sx(N215.win0[0])},${y0} L${sx(N215.win1[0])},${y0} L${sx(N215.win1[0])},${y0 + 24}`} fill="none" stroke={colors.cyan} strokeWidth={3 + 2 * flash(f, F.seats, 0)} />
				</svg>
			) : null}
			<div style={{position: 'absolute', left: sx(N215.win0[0]), top: y0 - 58, opacity: seatO}}>
				<span style={{display: 'inline-block', ...T(30, {color: colors.cyan}), border: `1px solid ${colors.cyan}`, background: 'rgba(10,13,18,0.88)', padding: '4px 10px 3px'}}>9 PASSENGER SEATS</span>
			</div>
			<div style={{position: 'absolute', left: 72, top: 64}}>
				<Parts f={f} parts={[{text: 'TEXTRON', at: F.textron, tone: colors.ink}, {text: ' 208B', at: F.twoOhEight, tone: colors.ink}, {text: ' · CARAVAN', at: F.caravan, tone: colors.ink}]} border={colors.border} />
			</div>
			<Honesty text="SISTER AIRCRAFT N215BA · NOT THE ACCIDENT AIRPLANE" style={{left: 72, bottom: 96}} />
			<div style={{position: 'absolute', left: 72, bottom: 52, ...T(26, {color: colors.ink, textShadow: '0 1px 4px #0a0d12'})}}>PHOTO QUINTIN SOLOVIEV · CC BY 4.0 · NOME</div>
		</AbsoluteFill>
	);
};

// ── B · 1:42 the TKS panels on the leading edges (3D); the system worked ──────────────────────────────────────────
// Right wing leading edge, mid-span (world metres): the wing sits at y 2.76 from z 0.78, its leading edge near x 1.1.
const LE: Vec3 = [1.12, 2.78, 4.4];
const POD: Vec3 = [0.6, 0.62, 0.55];
const wingCam = (f: number): Cam =>
	camOn(f, [
		{frame: CUT.wing, cam: {pos: [11.5, 3.9, 11.5], look: [0.2, 2.1, 1.6], fov: 36}},
		{frame: F.leading, cam: {pos: [9.4, 3.8, 10.4], look: [0.6, 2.4, 2.4], fov: 34}},
		{frame: F.porous, cam: {pos: [6.4, 5.9, 8.4], look: [0.9, 2.6, 3.7], fov: 32}},
		{frame: F.fluid, cam: {pos: [7.6, 2.4, 8.8], look: [0.8, 1.9, 2.6], fov: 34}},
		{frame: CUT.sldSmall + 20, cam: {pos: [5.9, 5.4, 7.4], look: [1.0, 2.7, 3.9], fov: 31}},
	]);
const ShotWing: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.wing, CUT.sldSmall);
	const cam = wingCam(f);
	const tks = Math.min(1, 0.55 * lead(f, F.porous - 6, 14) + 0.45 * lead(f, F.fluid - 6, 14)) * (1 + 0.25 * pulses(f, [F.wings, F.tail, F.pushes, F.ice22, F.worked, F.free]));
	const ice = 0.35 * lead(f, F.protected - 10, 18);
	const [lx, ly] = project(cam, LE);
	const [qx, qy] = project(cam, POD);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Caravan3D width={W} height={H} cam={cam} tks={Math.min(1, tks)} ice={ice} snowFrame={f >= F.prevent - 10 ? f : undefined} prop={0} />
			<Callout f={f} at={F.titanium} px={lx} py={ly} x={lx - 420} y={ly - 190} text="POROUS TITANIUM PANELS" until={F.pump - 12} />
			<Callout f={f} at={F.pump} px={qx} py={qy} x={qx - 380} y={qy + 120} text="PUMP · TANK IN THE CARGO POD" until={F.n23 - 6} />
			<Callout f={f} at={F.protected} px={lx} py={ly} x={lx - 360} y={ly - 190} text="PROTECTED SURFACES" />
			<div style={{position: 'absolute', right: 72, top: 64}}>
				<Parts f={f} parts={[{text: 'NTSB AIR-26-05', at: F.n23, tone: colors.ink}, {text: ' · TKS ON', at: F.worked, tone: colors.cyan}]} border={colors.border} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── C · 1:57 supercooled large droplets: NASA Glenn's icing animation (small drops, then large) ───────────────────
const ShotSld: React.FC<{from: number; to: number; clip: string; startFrom: number}> = ({from, to, clip, startFrom}) => {
	const f = useCurrentFrame();
	const o = shotO(f, from, to);
	const large = clip === 'sld_large';
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Sequence from={from - 2} layout="none">
				<OffthreadVideo src={media(`clips/${clip}.mp4`)} startFrom={startFrom} muted style={{width: W, height: H}} />
			</Sequence>
			<Source text="NASA GLENN · ICING TUNNEL ANIMATION" style={{top: 'auto', bottom: 52}} />
			{large ? (
				<div style={{position: 'absolute', left: 240, top: 720}}>
					<Parts f={f} parts={[{text: 'SLD', at: F.droplets, tone: colors.amber}, {text: ' · FREEZING DRIZZLE', at: F.drizzle, tone: colors.amber}, {text: ' · FREEZING RAIN', at: F.rain, tone: colors.amber}]} />
				</div>
			) : (
				<div style={{position: 'absolute', left: 240, top: 720}}>
					<Parts o={1 - lead(f, F.large, 10)} f={f} parts={[{text: 'SMALL DROPLETS', at: F.not24, tone: colors.cyan}, {text: ' · INSIDE ICING CERTIFICATION', at: F.supercooled, tone: colors.ink}]} />
				</div>
			)}
			{large ? (
				<div style={{position: 'absolute', left: 240, top: 790}}>
					<Parts f={f} parts={[{text: 'OUTSIDE ', at: F.beyond, tone: colors.amber}, {text: 'ICING CERTIFICATION', at: F.certification, tone: colors.amber}, {text: ' · NTSB AIR-26-05', at: F.certification + 14, tone: colors.ink}]} />
				</div>
			) : null}
		</AbsoluteFill>
	);
};
const ShotSldSmall: React.FC = () => <ShotSld from={CUT.sldSmall} to={CUT.sldLarge} clip="sld_small" startFrom={60} />;
const ShotSldLarge: React.FC = () => <ShotSld from={CUT.sldLarge} to={CUT.ice} clip="sld_large" startFrom={0} />;

// ── D · 2:05 ice on a real airframe (FAA training film; another airplane) ─────────────────────────────────────────
const ShotIce: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.ice, CUT.ramp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Sequence from={CUT.ice - 2} layout="none">
				<OffthreadVideo src={media('clips/faa_ice.mp4')} startFrom={190} muted style={{width: W, height: H}} />
			</Sequence>
			<Source text="FAA TRAINING FILM · ICE ON ANOTHER AIRPLANE" style={{top: 'auto', bottom: 52}} />
		</AbsoluteFill>
	);
};

// ── E · 2:08 hero 1 on the ramp: one airplane, two maximum weights; the paper's own figure against the lower ──────
const LIMIT_ICE = 8807;
const LIMIT_MAX = 9062;
const PAPER = 9044;
const G = {x: 1660, top: 250, bottom: 930, lo: 8700, hi: 9150};
const gy = (lb: number): number => G.bottom - ((lb - G.lo) / (G.hi - G.lo)) * (G.bottom - G.top);
const rampCam = (f: number): Cam =>
	camOn(f, [
		{frame: CUT.ramp, cam: {pos: [-12.5, 1.5, 10.5], look: [0.6, 1.9, 0], fov: 35}},
		{frame: CUT.tape, cam: {pos: [-8.2, 2.4, 11.6], look: [0.2, 2.0, 0], fov: 35}},
	]);
const ShotRamp: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const o = shotO(f, CUT.ramp, CUT.tape);
	const lines = lead(f, F.two26 - 6, 12);
	const maxPulse = pulses(f, [F.maximum26, F.approved27, F.higher, F.one29]);
	const icePulse = pulses(f, [F.maximum26, F.forecast28, F.airplanes28, F.original, F.lower]);
	// the STC line rises from the basic limit to 9,062 on "raised", landing on "sixty-two"
	const stcLb = interpolate(f, [F.raised27 - 4, F.nine27 + 6, F.sixtyTwo + 10], [LIMIT_ICE, 9000, LIMIT_MAX], clamp);
	const stcO = lead(f, F.raised27 - 2, 10);
	const iceLblO = lead(f, F.handbook28 - 8, 10);
	// the fill: the company's icing flights at the higher limit ("flew"), then the paper's own figure ("paperwork's")
	const fillLb = interpolate(f, [F.flew - 8, F.higher + 8, F.paperworks - 8, F.paperworks + 14], [G.lo, LIMIT_MAX, LIMIT_MAX, PAPER], {...clamp});
	const fillO = lead(f, F.bering29 - 8, 10);
	const paperO = lead(f, F.paperworks - 8, 10);
	const brk = prog(f, F.two31 - 6, F.thirtySeven + 10);
	const brkTop = gy(LIMIT_ICE) + (gy(PAPER) - gy(LIMIT_ICE)) * brk;
	const snow = f >= F.ice28 - 10;
	const load = 0.25 + 0.75 * fillO;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<Caravan3D width={W} height={H} cam={rampCam(f)} snowFrame={snow ? f : undefined} load={load * prog(f, F.flew - 8, F.higher)} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: lines}}>
				<rect x={G.x} y={G.top} width={48} height={G.bottom - G.top} fill="rgba(18,24,36,0.9)" stroke={colors.border} />
				{fillO > 0 ? <rect x={G.x + 7} y={gy(fillLb)} width={34} height={G.bottom - gy(fillLb)} fill={colors.amber} opacity={0.85 * fillO} /> : null}
				{[8800, 8900, 9000, 9100].map((v) => (
					<g key={v}>
						<line x1={G.x + 48} x2={G.x + 60} y1={gy(v)} y2={gy(v)} stroke={colors.ink} strokeOpacity={0.6} strokeWidth={2} />
						<text x={G.x + 68} y={gy(v) + 9} fill={colors.ink} fontFamily={mono} fontSize={26}>{comma(v)}</text>
					</g>
				))}
				{/* the STC maximum (red), rising into place */}
				<line x1={G.x - 470} x2={G.x + 52} y1={gy(stcLb)} y2={gy(stcLb)} stroke={colors.red} strokeWidth={3 + 3 * maxPulse} />
				{/* the icing limit (amber) */}
				<line x1={G.x - 470} x2={G.x + 52} y1={gy(LIMIT_ICE)} y2={gy(LIMIT_ICE)} stroke={colors.amber} strokeWidth={3 + 3 * icePulse} strokeDasharray="12 8" />
				{/* the 237 lb bracket: the paper's own 9,044 against the icing limit */}
				{brk > 0 ? (
					<g>
						<path d={`M${G.x - 36},${gy(LIMIT_ICE)} L${G.x - 52},${gy(LIMIT_ICE)} L${G.x - 52},${brkTop} L${G.x - 36},${brkTop}`} fill="none" stroke={colors.amber} strokeWidth={4} />
					</g>
				) : null}
			</svg>
			{/* labels: plates to the left of the gauge */}
			<div style={{position: 'absolute', right: W - G.x + 24, top: gy(stcLb) - 62, opacity: stcO, textAlign: 'right'}}>
				<span style={{display: 'inline-block', ...T(30, {color: colors.red, fontWeight: 700}), background: 'rgba(10,13,18,0.88)', border: `1px solid ${colors.red}`, padding: '4px 10px 3px', transform: `scale(${bump(f, fps, F.sixtyTwo + 8, 0.05).toFixed(4)})`, transformOrigin: '100% 50%'}}>
					MAXIMUM <Num f={f} keys={[{frame: F.raised27 - 4, value: LIMIT_ICE}, {frame: F.nine27 + 6, value: 9000}, {frame: F.sixtyTwo + 10, value: LIMIT_MAX}]} fmt={comma} size={30} tone={colors.red} /> LB · STC SA01213SE
				</span>
			</div>
			<div style={{position: 'absolute', right: W - G.x + 24, top: gy(LIMIT_ICE) + 14, opacity: iceLblO, textAlign: 'right'}}>
				<Parts f={f} parts={[{text: 'IN ICING ', at: F.handbook28, tone: colors.amber}, {text: `${comma(interpolate(f, [F.eight28, F.hundred28, F.seven28], [8000, 8800, LIMIT_ICE], clamp))} LB`, at: F.eight28, tone: colors.amber}, {text: ' · POH', at: F.seven28, tone: colors.ink}]} />
			</div>
			<div style={{position: 'absolute', right: W - G.x + 24, top: gy(LIMIT_ICE) + 74, opacity: lead(f, F.company - 6, 10) * (1 - lead(f, F.paperworks - 10, 10))}}>
				<Parts f={f} parts={[{text: 'COMPANY', at: F.company, tone: colors.ink}, {text: ' STAFF', at: F.staff, tone: colors.ink}, {text: ' · FAA INSPECTOR', at: F.inspector, tone: colors.ink}, {text: ' · NTSB INTERVIEWS', at: F.investigators, tone: colors.ink}]} border={colors.border} />
			</div>
			{paperO > 0 ? (
				<div style={{position: 'absolute', left: G.x + 60, top: gy(PAPER) - 22, opacity: paperO}}>
					<svg width={40} height={44} style={{position: 'absolute', left: -78, top: 0}}>
						<polygon points="34,22 6,6 6,38" fill={colors.paper} />
					</svg>
				</div>
			) : null}
			<div style={{position: 'absolute', right: W - G.x + 70, top: (gy(LIMIT_ICE) + gy(PAPER)) / 2 - 64, opacity: paperO, textAlign: 'right'}}>
				<Parts f={f} parts={[{text: 'PAPERWORK', at: F.paperworks, tone: colors.paper}, {text: ' 9,044 LB', at: F.figure, tone: colors.paper}]} border={colors.paper} />
			</div>
			<div style={{position: 'absolute', right: W - G.x + 70, top: (gy(LIMIT_ICE) + gy(PAPER)) / 2 - 8, opacity: lead(f, F.two31 - 8, 10)}}>
				<span style={{display: 'inline-block', background: 'rgba(10,13,18,0.88)', border: `1px solid ${colors.amber}`, padding: '2px 12px 0'}}>
					<Num f={f} keys={[{frame: F.two31 - 6, value: 0}, {frame: F.thirtySeven + 8, value: 237}]} fmt={(v) => `${Math.round(v)} LB`} size={48} tone={colors.amber} step />
					<span style={T(30, {color: colors.amber, opacity: lead(f, F.over31, 8)})}> OVER</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: 72, top: 140}}>
				<Parts f={f} parts={[{text: '06 FEB 2025 · ', at: F.afternoon, tone: colors.ink}, {text: 'ICING ', at: F.icing30, tone: colors.amber}, {text: 'FORECAST', at: F.forecast30, tone: colors.amber}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── F/G/H · 2:40 the airspeed tape over the flight: the stall band, the six knots, the warning band ─────────────
const TAPE = {x: 700, w: 170, top: 110, bottom: 960, k0: 62, k1: 112};
const ty = (k: number): number => TAPE.bottom - ((k - TAPE.k0) / (TAPE.k1 - TAPE.k0)) * (TAPE.bottom - TAPE.top);
const LAA = 97.5;
const LAA_TOL = 2.2;

const FlightBackdrop: React.FC<{cam: Cam; pitch: number; dim?: number}> = ({cam, pitch, dim = 0.55}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{filter: `brightness(${dim}) saturate(0.85)`}}>
			<Caravan3D width={W} height={H} cam={cam} air={{frame: f, pitch, speed: 50}} />
		</AbsoluteFill>
	);
};

type TapeProps = {f: number; stallPulse?: number; draw: number; stall: number; stallO: number; laaO: number; laaPulse: number; sixO: number; sixTone: string; ninetyNine: number; lock: number};
const Tape: React.FC<TapeProps> = ({f, stallPulse = 0, draw, stall, stallO, laaO, laaPulse, sixO, sixTone, ninetyNine, lock}) => {
	const ticks: number[] = [];
	for (let k = 65; k <= 110; k += 5) ticks.push(k);
	const xr = TAPE.x + TAPE.w;
	return (
		<svg className="a2tape" width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
			<style>{'.a2tape text{paint-order:stroke;stroke:#0a0d12;stroke-width:6px;stroke-linejoin:round}'}</style>
			<defs>
				<clipPath id="a2tapeclip">
					<rect x={TAPE.x} y={TAPE.top} width={TAPE.w} height={(TAPE.bottom - TAPE.top) * draw} />
				</clipPath>
			</defs>
			<rect x={TAPE.x} y={TAPE.top} width={TAPE.w} height={(TAPE.bottom - TAPE.top) * draw} fill="rgba(10,13,18,0.82)" stroke={colors.border} style={{filter: `drop-shadow(0 0 ${(16 * pulses(f, [F.price2, F.paid, F.airplanes33, F.watches, F.airspeed35])).toFixed(1)}px ${colors.cyan})`}} />
			<g clipPath="url(#a2tapeclip)">
				{/* the stall band, red, from the bottom of the tape to the stall speed */}
				{stallO > 0 ? <rect x={TAPE.x + TAPE.w - 34} y={ty(stall)} width={34} height={TAPE.bottom - ty(stall)} fill={colors.red} opacity={0.85 * stallO} style={{filter: `drop-shadow(0 0 ${(18 * stallPulse).toFixed(1)}px ${colors.red})`}} /> : null}
				{/* the low airspeed awareness band, amber, 97.5 ± 2.2 */}
				{laaO > 0 ? <rect x={TAPE.x + TAPE.w - 34} y={ty(LAA + LAA_TOL)} width={34} height={ty(LAA - LAA_TOL) - ty(LAA + LAA_TOL)} fill={colors.amber} opacity={(0.8 + 0.2 * laaPulse) * laaO} /> : null}
				{ticks.map((k) => (
					<g key={k}>
						<line x1={TAPE.x + TAPE.w - 34} x2={TAPE.x + TAPE.w - 34 - (k % 10 === 0 ? 34 : 18)} y1={ty(k)} y2={ty(k)} stroke={colors.ink} strokeWidth={2} />
						{k % 10 === 0 ? <text x={TAPE.x + 22} y={ty(k) + 12} fill={colors.ink} fontFamily={mono} fontSize={36} fontWeight={700}>{k}</text> : null}
					</g>
				))}
			</g>
			<text x={TAPE.x} y={TAPE.top - 22} fill={colors.ink} fontFamily={mono} fontSize={26} opacity={Math.min(draw, lead(f, F.price, 8))}>KIAS</text>
			{/* the six knots: the band's rise, bracketed */}
			{sixO > 0 ? (
				<g opacity={sixO}>
					<path d={`M${xr + 10},${ty(78)} L${xr + 30},${ty(78)} L${xr + 30},${ty(Math.max(78, stall))} L${xr + 10},${ty(Math.max(78, stall))}`} fill="none" stroke={sixTone} strokeWidth={5} />
				</g>
			) : null}
			{/* the LAA band locked in place ("fixed"): two short brackets */}
			{lock > 0 ? (
				<g opacity={lock} stroke={colors.amber} strokeWidth={4} fill="none">
					<path d={`M${TAPE.x - 14},${ty(LAA + LAA_TOL) - 4} L${TAPE.x - 4},${ty(LAA + LAA_TOL) - 4} M${TAPE.x - 14},${ty(LAA - LAA_TOL) + 4} L${TAPE.x - 4},${ty(LAA - LAA_TOL) + 4} M${TAPE.x - 14},${ty(LAA + LAA_TOL) - 4} L${TAPE.x - 14},${ty(LAA - LAA_TOL) + 4}`} />
				</g>
			) : null}
			{ninetyNine > 0 ? (
				<g opacity={ninetyNine}>
					<line x1={TAPE.x - 30} x2={xr + 30} y1={ty(99)} y2={ty(99)} stroke={colors.ink} strokeWidth={3 + 2 * flash(f, F.ninetyNine, 0)} />
				</g>
			) : null}
		</svg>
	);
};

/** The panel glyphs (ours): the horn's intermittent tone, the annunciator flashing amber and white, the autopilot off. */
const LaaPanel: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => {
	const hornO = lead(f, F.sounds - 8, 10);
	const beep = f >= F.horn - 4 ? (Math.floor((f - F.horn + 4) / 12) % 2 === 0 ? 1 : 0.25) : 0;
	const lightO = lead(f, F.light - 8, 10);
	const blink = f >= F.light - 4 ? Math.floor((f - F.light + 4) / 15) % 2 : 0;
	const apO = lead(f, F.disconnects - 10, 10);
	const off = prog(f, F.autopilot - 4, F.autopilot + 6);
	return (
		<div style={{position: 'absolute', left: x, top: y, display: 'flex', flexDirection: 'column', gap: 22}}>
			<div style={{opacity: hornO, display: 'flex', alignItems: 'center', gap: 16}}>
				<svg width={150} height={54}>
					{[0, 1, 2, 3, 4].map((i) => (
						<rect key={i} x={i * 30} y={8} width={20} height={38} fill={colors.amber} opacity={i % 2 === 0 ? beep : 0.15} />
					))}
				</svg>
				<span style={T(30, {color: colors.amber})}>HORN · INTERMITTENT</span>
			</div>
			<div style={{opacity: lightO, display: 'flex', alignItems: 'center', gap: 16}}>
				<div style={{width: 150, height: 54, border: `2px solid ${colors.amber}`, background: blink ? colors.amber : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', ...T(22, {color: colors.void, fontWeight: 700})}}>LOW AIRSPEED</div>
				<span style={T(30, {color: colors.amber, opacity: lead(f, F.panel, 8)})}>PANEL LIGHT · AMBER / WHITE</span>
			</div>
			<div style={{opacity: apO, display: 'flex', alignItems: 'center', gap: 16}}>
				<div style={{width: 150, height: 54, border: `2px solid ${off > 0.5 ? colors.red : colors.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', ...T(30, {color: off > 0.5 ? colors.red : colors.cyan, fontWeight: 700}), background: 'rgba(10,13,18,0.88)'}}>
					AP
					<svg width={150} height={54} style={{position: 'absolute', left: -2, top: -2}}>
						<line x1={10} y1={46} x2={10 + 130 * off} y2={46 - 38 * off} stroke={colors.red} strokeWidth={4} />
					</svg>
				</div>
				<span style={T(30, {color: off > 0.5 ? colors.red : colors.ink})}>AUTOPILOT {off > 0.5 ? 'OFF' : 'ON'}</span>
			</div>
		</div>
	);
};

const tapeCam = (f: number, from: number, a: Cam, b: Cam, n: number): Cam => camOn(f, [{frame: from, cam: a}, {frame: from + n, cam: b}]);
const LBL = TAPE.x + TAPE.w + 60; // label column, right of the tape

const ShotTape: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.tape, CUT.laa);
	const draw = prog(f, F.weight32 - 8, F.airspeed32 + 10);
	const stall = interpolate(f, [F.stall33 - 6, F.seventyEight + 10, F.raised34 - 4, F.six34 + 12], [62, 78, 78, 84], clamp);
	const stallO = lead(f, F.stall33 - 8, 10);
	const sixO = lead(f, F.raised34 - 4, 10);
	const cam = tapeCam(f, CUT.tape, {pos: [-9, 2.8, 15], look: [1.2, 1.8, 0], fov: 34}, {pos: [-7.4, 2.4, 13], look: [1.2, 1.8, 0], fov: 34}, CUT.laa - CUT.tape);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<FlightBackdrop cam={cam} pitch={2} />
			<Tape f={f} stallPulse={pulses(f, [F.extra])} draw={draw} stall={stall} stallO={stallO} laaO={0} laaPulse={0} sixO={sixO} sixTone={colors.amber} ninetyNine={0} lock={0} />
			<div style={{position: 'absolute', left: LBL, top: ty(78) - 26}}>
				<Parts f={f} parts={[{text: 'POH · ', at: F.handbook33, tone: colors.ink}, {text: 'STALL ', at: F.stall33, tone: colors.red}, {text: '78 KTS', at: F.seventyEight, tone: colors.red}, {text: ' · LEVEL FLIGHT', at: F.level, tone: colors.ink}, {text: ' · MAX WEIGHT', at: F.maximum33, tone: colors.ink}]} border={colors.red} o={1 - lead(f, F.raised34 - 4, 10)} />
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(84) - 34, opacity: sixO}}>
				<span style={{display: 'inline-block', background: 'rgba(10,13,18,0.88)', border: `1px solid ${colors.amber}`, padding: '2px 12px 0'}}>
					<Num f={f} keys={[{frame: F.raised34 - 4, value: 0}, {frame: F.six34 + 10, value: 6}]} fmt={(v) => `+${Math.round(v)}`} size={56} tone={colors.amber} step />
					<span style={T(30, {color: colors.amber, opacity: lead(f, F.knots34, 8)})}> KTS · NTSB</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(73), opacity: lead(f, F.performance - 8, 10)}}>
				<Parts f={f} parts={[{text: 'NTSB PERFORMANCE', at: F.performance, tone: colors.ink}, {text: ' STUDY', at: F.study, tone: colors.ink}, ]} border={colors.border} />
				<div style={{height: 10}} />
				<Parts f={f} parts={[{text: '991', at: F.almost, tone: colors.amber}, {text: ' LB', at: F.thousand34, tone: colors.amber}, {text: ' OVER THE ICING LIMIT', at: F.icing34, tone: colors.amber}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 52}} />
		</AbsoluteFill>
	);
};

const ShotLaa: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.laa, CUT.margin);
	const laaO = lead(f, F.low - 8, 12);
	const laaPulse = pulses(f, [F.awareness, F.ninetySeven, F.horn, F.light]);
	const cam = tapeCam(f, CUT.laa, {pos: [9.5, 1.2, 13.5], look: [-0.6, 2.2, 0], fov: 33}, {pos: [8.2, 1.6, 12], look: [-0.6, 2.2, 0], fov: 33}, CUT.margin - CUT.laa);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o}}>
			<FlightBackdrop cam={cam} pitch={3} dim={0.5} />
			<Tape f={f} stallPulse={pulses(f, [F.stall36])} draw={1} stall={84} stallO={1} laaO={laaO} laaPulse={laaPulse} sixO={0} sixTone={colors.amber} ninetyNine={0} lock={0} />
			<div style={{position: 'absolute', left: LBL, top: ty(LAA) - 26, opacity: lead(f, F.low - 8, 10)}}>
				<Parts f={f} parts={[{text: 'LOW AIRSPEED AWARENESS', at: F.low, tone: colors.amber}, {text: ' · 97', at: F.ninetySeven, tone: colors.amber}, {text: '.5', at: F.half, tone: colors.amber}, {text: ' ±', at: F.give, tone: colors.amber}, {text: '2.2 KTS', at: F.two37, tone: colors.amber}]} />
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(LAA) + 40, opacity: lead(f, F.certified - 8, 10)}}>
				<Parts f={f} parts={[{text: 'NTSB AIR-26-05', at: F.certified, tone: colors.ink}, {text: ' · 1.3', at: F.awareness, tone: colors.ink}]} border={colors.border} />
			</div>
			<LaaPanel f={f} x={LBL} y={ty(LAA) + 120} />
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 52}} />
		</AbsoluteFill>
	);
};

const ShotMargin: React.FC = () => {
	const f = useCurrentFrame();
	const o = shotO(f, CUT.margin, CUT.end);
	// "moves with the weight": the band's top travels 84 → 78 → 84 (the weight off, then on), landing on "weight"
	const stall = interpolate(f, [F.moves - 6, F.moves + 18, F.weight39 + 14], [84, 78, 84], clamp);
	const sixO = lead(f, F.six40 - 8, 10);
	const gone = prog(f, F.gone - 4, F.gone + 10);
	const sixTone = gone > 0.5 ? colors.red : colors.amber;
	const lock = lead(f, F.fixed - 8, 8) * bump(f, 60, F.fixed, 0.3);
	const nn = lead(f, F.airplane40 - 8, 10);
	const laaPulse = pulses(f, [F.fixed, F.warning40]);
	const out = 1 - prog(f, F.now - 4, F.paper + 40) * 0.6;
	const cam = tapeCam(f, CUT.margin, {pos: [-6.5, 1.6, 12], look: [0.8, 2.1, 0], fov: 33}, {pos: [-5.6, 1.9, 10.6], look: [0.8, 2.1, 0], fov: 33}, CUT.end - CUT.margin);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: o * out}}>
			<FlightBackdrop cam={cam} pitch={4} dim={0.5} />
			<Tape f={f} stallPulse={pulses(f, [F.stall39])} draw={1} stall={stall} stallO={1} laaO={1} laaPulse={laaPulse} sixO={sixO} sixTone={sixTone} ninetyNine={nn} lock={lock} />
			<div style={{position: 'absolute', left: LBL, top: ty(81) - 34, opacity: sixO}}>
				<span style={{display: 'inline-block', background: 'rgba(10,13,18,0.88)', border: `1px solid ${sixTone}`, padding: '2px 12px 0', boxShadow: `0 0 ${(18 * pulses(f, [F.margin, F.gone])).toFixed(1)}px ${sixTone}`}}>
					<span style={T(56, {color: sixTone, fontWeight: 700})}>6</span>
					<span style={T(30, {color: sixTone})}> KTS OF MARGIN{gone > 0.5 ? ' · TO WEIGHT' : ''}</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(LAA) - 26, opacity: lead(f, F.fixed - 8, 10)}}>
				<Parts f={f} parts={[{text: 'FIXED · 97.5 ±2.2 KTS', at: F.fixed, tone: colors.amber}]} />
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(99) - 70, opacity: nn}}>
				<Parts f={f} parts={[{text: 'AUTOPILOT OFF', at: F.hands, tone: colors.ink}, {text: ' → PILOT', at: F.pilot40, tone: colors.ink}, {text: ' · 99 KTS', at: F.ninetyNine, tone: colors.ink}, {text: ' · FLIGHT 445 · NTSB', at: F.ninetyNine + 14, tone: colors.ink}]} border={colors.border} />
			</div>
			<div style={{position: 'absolute', left: LBL, top: ty(66) - 20, opacity: lead(f, F.moves - 8, 10) * (1 - lead(f, F.six40 - 10, 10))}}>
				<Parts f={f} parts={[{text: '78 + ABOUT 6 KTS', at: F.moves, tone: colors.red}, {text: ' · NTSB', at: F.weight39, tone: colors.ink}]} border={colors.red} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 52}} />
		</AbsoluteFill>
	);
};

export const act2: SceneDef[] = [
	{id: 'a2-photo', from: CUT.start, to: CUT.wing + 12, C: ShotPhoto, cues: [{frame: F.start - 4, sfx: 'paper_slide', gainDb: -16}, {frame: F.engine, sfx: 'relay_click', gainDb: -16}, {frame: F.seats, sfx: 'quartz_tick', gainDb: -16}]},
	{id: 'a2-wing', from: CUT.wing - 2, to: CUT.sldSmall + 10, C: ShotWing, cues: [{frame: F.titanium, sfx: 'relay_click', gainDb: -14}, {frame: F.fluid, sfx: 'pressure_drop', gainDb: -22}, {frame: F.worked, sfx: 'stamp', gainDb: -14}]},
	{id: 'a2-sld-small', from: CUT.sldSmall - 2, to: CUT.sldLarge + 10, C: ShotSldSmall, cues: [{frame: F.not24, sfx: 'stamp', gainDb: -14}]},
	{id: 'a2-sld-large', from: CUT.sldLarge - 2, to: CUT.ice + 10, C: ShotSldLarge, cues: [{frame: F.droplets, sfx: 'relay_click', gainDb: -16}, {frame: F.certification, sfx: 'quartz_tick', gainDb: -16}]},
	{id: 'a2-ice', from: CUT.ice - 2, to: CUT.ramp + 10, C: ShotIce, cues: [{frame: F.met, sfx: 'whoosh', gainDb: -22}, {frame: F.worse, sfx: 'stamp', gainDb: -14}]},
	{
		id: 'a2-ramp',
		from: CUT.ramp - 2,
		to: CUT.tape + 10,
		C: ShotRamp,
		cues: [
			{frame: F.two26, sfx: 'relay_click', gainDb: -14},
			{frame: F.sixtyTwo, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.seven28, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.flew, sfx: 'pen_scratch', gainDb: -18},
			{frame: F.forecast30, sfx: 'stamp', gainDb: -14},
			{frame: F.paperworks, sfx: 'paper_slide', gainDb: -14},
			{frame: F.thirtySeven, sfx: 'stamp', gainDb: -10},
		],
	},
	{id: 'a2-tape', from: CUT.tape - 2, to: CUT.laa + 10, C: ShotTape, cues: [{frame: F.weight32 - 4, sfx: 'pen_scratch', gainDb: -16}, {frame: F.seventyEight, sfx: 'quartz_tick', gainDb: -12}, {frame: F.six34, sfx: 'stamp', gainDb: -10}]},
	{id: 'a2-laa', from: CUT.laa - 2, to: CUT.margin + 10, C: ShotLaa, cues: [{frame: F.low, sfx: 'relay_click', gainDb: -14}, {frame: F.horn, sfx: 'cockpit_chime', gainDb: -16}, {frame: F.autopilot, sfx: 'relay_click', gainDb: -12}]},
	{id: 'a2-margin', from: CUT.margin - 2, to: CUT.end, C: ShotMargin, cues: [{frame: F.fixed, sfx: 'relay_click', gainDb: -14}, {frame: F.margin, sfx: 'stamp', gainDb: -10}, {frame: F.ninetyNine, sfx: 'quartz_tick', gainDb: -12}]},
];

/** Act II, 19–41, on the film clock (dev and review): render with --frames=ACT2_FROM-(ACT2_TO-1). */
export const ACT2_FROM = CUT.start;
export const ACT2_TO = CUT.end;
export const Act2: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{act2
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
