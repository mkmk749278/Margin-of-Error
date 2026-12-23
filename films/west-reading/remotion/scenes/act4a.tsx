import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {BracketLock, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, project, Tee3D, Vec3} from '../tee3d';
import {Chip, Honesty, media, Pop, prog, T, vis} from '../kit';
import {around, box, Doc, Photo, photoPt, Pin, PopChip, Recon} from '../shared';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT IV part A, HOW HOT, 7:20–9:10 (treatment beats 8:00–9:40). Fairness T1/T2 rule this act: the intact-pipe rise is
// a bracket "+27–40°F ABOVE GROUND · NTSB MODEL, INTACT PIPE" beside the scale, no sum plotted, nothing touches the
// 100°F line; the 237°F sits on its own inset, "STEAM INSIDE THE PIPE · PER PALMER · 9 PSIG" (W05), off the ground
// scale; "LIMITED CAPACITY" in the record's words (p. 71, W21). The driver unnamed, no face (T11, W23); the break's
// cause undetermined (T12, W26); Palmer's records (W49); the alternatives ruled out (W44, W43); no ground temperature
// in the record (W22).

const W = 1920;
const H = 1080;

const F = {
	hot: wf(79, 'hot'),
	ground79: wf(79, 'ground'),
	intact80: wf(80, 'intact'),
	steam80: wf(80, 'steam'),
	palmer81: wf(81, 'palmer'),
	nine81: wf(81, 'nine'),
	gauge: wf(81, 'gauge'),
	two82: wf(82, 'two'),
	fahrenheit82: wf(82, 'fahrenheit'),
	modeled: wf(83, 'modeled'),
	forty83: wf(83, 'forty'),
	sixty83: wf(83, 'sixty'),
	raised: wf(84, 'raised'),
	twentyseven: wf(84, 'twentyseven'),
	forty84: wf(84, 'forty'),
	above84: wf(84, 'above'),
	without: wf(85, 'without'),
	limited: wf(85, 'limited'),
	failed: wf(86, 'failed'),
	man: wf(87, 'man'),
	chocolate87: wf(87, 'chocolate'),
	job87: wf(87, 'job'),
	cold: wf(88, 'cold'),
	steam88: wf(88, 'steam'),
	rising: wf(88, 'rising'),
	patch88: wf(88, 'patch'),
	only: wf(89, 'only'),
	patch89: wf(89, 'patch'),
	remember90: wf(90, 'remember'),
	before90: wf(90, 'before'),
	crack91: wf(91, 'crack'),
	corroded: wf(91, 'corroded'),
	fifth: wf(91, 'fifth'),
	moved: wf(92, 'moved'),
	four92: wf(92, 'four'),
	broke: wf(93, 'broke'),
	determine93: wf(93, 'determine'),
	palmers94: wf(94, "palmer's"),
	boiler: wf(95, 'boiler'),
	day95: wf(95, 'day'),
	maintenance96: wf(96, 'maintenance'),
	maintained: wf(96, 'maintained'),
	tested97: wf(97, 'tested'),
	heat98: wf(98, 'heat'),
	conduit98: wf(98, 'conduit'),
	enough: wf(98, 'enough'),
	one99: wf(99, 'one'),
	tee99: wf(99, 'tee'),
	eightytwo99: wf(99, 'eightytwo'),
	cracking100: wf(100, 'cracking'),
	measurement: wf(101, 'measurement'),
	determine102: wf(102, 'determine'),
	three103: wf(103, 'three'),
	soil103: wf(103, 'soil'),
	evidence103: wf(103, 'evidence'),
};
const FAIL = hold(86);

