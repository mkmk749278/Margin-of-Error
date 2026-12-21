import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {Exhibit} from '../../../../lib/remotion/Exhibit';
import {bump, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, Caravan3D} from '../caravan3d';
import {clamp, comma, Honesty, media, mono, Num, prog, sans, T, vis} from '../kit';
import {hold, s2f, sf, wef, wf} from '../timing';
import {SceneDef} from './types';

// THE COLD OPEN, 0:00–0:52 (script/opening.md, shot by shot; treatment beats 0:00–0:50). An audit in pairs: the
// airplane's number against the paper's, twice, then the consequence on the Coast Guard's photograph, then the open
// loop (seven flights; a rule asked for four times), then the method. Every number is the record's (claims C01–C08,
// C14, C35, C44, C50, C76, C77, C94); the 3D airplane is ours and always carries RECONSTRUCTION.

const W = 1920;
const H = 1080;

// ── Cue frames (measured words, vo/timing.json) ─────────────────────────────────────────────────────────────────
const F = {
	four0: wf(0, 'four'),
	tookOff: wf(0, 'took'),
	unalakleet: wf(0, 'unalakleet'),
	alaska: wf(0, 'alaska'),
	about: wf(0, 'about'),
	seven: wf(0, 'seven'),
	pounds: wf(0, 'pounds'),
	over: wf(0, 'over'),
	maximum: wf(0, 'maximum'),
	ntsb1: wf(1, 'n'),
	estimate: wf(1, 'estimate'),
	paperwork: wf(2, 'paperwork'),
	nine2: wf(2, 'nine'),
	fortyFour: wf(2, 'fortyfour'),
	under: wf(2, 'under'),
	limit: wf(2, 'limit'),
	avionics: wf(3, 'avionics'),
	fuelOne: wf(3, 'one'),
	sixtyFour: wf(3, 'sixtyfour'),
	fuelEnd: wef(3, 'fuel'),
	report: wf(4, 'report'),
	oneThousand: wf(4, 'one'),
	thousandEnd: wef(4, 'thousand'),
	said: wf(4, 'said'),
	thousandW: wf(4, 'thousand'),
	seaIce: wf(5, 'sea'),
	nome: wf(5, 'nome'),
	pilot6: wf(6, 'pilot'),
	nine6: wf(6, 'nine'),
	died: wf(6, 'died'),
	sevenFlights: wf(7, 'seven'),
	overweight: wf(7, 'overweight'),
	n7: wf(7, 'n'),
	found7: wf(7, 'found'),
	airplanes: wf(7, "airplane's"),
	tenDays: wf(7, 'ten'),
	rule: wf(8, 'rule'),
	manifests: wf(8, 'manifests'),
	record8: wf(8, 'record'),
	one8: wf(8, 'one'),
	audit: wf(8, 'audit'),
	asked8: wf(8, 'asked'),
	four: wf(8, 'four'),
	nineteen: wf(8, 'nineteen'),
	read: wf(9, 'read'),
	finalReport: wf(9, 'final'),
	faa: wf(9, 'f'),
	replies: wf(9, 'replies'),
	paper: wf(10, 'paper'),
	beside: wf(10, 'beside'),
	airplane: wf(10, 'airplane'),
};
const HOLD_TOLL = hold(6);

// shot boundaries (absolute frames); a cut lands between words
const CUT = {
	hero: F.alaska + 40, // after "Alaska," while the voice breathes before "about"
	paper: sf(2) - 18,
	cockpit: sf(3) - 12,
	fuelField: sf(4) - 14,
	photo: sf(5) - 2,
	ledger: sf(7) - 20,
	method: sf(9) - 16,
	beside: sf(10) - 12,
	end: sf(11) - 8,
};

// ── Shared pieces ───────────────────────────────────────────────────────────────────────────────────────────────

