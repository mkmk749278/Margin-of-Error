import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, project, Tee3D, Vec3} from '../tee3d';
import {Chip, Pop, prog, T, vis} from '../kit';
import {around, box, Doc, Pin, PopChip, Recon} from '../shared';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';
import {Thermo} from './act4a';

// ACT IV part B, THE THREE THERMOMETERS AND THE FAILURE, 9:10–11:14 (treatment beats 9:40–11:45). The main's 0.39-in
// crack with start-stop bands (p. 71, W41); the retired tee's 1.9-in fracture, insert decomposed, cap gone (W41) on the
// hero; the marker ball collapsed (W07) and "rarely, if ever" (p. 71, W27); no number, "significantly elevated" (p. 71,
// W22); the gas path (RECONSTRUCTION); ignition undetermined (p. 33); the fire (p. 24); the valves with the times on a
// bar (p. 25) and their labels (fairness T7); finding 21 (p. 95, W48).

const W = 1920;
const H = 1080;

const F = {
	main104: wf(104, 'main'),
	new105: wf(105, 'new'),
	crack105: wf(105, 'crack'),
	half: wf(105, 'half'),
	startstop: wf(106, 'startstop'),
	expanding: wf(106, 'expanding'),
	went: wf(106, 'went'),
	small107: wf(107, 'small'),
	second108: wf(108, 'second'),
	retired108: wf(108, 'retired'),
	crack109: wf(109, 'crack'),
	two109: wf(109, 'two'),
	tower109: wf(109, 'tower'),
	insert110: wf(110, 'insert'),
	decomposed: wf(110, 'decomposed'),
	cap110: wf(110, 'cap'),
	gone: wf(110, 'gone'),
	path110: wf(110, 'path'),
	third: wf(111, 'third'),
	marker111: wf(111, 'marker'),
	seam: wf(112, 'seam'),
	ruptured: wf(112, 'ruptured'),
	heat112: wf(112, 'heat'),
	collapsed112: wf(112, 'collapsed'),
	collapsed113: wf(113, 'collapsed'),
	rarely: wf(113, 'rarely'),
	work113: wf(113, 'work'),
	number114: wf(114, 'number'),
	significantly: wf(115, 'significantly'),
	elevated: wf(115, 'elevated'),
	left116: wf(116, 'left'),
	soil116: wf(116, 'soil'),
	basement116: wf(116, 'basement'),
	conduits116: wf(116, 'conduits'),
	ignited: wf(117, 'ignited'),
	unknown: wf(117, 'unknown'),
	firefighters: wf(118, 'firefighters'),
	half118: wf(118, 'half'),
	deputy: wf(119, 'deputy'),
	forty119: wf(119, 'forty'),
	called120: wf(120, 'called'),
	five120: wf(120, 'five'),
	nineteen120: wf(120, 'nineteen'),
	thirty120: wf(120, 'thirty'),
	paved: wf(121, 'paved'),
	knew121: wf(121, 'knew'),
	water: wf(122, 'water'),
	cover: wf(122, 'cover'),
	six123: wf(123, 'six'),
	fifteen123: wf(123, 'fifteen'),
	hour123: wf(123, 'hour'),
	delay124: wf(124, 'delay'),
	effectively: wf(125, 'effectively'),
	delay125: wf(125, 'delay'),
};
const H114 = hold(114);
const H115 = hold(115);

const CUT = {
	main: sf(104) - 12,
	tee: sf(108) - 12,
	ball: sf(111) - 12,
	rare: sf(113) - 12,
	num: sf(114) - 12,
	path: sf(116) - 12,
	ign: sf(117) - 12,
	fire: sf(118) - 12,
	valves: sf(120) - 12,
	valvesB: sf(121) - 12,
	finding: sf(124) - 12,
	end: sf(126) - 12,
};
export const ACT4B_FROM = CUT.main;
export const ACT4B_TO = CUT.end;

