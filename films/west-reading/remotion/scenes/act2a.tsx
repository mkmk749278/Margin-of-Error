import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {BracketLock, DatePill, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, project, Tee3D, Vec3} from '../tee3d';
import {Chip, media, Pop, prog, T, vis} from '../kit';
import {Photo, photoPt, Pin, Recon} from '../shared';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT II, THE STREET AND THE LINE, 2:08–4:00 (treatment beats 1:20–3:05). Cherry Street built one layer at a time on
// the hero (W36 1911 steel, 1982 plastic inside it; W71 the main; W73/W04 the steam pipe), the 2021 survey on the
// NTSB's plan (W51), the retired tee capped at main pressure (W02, W20, W72) and soap-tested (W25), the tee's
// materials on the NTSB's own photographs (Figs. 14–16), the 100°F line (W03) as a scale with no level on it (no
// ground temperature is in the record), and the three drivers of slow crack growth on the hero (W46).

const W = 1920;
const H = 1080;

const F = {
	layers: wf(28, 'layers'),
	bottom: wf(29, 'bottom'),
	steel29: wf(29, 'steel'),
	nineteen29: wf(29, 'nineteen'),
	eightytwo: wf(30, 'eightytwo'),
	slid: wf(30, 'slid'),
	plastic30: wf(30, 'plastic'),
	abandoned: wf(30, 'abandoned'),
	tee31: wf(31, 'tee'),
	building31: wf(31, 'building'),
	private32: wf(32, 'private'),
	street32: wf(32, 'street'),
	chocolate: wf(32, 'chocolate'),
	steam32: wf(32, 'steam'),
	crossed: wf(33, 'crossed'),
	two33: wf(33, 'two'),
	fifteen33: wf(33, 'fifteen'),
	above33: wf(33, 'above'),
	february: wf(34, 'february'),
	survey: wf(34, 'survey'),
	twentyone: wf(34, 'twentyone'),
	leak34: wf(34, 'leak'),
	basement34: wf(34, 'basement'),
	outside34: wf(34, 'outside'),
	meter35: wf(35, 'meter'),
	replaced: wf(35, 'replaced'),
	new35: wf(35, 'new'),
	foot: wf(35, 'foot'),
	retired: wf(36, 'retired'),
	cap36: wf(36, 'cap'),
	screwed: wf(36, 'screwed'),
	left36: wf(36, 'left'),
	full36: wf(36, 'full'),
	pressure36: wf(36, 'pressure'),
	standard: wf(37, 'standard'),
	industry: wf(37, 'industry'),
	tested: wf(38, 'tested'),
	leaks38: wf(38, 'leaks'),
	passed: wf(38, 'passed'),
	aldyl: wf(39, 'aldyl'),
	insert39: wf(39, 'insert'),
	delrin: wf(39, 'delrin'),
	stress40: wf(40, 'stress'),
	cracks40: wf(40, 'cracks'),
	inside40: wf(40, 'inside'),
	heat40: wf(40, 'heat'),
	specs: wf(41, 'specifications'),
	number41: wf(41, 'number'),
	maximum: wf(41, 'maximum'),
	hundred: wf(41, 'one', 1),
	fahrenheit: wf(41, 'fahrenheit'),
	line42: wf(42, 'line'),
	measured: wf(43, 'measured'),
	three44: wf(44, 'three'),
	stress44: wf(44, 'stress'),
	temperature44: wf(44, 'temperature'),
	material44: wf(44, 'material'),
	capped45: wf(45, 'capped'),
	full45: wf(45, 'full'),
	tower45: wf(45, 'tower'),
	hour: wf(45, 'hour'),
	day: wf(45, 'day'),
	outside46: wf(46, 'outside'),
	environment: wf(46, 'environment'),
	faster: wf(46, 'faster'),
};

const CUT = {
	layers: sf(28) - 12,
	survey: sf(34) - 12,
	retire: sf(35) - 12,
	fig5: sf(37) - 12,
	soap: sf(38) - 12,
	material: sf(39) - 12,
	delrin: F.delrin - 14,
	scg: sf(40) - 12,
	spec: sf(41) - 12,
	drivers: sf(44) - 12,
	end: sf(47) - 12,
};
export const ACT2A_FROM = CUT.layers;
export const ACT2A_TO = CUT.end;