const Source: React.FC<{text: string; o?: number; style?: React.CSSProperties}> = ({text, o = 1, style}) => (
	<div style={{position: 'absolute', left: 72, top: 64, opacity: o, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'}), ...style}}>{text}</div>
);

// ── A · 0:00 the NTSB's ground track (Fig. 1), the third leg redrawn in cyan to the last ADS-B point ─────────────────
// Fig. 1 is 1002×694; PAUN (Unalakleet) at (966, 411) and the accident site at (259, 198), measured on the figure's own yellow track and red marker.
const FIG1 = {w: 1002, h: 694, paun: [966, 411] as const, site: [259, 198] as const};

const ShotTrack: React.FC = () => {
	const f = useCurrentFrame();
	const k = 1.62 + 0.28 * prog(f, 0, CUT.hero); // one-way push toward the site
	const fx = interpolate(prog(f, 0, CUT.hero), [0, 1], [FIG1.w * 0.5, FIG1.site[0] + 120]);
	const fy = interpolate(prog(f, 0, CUT.hero), [0, 1], [FIG1.h * 0.5, FIG1.site[1] + 60]);
	const draw = prog(f, F.tookOff - 6, F.alaska + 10);
	const [x0, y0] = FIG1.paun;
	const [x1, y1] = FIG1.site;
	const xe = x0 + (x1 - x0) * draw;
	const ye = y0 + (y1 - y0) * draw;
	const tagO = vis(f, F.alaska - 6, CUT.hero + 30);
	const out = 1 - interpolate(f, [CUT.hero - 6, CUT.hero], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: out}}>
			<AbsoluteFill style={{perspective: 1000, perspectiveOrigin: '50% 40%'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: FIG1.w, height: FIG1.h, transformOrigin: '0 0', transform: `translate(${W / 2 - fx * k}px, ${H / 2 - fy * k}px) scale(${k}) rotateX(3deg)`}}>
					<Img src={media('fig01_track.png')} style={{width: FIG1.w, height: FIG1.h, display: 'block'}} />
					<svg width={FIG1.w} height={FIG1.h} style={{position: 'absolute', left: 0, top: 0}}>
						<line x1={x0} y1={y0} x2={xe} y2={ye} stroke={colors.cyan} strokeWidth={4.5 / k * 1.6} strokeLinecap="round" />
						<circle cx={xe} cy={ye} r={5} fill={colors.cyan} opacity={draw > 0 && draw < 1 ? 1 : 0} />
						<circle cx={x1} cy={y1} r={10 + 6 * flash(f, F.alaska, 0)} fill="none" stroke={colors.red} strokeWidth={3} opacity={draw >= 1 ? 1 : 0} />
					</svg>
				</div>
			</AbsoluteFill>
			<Source text="NTSB AIR-26-05 · FIG. 1 · GROUND TRACK" />
			<div style={{position: 'absolute', right: 96, top: 64, opacity: lead(f, F.four0 - 4, 10), ...T(34, {color: colors.ink, fontWeight: 700, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.cyan}`, padding: '8px 16px 6px'})}}>
				FLIGHT 445 <span style={{color: colors.cyan, fontWeight: 400}}>· N321BA</span>
			</div>
			<div style={{position: 'absolute', left: 840, top: 330, opacity: tagO, ...T(30, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.red}`, padding: '8px 16px 6px'})}}>
				<span style={{color: colors.red}}>LAST ADS-B</span> 15:20:09 AKST · 1,325 FT <span style={{color: colors.sub}}>(404 m)</span>
			</div>
		</AbsoluteFill>
	);
};

// ── B · 0:04 hero 1, the Caravan on the ramp, and its weight against two limits ─────────────────────────────────
const LIMIT_ICE = 8807;
const LIMIT_MAX = 9062;
const EST = 9798;
const PAPER = 9044;
const G = {x: 1700, top: 420, bottom: 960, lo: 8600, hi: 10000};
const gy = (lb: number): number => G.bottom - ((lb - G.lo) / (G.hi - G.lo)) * (G.bottom - G.top);

const heroCam = (f: number, from: number, to: number): Cam =>
	camOn(f, [
		{frame: from, cam: {pos: [12.5, 1.25, 9.8], look: [-0.2, 1.95, 0], fov: 36}},
		{frame: to, cam: {pos: [9.6, 1.7, 8.1], look: [-0.4, 2.0, 0], fov: 35}},
	]);