// ── 104–107: the main's crack, p. 71 ──────────────────────────────────────────────────────────────────────────────
const L71MAIN = box(72, 146, 527, 176);
const L71BANDS = box(72, 209, 528, 255);
const ShotMain: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc foot={290} src="pir_p71.png" from={CUT.main} to={CUT.tee + 12} pushTo={F.crack105} focus={around(L71MAIN, L71BANDS)} hl={[{...L71MAIN, start: F.crack105 - 24, draw: F.half - F.crack105 + 50, steps: [wf(105, 'crack'), wf(105, 'half')]}, {...L71BANDS, start: F.startstop - 30, draw: F.went - F.startstop + 30, steps: [wf(106, 'startstop'), wf(106, 'expanding'), wf(106, 'steam')]}]} label="PIR-25-01 · P. 71" source="NTSB PIR-25-01, SECTION 2.4">
			<Pop f={f} at={F.half} style={{right: 110, bottom: 210}}>
				<Chip text="1 · THE MAIN · 0.39 IN (1 cm) CRACK" tone={colors.amber} size={36} />
			</Pop>
			<Pop f={f} at={F.small107} style={{right: 110, bottom: 150}}>
				<Chip text="TOO SMALL TO HAVE CONTRIBUTED · NTSB" tone={colors.ink} size={30} />
			</Pop>
		</Doc>
	);
};

// ── 108–110: the retired tee on the hero: the crack runs down the tower, the cap goes ──────────────────────────────
const RT_A: Cam = {pos: [-5, 7, -15], look: [0, 3, 0], fov: 32};
const RT_B: Cam = {pos: [-2.6, 5.2, -9.5], look: [0, 2.8, -0.4], fov: 32};
const ShotTee: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.tee, cam: RT_A},
		{frame: F.crack109, cam: RT_B},
		{frame: CUT.ball + 10, cam: RT_B},
	]);
	const k = vis(f, CUT.tee, CUT.ball + 12, 12, 10);
	const crack = prog(f, F.crack109 - 6, F.tower109 + 10);
	const cap = 1 - prog(f, F.cap110 - 6, F.gone + 16);
	const gas = 0.5 * lead(f, F.path110 - 10, 14);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={cap} crack={crack} newTee={1} gas={gas} heat={0.35} soil={1} asphalt={0} exposure={1.6} />
			<Recon />
			<Pop f={f} at={F.retired108} style={{left: 96, top: 120}}>
				<Chip text="2 · THE RETIRED TEE" tone={colors.amber} size={36} />
			</Pop>
			<Pin cam={cam} at={[0, 2.6, -0.9]} text="1.9 IN (4.8 cm) FRACTURE · NTSB" o={lead(f, F.two109, 10)} dx={90} dy={-60} tone={colors.red} size={30} />
			<Pop f={f} at={F.decomposed} style={{left: 96, top: 186}}>
				<Chip text="DELRIN INSERT · DECOMPOSED, BROKEN" tone={colors.red} size={30} />
			</Pop>
			<Pop f={f} at={F.gone} style={{left: 96, top: 240}}>
				<Chip text="CAP · GONE" tone={colors.red} size={30} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 111–112: the marker ball ─────────────────────────────────────────────────────────────────────────────────────
const B_A: Cam = {pos: [1, 7, -12], look: [5, 1.8, 3.2], fov: 32};
const B_B: Cam = {pos: [2.5, 5.2, -8], look: [5, 1.6, 3.2], fov: 32};
const ShotBall: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.ball, cam: B_A},
		{frame: CUT.rare + 10, cam: B_B},
	]);
	const k = vis(f, CUT.ball, CUT.rare + 12, 12, 10);
	const ball = 1 - prog(f, F.collapsed112 - 10, F.collapsed112 + 22);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={0} crack={1} newTee={1} ball={ball} heat={0.35} soil={1} asphalt={0} exposure={1.6} />
			<Recon />
			<Pop f={f} at={F.marker111} style={{left: 96, top: 120}}>
				<Chip text="3 · THE MARKER BALL · BURIED 2021" tone={colors.amber} size={36} />
			</Pop>
			<Pin cam={cam} at={[P.ball[0], P.ball[1] + 1, P.ball[2] - 1.4]} text="SEAM RUPTURED · INTERNAL PRESSURE" o={lead(f, F.ruptured, 10)} dx={80} dy={-120} tone={colors.red} size={30} />
			<Pop f={f} at={F.collapsed112} style={{left: 96, top: 186}}>
				<Chip text="COLLAPSED" tone={colors.red} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 113: "rarely, if ever", p. 71 ───────────────────────────────────────────────────────────────────────────────