/** A dimension bracket between two screen points, with its label; it grows from a to b. */
const Dim: React.FC<{a: [number, number]; b: [number, number]; k: number; label: string; tone: string; side?: 'right' | 'below'}> = ({a, b, k, label, tone, side = 'right'}) => {
	if (k <= 0) return null;
	const x2 = a[0] + (b[0] - a[0]) * k;
	const y2 = a[1] + (b[1] - a[1]) * k;
	const nx = b[1] - a[1];
	const ny = -(b[0] - a[0]);
	const n = Math.hypot(nx, ny) || 1;
	const tx = (nx / n) * 14;
	const ty = (ny / n) * 14;
	return (
		<>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<g stroke={tone} strokeWidth={3} fill="none">
					<line x1={a[0]} y1={a[1]} x2={x2} y2={y2} />
					<line x1={a[0] - tx} y1={a[1] - ty} x2={a[0] + tx} y2={a[1] + ty} />
					<line x1={x2 - tx} y1={y2 - ty} x2={x2 + tx} y2={y2 + ty} />
				</g>
			</svg>
			<div style={{position: 'absolute', left: side === 'right' ? (a[0] + x2) / 2 + 24 : (a[0] + x2) / 2 - 110, top: side === 'right' ? (a[1] + y2) / 2 - 26 : (a[1] + y2) / 2 + 22, opacity: Math.min(1, k * 2)}}>
				<Chip text={label} tone={tone} size={36} />
			</div>
		</>
	);
};

// ── 28–33: the street, one layer at a time ─────────────────────────────────────────────────────────────────────────
const L_WIDE: Cam = {pos: [-22, 14, -58], look: [-12, 1, 4], fov: 36};
const L_LOW: Cam = {pos: [-6, 9, -52], look: [-8, 2, 6], fov: 36};
const L_SIDE: Cam = {pos: [6, 16, -74], look: [-14, 8, 8], fov: 36};
const ShotLayers: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.layers, cam: L_WIDE},
		{frame: F.bottom, cam: L_WIDE},
		{frame: F.slid + 30, cam: L_LOW},
		{frame: F.tee31 + 20, cam: L_LOW},
		{frame: F.street32, cam: L_SIDE},
		{frame: CUT.survey, cam: L_SIDE},
	]);
	const steel = prog(f, F.steel29 - 12, F.steel29 + 14);
	const plastic = prog(f, F.slid - 8, F.slid + 40);
	const tees = prog(f, F.tee31 - 12, F.tee31 + 12);
	const priv = prog(f, F.chocolate - 16, F.steam32 + 10);
	const steamLit = lead(f, F.steam32, 14) * (1 - 0.5 * prog(f, F.crossed + 40, F.fifteen33));
	const k = vis(f, CUT.layers, CUT.survey, 12, 10);
	const kx = prog(f, F.two33 - 8, F.two33 + 18);
	const ky = prog(f, F.fifteen33 - 8, F.fifteen33 + 18);
	const teeTop: Vec3 = [0, P.teeTop, -2.4];
	const steamUnder: Vec3 = [P.steam[0], P.steam[1] - P.steamR, -2.4];
	const [ax, ay] = project(cam, [0, -2.6, -2.4]);
	const [bx, by] = project(cam, [P.steam[0], -2.6, -2.4]);
	const [cx, cy] = project(cam, [4, P.teeTop, -2.4]);
	const [dx, dy] = project(cam, [4, P.steam[1], -2.4]);
	void teeTop;
	void steamUnder;
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={0} steel={steel} plastic={plastic} tees={tees} privates={priv} steamLit={steamLit} soil={1} asphalt={0} exposure={1.7} />
			<Recon />
			<Pop f={f} at={F.nineteen29} style={{left: 96, top: 150}}>
				<Chip text="1911 · STEEL MAIN" tone={colors.ink} size={36} />
			</Pop>
			<Pop f={f} at={F.eightytwo} style={{left: 96, top: 214}}>
				<Chip text="1982 · 1.25 IN (32 mm) PLASTIC MAIN INSIDE" tone={colors.cyan} size={36} />
			</Pop>
			<Pop f={f} at={F.abandoned} style={{left: 96, top: 278}}>
				<Chip text="STEEL ABANDONED" tone={colors.ink} size={30} />
			</Pop>
			<Pin cam={cam} at={[0, P.teeTop, -0.8]} text="SERVICE TEE → BUILDING 2" o={lead(f, F.tee31, 12) * (1 - prog(f, F.private32 - 10, F.private32 + 10))} dx={70} dy={-120} tone={colors.cyan} size={30} />
			<Pin cam={cam} at={[P.conduits[0][0], P.conduits[0][1] + 3, -6]} text="CHOCOLATE PIPE CONDUITS · PALMER" o={lead(f, F.chocolate, 12) * (1 - prog(f, F.crossed - 10, F.crossed + 10))} dx={-40} dy={200} tone={colors.ink} size={30} />
			<Pin cam={cam} at={[P.steam[0], P.steam[1] + P.steamR, -6]} text="STEAM PIPE · PALMER" o={lead(f, F.steam32, 12) * (1 - prog(f, F.crossed + 10, F.crossed + 30))} dx={60} dy={-110} tone={colors.amber} size={30} />
			<Dim a={[ax, ay]} b={[bx, by]} k={kx} label="23 IN (58 cm) WEST" tone={colors.amber} side="below" />
			<Dim a={[cx, cy]} b={[dx, dy]} k={ky} label="15 IN (38 cm) ABOVE" tone={colors.red} />
		</AbsoluteFill>
	);
};

