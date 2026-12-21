import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease} from '../../../../lib/remotion/motion';
import {Cam, camOn, Caravan3D, project, Vec3} from '../caravan3d';
import {clamp, Honesty, media, mono, prog, T} from '../kit';
import {sf, wf} from '../timing';
import {SceneDef} from './types';
import {ACT2_FROM} from './act2';
import {B445, chipStyle, DocCam, HANGAR, LETTER, Loupe, Mount, NOSE, P1989, page, Parts, PFR, Pop, pulses, RAMP_FRONT, Readout, Source, Stage} from './act3';

// ACT I, after the cold open: the flight, who was aboard, the operator, the report and the regulator, the two numbers
// and the open question; sentences 11–18 (treatment beats 0:50–1:15; film 0:52–1:34). Pictures: the 3D airplane
// (RECONSTRUCTION), Bering Air's hangar at Nome (2018, public domain), the report's cover (AIR-26-05, 03 JUL 2026),
// the NTSB's letter to the FAA of 30 JUL 2026 (A-26-64/65), the flight report for 445 (docket Ops. Att. 14) and the
// first recommendation letter (A-89-135, 1989). Claims C01, C03, C04, C46, C76.

const W = 1920;
const H = 1080;

const F = {
	sixth11: wf(11, 'sixth'),
	february11: wf(11, 'february'),
	twenty11: wf(11, 'twenty'),
	twentyFive11: wf(11, 'twenty-five'),
	scheduled12: wf(12, 'scheduled'),
	commuter12: wf(12, 'commuter'),
	flight12: wf(12, 'flight'),
	unalakleet12: wf(12, 'unalakleet'),
	nome12: wf(12, 'nome'),
	across12: wf(12, 'across'),
	norton12: wf(12, 'norton'),
	one12: wf(12, 'one'),
	pilot12: wf(12, 'pilot'),
	nine12: wf(12, 'nine'),
	passengers12: wf(12, 'passengers'),
	oneEngine12: wf(12, 'one', 1),
	engine12: wf(12, 'engine'),
	then13: wf(13, 'then'),
	n13: wf(13, 'n'),
	found13: wf(13, 'found'),
	bering13: wf(13, 'bering'),
	only13: wf(13, 'only'),
	carrying13: wf(13, 'passenger-carrying'),
	operator13: wf(13, 'operator'),
	region13: wf(13, 'region'),
	n14: wf(14, 'n'),
	americas14: wf(14, "america's"),
	accident14: wf(14, 'accident'),
	investigator14: wf(14, 'investigator'),
	released14: wf(14, 'released'),
	final14: wf(14, 'final'),
	report14: wf(14, 'report'),
	july14: wf(14, 'july'),
	twenty14: wf(14, 'twenty'),
	twentySix14: wf(14, 'twenty-six'),
	findings15: wf(15, 'findings'),
	reach15: wf(15, 'reach'),
	f15: wf(15, 'f'),
	u15: wf(15, 'u'),
	aviation15: wf(15, 'aviation'),
	regulator15: wf(15, 'regulator'),
	too15: wf(15, 'too'),
	airplane16: wf(16, 'airplane'),
	recorded16: wf(16, 'recorded'),
	one16: wf(16, 'one'),
	number16: wf(16, 'number'),
	paper17: wf(17, 'paper'),
	said17: wf(17, 'said'),
	another17: wf(17, 'another'),
	where18: wf(18, 'where'),
	margin18: wf(18, 'margin'),
	out18: wf(18, 'out'),
	wing18: wf(18, 'wing'),
	paper18: wf(18, 'paper'),
	rulebook18: wf(18, 'rulebook'),
};

const CUT = {
	start: sf(11) - 8, // the cold open's last frame (open.tsx CUT.end)
	hangar: sf(13) - 8,
	cover: sf(14) - 8,
	letter: sf(15) - 8,
	numbers: sf(16) - 8,
	three: sf(18) - 8,
	end: ACT2_FROM,
};