/** The weight gauge: a vertical scale with the icing limit (amber) and the maximum (red), a fill and markers. */
const Gauge: React.FC<{f: number; value: number; paper?: number; paperO?: number}> = ({f, value, paper, paperO = 0}) => {
	const fill = gy(Math.max(G.lo, value));
	const over = value > LIMIT_MAX;
	const maxPulse = flash(f, F.maximum, 0);
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
			<rect x={G.x} y={G.top} width={44} height={G.bottom - G.top} fill="rgba(18,24,36,0.88)" stroke={colors.border} />
			<rect x={G.x + 6} y={fill} width={32} height={G.bottom - fill} fill={over ? colors.red : colors.amber} opacity={0.85} />
			{[8600, 9000, 9400, 9800].map((v) => (
				<g key={v}>
					<line x1={G.x + 44} x2={G.x + 56} y1={gy(v)} y2={gy(v)} stroke={colors.sub} strokeWidth={2} />
					<text x={G.x + 64} y={gy(v) + 9} fill={colors.sub} fontFamily={mono} fontSize={26}>{comma(v)}</text>
				</g>
			))}
			<line x1={G.x - 400} x2={G.x + 48} y1={gy(LIMIT_ICE)} y2={gy(LIMIT_ICE)} stroke={colors.amber} strokeWidth={3} strokeDasharray="10 7" />
			<rect x={G.x - 400} y={gy(LIMIT_ICE) + 8} width={382} height={44} fill="rgba(10,13,18,0.86)" />
			<text x={G.x - 30} y={gy(LIMIT_ICE) + 41} fill={colors.amber} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">ICING LIMIT 8,807 LB</text>
			<line x1={G.x - 400} x2={G.x + 48} y1={gy(LIMIT_MAX)} y2={gy(LIMIT_MAX)} stroke={colors.red} strokeWidth={3 + 3 * maxPulse} />
			<rect x={G.x - 400} y={gy(LIMIT_MAX) - 52} width={382} height={44} fill="rgba(10,13,18,0.86)" />
			<text x={G.x - 30} y={gy(LIMIT_MAX) - 19} fill={colors.red} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">MAXIMUM 9,062 LB</text>
			{paper !== undefined ? (
				<g opacity={paperO}>
					<polygon points={`${G.x - 6},${gy(paper)} ${G.x - 30},${gy(paper) - 13} ${G.x - 30},${gy(paper) + 13}`} fill={colors.paper} />
				</g>
			) : null}
		</svg>
	);
};

const ShotHero: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const value = interpolate(f, [F.seven - 8, F.pounds + 6], [PAPER, EST], {...clamp, easing: ease.camera});
	const shown = f < F.seven - 8 ? PAPER : value;
	const load = interpolate(f, [F.seven - 8, F.pounds + 6], [0.35, 1], clamp);
	const xray = interpolate(f, [F.about - 10, F.seven + 10, F.estimate + 30, F.estimate + 70], [0, 0.62, 0.62, 0.15], clamp);
	const lockO = lead(f, F.over, 12);
	const estO = lead(f, F.estimate, 14);
	const inO = interpolate(f, [CUT.hero, CUT.hero + 8], [0, 1], clamp);
	const out = 1 - interpolate(f, [CUT.paper - 8, CUT.paper], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out)}}>
			<AbsoluteFill style={{transform: 'translateX(-600px)'}}>
				<Caravan3D width={W + 600} height={H} cam={heroCam(f, CUT.hero, CUT.paper)} xray={xray} load={load} snowFrame={f} />
			</AbsoluteFill>
			<Gauge f={f} value={shown} />
			<div style={{position: 'absolute', right: 96, top: 60, textAlign: 'right'}}>
				<div style={T(26, {color: colors.sub})}>TAKEOFF WEIGHT</div>
				<Num f={f} keys={[{frame: F.seven - 8, value: PAPER}, {frame: F.pounds + 6, value: EST}]} fmt={(v) => `${comma(v)} LB`} size={92} tone={shown > LIMIT_MAX ? colors.red : colors.ink} />
			</div>
			<div style={{position: 'absolute', right: 96, top: 210, opacity: lockO, transform: `scale(${bump(f, fps, F.over + 2, 0.08)})`, transformOrigin: '100% 50%'}}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 64, color: colors.red, border: `3px solid ${colors.red}`, padding: '6px 18px 2px', background: 'rgba(10,13,18,0.88)', letterSpacing: 2}}>736 LB OVER</span>
			</div>
			<div style={{position: 'absolute', right: 96, top: 318, opacity: estO, ...T(30, {color: colors.ink})}}>
				NTSB ESTIMATE <span style={{color: colors.sub}}>· AIR-26-05</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 72}} />
		</AbsoluteFill>
	);
};