// ── 34: the 2021 survey, on the NTSB's plan (Fig. 4) ─────────────────────────────────────────────────────────────
const F4 = {w: 1428, h: 1005, focus: [0.22, 0.24] as [number, number]};
const ShotSurvey: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = vis(f, CUT.survey, CUT.retire, 12, 10);
	const z0 = 1.25;
	const z1 = 1.5;
	const [x0, y0] = photoPt(f, F4.w, F4.h, CUT.survey, CUT.retire, F4.focus, 345, 160, z0, z1);
	const [x1, y1] = photoPt(f, F4.w, F4.h, CUT.survey, CUT.retire, F4.focus, 1380, 274, z0, z1);
	const [sx, sy] = photoPt(f, F4.w, F4.h, CUT.survey, CUT.retire, F4.focus, 410, 300, z0, z1);
	const ring = lead(f, F.outside34, 12);
	return (
		<AbsoluteFill style={{opacity: k, background: '#ffffff'}}>
			<Photo src={media('fig04_plan.png')} iw={F4.w} ih={F4.h} from={CUT.survey} to={CUT.retire} focus={F4.focus} z0={z0} z1={z1} credit="NTSB PIR-25-01 · FIG. 4 · NOT TO SCALE" />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<BracketLock f={f} fps={fps} word={F.basement34} x={x0} y={y0} w={x1 - x0} h={y1 - y0} tone="amber" arm={40} />
				{ring > 0 ? <circle cx={sx} cy={sy} r={30 + 26 * ring} fill="none" stroke={colors.amber} strokeWidth={4} opacity={ring} /> : null}
			</svg>
			<div style={{position: 'absolute', left: 80, bottom: 134, width: 330, height: 76, background: 'rgba(10,13,18,0.92)'}} />
			<DatePill f={f} fps={fps} day={16} month={2} year={2021} dayWord={F.february} monthWord={F.february} yearWord={F.twentyone} size={40} style={{position: 'absolute', left: 96, bottom: 150}} />
			<Pop f={f} at={F.survey} style={{left: 96, bottom: 236}}>
				<Chip text="UGI INSIDE SERVICE LINE SURVEY" tone={colors.amber} size={30} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 35–36: the new tee, the old one capped and left at main pressure ────────────────────────────────────────────────
const R_A: Cam = {pos: [8, 12, -40], look: [8, 2, 0], fov: 34};
const R_B: Cam = {pos: [3, 8, -22], look: [1, 2.6, 0], fov: 34};
const ShotRetire: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.retire, cam: R_A},
		{frame: F.foot + 10, cam: R_A},
		{frame: F.retired + 10, cam: R_B},
		{frame: CUT.fig5, cam: R_B},
	]);
	const k = vis(f, CUT.retire, CUT.fig5, 12, 10);
	const nt = prog(f, F.new35 - 12, F.new35 + 14);
	// in service it is capped; the crew opens it to retire it; the cap goes back on the words
	const cap = Math.max(1 - prog(f, wf(35, 'replaced') - 6, wf(35, 'replaced') + 24), prog(f, F.cap36 - 4, F.screwed + 26));
	const gas = prog(f, F.full36 - 10, F.pressure36 + 10);
	const psi = tween(f, F.full36 - 6, F.pressure36 + 8, 0, 53, ease.camera);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={cap} newTee={nt} ball={undefined} gas={gas} heat={0} soil={1} asphalt={0} />
			<Recon />
			<Pin cam={cam} at={[P.newTee[0], 4, -0.8]} text="NEW TEE · 2021" o={lead(f, F.new35, 12) * (1 - prog(f, F.retired, F.retired + 14))} dx={60} dy={-110} tone={colors.ink} size={30} />
			<Pin cam={cam} at={[0, P.teeTop, -0.8]} text="RETIRED · CAPPED" o={lead(f, F.retired, 12)} dx={-330} dy={-150} tone={colors.amber} size={30} />
			<div style={{position: 'absolute', right: 110, top: 120, opacity: lead(f, F.full36 - 8, 10), background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '10px 20px 8px'}}>
				<div style={T(26, {color: colors.ink})}>MAIN PRESSURE · IN THE TOWER</div>
				<div style={T(64, {fontWeight: 700, color: colors.cyan, fontVariantNumeric: 'tabular-nums'})}>{`${Math.round(psi)} PSIG`}</div>
				<div style={T(26, {color: colors.ink})}>{`(${Math.round(psi * 6.895)} kPa) · NTSB, 24 MAR 2023`}</div>
			</div>
		</AbsoluteFill>
	);
};