const fadeIn = (f: number, a: number, n = 8): number => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 8): number => 1 - interpolate(f, [b - n, b], [0, 1], clamp);
const shotO = (f: number, from: number, to: number): number => Math.min(from === CUT.start ? 1 : fadeIn(f, from, 8), to === CUT.end ? 1 : fadeOut(f, to + 8, 8));

// ── K1 · 0:52 the sixth of February: the flight, who was aboard, one engine ──────────────────────────────────────
/** Seats of the 208B as flown (one pilot, nine passengers, AIR-26-05 1.1): a plan view, lit on their words. */
const SEATS: [number, number][] = [
	[0, 0], // the pilot, front left
	[1, 0], [1, 1.2], [2, 0], [2, 1.2], [3, 0], [3, 1.2], [4, 0], [4, 1.2], [5, 0.6],
];
const SeatPlan: React.FC<{f: number}> = ({f}) => {
	const x0 = 74;
	const y0 = 64;
	const dx = 76;
	const dy = 58;
	const paxAt = (i: number): number => F.nine12 - 10 + (i - 1) * Math.round((F.passengers12 + 22 - F.nine12) / 9);
	return (
		<div style={{position: 'absolute', left: 72, bottom: 120, opacity: lead(f, F.one12 - 8, 10), background: 'rgba(8,12,18,0.9)', border: `1px solid ${colors.border}`, padding: '14px 18px 12px'}}>
			<div style={T(26, {color: colors.ink, letterSpacing: 2})}>N321BA · AS FLOWN · NTSB AIR-26-05</div>
			<svg width={520} height={200} style={{display: 'block', marginTop: 6}}>
				<path d="M 30 40 L 470 40 Q 500 40 500 70 L 500 150 Q 500 180 470 180 L 30 180 Q 10 180 10 150 L 10 70 Q 10 40 30 40 Z" fill="none" stroke={colors.border} strokeWidth={2} />
				{SEATS.map(([c, r], i) => {
					const at = i === 0 ? F.pilot12 : paxAt(i);
					const k = lead(f, at, 6);
					const tone = i === 0 ? colors.cyan : colors.amber;
					return (
						<rect key={i} x={x0 + c * dx - 24} y={y0 + r * dy - 4} width={48} height={44} rx={6} fill={k > 0 ? tone : 'none'} fillOpacity={0.25 + 0.6 * k} stroke={k > 0 ? tone : colors.sub} strokeWidth={2 + 2 * flash(f, at, 0)} />
					);
				})}
			</svg>
			<div style={{display: 'flex', gap: 28, ...T(30, {color: colors.ink})}}>
				<span style={{opacity: lead(f, F.pilot12, 8)}}>
					<span style={{color: colors.cyan, fontWeight: 700}}>1</span> PILOT
				</span>
				<span style={{opacity: lead(f, F.nine12, 8)}}>
					<span style={{color: colors.amber, fontWeight: 700}}>{Math.round(interpolate(f, [F.nine12 - 10, F.passengers12 + 22], [1, 9], clamp))}</span> PASSENGERS
				</span>
				<span style={{opacity: lead(f, F.oneEngine12, 8)}}>
					<span style={{color: colors.cyan, fontWeight: 700}}>1</span> ENGINE
				</span>
			</div>
		</div>
	);
};
const ShotFlight: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const keys: {frame: number; cam: Cam}[] = [
		{frame: CUT.start, cam: {pos: [-20, 7.0, 32], look: [-0.4, 2.2, 0], fov: 34}},
		{frame: F.february11, cam: {pos: [-17, 5.8, 28], look: [-0.4, 2.2, 0], fov: 34}},
		{frame: F.unalakleet12, cam: {pos: [-13, 4.6, 22], look: [-0.2, 2.2, 0], fov: 34}},
		{frame: F.across12, cam: {pos: [-11, 7.0, 23], look: [-0.1, 2.0, 0], fov: 36}},
		{frame: F.norton12, cam: {pos: [-9, 9.5, 24], look: [0, 1.8, 0], fov: 38}},
		{frame: F.pilot12, cam: {pos: [6, 6.2, 12], look: [2.2, 2.2, 0], fov: 34}},
		{frame: F.passengers12, cam: {pos: [2, 6.8, 13], look: [-0.6, 2.1, 0], fov: 35}},
		{frame: F.engine12, cam: {pos: [10.5, 3.2, 8.5], look: [3.4, 2.0, 0], fov: 33}},
	];
	const cam = camOn(f, keys);
	const [nx, ny] = project(cam, NOSE);
	const ek = lead(f, F.engine12, 8);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.start, CUT.hangar)}}>
			<AbsoluteFill style={{filter: 'brightness(0.95)'}}>
				<Caravan3D width={W} height={H} cam={cam} air={{frame: f, pitch: 2, speed: 55}} prop={(f * 0.9) % (Math.PI * 2)} />
			</AbsoluteFill>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.sixth11, 10), transform: `scale(${bump(f, fps, F.twentyFive11 + 2, 0.05).toFixed(4)})`, transformOrigin: '0 50%'}}>
				<Parts f={f} parts={[{text: '06', at: F.sixth11}, {text: ' FEB', at: F.february11}, {text: ' 20', at: F.twenty11}, {text: '25', at: F.twentyFive11, tone: colors.amber}]} size={40} />
			</div>
			<div style={{position: 'absolute', left: 72, top: 140, opacity: lead(f, F.scheduled12, 10)}}>
				<Parts
					f={f}
					parts={[
						{text: '14 CFR PART 135', at: F.scheduled12},
						{text: ' · BERING AIR', at: F.commuter12},
						{text: ' · FLIGHT 445', at: F.flight12, tone: colors.cyan},
					]}
				/>
			</div>
			<div style={{position: 'absolute', left: 72, top: 206, opacity: lead(f, F.unalakleet12, 10)}}>
				<Parts f={f} parts={[{text: 'PAUN', at: F.unalakleet12, tone: colors.cyan}, {text: ' → PAOM', at: F.nome12, tone: colors.cyan}, {text: ' · NORTON SOUND', at: F.norton12}]} />
			</div>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: ek}}>
				<circle cx={nx} cy={ny} r={70 + 14 * flash(f, F.engine12, 0)} fill="none" stroke={colors.cyan} strokeWidth={4} />
			</svg>
			<SeatPlan f={f} />
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── K2 · 1:03 the only passenger-carrying operator in the region (finding 18) ────────────────────────────────────
const ShotOperator: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const keys = [
		{at: CUT.hangar, k: 1.12, x: 60, y: 20},
		{at: F.then13, k: 1.1, x: 55, y: 18},
		{at: F.found13, k: 1.08, x: 40, y: 12},
		{at: F.bering13, k: 1.18, x: 100, y: 30},
		{at: F.only13, k: 1.1, x: 50, y: 8},
		{at: F.region13, k: 1.0, x: 0, y: 0},
	];
	let k = keys[0].k;
	let dx = keys[0].x;
	let dy = keys[0].y;
	for (let i = 1; i < keys.length; i++) {
		const t = interpolate(f, [keys[i].at - 30, keys[i].at], [0, 1], {...clamp, easing: ease.camera});
		if (t <= 0) break;
		k += (keys[i].k - k) * t;
		dx += (keys[i].x - dx) * t;
		dy += (keys[i].y - dy) * t;
	}
	k *= 1 + 0.00015 * (f - CUT.hangar);
	const mw = 1240;
	const mh = (HANGAR.h / HANGAR.crop) * mw;
	const ps = mw / HANGAR.crop;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.hangar, CUT.cover), overflow: 'hidden'}}>
			<Img src={media('hangar_nome.jpg')} style={{position: 'absolute', left: -80, top: -60, width: W + 160, height: H + 120, objectFit: 'cover', filter: 'blur(22px) brightness(0.32) saturate(0.8)'}} />
			<div style={{position: 'absolute', left: (W - mw) / 2, top: (H - mh) / 2 + 30, width: mw, height: mh, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.65)', border: `1px solid ${colors.border}`}}>
				<Img src={media('hangar_nome.jpg')} style={{position: 'absolute', left: 0, top: 0, width: HANGAR.w * ps, height: HANGAR.h * ps, transformOrigin: '50% 50%', transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${k.toFixed(4)})`, filter: 'brightness(0.86) saturate(0.92)'}} />
			</div>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 25%, rgba(10,13,18,0) 70%, rgba(10,13,18,0.6) 100%)'}} />
			<div style={{position: 'absolute', left: 72, top: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>BERING AIR HANGAR · NOME · FILE PHOTO 30 OCT 2018</div>
			<Pop f={f} at={F.n13} style={{right: 96, top: 64}}>
				<Parts f={f} parts={[{text: 'NTSB AIR-26-05', at: F.n13}, {text: ' · FINDING 18', at: F.found13, tone: colors.amber}, {text: ' · P. 68', at: F.operator13}]} />
			</Pop>
			<div style={{position: 'absolute', right: 96, bottom: 120, opacity: lead(f, F.only13, 10), transform: `scale(${bump(f, fps, F.region13 + 2, 0.05).toFixed(4)})`, transformOrigin: '100% 50%'}}>
				<Parts f={f} parts={[{text: 'PASSENGER OPERATORS IN THE REGION: ', at: F.only13}, {text: '1', at: F.carrying13, tone: colors.amber}]} size={36} />
			</div>
			<div style={{position: 'absolute', left: 72, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>PHOTO U.S. HOUSE OF REPRESENTATIVES · PUBLIC DOMAIN · VIA WIKIMEDIA COMMONS</div>
		</AbsoluteFill>
	);
};

// ── K3 · 1:10 the final report, 03 JUL 2026 (the cover as published) ────────────────────────────────────────────
const COVER = {w: 1700, h: 2200};
const ShotCover: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.cover, CUT.letter)}}>
			<DocCam
				f={f}
				page={COVER}
				content={page('air2605_cover.png', COVER.w, COVER.h)}
				from={CUT.cover}
				keys={[
					{x: 60, y: 120, w: 1580, h: 1250, at: CUT.cover},
					{x: 120, y: 220, w: 1200, h: 900, at: F.americas14},
					{x: 150, y: 380, w: 960, h: 380, at: F.final14},
					{x: 150, y: 260, w: 700, h: 200, at: F.july14},
				]}
				hl={[
					{x: 195, y: 436, w: 703, h: 79, at: F.final14, draw: 24},
					{x: 195, y: 615, w: 597, h: 79, at: F.report14, draw: 24},
					{x: 195, y: 324, w: 191, h: 51, at: F.july14, draw: 18},
				]}
				rings={[{x: 185, y: 316, w: 211, h: 67, at: F.twentySix14, tone: colors.amber}]}
				label="NTSB · AIR-26-05"
				source="FINAL REPORT · NTSB.GOV"
				sourcePulse={[F.n14, F.accident14, F.investigator14, F.released14]}
			>
				<Pop f={f} at={F.released14} style={{right: 96, bottom: 110}}>
					<Parts f={f} parts={[{text: 'RELEASED', at: F.released14}, {text: ' 30 JUL', at: F.july14, tone: colors.amber}, {text: ' 20', at: F.twenty14, tone: colors.amber}, {text: '26', at: F.twentySix14, tone: colors.amber}, {text: ' · DATED 03 JUL', at: F.twentySix14 + 24}]} size={34} />
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── K4 · 1:17 the NTSB's letter to the FAA, 30 JUL 2026 (A-26-64 and -65) ──────────────────────────────────────
const ShotLetter: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.letter, CUT.numbers)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/rec_2026.png', LETTER.w, LETTER.h)}
				from={CUT.letter}
				keys={[
					{x: 100, y: 200, w: 1080, h: 900, at: CUT.letter},
					{x: 120, y: 280, w: 760, h: 240, at: F.f15},
					{x: 200, y: 880, w: 960, h: 200, at: F.regulator15},
				]}
				hl={[
					{x: 146, y: 432, w: 366, h: 38, at: F.f15},
					{x: 258, y: 981, w: 828, h: 38, at: F.regulator15, draw: 24},
					{x: 258, y: 1012, w: 860, h: 38, at: F.too15, draw: 20},
				]}
				rings={[
					{x: 138, y: 304, w: 176, h: 52, at: F.findings15, tone: colors.amber},
					{x: 248, y: 912, w: 890, h: 54, at: F.aviation15, tone: colors.cyan},
				]}
				label="NTSB LETTER TO THE FAA · A-26-64 AND -65"
				source="30 JUL 2026 · NTSB.GOV"
				sourcePulse={[F.reach15, F.u15]}
			/>
		</AbsoluteFill>
	);
};

// ── K5 · 1:22 the airplane recorded one number; the paper said another ─────────────────────────────────────────
const ShotNumbers: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.numbers, CUT.three)}}>
			<Stage
				f={f}
				keys={[
					{frame: CUT.numbers, cam: RAMP_FRONT},
					{frame: F.recorded16, cam: {pos: [9.5, 2.6, 7.4], look: [2.2, 2.2, 0], fov: 34}},
					{frame: F.one16, cam: {pos: [9.0, 2.5, 6.9], look: [2.5, 2.2, 0], fov: 33}},
					{frame: F.paper17, cam: {pos: [8.2, 3.6, 10.5], look: [0.4, 2.0, 0], fov: 36}},
				]}
				xray={0.3 * lead(f, F.recorded16, 12)}
				fuel={0.4 + 0.3 * lead(f, F.number16, 12)}
			/>
			<Readout f={f} at={F.airplane16} title="FUEL · G1000 RECORD" keys={[{frame: F.recorded16 - 6, value: 0}, {frame: F.number16 + 6, value: 1464}]} sub="THE AIRPLANE · NTSB AIR-26-05" x={96} y={150} size={88} />
			<Loupe f={f} src="pfr_445.png" pg={PFR} region={{x: B445.fuel.x - 40, y: B445.fuel.y - 30, w: 300, h: 100}} x={96} y={560} scale={2.1} at={F.paper17} hlAt={F.said17} ringAt={F.another17} label="FUEL · FLIGHT REPORT 445 · OPS. ATT. 14" />
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── K6 · 1:25 the question: the wing, the paper or the rulebook ─────────────────────────────────────────────────
const WING: Vec3 = [0.3, 3.05, 4.2];
const ShotThree: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.three, cam: {pos: [-9, 6.5, 15], look: [0, 2.4, 1.2], fov: 36}},
		{frame: F.margin18, cam: {pos: [-8, 7.2, 14], look: [0, 2.6, 1.8], fov: 35}},
		{frame: F.wing18, cam: {pos: [-5.5, 7.8, 11], look: [0.3, 2.9, 3.0], fov: 34}},
		{frame: F.rulebook18 + 30, cam: {pos: [-7.5, 8.6, 14], look: [0.2, 2.6, 2.0], fov: 36}},
	]);
	const [wx, wy] = project(cam, WING);
	const wk = lead(f, F.wing18, 8);
	const tks = 0.8 * wk * (1 - 0.4 * prog(f, F.paper18, F.paper18 + 20));
	const dim = 1 - 0.25 * prog(f, F.paper18 - 10, F.paper18 + 10);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.three, CUT.end)}}>
			<AbsoluteFill style={{filter: `brightness(${dim.toFixed(3)})`}}>
				<Caravan3D width={W} height={H} cam={cam} snowFrame={f} tks={tks} />
			</AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: wk}}>
				<ellipse cx={wx} cy={wy} rx={190 + 20 * flash(f, F.wing18, 0)} ry={70} fill="none" stroke={colors.cyan} strokeWidth={4} />
			</svg>
			<div style={{position: 'absolute', left: wx - 420, top: wy + 80, opacity: wk}}>
				<span style={{...chipStyle(colors.ink, 34), fontWeight: 700}}>THE WING</span>
			</div>
			<Mount f={f} src="pfr_445.png" pg={PFR} x={1170} y={130} w={300} at={F.paper18} tilt={-8} />
			<div style={{position: 'absolute', left: 1170, top: 540, opacity: lead(f, F.paper18, 8)}}>
				<span style={{...chipStyle(colors.ink, 26), fontWeight: 700, boxShadow: `0 0 ${(14 * flash(f, F.paper18, 0)).toFixed(1)}px ${colors.ink}`}}>THE PAPER</span>
			</div>
			<Mount f={f} src="docs/rec_1989.png" pg={P1989} x={1510} y={130} w={300} at={F.rulebook18} tilt={-8} />
			<div style={{position: 'absolute', left: 1510, top: 540, opacity: lead(f, F.rulebook18, 8)}}>
				<span style={{...chipStyle(colors.ink, 26), fontWeight: 700, boxShadow: `0 0 ${(14 * flash(f, F.rulebook18, 0)).toFixed(1)}px ${colors.ink}`}}>THE RULE · 135.63(c)</span>
			</div>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.where18, 10), boxShadow: `0 0 ${(12 * pulses(f, [F.margin18, F.out18])).toFixed(1)}px ${colors.amber}`}}>
				<span style={chipStyle(colors.ink, 26)}>FLIGHT 445 · N321BA · 06 FEB 2025</span>
			</div>
			<Source text="NTSB AIR-26-05 · DOCKET ANC25MA018 · NTSB LETTER A-89-135" style={{left: 72, bottom: 64, top: 'auto'}} />
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

const sc = (id: string, from: number, to: number, C: React.FC, cues: SceneDef['cues'] = []): SceneDef => ({id, from: from - 2, to: to === CUT.end ? to : to + 8, C, cues});
export const act1: SceneDef[] = [
	sc('a1-flight', CUT.start + 2, CUT.hangar, ShotFlight, [
		{frame: F.sixth11, sfx: 'quartz_tick', gainDb: -16},
		{frame: F.unalakleet12, sfx: 'relay_click', gainDb: -18},
		{frame: F.pilot12, sfx: 'relay_click', gainDb: -16},
		{frame: F.nine12, sfx: 'quartz_tick', gainDb: -16},
		{frame: F.engine12, sfx: 'relay_click', gainDb: -14},
	]),
	sc('a1-operator', CUT.hangar, CUT.cover, ShotOperator, [
		{frame: CUT.hangar, sfx: 'paper_slide', gainDb: -18},
		{frame: F.carrying13, sfx: 'stamp', gainDb: -14},
	]),
	sc('a1-cover', CUT.cover, CUT.letter, ShotCover, [
		{frame: CUT.cover, sfx: 'paper_slide', gainDb: -16},
		{frame: F.final14 - 14, sfx: 'highlighter', gainDb: -16},
		{frame: F.july14 - 14, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a1-letter', CUT.letter, CUT.numbers, ShotLetter, [
		{frame: CUT.letter, sfx: 'paper_slide', gainDb: -16},
		{frame: F.regulator15 - 14, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a1-numbers', CUT.numbers, CUT.three, ShotNumbers, [
		{frame: F.number16 + 6, sfx: 'quartz_tick', gainDb: -14},
		{frame: F.said17 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a1-three', CUT.three, CUT.end, ShotThree, [
		{frame: F.wing18, sfx: 'relay_click', gainDb: -16},
		{frame: F.paper18, sfx: 'paper_slide', gainDb: -16},
		{frame: F.rulebook18, sfx: 'stamp', gainDb: -12},
	]),
];
export const ACT1_FROM = CUT.start;
export const ACT1_TO = CUT.end;
export const Act1: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{act1
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
void mono;