const CUT = {
	q: sf(79) - 12,
	steam: sf(80) - 12,
	model: sf(83) - 12,
	p71: sf(85) - 12,
	fail: sf(86) - 12,
	driver: sf(87) - 12,
	wisps: sf(89) - 12,
	fig17: sf(91) - 12,
	p72: sf(94) - 12,
	tape: sf(97) - 12,
	b1: sf(99) - 12,
	none: sf(101) - 12,
	end: sf(104) - 12,
};
export const ACT4A_FROM = CUT.q;
export const ACT4A_TO = CUT.end;

// ── the scale: ground lines, the spec line, the model bracket, never a plotted sum ─────────────────────────────────
const SX = 1470;
const STOP = 170;
const SBOT = 860;
const yOf = (t: number): number => SBOT - ((t - 30) / 90) * (SBOT - STOP);
export const Thermo: React.FC<{f: number; o: number; ground?: {t: number; at: number}[]; bracketAt?: number; noteAt?: number}> = ({f, o, ground = [], bracketAt, noteAt}) => {
	const bk = bracketAt !== undefined ? prog(f, bracketAt - 10, bracketAt + 24) : 0;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={SX - 90} y={STOP - 40} width={450} height={SBOT - STOP + 90} fill="rgba(10,13,18,0.88)" stroke={colors.border} />
				<line x1={SX} y1={STOP} x2={SX} y2={SBOT} stroke={colors.ink} strokeWidth={3} />
				{[40, 50, 60, 70, 80, 90, 100, 110, 120].map((t) => (
					<line key={t} x1={SX} y1={yOf(t)} x2={SX + 20} y2={yOf(t)} stroke={colors.ink} strokeWidth={2} />
				))}
				<line x1={SX - 14} y1={yOf(100)} x2={SX + 330} y2={yOf(100)} stroke={colors.amber} strokeWidth={5} />
				{ground.map((g) => {
					const k = lead(f, g.at, 12);
					return k > 0 ? <line key={g.t} x1={SX - 40} y1={yOf(g.t)} x2={SX - 40 + 62 * k} y2={yOf(g.t)} stroke={colors.cyan} strokeWidth={4} /> : null;
				})}
				{bk > 0 ? (
					<g stroke={colors.amber} strokeWidth={3} fill="none" opacity={bk}>
						<line x1={SX - 60} y1={yOf(40)} x2={SX - 60} y2={yOf(40) - (yOf(40) - yOf(67)) * bk} />
						<line x1={SX - 72} y1={yOf(40)} x2={SX - 48} y2={yOf(40)} />
						<line x1={SX - 72} y1={yOf(67)} x2={SX - 48} y2={yOf(67)} />
					</g>
				) : null}
			</svg>
			{[40, 60, 80, 120].map((t) => (
				<div key={t} style={{position: 'absolute', left: SX + 30, top: yOf(t) - 17, ...T(28, {color: colors.ink})}}>{`${t}°F`}</div>
			))}
			<div style={{position: 'absolute', left: SX + 30, top: yOf(100) - 62, ...T(36, {color: colors.amber, fontWeight: 700})}}>100°F SPEC</div>
			<div style={{position: 'absolute', left: SX + 30, top: yOf(100) + 12, ...T(26, {color: colors.amber})}}>38°C · GROUND MAX</div>
			{ground.map((g) => (
				<div key={g.t} style={{position: 'absolute', left: SX + 110, top: yOf(g.t) - 17, opacity: lead(f, g.at, 12), ...T(26, {color: colors.cyan})}}>GROUND</div>
			))}
			{bk > 0 ? (
				<div style={{position: 'absolute', right: W - SX + 170, top: yOf(55) - 50, width: 760, textAlign: 'right', opacity: bk, background: 'rgba(10,13,18,0.85)', padding: '8px 14px'}}>
					<div style={T(36, {color: colors.amber, fontWeight: 700})}>+27–40°F (15–22°C)</div>
					<div style={T(26, {color: colors.ink})}>ABOVE GROUND · NTSB MODEL, INTACT PIPE</div>
				</div>
			) : null}
			{noteAt !== undefined ? (
				<div style={{position: 'absolute', left: 96, bottom: 150, opacity: lead(f, noteAt, 12)}}>
					<Chip text="GROUND AT THE TEE · NOT IN THE RECORD" tone={colors.red} size={30} />
				</div>
			) : null}
		</div>
	);
};