// ── C · 0:11 the paper: the pilot flight report for flight 445 (docket Ops. Att. 14, p. 3) ──────────────────────
const PFR = {w: 1953, h: 2528};
const BOX = {
	tow: {x: 1340, y: 488, w: 138, h: 40},
	mgtow: {x: 1560, y: 352, w: 108, h: 40},
	fuel: {x: 1205, y: 398, w: 130, h: 40},
};
const PFR_SOURCE = 'NTSB DOCKET ANC25MA018 · OPS. ATT. 14';

const ShotPaper: React.FC = () => {
	const f = useCurrentFrame();
	const out = 1 - interpolate(f, [CUT.cockpit - 8, CUT.cockpit], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: out}}>
			<Exhibit
				page={PFR}
				start={CUT.paper}
				push={{from: F.paperwork, to: F.fortyFour - 6, focus: {x: 1090, y: 300, w: 830, h: 260}}}
				highlights={[
					{...BOX.tow, start: F.nine2 - 6, draw: F.fortyFour + 24 - F.nine2},
					{...BOX.mgtow, start: F.limit - 15, draw: 22},
				]}
				label="PILOT FLIGHT REPORT · 445"
				source={PFR_SOURCE}
				move="zoom"
			>
				<Img src={media('pfr_445.png')} style={{width: PFR.w, height: PFR.h, display: 'block'}} />
			</Exhibit>
			<div style={{position: 'absolute', right: 96, bottom: 96, opacity: lead(f, F.under, 12), ...T(30, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.amber}`, padding: '8px 16px 6px'})}}>
				T.O.W. 9,044 <span style={{color: colors.sub}}>·</span> <span style={{color: colors.amber}}>MGTOW 9,062</span>
			</div>
		</AbsoluteFill>
	);
};

// ── D · 0:16 the cockpit: what the avionics recorded ────────────────────────────────────────────────────────────
const ShotCockpit: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.cockpit, cam: {pos: [5.2, 7.4, 9.2], look: [0.6, 2.6, 2.4], fov: 38}},
		{frame: CUT.fuelField, cam: {pos: [3.9, 6.2, 7.2], look: [0.5, 2.7, 2.6], fov: 36}},
	]);
	const inO = interpolate(f, [CUT.cockpit, CUT.cockpit + 8], [0, 1], clamp);
	const out = 1 - interpolate(f, [CUT.fuelField - 8, CUT.fuelField], [0, 1], clamp);
	const fuel = f < F.fuelOne - 10 ? 0 : interpolate(f, [F.fuelOne - 10, F.sixtyFour + 4], [0, 1464], {...clamp, easing: ease.camera});
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out)}}>
			<Caravan3D width={W} height={H} cam={cam} snowFrame={f} xray={0.55} fuel={fuel / 1464} />
			<div style={{position: 'absolute', left: 96, top: 120, width: 560, background: 'rgba(8,12,18,0.92)', border: `2px solid ${colors.cyan}`, padding: '22px 30px 18px', opacity: lead(f, F.avionics, 14)}}>
				<div style={T(28, {color: colors.cyan, letterSpacing: 3})}>FUEL · AVIONICS RECORD</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 104, color: colors.ink, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 ${(20 * flash(f, F.sixtyFour + 4, 0)).toFixed(1)}px ${colors.cyan}`}}>
					{comma(fuel)} <span style={{fontSize: 52, color: colors.sub}}>LB</span>
				</div>
				<div style={T(26, {color: colors.ink, marginTop: 4})}>G1000 · NTSB AIR-26-05</div>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 72}} />
		</AbsoluteFill>
	);
};