// ── 37: standard practice: the NTSB's photograph of both tees from above (Fig. 5) ──────────────────────────────────
const ShotFig5: React.FC<{iw: number; ih: number}> = ({iw, ih}) => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.fig5, CUT.soap, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Photo src={media('fig05_tees.png')} iw={iw} ih={ih} from={CUT.fig5} to={CUT.soap} focus={[0.5, 0.5]} z0={1.0} z1={1.12} credit="NTSB PIR-25-01 · FIG. 5 · BOTH TEES, FROM ABOVE" />
			<Pop f={f} at={F.standard} style={{left: 96, top: 120}}>
				<Chip text="UGI STANDARD PRACTICE · NTSB" tone={colors.amber} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 38: the soap test, and it passed (W25) ───────────────────────────────────────────────────────────────────────
const S_A: Cam = {pos: [-4, 6.5, -13], look: [0, 3.4, 0], fov: 32};
const S_B: Cam = {pos: [-2.5, 5.8, -10.5], look: [0, 3.6, 0], fov: 32};
const ShotSoap: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.soap, cam: S_A},
		{frame: CUT.material + 10, cam: S_B},
	]);
	const k = vis(f, CUT.soap, CUT.material + 12, 12, 10);
	const [rx, ry] = project(cam, [0, 3.7, 0]);
	const ring = prog(f, F.leaks38 - 16, F.leaks38 + 14);
	const ok = lead(f, F.passed, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} gas={0.6} soil={1} asphalt={0} />
			<Recon />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{ring > 0 ? <ellipse cx={rx} cy={ry} rx={150 * ring + 40} ry={(150 * ring + 40) * 0.5} fill="none" stroke={ok > 0.5 ? colors.cyan : colors.ink} strokeWidth={4} strokeDasharray="14 10" opacity={0.9} /> : null}
			</svg>
			<Pop f={f} at={F.passed} style={{left: rx + 190, top: ry - 30}}>
				<Chip text="CAPPED AND LEAK TESTED · 2021" tone={colors.cyan} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 39–40: the materials, on the NTSB's own photographs ─────────────────────────────────────────────────────────