// ── 79: the question ───────────────────────────────────────────────────────────────────────────────────────────
const Q_A: Cam = {pos: [-24, 18, -60], look: [-12, 6, 6], fov: 36};
const Q_B: Cam = {pos: [-22, 15, -52], look: [-12, 6, 6], fov: 36};
const ShotQ: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.q, cam: Q_A},
		{frame: CUT.steam + 10, cam: Q_B},
	]);
	const k = vis(f, CUT.q, CUT.steam + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} ball={1} soil={1} asphalt={0} heat={0.15} exposure={1.5} />
			<Recon />
			<Thermo f={f} o={lead(f, F.hot - 8, 12)} />
		</AbsoluteFill>
	);
};

// ── 80–82: the steam pipe intact; 9 psig per Palmer; 237°F inside the pipe, on its own inset ─────────────────────
const ST_A: Cam = {pos: [-36, 22, -26], look: [-23, 15.5, 6], fov: 34};
const ST_B: Cam = {pos: [-32, 19, -20], look: [-23, 15.5, 4], fov: 34};
const ShotSteam: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.steam, cam: ST_A},
		{frame: CUT.model + 10, cam: ST_B},
	]);
	const k = vis(f, CUT.steam, CUT.model + 12, 12, 10);
	const psi = tween(f, F.nine81 - 10, F.nine81 + 12, 0, 9, ease.camera);
	const inset = lead(f, F.two82 - 6, 12);
	const t = tween(f, F.two82 - 6, F.fahrenheit82, 0, 237, ease.camera);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={0} steamLit={lead(f, F.steam80, 12)} exposure={1.5} />
			<Recon />
			<div style={{position: 'absolute', left: 96, top: 120, opacity: lead(f, F.palmer81, 10), background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.ink}`, padding: '10px 20px 8px'}}>
				<div style={T(26, {color: colors.ink})}>STEAM PRESSURE · PER PALMER</div>
				<div style={T(64, {fontWeight: 700, color: colors.ink, fontVariantNumeric: 'tabular-nums'})}>{`${Math.round(psi)} PSIG`}</div>
				<div style={T(26, {color: colors.ink})}>{`(${Math.round(psi * 6.895)} kPa)`}</div>
			</div>
			<div style={{position: 'absolute', right: 110, top: 120, opacity: inset, background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.amber}`, padding: '12px 22px 10px'}}>
				<div style={T(26, {color: colors.ink})}>STEAM INSIDE THE PIPE · PER PALMER · 9 PSIG</div>
				<div style={T(92, {fontWeight: 700, color: colors.amber, fontVariantNumeric: 'tabular-nums'})}>{`${Math.round(t)}°F`}</div>
				<div style={T(28, {color: colors.ink})}>{`(${Math.round(((t - 32) * 5) / 9)}°C) · NOT THE GROUND`}</div>
			</div>
		</AbsoluteFill>
	);
};

// ── 83–84: the NTSB model, intact pipe: ground 40 and 60°F, the rise as a bracket beside the scale ─────────────────
const M_A: Cam = {pos: [-20, 14, -44], look: [-12, 7, 6], fov: 36};
const ShotModel: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.model, CUT.p71 + 12, 12, 10);
	const drift = tween(f, CUT.model, CUT.p71, 0, 1, ease.camera);
	const cam: Cam = {pos: [M_A.pos[0] + 3 * drift, M_A.pos[1], M_A.pos[2] + 6 * drift], look: M_A.look, fov: M_A.fov};
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={0} heat={0.15 + 0.35 * prog(f, F.raised, F.above84)} steamLit={0.4} exposure={1.4} />
			<Recon />
			<Honesty text="ILLUSTRATION · HEAT FIELD" o={lead(f, F.raised, 12)} style={{left: 96, bottom: 140, fontSize: 30}} />
			<Thermo f={f} o={1} ground={[{t: 40, at: F.forty83}, {t: 60, at: F.sixty83}]} bracketAt={F.twentyseven} />
			<PopChip at={F.modeled} text="NTSB MATERIALS LABORATORY · SIMULATION" top={60} />
		</AbsoluteFill>
	);
};