const L71BALL = box(72, 299, 540, 345);
const L71RARE = box(72, 378, 531, 408);
const ShotRare: React.FC = () => (
	<Doc src="pir_p71.png" from={CUT.rare} to={CUT.num + 12} pushTo={F.rarely} focus={around(L71BALL, L71RARE)} hl={[{...L71RARE, start: F.collapsed113 - 20, draw: F.work113 - F.collapsed113 + 30, steps: [wf(113, 'collapsed'), wf(113, 'encountered')]}]} label="PIR-25-01 · P. 71" source="NTSB PIR-25-01, SECTION 2.4" />
);

// ── 114–115: no number; "significantly elevated" ───────────────────────────────────────────────────────────────
const L71CONC = box(72, 472, 528, 534);
const ShotNum: React.FC = () => {
	const f = useCurrentFrame();
	const split = F.significantly - 40;
	const kA = vis(f, CUT.num, split + 10, 12, 10);
	return (
		<AbsoluteFill>
			{f < split + 10 ? (
				<AbsoluteFill style={{opacity: kA, background: colors.void}}>
					<Tee3D width={W} height={H} cam={{pos: [-6, 9, -26], look: [-2, 4, 2], fov: 34}} cap={0} crack={1} newTee={1} ball={0} heat={0.6} soil={1} asphalt={0} exposure={1.5} />
					<Recon />
					<Thermo f={f} o={1} noteAt={F.number114} />
				</AbsoluteFill>
			) : null}
			{f >= split ? (
				<Doc src="pir_p71.png" from={split} to={CUT.path + 12} pushTo={F.significantly} focus={around(L71CONC, L71CONC)} hl={[{...L71CONC, start: F.significantly - 30, draw: F.elevated - F.significantly + 40, steps: [wf(115, 'safety'), wf(115, 'words'), wf(115, 'significantly'), wf(115, 'elevated')]}]} label="PIR-25-01 · P. 71" source="NTSB PIR-25-01, SECTION 2.4 · CONCLUSION" inF={10}>
					<PopChip at={F.significantly} text="SIGNIFICANTLY ELEVATED · NTSB" top={180} />
				</Doc>
			) : null}
		</AbsoluteFill>
	);
};
void H114;
void H115;