const ShotMaterial: React.FC<{d14: [number, number]; d16: [number, number]; d15: [number, number]}> = ({d14, d16, d15}) => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.material, CUT.spec, 12, 10);
	const a = f < CUT.delrin + 10;
	const b = f >= CUT.delrin && f < CUT.scg + 10;
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			{a ? (
				<AbsoluteFill style={{opacity: vis(f, CUT.material - 30, CUT.delrin + 10, 1, 10)}}>
					<Photo src={media('fig14_tower.png')} iw={d14[0]} ih={d14[1]} from={CUT.material} to={CUT.delrin + 10} focus={[0.5, 0.5]} z0={1.0} z1={1.14} credit="NTSB PIR-25-01 · FIG. 14 · INSIDE THE RETIRED TEE'S TOWER" />
					<Pop f={f} at={F.aldyl} style={{left: 96, top: 120}}>
						<Chip text="ALDYL A · DUPONT · 1982" tone={colors.amber} size={36} />
					</Pop>
				</AbsoluteFill>
			) : null}
			{b ? (
				<AbsoluteFill style={{opacity: vis(f, CUT.delrin, CUT.scg + 10, 10, 10)}}>
					<Photo src={media('fig16_delrin.png')} iw={d16[0]} ih={d16[1]} from={CUT.delrin} to={CUT.scg + 10} focus={[0.5, 0.5]} z0={1.0} z1={1.12} credit="NTSB PIR-25-01 · FIG. 16 · THE DELRIN INSERT'S FRACTURE FACE" />
					<Pop f={f} at={F.delrin} style={{left: 96, top: 120}}>
						<Chip text="DELRIN INSERT" tone={colors.amber} size={36} />
					</Pop>
				</AbsoluteFill>
			) : null}
			{f >= CUT.scg ? (
				<AbsoluteFill style={{opacity: vis(f, CUT.scg, CUT.spec, 10, 10)}}>
					<Photo src={media('fig15_scg.png')} iw={d15[0]} ih={d15[1]} from={CUT.scg} to={CUT.spec} focus={[0.5, 0.42]} z0={1.0} z1={1.16} credit="NTSB PIR-25-01 · FIG. 15 · SLOW CRACK GROWTH" />
					<Pop f={f} at={F.cracks40} style={{left: 96, top: 120}}>
						<Chip text="SLOW CRACK GROWTH" tone={colors.red} size={36} />
					</Pop>
					<Pop f={f} at={F.heat40} style={{left: 96, top: 184}}>
						<Chip text="FASTER WITH HEAT · NTSB" tone={colors.amber} size={30} />
					</Pop>
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};

/** The 100°F scale: a ground-temperature scale with only the specification line on it (no reading: none was taken). */
const Scale: React.FC<{f: number; o: number; land: number; pulse?: number[]}> = ({f, o, land, pulse = []}) => {
	const top = 170;
	const bot = 880;
	const x = 1480;
	const yOf = (t: number): number => bot - ((t - 30) / 90) * (bot - top);
	const lineK = lead(f, land, 14);
	const glow = Math.max(0, ...pulse.map((p) => flash(f, p, 0)));
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={x - 26} y={top - 30} width={360} height={bot - top + 70} fill="rgba(10,13,18,0.86)" stroke={colors.border} />
				<line x1={x} y1={top} x2={x} y2={bot} stroke={colors.ink} strokeWidth={3} />
				{[40, 50, 60, 70, 80, 90, 100, 110, 120].map((t) => (
					<line key={t} x1={x} y1={yOf(t)} x2={x + 22} y2={yOf(t)} stroke={colors.ink} strokeWidth={2} />
				))}
				{lineK > 0 ? <line x1={x - 14} y1={yOf(100)} x2={x - 14 + 330 * lineK} y2={yOf(100)} stroke={colors.amber} strokeWidth={5 + 4 * glow} /> : null}
			</svg>
			{[40, 60, 80, 120].map((t) => (
				<div key={t} style={{position: 'absolute', left: x + 32, top: yOf(t) - 17, ...T(28, {color: colors.ink})}}>{`${t}°F`}</div>
			))}
			<div style={{position: 'absolute', left: x + 32, top: yOf(100) - 74, opacity: lineK, ...T(36, {color: colors.amber, fontWeight: 700})}}>100°F (38°C)</div>
			<div style={{position: 'absolute', left: x + 32, top: yOf(100) + 12, opacity: lineK, ...T(26, {color: colors.amber})}}>GROUND MAX · SPEC</div>
			<div style={{position: 'absolute', left: x - 12, top: bot + 14, ...T(26, {color: colors.ink})}}>PIR-25-01 · 1.5.1</div>
		</div>
	);
};