// ── 85: "limited capacity", p. 71 (with the simulation line from p. 70 behind it) ──────────────────────────────────
const L71 = box(72, 87, 526, 117);
const ShotP71: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pir_p71.png" from={CUT.p71} to={CUT.fail + 12} pushTo={F.without} focus={around(L71, L71)} hl={[{...L71, start: F.without - 24, draw: F.limited - F.without + 50, steps: [wf(85, 'without'), wf(85, 'capacity')]}]} label="PIR-25-01 · P. 71" source="NTSB PIR-25-01, SECTION 2.4">
			<Pop f={f} at={F.limited} style={{right: 110, top: 180}}>
				<Chip text="LIMITED CAPACITY · NTSB" tone={colors.amber} size={36} />
			</Pop>
		</Doc>
	);
};

// ── 86: then the pipe failed (the field flares; RECONSTRUCTION) ────────────────────────────────────────────────
const ShotFail: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.fail, CUT.driver + 12, 8, 10);
	const flare = prog(f, F.failed - 4, F.failed + 30);
	const cam: Cam = {pos: [-30, 16 - 2 * flare, -38 + 6 * flare], look: [-18, 10, 6], fov: 36};
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={0} heat={0.3 + 0.7 * flare} steamLit={0.4 + 0.6 * flare} exposure={1.4} />
			<Recon />
			<Honesty text="ILLUSTRATION · HEAT FIELD" o={1} style={{left: 96, bottom: 140, fontSize: 30}} />
			<div style={{position: 'absolute', inset: 0, background: colors.void, opacity: prog(f, FAIL.from + FAIL.frames - 24, FAIL.from + FAIL.frames) * 0.6}} />
		</AbsoluteFill>
	);
};

// ── 87–88: the driver's account, p. 72 ───────────────────────────────────────────────────────────────────────────
const L72DRV = box(108, 328, 538, 422);
const ShotDriver: React.FC = () => (
	<Doc src="pir_p72.png" from={CUT.driver} to={CUT.wisps + 12} pushTo={F.chocolate87} focus={around(L72DRV, L72DRV)} hl={[{...L72DRV, start: F.man - 10, draw: F.patch88 - F.man + 30, steps: [wf(87, 'man'), wf(87, 'chocolate'), wf(87, 'job'), wf(88, 'cold'), wf(88, 'steam'), wf(88, 'patch')]}]} label="PIR-25-01 · P. 72" source="NTSB PIR-25-01, SECTION 2.4 · INTERVIEW">
		<PopChip at={F.man} text="A DELIVERY DRIVER · NTSB INTERVIEW" />
	</Doc>
);