// ── 116: the gas path, tower → soil → conduits → basement (RECONSTRUCTION) ────────────────────────────────────────
const G_A: Cam = {pos: [-14, 20, -58], look: [-18, 8, 8], fov: 36};
const G_B: Cam = {pos: [-26, 18, -52], look: [-28, 9, 8], fov: 36};
const PATH: Vec3[] = [
	[0, 3.6, 0],
	[-6, 7, 4],
	[-16, 10, 9],
	[-28, 12, 12],
	[-37, 13.5, 14],
	[-45, 13.5, 30],
];
const ShotPath: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.path, cam: G_A},
		{frame: F.conduits116, cam: G_B},
		{frame: CUT.ign + 10, cam: G_B},
	]);
	const k = vis(f, CUT.path, CUT.ign + 12, 12, 10);
	const t = tween(f, F.left116 - 6, F.conduits116 + 20, 0, 1, ease.camera);
	const pts = PATH.map((p) => project(cam, p));
	const n = pts.length - 1;
	const upto = t * n;
	const drawn: [number, number][] = [];
	for (let i = 0; i <= n; i++) {
		if (i <= upto) drawn.push(pts[i]);
		else {
			const a = pts[i - 1];
			const b = pts[i];
			const r = upto - (i - 1);
			if (r > 0) drawn.push([a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]);
			break;
		}
	}
	const dash = (f * 1.2) % 40;
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={0} crack={1} newTee={1} ball={0} gas={0.8} heat={0.4} soil={1} asphalt={0} exposure={1.5} />
			<Recon />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{drawn.length > 1 ? <polyline points={drawn.map((p) => p.join(',')).join(' ')} fill="none" stroke={colors.cyan} strokeWidth={6} strokeDasharray="22 18" strokeDashoffset={-dash} strokeLinecap="round" /> : null}
			</svg>
			<Pin cam={cam} at={P.conduits[0]} text="CONDUITS → BUILDING 2 BASEMENT" o={lead(f, F.basement116, 12)} dx={-60} dy={-150} tone={colors.cyan} size={30} />
			<Pop f={f} at={F.left116} style={{left: 96, top: 120}}>
				<Chip text="GAS PATH · PER NTSB" tone={colors.cyan} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 117: ignition unknown, p. 33 ─────────────────────────────────────────────────────────────────────────────
const L33IGN = box(72, 320, 521, 366);
const ShotIgn: React.FC = () => (
	<Doc src="pir_p33.png" from={CUT.ign} to={CUT.fire + 12} pushTo={F.ignited} focus={around(L33IGN, L33IGN)} hl={[{...L33IGN, start: F.ignited - 20, draw: 40, steps: [wf(117, 'what'), wf(117, 'ignited'), wf(117, 'unknown')]}]} label="PIR-25-01 · P. 33" source="NTSB PIR-25-01, SECTION 1.8">
		<PopChip at={F.unknown} text="IGNITION SOURCE · NOT DETERMINED" top={180} />
	</Doc>
);

// ── 118–119: the fire, p. 24 ───────────────────────────────────────────────────────────────────────────────────
const L24SELF = box(108, 338, 532, 368);
const L24DEP = box(72, 433, 534, 478);
const ShotFire: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pir_p24.png" from={CUT.fire} to={CUT.valves + 12} pushTo={F.firefighters} focus={around(L24SELF, L24DEP)} hl={[{...L24SELF, start: F.firefighters - 20, draw: F.half118 - F.firefighters + 40, steps: [wf(118, 'firefighters'), wf(118, 'heard')]}, {...L24DEP, start: F.deputy - 20, draw: F.forty119 - F.deputy + 40, steps: [wf(119, 'deputy'), wf(119, 'flames'), wf(119, 'forty')]}]} label="PIR-25-01 · P. 24" source="NTSB PIR-25-01, SECTION 1.3.2">
			<Pop f={f} at={F.forty119} style={{right: 110, top: 180}}>
				<Chip text="FLAMES > 40 FT (12 m)" tone={colors.red} size={36} />
			</Pop>
		</Doc>
	);
};