// ── E · 0:22 the same paper's fuel field ────────────────────────────────────────────────────────────────────────
const ShotFuelField: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const out = 1 - interpolate(f, [CUT.photo - 8, CUT.photo], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: out}}>
			<Exhibit
				page={PFR}
				start={CUT.fuelField - 6}
				push={{from: CUT.fuelField, to: F.oneThousand - 4, focus: {x: 1120, y: 330, w: 560, h: 170}}}
				highlights={[{...BOX.fuel, start: F.oneThousand - 15, draw: 22}]}
				label="PILOT FLIGHT REPORT · 445"
				source={PFR_SOURCE}
			>
				<Img src={media('pfr_445.png')} style={{width: PFR.w, height: PFR.h, display: 'block'}} />
			</Exhibit>
			<div style={{position: 'absolute', right: 60, bottom: 40, opacity: lead(f, F.said, 10), transform: `scale(${bump(f, fps, F.thousandW + 2, 0.06)})`, transformOrigin: '100% 50%'}}>
				<div style={{background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.amber}`, padding: '12px 22px 8px', textAlign: 'right'}}>
					<div style={T(28, {color: colors.cyan})}>AVIONICS 1,464 LB</div>
					<div style={{fontFamily: mono, fontWeight: 700, fontSize: 60, color: colors.amber, opacity: lead(f, F.thousandW, 8)}}>464 LB NOT ON PAPER</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ── F · 0:24 the Coast Guard's photograph of the site; held through the toll ────────────────────────────────────
const PHOTO = {w: 1200, h: 1600, wreck: [0.47, 0.52] as const}; // the push stops above the photo's lower third (fairness v2 S05)
const ShotPhoto: React.FC = () => {
	const f = useCurrentFrame();
	const end = HOLD_TOLL.from + HOLD_TOLL.frames;
	const u = prog(f, CUT.photo, end);
	const k = (W / PHOTO.w) * (1.0 + 0.16 * u);
	const cx = PHOTO.w * interpolate(u, [0, 1], [0.5, PHOTO.wreck[0]]);
	const cy = PHOTO.h * interpolate(u, [0, 1], [0.5, PHOTO.wreck[1]]);
	const inO = interpolate(f, [CUT.photo, CUT.photo + 6], [0, 1], clamp);
	const out = 1 - interpolate(f, [CUT.ledger - 10, CUT.ledger], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out), overflow: 'hidden'}}>
			<Img src={media('uscg_wreck.jpg')} style={{position: 'absolute', left: 0, top: 0, width: PHOTO.w, height: PHOTO.h, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * k}px, ${H / 2 - cy * k}px) scale(${k})`}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 22%, rgba(10,13,18,0) 80%, rgba(10,13,18,0.5) 100%)'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(10,13,18,0) 45%, rgba(10,13,18,0.6) 100%)', opacity: prog(f, F.died, F.died + 60)}} />
			<Source text="U.S. COAST GUARD PHOTO · RELEASED 07 FEB 2025" />
			<div style={{position: 'absolute', right: 96, bottom: 64, display: 'flex', gap: 14, ...T(30, {color: colors.ink, fontWeight: 700})}}>
				<span style={{opacity: vis(f, F.pilot6 - 6, end + 60), background: 'rgba(10,13,18,0.8)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'}}>PILOT 1</span>
				<span style={{opacity: vis(f, F.nine6 - 6, end + 60), background: 'rgba(10,13,18,0.8)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'}}>PASSENGERS 9</span>
			</div>
			<div style={{position: 'absolute', left: 72, bottom: 64, opacity: vis(f, F.nome - 10, end + 60), ...T(30, {color: colors.ink, background: 'rgba(10,13,18,0.8)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>
				NORTON SOUND · ABOUT 32 MI EAST OF NOME
			</div>
		</AbsoluteFill>
	);
};

// ── G · 0:31 the open loop: Table 3's seven overweight legs, then a rule asked for four times ───────────────────
const ROWS: {date: string; flt: string; g1000: number; paper: number; over: number}[] = [
	{date: '31 JAN', flt: '810', g1000: 2040, paper: 1850, over: 424},
	{date: '02 FEB', flt: '846', g1000: 1990, paper: 1900, over: 248},
	{date: '03 FEB', flt: '4440', g1000: 1589, paper: 850, over: 1160},
	{date: '03 FEB', flt: '8440', g1000: 1273, paper: 975, over: 448},
	{date: '05 FEB', flt: '3820', g1000: 1487, paper: 1200, over: 349},
	{date: '06 FEB', flt: '830', g1000: 1842, paper: 1200, over: 781},
	{date: '06 FEB', flt: '445', g1000: 1464, paper: 1000, over: 736},
];
const RECS: {id: string; when: string}[] = [
	{id: 'A-89-135', when: 'DEC 1989'},
	{id: 'A-99-61', when: '1999'},
	{id: 'A-15-29', when: '2015'},
	{id: 'A-24-18', when: 'JUL 2024'},
];
const COLS = [150, 330, 560, 840, 1110];

const ShotLedger: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const inO = interpolate(f, [CUT.ledger, CUT.ledger + 10], [0, 1], clamp);
	const out = 1 - interpolate(f, [CUT.method + 6, CUT.method + 14], [0, 1], clamp);
	const lift = prog(f, F.rule - 20, F.rule + 30); // the ledger rises to make room for the rule
	const tableY = 150 - 56 * lift;
	const tableS = 1;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out), overflow: 'hidden'}}>
			{/* the Coast Guard photo stays under the ledger, dimmed and drifting: a real thing in frame, never a bare card */}
			<Img src={media('uscg_wreck.jpg')} style={{position: 'absolute', left: 0, top: -620 - 40 * prog(f, CUT.ledger, CUT.method), width: W, height: (W / PHOTO.w) * PHOTO.h, opacity: 0.2, filter: 'blur(6px) saturate(0.6)'}} />
			<div style={{position: 'absolute', left: 260, top: tableY, width: 1400, transformOrigin: '50% 0', transform: `scale(${tableS})`, background: colors.card, border: `1px solid ${colors.border}`, padding: '26px 0 20px'}}>
				<div style={{position: 'relative', height: 50}}>
					{['DATE 2025', 'FLIGHT', 'FUEL · AVIONICS', 'FUEL · PAPER', 'LB OVER MAX'].map((h, i) => (
						<div key={h} style={{position: 'absolute', left: COLS[i] - 90, width: 260, ...T(26, {color: colors.sub, textAlign: i < 2 ? 'left' : 'right'})}}>{h}</div>
					))}
				</div>
				{ROWS.map((r, i) => {
					const at = F.sevenFlights - 12 + i * 6;
					const k = lead(f, at, 10);
					const last = i === ROWS.length - 1;
					const mark = last ? lead(f, F.airplanes, 12) : 0;
					const roll = (v: number): string => comma(interpolate(f, [at, at + 26], [0, v], {...clamp, easing: ease.camera}));
					return (
						<div key={i} style={{position: 'relative', height: 62, opacity: Math.max(k, 0.32 * inO), transform: `translateY(${(1 - k) * 6}px)`, background: last ? `rgba(239,68,68,${0.14 * mark})` : 'transparent', outline: last ? `2px solid rgba(239,68,68,${mark})` : 'none'}}>
							<div style={{position: 'absolute', left: COLS[0] - 90, top: 12, ...T(34, {color: colors.ink})}}>{r.date}</div>
							<div style={{position: 'absolute', left: COLS[1] - 90, top: 12, ...T(34, {color: last ? colors.red : colors.ink, fontWeight: 700})}}>{r.flt}</div>
							<div style={{position: 'absolute', left: COLS[2] - 90, width: 260, top: 12, textAlign: 'right', opacity: k, ...T(34, {color: colors.cyan})}}>{roll(r.g1000)}</div>
							<div style={{position: 'absolute', left: COLS[3] - 90, width: 260, top: 12, textAlign: 'right', opacity: k, ...T(34, {color: colors.ink})}}>{roll(r.paper)}</div>
							<div style={{position: 'absolute', left: COLS[4] - 90, width: 260, top: 12, textAlign: 'right', opacity: k, ...T(34, {color: colors.red, fontWeight: 700})}}>{roll(r.over)}</div>
						</div>
					);
				})}
				<div style={{padding: '14px 60px 0', ...T(26, {color: colors.ink})}}>
					<span style={{opacity: lead(f, F.n7, 10), color: colors.amber, textShadow: `0 0 ${(12 * flash(f, F.found7, 0)).toFixed(1)}px ${colors.amber}`}}>NTSB AIR-26-05, TABLE 3</span>
					<span style={{opacity: lead(f, F.tenDays, 12)}}> · 7 OF 35 LEGS · 28 JAN – 06 FEB 2025</span>
				</div>
			</div>
			{/* the rule, and the four times it was asked for */}
			<div style={{position: 'absolute', left: 260, top: 730, opacity: lead(f, F.rule, 12), ...T(34, {color: colors.amber, fontWeight: 700})}}>
				<span style={{textShadow: `0 0 ${(14 * Math.max(flash(f, F.record8, 0), flash(f, F.asked8, 0))).toFixed(1)}px ${colors.amber}`}}>14 CFR 135.63(c)</span>
				<span style={{color: colors.ink, fontWeight: 400, opacity: lead(f, F.manifests, 10)}}> · LOAD MANIFEST</span>
				<span style={{color: colors.red, fontWeight: 400, opacity: lead(f, F.one8, 10), textShadow: `0 0 ${(12 * flash(f, F.audit, 0)).toFixed(1)}px ${colors.red}`}}> · MULTIENGINE AIRCRAFT ONLY</span>
			</div>
			<div style={{position: 'absolute', left: 260, top: 810, display: 'flex', gap: 22}}>
				{RECS.map((r, i) => {
					const at = F.four - 10 + i * 5;
					const k = lead(f, at, 9);
					const first = i === 0 ? flash(f, F.nineteen, 0) : 0;
					return (
						<div key={r.id} style={{opacity: k, transform: `translateY(${(1 - k) * 14}px) scale(${bump(f, fps, at + 9, 0.05)})`, background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.amber}`, padding: '10px 18px 6px', boxShadow: `0 0 ${(24 * first).toFixed(1)}px ${colors.amber}`}}>
							<div style={{fontFamily: mono, fontWeight: 700, fontSize: 34, color: colors.ink}}>{r.id}</div>
							<div style={T(26, {color: colors.amber})}>NTSB · {r.when}</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

// ── H · 0:45 the method: the report, the FAA's replies; then the paper beside the airplane ──────────────────────
const COVER = {w: 1700, h: 2200};
const ShotMethod: React.FC = () => {
	const f = useCurrentFrame();
	const inO = interpolate(f, [CUT.method - 16, CUT.method - 2], [0, 1], clamp); // dissolves in over the ledger
	const out = 1 - interpolate(f, [CUT.beside - 8, CUT.beside], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out)}}>
			<Exhibit page={COVER} start={CUT.method - 16} push={{from: F.finalReport, to: F.replies + 30, focus: {x: 120, y: 160, w: 1460, h: 760}}} label="FINAL REPORT" source="NTSB AIR-26-05 · ADOPTED 03 JUL 2026">
				<Img src={media('air2605_cover.png')} style={{width: COVER.w, height: COVER.h, display: 'block'}} />
			</Exhibit>
			<div style={{position: 'absolute', right: 96, bottom: 110, opacity: lead(f, F.faa, 12), background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '12px 22px 8px'}}>
				<div style={T(26, {color: colors.cyan})}>FAA REPLIES · NTSB CAROL</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 34, color: colors.ink}}>A-89-135 · A-99-61 · A-15-29 · A-24-18</div>
			</div>
		</AbsoluteFill>
	);
};

const ShotBeside: React.FC = () => {
	const f = useCurrentFrame();
	const inO = interpolate(f, [CUT.beside, CUT.beside + 8], [0, 1], clamp);
	const out = 1 - interpolate(f, [CUT.end, CUT.end + 10], [0, 1], clamp);
	const slide = prog(f, F.paper - 14, F.beside + 4);
	const cam = camOn(f, [
		{frame: CUT.beside, cam: {pos: [11, 1.5, 9.4], look: [-1.8, 1.9, 0], fov: 37}},
		{frame: CUT.end + 10, cam: {pos: [10, 1.6, 8.8], look: [-2.1, 1.95, 0], fov: 36}},
	]);
	const pw = 520;
	const ph = (PFR.h / PFR.w) * pw;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: Math.min(inO, out)}}>
			<Caravan3D width={W} height={H} cam={cam} snowFrame={f} />
			<div style={{position: 'absolute', left: interpolate(slide, [0, 1], [-pw - 40, 96]), top: (H - ph) / 2 + 30, width: pw, height: ph, transform: 'perspective(1000px) rotateY(8deg) rotateZ(-1.4deg)', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', background: colors.paper}}>
				<Img src={media('pfr_445.png')} style={{width: pw, height: ph, display: 'block'}} />
			</div>
			<Gauge f={f} value={EST} paper={PAPER} paperO={lead(f, F.beside, 12)} />
			<Honesty text="RECONSTRUCTION" style={{right: 96, bottom: 60}} />
		</AbsoluteFill>
	);
};

export const open: SceneDef[] = [
	{id: 'open-track', from: 0, to: CUT.hero, C: ShotTrack, cues: [{frame: F.tookOff - 4, sfx: 'pen_scratch', gainDb: -16}, {frame: F.alaska, sfx: 'quartz_tick', gainDb: -14}]},
	{
		id: 'open-hero',
		from: CUT.hero - 2,
		to: CUT.paper,
		C: ShotHero,
		cues: [
			{frame: CUT.hero, sfx: 'whoosh', gainDb: -18},
			{frame: F.seven - 8, sfx: 'quartz_tick', gainDb: -14},
			{frame: F.over, sfx: 'stamp', gainDb: -8},
			{frame: F.estimate, sfx: 'relay_click', gainDb: -14},
		],
	},
	{id: 'open-paper', from: CUT.paper - 2, to: CUT.cockpit, C: ShotPaper, cues: [{frame: CUT.paper, sfx: 'paper_slide', gainDb: -12}, {frame: F.fortyFour - 15, sfx: 'highlighter', gainDb: -14}, {frame: F.limit - 15, sfx: 'highlighter', gainDb: -14}]},
	{id: 'open-cockpit', from: CUT.cockpit - 2, to: CUT.fuelField, C: ShotCockpit, cues: [{frame: F.fuelOne - 10, sfx: 'quartz_tick', gainDb: -14}, {frame: F.sixtyFour + 4, sfx: 'relay_click', gainDb: -12}]},
	{id: 'open-fuel', from: CUT.fuelField - 8, to: CUT.photo, C: ShotFuelField, cues: [{frame: F.oneThousand - 15, sfx: 'highlighter', gainDb: -12}, {frame: F.thousandW, sfx: 'stamp', gainDb: -12}]},
	{id: 'open-photo', from: CUT.photo - 2, to: CUT.ledger, C: ShotPhoto, cues: [{frame: CUT.photo, sfx: 'whoosh', gainDb: -22}]},
	{
		id: 'open-ledger',
		from: CUT.ledger - 2,
		to: CUT.method + 14,
		C: ShotLedger,
		cues: [
			...ROWS.map((_, i) => ({frame: F.sevenFlights - 12 + i * 6, sfx: 'quartz_tick' as const, gainDb: -18})),
			{frame: F.airplanes, sfx: 'relay_click', gainDb: -14},
			{frame: F.rule, sfx: 'paper_slide', gainDb: -16},
			...RECS.map((_, i) => ({frame: F.four - 10 + i * 5, sfx: 'stamp' as const, gainDb: -16})),
		],
	},
	{id: 'open-method', from: CUT.method - 16, to: CUT.beside, C: ShotMethod, cues: [{frame: CUT.method, sfx: 'paper_slide', gainDb: -12}, {frame: F.faa, sfx: 'relay_click', gainDb: -14}]},
	{id: 'open-beside', from: CUT.beside - 2, to: CUT.end + 10, C: ShotBeside, cues: [{frame: F.paper - 14, sfx: 'paper_slide', gainDb: -12}]},
];

/** The cold open on its own (dev and review): every scene mounted on the film clock. */
export const Open: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{open
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
export const OPEN_FRAMES = CUT.end + 10;
void sans;
void tween;
void s2f;