// ── 89–90: only that patch (a reconstruction of what he described) ───────────────────────────────────────────────
const WP_A: Cam = {pos: [-2, 52, -52], look: [3, 28, 4], fov: 34};
const WP_B: Cam = {pos: [0, 47, -44], look: [3, 28, 4], fov: 34};
const Wisps: React.FC<{f: number; cam: Cam; o: number}> = ({f, cam, o}) => {
	const pts: Vec3[] = [];
	for (let i = 0; i < 9; i++) pts.push([-4 + i * 2.2, P.asphalt + 3, -4 + (i % 3) * 5]);
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
			<defs>
				<filter id="blur8">
					<feGaussianBlur stdDeviation="8" />
				</filter>
			</defs>
			{pts.map((p, i) => {
				const [x, y] = project(cam, p);
				const ph = (f / 60) * 0.5 + i * 0.37;
				const rise = (ph % 1) * 160;
				const a = Math.sin((ph % 1) * Math.PI);
				return <ellipse key={i} cx={x + 24 * Math.sin(ph * 6.28 + i)} cy={y - rise * 1.6} rx={60 + rise * 0.6} ry={34 + rise * 0.3} fill="#e5ebf1" opacity={0.42 * a} filter="url(#blur8)" />;
			})}
		</svg>
	);
};
const ShotWisps: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.wisps, cam: WP_A},
		{frame: CUT.fig17 + 10, cam: WP_B},
	]);
	const k = vis(f, CUT.wisps, CUT.fig17 + 12, 12, 10);
	const [px0, py0] = project(cam, [-5, P.asphalt + 3, -6]);
	const [px1] = project(cam, [14, P.asphalt + 3, -6]);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={1} exposure={2.1} />
			<Wisps f={f} cam={cam} o={lead(f, CUT.wisps, 20)} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{(() => {
					const c = ([[-6, -9], [15, -9], [15, 12], [-6, 12]] as [number, number][]).map(([x, z]) => project(cam, [x, P.asphalt + 3.02, z]));
					const pk = lead(f, F.patch89, 14);
					return <polygon points={c.map((q) => q.join(',')).join(' ')} fill={colors.amber} fillOpacity={0.12 * pk} stroke={colors.amber} strokeWidth={3} strokeOpacity={pk} />;
				})()}
			</svg>
			<div style={{position: 'absolute', left: (px0 + px1) / 2 - 200, top: py0 + 34, width: 400, textAlign: 'center', opacity: lead(f, F.patch89, 12)}}>
				<Chip text="THE 2021 PATCH" tone={colors.amber} size={36} />
			</div>
			<Honesty text="RECONSTRUCTION · AS THE DRIVER DESCRIBED" style={{left: 96, top: 60, fontSize: 30}} />
		</AbsoluteFill>
	);
};

// ── 91–93: Fig. 17, the steam pipe's through-wall cracks ─────────────────────────────────────────────────────────
const ShotFig17: React.FC<{iw: number; ih: number}> = ({iw, ih}) => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.fig17, CUT.p72 + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Photo src={media('fig17_steam.png')} iw={iw} ih={ih} from={CUT.fig17} to={CUT.p72 + 12} focus={[0.5, 0.5]} z0={1.0} z1={1.16} credit="NTSB PIR-25-01 · FIG. 17 · PALMER'S STEAM PIPE" />
			<Pop f={f} at={F.fifth} style={{left: 96, top: 120}}>
				<Chip text="WALL < 20% OF ORIGINAL · NTSB" tone={colors.red} size={36} />
			</Pop>
			<Pop f={f} at={F.four92} style={{left: 96, top: 186}}>
				<Chip text="4 IN (10 cm) THROUGH-WALL CRACK" tone={colors.red} size={36} />
			</Pop>
			<Pop f={f} at={F.broke} style={{left: 96, top: 252}}>
				<Chip text="WHAT BROKE IT · NOT DETERMINED · NTSB" tone={colors.ink} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 94–96: the pipe was Palmer's; p. 72 ─────────────────────────────────────────────────────────────────────────
const L72BOIL = box(72, 492, 533, 537);
const L72MAINT = box(72, 539, 529, 570);
const ShotP72: React.FC = () => (
	<Doc src="pir_p72.png" from={CUT.p72} to={CUT.tape + 12} pushTo={F.boiler} focus={around(L72BOIL, L72MAINT)} hl={[{...L72BOIL, start: F.boiler - 20, draw: F.day95 - F.boiler + 30, steps: [wf(95, 'boiler'), wf(95, 'contractor'), wf(95, 'checked')]}, {...L72MAINT, start: F.maintenance96 - 30, draw: F.maintained - F.maintenance96 + 40, steps: [wf(96, 'maintenance'), wf(96, 'maintained')]}]} label="PIR-25-01 · P. 72" source="NTSB PIR-25-01, SECTION 2.4">
		<PopChip at={F.palmers94} text="PALMER'S STEAM PIPE" />
	</Doc>
);