// ── 120–123: the valves, p. 25, with the times on a bar ───────────────────────────────────────────────────────────
const L25ARR = box(72, 332, 537, 453);
const L25PAVED = box(72, 485, 531, 531);
const L25WATER = box(72, 548, 530, 594);
const mins = (h: number, m: number): number => h * 60 + m;
export const ValveBar: React.FC<{f: number; o: number}> = ({f, o}) => {
	const x0 = 260;
	const x1 = 1660;
	const a = mins(16, 55);
	const b = mins(18, 15);
	const xOf = (m: number): number => x0 + ((m - a) / (b - a)) * (x1 - x0);
	const ticks = [
		{m: a, at: CUT.valves, label: '4:55', tone: colors.red},
		{m: mins(17, 0), at: F.called120, label: '5:00 CALL', tone: colors.ink},
		{m: mins(17, 19), at: F.nineteen120, label: '5:19 ARRIVES', tone: colors.ink},
		{m: mins(17, 30), at: F.thirty120, label: '5:30 VALVE 1', tone: colors.ink},
		{m: b, at: F.fifteen123, label: '6:15 ISOLATED', tone: colors.cyan},
	];
	const head = interpolateKeys(f, [
		[CUT.valves, a],
		[F.called120, mins(17, 0)],
		[F.nineteen120, mins(17, 19)],
		[F.thirty120, mins(17, 30)],
		[F.fifteen123, b],
	]);
	const span = lead(f, F.hour123, 14);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={x0 - 60} y={880} width={x1 - x0 + 120} height={170} fill="rgba(10,13,18,0.92)" />
				<line x1={x0} y1={950} x2={x1} y2={950} stroke={colors.border} strokeWidth={4} />
				<line x1={x0} y1={950} x2={xOf(head)} y2={950} stroke={colors.amber} strokeWidth={4} />
				{ticks.map((t) => {
					const k = lead(f, t.at, 10);
					return k > 0 ? <line key={t.label} x1={xOf(t.m)} y1={932} x2={xOf(t.m)} y2={968} stroke={t.tone} strokeWidth={3} opacity={k} /> : null;
				})}
			</svg>
			<div style={{position: 'absolute', left: x0, top: 890, opacity: span, ...T(30, {color: colors.amber, fontWeight: 700})}}>1 H 20 MIN AFTER THE EXPLOSION</div>
			{ticks.map((t, i) => {
				const k = lead(f, t.at, 10);
				const up = i === 2;
				return k > 0 ? (
					<div key={t.label} style={{position: 'absolute', left: i === 4 ? xOf(t.m) - 300 : xOf(t.m) - 8, width: 300, textAlign: i === 4 ? 'right' : 'left', top: up ? 1010 : 980, opacity: k, ...T(26, {color: t.tone})}}>
						{t.label}
					</div>
				) : null;
			})}
		</div>
	);
};
const interpolateKeys = (f: number, keys: [number, number][]): number => {
	if (f <= keys[0][0]) return keys[0][1];
	for (let i = 1; i < keys.length; i++) {
		if (f <= keys[i][0]) {
			const [fa, va] = keys[i - 1];
			const [fb, vb] = keys[i];
			return va + (vb - va) * ease.camera((f - fa) / Math.max(1, fb - fa));
		}
	}
	return keys[keys.length - 1][1];
};
const ShotValves: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			{f < CUT.valvesB + 10 ? (
				<Doc foot={205} src="pir_p25.png" from={CUT.valves} to={CUT.valvesB + 10} pushTo={F.called120} focus={around(L25ARR, L25ARR)} hl={[{...L25ARR, start: F.nineteen120 - 40, draw: F.thirty120 - F.nineteen120 + 50, steps: [wf(120, 'mechanic'), wf(120, 'arrived'), wf(120, 'nineteen'), wf(120, 'closed'), wf(120, 'first'), wf(120, 'valve'), wf(120, 'thirty')]}]} label="PIR-25-01 · P. 25" source="NTSB PIR-25-01, SECTION 1.3.3" />
			) : null}
			{f >= CUT.valvesB ? (
				<Doc foot={205} src="pir_p25.png" from={CUT.valvesB} to={CUT.finding + 12} pushTo={F.paved} focus={around(L25PAVED, L25WATER)} hl={[{...L25PAVED, start: F.paved - 20, draw: 34, steps: [wf(121, 'paved'), wf(121, 'investigation'), wf(121, 'knew')]}, {...L25WATER, start: F.water - 20, draw: F.cover - F.water + 30, steps: [wf(122, 'water'), wf(122, 'determine'), wf(122, 'cover')]}]} label="PIR-25-01 · P. 25" source="NTSB PIR-25-01, SECTION 1.3.3" inF={10}>
					<PopChip at={F.paved} text="GAS VALVE · PAVED OVER" tone={colors.red} top={180} />
					<PopChip at={F.water} text="WATER VALVE · GAS COVER · REASON UNDETERMINED" top={246} />
				</Doc>
			) : null}
			<ValveBar f={f} o={vis(f, CUT.valves, CUT.finding + 12, 12, 10)} />
		</AbsoluteFill>
	);
};