// ── 41–43: the line ────────────────────────────────────────────────────────────────────────────────────────────
const SP_A: Cam = {pos: [-14, 7, -24], look: [-4, 3.4, 0], fov: 34};
const SP_B: Cam = {pos: [-12, 6, -19], look: [-3.5, 3.2, 0], fov: 34};
const ShotSpec: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.spec, cam: SP_A},
		{frame: CUT.drivers + 10, cam: SP_B},
	]);
	const k = vis(f, CUT.spec, CUT.drivers, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} soil={1} asphalt={0} />
			<Recon />
			<Pin cam={cam} at={[0, P.teeTop, -0.8]} text="ALDYL A TEE · DELRIN INSERT" o={lead(f, F.specs, 12)} dx={-40} dy={-150} tone={colors.amber} size={30} />
			<Scale f={f} o={lead(f, F.number41 - 6, 12)} land={F.hundred} pulse={[F.line42, F.measured]} />
		</AbsoluteFill>
	);
};

// ── 44–46: stress, temperature, the material itself; the capped tower at main pressure every hour ─────────────────
const D_A: Cam = {pos: [-16, 12, -40], look: [-10, 6, 4], fov: 38};
const D_C: Cam = {pos: [-3, 6.5, -19], look: [-2.5, 3.4, 1], fov: 34};
const D_B: Cam = {pos: [-8, 9, -30], look: [-6, 4, 2], fov: 36};
const ShotDrivers: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.drivers, cam: D_A},
		{frame: F.material44 + 20, cam: D_A},
		{frame: F.tower45 + 10, cam: D_B},
		{frame: F.hour - 6, cam: D_B},
		{frame: F.outside46 + 10, cam: D_C},
		{frame: CUT.end, cam: D_B},
	]);
	const k = vis(f, CUT.drivers, CUT.end + 10, 12, 10);
	const gas = Math.max(prog(f, F.stress44 - 10, F.stress44 + 12) * (1 - 0.4 * prog(f, F.temperature44, F.temperature44 + 20)), 0.6 * prog(f, F.material44, F.material44 + 10), prog(f, F.full45 - 10, F.full45 + 10));
	const heat = 0.15 + 0.55 * prog(f, F.temperature44 - 10, F.temperature44 + 20) - 0.3 * prog(f, F.material44, F.capped45) + 0.5 * prog(f, F.outside46 - 10, F.environment + 20);
	const steamLit = lead(f, F.temperature44, 12) * (1 - prog(f, F.material44, F.material44 + 20));
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} gas={gas} heat={Math.max(0, heat)} steamLit={steamLit} soil={1} asphalt={0} />
			<Recon />
			<Pin cam={cam} at={[0, 2.4, -0.8]} text="STRESS · MAIN PRESSURE" o={lead(f, F.stress44, 10) * (1 - prog(f, F.temperature44 - 6, F.temperature44 + 8))} dx={70} dy={-150} tone={colors.cyan} size={30} />
			<Pin cam={cam} at={[P.steam[0], P.steam[1] + P.steamR, -6]} text="TEMPERATURE · STEAM PIPE" o={lead(f, F.temperature44, 10) * (1 - prog(f, F.material44 - 6, F.material44 + 8))} dx={40} dy={-110} tone={colors.amber} size={30} />
			<Pin cam={cam} at={[0, P.teeTop, -0.8]} text="MATERIAL · EARLY ALDYL A" o={lead(f, F.material44, 10) * (1 - prog(f, F.capped45 - 6, F.capped45 + 8))} dx={-80} dy={-150} tone={colors.amber} size={30} />
			<div style={{position: 'absolute', right: 110, top: 120, opacity: lead(f, F.full45 - 8, 10) * (1 - prog(f, F.outside46 - 10, F.outside46 + 6)), background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '10px 20px 8px'}}>
				<div style={T(26, {color: colors.ink})}>IN THE CAPPED TOWER</div>
				<div style={T(64, {fontWeight: 700, color: colors.cyan})}>53 PSIG</div>
				<div style={T(26, {color: colors.ink})}>(365 kPa) · 24 H A DAY</div>
			</div>
			<Scale f={f} o={lead(f, F.outside46 - 6, 12)} land={F.outside46 - 20} pulse={[F.faster]} />
			<div style={{position: 'absolute', left: 96, bottom: 150, opacity: lead(f, F.outside46, 12)}}>
				<Chip text="SPECIFIED ENVIRONMENT · ILLUSTRATION" tone={colors.amber} size={30} />
			</div>
		</AbsoluteFill>
	);
};