// ── 97–98: the heat tape, ruled out ────────────────────────────────────────────────────────────────────────────
const T_A: Cam = {pos: [-30, 22, -40], look: [-38, 13, 6], fov: 34};
const T_B: Cam = {pos: [-34, 19, -32], look: [-40, 13, 6], fov: 34};
const ShotTape: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.tape, cam: T_A},
		{frame: CUT.b1 + 10, cam: T_B},
	]);
	const k = vis(f, CUT.tape, CUT.b1 + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={0} exposure={1.5} />
			<Recon />
			<Pin cam={cam} at={[P.conduits[0][0], P.conduits[0][1] + 3, -6]} text="CHOCOLATE PIPES · HEAT TAPE · INSIDE A CONDUIT" o={lead(f, F.heat98, 10)} dx={60} dy={-140} tone={colors.ink} size={30} />
			<Pop f={f} at={F.enough} style={{left: 96, bottom: 150}}>
				<Chip text="RULED OUT AS THE HEAT SOURCE · NTSB" tone={colors.cyan} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 99–100: Building 1's 1982 tee, on the NTSB's plan ────────────────────────────────────────────────────────
const F4 = {w: 1428, h: 1005, focus: [0.7, 0.3] as [number, number]};
const ShotB1: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = vis(f, CUT.b1, CUT.none + 12, 12, 10);
	const [x0, y0] = photoPt(f, F4.w, F4.h, CUT.b1, CUT.none + 12, F4.focus, 1100, 335, 1.2, 1.4);
	const [x1, y1] = photoPt(f, F4.w, F4.h, CUT.b1, CUT.none + 12, F4.focus, 1176, 411, 1.2, 1.4);
	return (
		<AbsoluteFill style={{opacity: k, background: '#ffffff'}}>
			<Photo src={media('fig04_plan.png')} iw={F4.w} ih={F4.h} from={CUT.b1} to={CUT.none + 12} focus={F4.focus} z0={1.2} z1={1.4} credit="NTSB PIR-25-01 · FIG. 4 · NOT TO SCALE" />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<BracketLock f={f} fps={fps} word={F.tee99} x={x0} y={y0} w={x1 - x0} h={y1 - y0} tone="cyan" arm={36} />
			</svg>
			<div style={{position: 'absolute', left: 80, bottom: 134, padding: 0}}>
				<Pop f={f} at={F.cracking100} style={{position: 'relative'}}>
					<Chip text="BUILDING 1 TEE · 1982 · NO CRACKING, NO DECOMPOSITION · NTSB" tone={colors.cyan} size={30} style={{background: 'rgba(10,13,18,0.92)'}} />
				</Pop>
			</div>
		</AbsoluteFill>
	);
};