// ── 124–125: finding 21, p. 95 ───────────────────────────────────────────────────────────────────────────────
const L95F21 = box(90, 87, 538, 133);
const ShotFinding: React.FC = () => (
	<Doc src="pir_p95.png" from={CUT.finding} to={CUT.end + 12} pushTo={F.effectively} focus={around(L95F21, L95F21)} hl={[{...L95F21, start: F.effectively - 30, draw: F.delay125 - F.effectively + 30, steps: [wf(125, 'effectively'), wf(125, 'maintained'), wf(125, 'delay')]}]} label="PIR-25-01 · P. 95" source="NTSB PIR-25-01, FINDING 21">
		<PopChip at={F.delay124} text="NTSB FINDING 21 · VALVES" top={180} />
	</Doc>
);

export const act4b: SceneDef[] = [
	{id: 'a4b-main', from: CUT.main, to: CUT.tee + 12, C: ShotMain, cues: [{frame: CUT.main, sfx: 'paper_slide', gainDb: -14}, {frame: F.crack105 - 24, sfx: 'highlighter', gainDb: -14}, {frame: F.startstop - 30, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a4b-tee', from: CUT.tee, to: CUT.ball + 12, C: ShotTee, cues: [{frame: F.crack109, sfx: 'metal_snap_sub', gainDb: -12}, {frame: F.cap110, sfx: 'relay_click', gainDb: -14}, {frame: F.path110, sfx: 'pressure_drop', gainDb: -18}]},
	{id: 'a4b-ball', from: CUT.ball, to: CUT.rare + 12, C: ShotBall, cues: [{frame: F.ruptured, sfx: 'relay_click', gainDb: -14}, {frame: F.collapsed112, sfx: 'metal_snap_sub', gainDb: -14}]},
	{id: 'a4b-rare', from: CUT.rare, to: CUT.num + 12, C: ShotRare, cues: [{frame: CUT.rare, sfx: 'paper_slide', gainDb: -14}, {frame: F.collapsed113 - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a4b-num', from: CUT.num, to: CUT.path + 12, C: ShotNum, cues: [{frame: F.number114, sfx: 'stamp', gainDb: -12}, {frame: F.significantly - 30, sfx: 'highlighter', gainDb: -12}]},
	{id: 'a4b-path', from: CUT.path, to: CUT.ign + 12, C: ShotPath, cues: [{frame: F.left116, sfx: 'pressure_drop', gainDb: -16}]},
	{id: 'a4b-ign', from: CUT.ign, to: CUT.fire + 12, C: ShotIgn, cues: [{frame: CUT.ign, sfx: 'paper_slide', gainDb: -14}]},
	{id: 'a4b-fire', from: CUT.fire, to: CUT.valves + 12, C: ShotFire, cues: [{frame: CUT.fire, sfx: 'paper_slide', gainDb: -14}, {frame: F.forty119, sfx: 'stamp', gainDb: -12}]},
	{id: 'a4b-valves', from: CUT.valves, to: CUT.finding + 12, C: ShotValves, cues: [{frame: F.called120, sfx: 'quartz_tick', gainDb: -12}, {frame: F.nineteen120, sfx: 'quartz_tick', gainDb: -12}, {frame: F.thirty120, sfx: 'quartz_tick', gainDb: -12}, {frame: F.paved, sfx: 'stamp', gainDb: -12}, {frame: F.fifteen123, sfx: 'quartz_tick', gainDb: -10}]},
	{id: 'a4b-finding', from: CUT.finding, to: CUT.end + 12, C: ShotFinding, cues: [{frame: CUT.finding, sfx: 'paper_slide', gainDb: -14}, {frame: F.effectively - 30, sfx: 'highlighter', gainDb: -12}]},
];