const DIMS = {fig05_tees: [1934, 1267], fig14_tower: [1950, 1301], fig15_scg: [1430, 684], fig16_delrin: [1425, 1340]} as const;
const Fig5: React.FC = () => <ShotFig5 iw={DIMS.fig05_tees[0]} ih={DIMS.fig05_tees[1]} />;
const Mat: React.FC = () => <ShotMaterial d14={[...DIMS.fig14_tower]} d16={[...DIMS.fig16_delrin]} d15={[...DIMS.fig15_scg]} />;
export const act2a: SceneDef[] = [
		{id: 'a2-layers', from: CUT.layers, to: CUT.survey + 12, C: ShotLayers, cues: [{frame: F.steel29, sfx: 'relay_click', gainDb: -14}, {frame: F.slid, sfx: 'whoosh', gainDb: -16}, {frame: F.tee31, sfx: 'relay_click', gainDb: -14}, {frame: F.chocolate, sfx: 'relay_click', gainDb: -16}, {frame: F.steam32, sfx: 'relay_click', gainDb: -14}, {frame: F.two33, sfx: 'pen_scratch', gainDb: -16}, {frame: F.fifteen33, sfx: 'pen_scratch', gainDb: -14}]},
		{id: 'a2-survey', from: CUT.survey, to: CUT.retire + 12, C: ShotSurvey, cues: [{frame: F.february, sfx: 'stamp', gainDb: -14}, {frame: F.basement34, sfx: 'relay_click', gainDb: -14}]},
		{id: 'a2-retire', from: CUT.retire, to: CUT.fig5 + 12, C: ShotRetire, cues: [{frame: F.new35, sfx: 'relay_click', gainDb: -14}, {frame: F.cap36, sfx: 'relay_click', gainDb: -10}, {frame: F.full36, sfx: 'pressure_drop', gainDb: -20}]},
		{id: 'a2-fig5', from: CUT.fig5, to: CUT.soap + 12, C: Fig5, cues: [{frame: CUT.fig5, sfx: 'paper_slide', gainDb: -16}, {frame: F.standard, sfx: 'stamp', gainDb: -14}]},
		{id: 'a2-soap', from: CUT.soap, to: CUT.material + 12, C: ShotSoap, cues: [{frame: F.passed, sfx: 'relay_click', gainDb: -12}]},
		{id: 'a2-material', from: CUT.material, to: CUT.spec + 12, C: Mat, cues: [{frame: CUT.material, sfx: 'paper_slide', gainDb: -16}, {frame: CUT.delrin, sfx: 'paper_slide', gainDb: -16}, {frame: CUT.scg, sfx: 'paper_slide', gainDb: -16}]},
		{id: 'a2-spec', from: CUT.spec, to: CUT.drivers + 12, C: ShotSpec, cues: [{frame: F.hundred, sfx: 'stamp', gainDb: -10}, {frame: F.line42, sfx: 'transformer_hum', gainDb: -16}]},
		{id: 'a2-drivers', from: CUT.drivers, to: CUT.end + 10, C: ShotDrivers, cues: [{frame: F.stress44, sfx: 'relay_click', gainDb: -14}, {frame: F.temperature44, sfx: 'relay_click', gainDb: -14}, {frame: F.material44, sfx: 'relay_click', gainDb: -14}, {frame: F.faster, sfx: 'transformer_hum', gainDb: -16}]},
	];