// ── 101–103: no measurement; three things carried evidence ───────────────────────────────────────────────────────
const N_A: Cam = {pos: [-4, 14, -40], look: [4, 3, 3], fov: 36};
const N_B: Cam = {pos: [0, 12, -34], look: [5, 3, 3], fov: 36};
const ShotNone: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.none, cam: N_A},
		{frame: CUT.end + 10, cam: N_B},
	]);
	const k = vis(f, CUT.none, CUT.end + 12, 12, 10);
	const t3 = prog(f, F.three103 - 6, F.evidence103 + 20);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} ball={1} soil={1} asphalt={0} heat={0.2} exposure={1.5} />
			<Recon />
			<Thermo f={f} o={1 - prog(f, F.three103 - 20, F.three103)} noteAt={F.measurement} />
			<Pin cam={cam} at={[P.newTee[0], 0.4, -0.8]} text="1 · THE MAIN" o={t3 > 0.05 ? lead(f, F.three103, 10) : 0} dx={40} dy={-200} tone={colors.amber} size={30} />
			<Pin cam={cam} at={[0, P.teeTop, -0.8]} text="2 · THE RETIRED TEE" o={t3 > 0.3 ? lead(f, F.soil103, 10) : 0} dx={-60} dy={-160} tone={colors.amber} size={30} />
			<Pin cam={cam} at={P.ball} text="3 · THE MARKER BALL" o={t3 > 0.6 ? lead(f, F.evidence103, 10) : 0} dx={60} dy={-120} tone={colors.amber} size={30} />
		</AbsoluteFill>
	);
};

const FIG17: [number, number] = [1430, 604];
const Fig17: React.FC = () => <ShotFig17 iw={FIG17[0]} ih={FIG17[1]} />;
export const act4a: SceneDef[] = [
	{id: 'a4-q', from: CUT.q, to: CUT.steam + 12, C: ShotQ, cues: [{frame: F.hot, sfx: 'transformer_hum', gainDb: -16}]},
	{id: 'a4-steam', from: CUT.steam, to: CUT.model + 12, C: ShotSteam, cues: [{frame: F.nine81, sfx: 'relay_click', gainDb: -14}, {frame: F.two82, sfx: 'stamp', gainDb: -12}]},
	{id: 'a4-model', from: CUT.model, to: CUT.p71 + 12, C: ShotModel, cues: [{frame: F.forty83, sfx: 'relay_click', gainDb: -16}, {frame: F.sixty83, sfx: 'relay_click', gainDb: -16}, {frame: F.twentyseven, sfx: 'pen_scratch', gainDb: -14}]},
	{id: 'a4-p71', from: CUT.p71, to: CUT.fail + 12, C: ShotP71, cues: [{frame: CUT.p71, sfx: 'paper_slide', gainDb: -14}, {frame: F.without - 24, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a4-fail', from: CUT.fail, to: CUT.driver + 12, C: ShotFail, cues: [{frame: F.failed, sfx: 'metal_snap_sub', gainDb: -8}]},
	{id: 'a4-driver', from: CUT.driver, to: CUT.wisps + 12, C: ShotDriver, cues: [{frame: CUT.driver, sfx: 'paper_slide', gainDb: -14}, {frame: F.man - 10, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a4-wisps', from: CUT.wisps, to: CUT.fig17 + 12, C: ShotWisps, cues: [{frame: F.patch89, sfx: 'pressure_drop', gainDb: -18}]},
	{id: 'a4-fig17', from: CUT.fig17, to: CUT.p72 + 12, C: Fig17, cues: [{frame: CUT.fig17, sfx: 'paper_slide', gainDb: -14}, {frame: F.fifth, sfx: 'stamp', gainDb: -12}, {frame: F.four92, sfx: 'stamp', gainDb: -12}]},
	{id: 'a4-p72', from: CUT.p72, to: CUT.tape + 12, C: ShotP72, cues: [{frame: CUT.p72, sfx: 'paper_slide', gainDb: -14}, {frame: F.maintenance96 - 30, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a4-tape', from: CUT.tape, to: CUT.b1 + 12, C: ShotTape, cues: [{frame: F.heat98, sfx: 'relay_click', gainDb: -14}]},
	{id: 'a4-b1', from: CUT.b1, to: CUT.none + 12, C: ShotB1, cues: [{frame: F.tee99, sfx: 'relay_click', gainDb: -14}]},
	{id: 'a4-none', from: CUT.none, to: CUT.end + 12, C: ShotNone, cues: [{frame: F.measurement, sfx: 'stamp', gainDb: -12}, {frame: F.three103, sfx: 'relay_click', gainDb: -14}]},
];
