import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, comma, Honesty, media, Num, Pop, T, vis} from '../kit';
import {TwoHulls} from '../ends';
import {Pile} from '../folders';
import {MailRack, RowTag, SLOTS, GAP, slotX} from '../mailrack';
import {SeaMap} from '../seamap';
import {Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, project, smooth} from '../three';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT IV, THE MESSAGES, 8:22-12:04 (scenes/picture_plan.md P79-P110). The hull changed; the silence carried over. Signature 3:
// the rack again, and this time the envelope arrives, too late. Then Canada: three facts that stop at one department. The
// Canadian board's report is Crown copyright: its findings are credited in words, none of its pictures is used. The lawyer
// is never named. Claims: T22-T32, T40, T46, T56-T59, T64-T67, T72, T74, T81-T84, T95, T101, T102.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const TSB = 'TRANSPORTATION SAFETY BOARD OF CANADA · M23A0169';

const CUT = {
	three: sf(107) - 16,
	light: sf(109) - 14,
	four: sf(110) - 14,
	told: sf(111) - 14,
	retired: sf(112) - 14,
	queue: sf(114) - 14,
	diving: wf(114, 'people') - 14,
	ends: sf(115) - 14,
	over: sf(117) - 14,
	late: sf(118) - 14,
	lists: sf(120) - 14,
	noact: sf(123) - 14,
	name: sf(124) - 14,
	knew: sf(126) - 14,
	letter: sf(127) - 14,
	refuse: sf(128) - 14,
	design: sf(129) - 12,
	neither: sf(130) - 14,
	john: sf(132) - 14,
	canada: sf(133) - 14,
	policy: sf(134) - 14,
	ship: sf(137) - 14,
	oversight: sf(139) - 14,
	however: sf(140) - 14,
	mission: sf(141) - 16,
	talk: sf(142) - 14,
	facts: sf(143) - 14,
	back: sf(147) - 14,
	next: sf(148) - 14,
	noproc: sf(149) - 14,
	outside: sf(151) - 14,
	wrong: sf(152) - 16,
	letterLaw: sf(154) - 14,
	bahamas: sf(155) - 14,
	falsehood: sf(156) - 14,
	fair: sf(157) - 14,
	thirteen: sf(158) - 14,
	end: sf(160) - 20,
};

// ── 8:22 the same hull ──────────────────────────────────────────────────────────────────────────────────────────
const ShotThree: React.FC = () => {
	const f = useCurrentFrame();
	const v = interpolate(f, [wf(107, 'down') - 10, wf(107, 'feet') + 4], [0, 12336], {...clamp, easing: ease.camera});
	const d = v / 12336;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.three, CUT.light, 14, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [10.5, -2.4, 9], look: [2.2, 0.4, -1.4], fov: 36}, {pos: [8, -3.6, 14], look: [2.4, 0.6, -2.2], fov: 36}, smooth((f - CUT.three) / (CUT.light - CUT.three)))} fall={f * 0.02 + d * 55} deep={0.1 + 0.9 * smooth(d * 1.4)} lamps={0.4 + 0.6 * d} pitch={-14 + 1.2 * Math.sin(f / 60)} roll={1.5 * Math.sin(f / 85)} />
			<Illustration />
			<Pop f={f} at={wf(107, 'same')} style={{left: 96, bottom: 150}}>
				<Chip text="THE FIRST HULL · 17 APR 2019" size={42} />
			</Pop>
			<div style={{position: 'absolute', right: 110, bottom: 150, background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.cyan}`, padding: '12px 28px', opacity: lead(f, wf(107, 'down'), 14), textAlign: 'right'}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.cyan} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, wf(108, 'deep'), 16)})}>3,760 m</div>
			</div>
		</AbsoluteFill>
	);
};
/** The board's own photograph of the crack, found in the dark by a light. */
const ShotLight: React.FC = () => {
	const f = useCurrentFrame();
	const on = wf(109, 'light');
	const saw = wf(109, 'saw');
	const x = interpolate(f, [on - 6, wf(109, 'lining'), wf(109, 'crack')], [22, 52, 71], {...clamp, easing: ease.camera});
	const y = interpolate(f, [on - 6, wf(109, 'lining'), wf(109, 'crack')], [48, 40, 54], {...clamp, easing: ease.camera});
	const r = interpolate(f, [on - 8, on + 16, saw, wf(109, 'crack') + 24], [0, 15, 18, 60], clamp);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.light, CUT.four, 12, 12)}}>
			<Photo src={media('photos/hull1_crack.jpg')} iw={808} ih={342} from={CUT.light} to={CUT.four} focus={[0.7, 0.52]} z0={1.0} z1={1.14} credit="FIRST HULL, PHOTOGRAPHED LATER · U.S. COAST GUARD REPORT" />
			<AbsoluteFill style={{background: `radial-gradient(circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(255,226,170,0.16) 0%, rgba(4,6,9,0) ${(r * 0.55).toFixed(1)}%, rgba(4,6,9,0.93) ${r.toFixed(1)}%)`}} />
			<Pop f={f} at={wf(109, 'month')} style={{left: 96, top: 80}}>
				<Chip text="29 MAY 2019" size={46} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotFour: React.FC = () => <Doc src="pages/roi_p161.jpg" from={CUT.four} to={CUT.told} pushTo={wf(110, 'said')} focus={{x: 330, y: 1590, w: 1320, h: 350}} hl={[{x: 335, y: 1665, w: 772, h: 46, start: CUT.four + 4, draw: 26}, {x: 532, y: 1847, w: 864, h: 46, start: wf(110, 'ran') - 10, draw: 52}]} label="4.22.17" source={`${ROI}P. 153`} />;
const ShotTold: React.FC = () => <Doc src="pages/roi_p162.jpg" from={CUT.told} to={CUT.retired} pushTo={wf(111, 'found')} focus={{x: 430, y: 1850, w: 1220, h: 230}} hl={[{x: 1317, y: 1927, w: 293, h: 46, start: wf(111, 'company') - 10, draw: 24}, {x: 445, y: 1973, w: 480, h: 46, start: wf(111, 'no') - 8, draw: wf(111, 'authority') - wf(111, 'no') + 12}]} label="4.22.20.1" source={`${ROI}P. 154`} />;
const ShotRetired: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.retired} to={CUT.queue} focus={[0.5, 0.45]} z0={1.3} z1={1.0} credit="FIRST TITAN HULL · USCG / DVIDS" />
			<AbsoluteFill style={{background: colors.void, opacity: 0.55 * lead(f, wf(113, 'never') + 10, 40)}} />
		</AbsoluteFill>
	);
};
const DONE = Array.from({length: 11}, () => 1);
const ShotQueue: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.queue) / (CUT.diving - CUT.queue));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.queue, CUT.diving, 12, 12)}}>
			<Pile width={W} height={H} cam={mixCam({pos: [4.4, 1.9, 7.6], look: [0, 0.8, 0], fov: 34}, {pos: [2.2, 1.2, 6.2], look: [-0.2, 0.5, 0], fov: 34}, k)} land={DONE} />
			<Pop f={f} at={wf(114, 'eighteen')} style={{right: 130, bottom: 130}}>
				<Chip text="2018" size={64} />
			</Pop>
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotDiving: React.FC = () => <Doc src="pages/roi_p157.jpg" from={CUT.diving} to={CUT.ends} pushTo={wf(114, 'diving')} focus={{x: 330, y: 240, w: 1340, h: 260}} hl={[{x: 475, y: 327, w: 1182, h: 46, start: wf(114, 'people') - 6, draw: 46}, {x: 335, y: 373, w: 230, h: 46, start: wf(114, 'diving') - 6, draw: 16}]} label="4.22.11" source={`${ROI}P. 149`} inF={8} />;
const ShotEnds: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - wf(115, 'hull') + 30) / (wf(115, 'titanium') + 40 - wf(115, 'hull')));
	const cam: Cam = mixCam({pos: [-6, 3, 10.5], look: [-3.4, 0.2, 0], fov: 36}, {pos: [3.6, 3.6, 15], look: [0.4, 0.3, 0], fov: 36}, k);
	const away = lead(f, wf(116, 'something'), 40);
	const [ax, ay] = project(cam, [-4.4, -1.9, 1.4]);
	const [bx, by] = project(cam, [4.4, -1.9, 1.4]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.ends, CUT.over, 14, 14)}}>
			<TwoHulls width={W} height={H} cam={cam} second={lead(f, wf(115, 'built'), 40)} move={(f - (wf(115, 'titanium') - 10)) / (wf(115, 'first') + 6 - wf(115, 'titanium'))} away={away} />
			<div style={{position: 'absolute', left: ax, top: ay + 20, transform: 'translateX(-50%)', opacity: 1 - 0.6 * away}}><Chip text="FIRST HULL" size={38} tone={colors.ink} /></div>
			<div style={{position: 'absolute', left: bx, top: by + 20, transform: 'translateX(-50%)', opacity: lead(f, wf(115, 'second'), 16)}}><Chip text="SECOND HULL" size={38} /></div>
			<Illustration />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${ROI}P. 160`}</div>
		</AbsoluteFill>
	);
};
const ShotOver: React.FC = () => <Doc src="pages/roi_p300.jpg" from={CUT.over} to={CUT.late} pushTo={wf(117, 'found')} focus={{x: 260, y: 1640, w: 1400, h: 260}} hl={[{x: 1172, y: 1729, w: 463, h: 46, start: wf(117, 'no') - 8, draw: 46}, {x: 266, y: 1775, w: 177, h: 46, start: wf(117, 'titan') - 12, draw: 14}]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 292`} />;

// ── 9:28 signature 3: this one arrives ──────────────────────────────────────────────────────────────────────────
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const ShotLate: React.FC = () => {
	const f = useCurrentFrame();
	const arr = wf(119, 'arrived');
	const k = smooth((f - CUT.late) / (CUT.lists - CUT.late));
	const cam = mixCam({pos: [-3.2, 0.8, 16.8], look: [0, 0, 0], fov: 36}, {pos: [1.4, -0.4, 10.4], look: [0, -0.7, 0], fov: 34}, k);
	const [gx, gy] = project(cam, [slotX(GAP), -2.2, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.late, CUT.lists, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} late={(f - (arr - 62)) / 66} />
			<RowTag cam={cam} row="bottom" text="THE PERSON WHOSE JOB IT WAS" o={lead(f, wf(119, 'job'), 14) * (1 - lead(f, arr - 6, 12))} />
			<div style={{position: 'absolute', left: gx, top: gy + 10, transform: 'translateX(-50%)', opacity: lead(f, arr, 10)}}>
				<Chip text="28 AUG 2019" size={52} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotLists: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.lists} to={CUT.noact} pushTo={wf(120, 'lists')} focus={{x: 330, y: 1080, w: 1310, h: 400}} hl={[
		{x: 553, y: 1101, w: 683, h: 46, start: wf(120, 'attached') - 6, draw: 30},
		{x: 1118, y: 1283, w: 534, h: 46, start: wf(121, 'case') - 10, draw: wf(121, 'marked') - wf(121, 'case')},
		{x: 335, y: 1329, w: 137, h: 46, start: wf(121, 'open') - 12, draw: 14},
		{x: 615, y: 1329, w: 1035, h: 46, start: wf(122, 'newer') - 10, draw: wf(122, 'marked') - wf(122, 'newer')},
		{x: 335, y: 1374, w: 126, h: 46, start: wf(122, 'settled') - 12, draw: 14},
	]} label="4.20.10" source={`${ROI}P. 142`} />
);
const ShotNoact: React.FC = () => <Doc src="pages/roi_p150.jpg" from={CUT.noact} to={CUT.name} pushTo={wf(123, 'took')} focus={{x: 330, y: 1330, w: 1310, h: 230}} hl={[{x: 720, y: 1419, w: 919, h: 46, start: wf(123, 'guard') - 8, draw: 36}, {x: 335, y: 1465, w: 911, h: 46, start: wf(123, 'no') - 2, draw: 36}]} label="4.20.10" source={`${ROI}P. 142`} inF={8} />;
const ShotName: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.name) / (CUT.knew - CUT.name));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.name, CUT.knew, 12, 14)}}>
			<MailRack width={W} height={H} cam={mixCam({pos: [0.8, -1.2, 6.8], look: [0, -1.3, 0], fov: 34}, {pos: [-1.6, 0.6, 11.4], look: [0, -0.4, 0], fov: 34}, k)} arrive={FULL} forward={FULL} late={1} focus={0.55 * lead(f, wf(125, 'only'), 40)} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 9:33 the name from elsewhere ────────────────────────────────────────────────────────────────────────────────
const ShotKnew: React.FC = () => <Clip src="footage/cg_boat.mp4" from={CUT.knew} to={CUT.letter} at={8} z1={1.08} credit="U.S. COAST GUARD / DVIDS" />;
/** The board's chart of OceanGate's submersibles (Figure 272), framed by page pixels. */
const Chart: React.FC<{from: number; to: number; at: (f: number) => {cx: number; cy: number; s: number}; children?: React.ReactNode}> = ({from, to, at, children}) => {
	const f = useCurrentFrame();
	const {cx, cy, s} = at(f);
	return (
		<AbsoluteFill style={{opacity: vis(f, from, to, 12, 12), background: colors.void, overflow: 'hidden', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1870, height: 2420, transform: `scale(${s.toFixed(4)})`, transformOrigin: '0 0'}}>
				<Img src={media('pages/roi_p300.jpg')} style={{width: 1870, height: 2420}} />
				{children}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 124, background: colors.void}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink})}}>{`${ROI}P. 292 · FIG. 272`}</div>
		</AbsoluteFill>
	);
};
const Ring: React.FC<{x: number; w: number; at: number; tone: string}> = ({x, w, at, tone}) => {
	const f = useCurrentFrame();
	return <div style={{position: 'absolute', left: x, top: 246, width: w, height: 442, border: `7px solid ${tone}`, opacity: lead(f, at, 14), transform: `scale(${(1.12 - 0.12 * lead(f, at, 14)).toFixed(3)})`}} />;
};
const ShotLetter: React.FC = () => {
	const f = useCurrentFrame();
	const cyc = wf(127, 'cyclops');
	const page = wf(127, 'letter') - 14;
	return (
		<AbsoluteFill>
			{f < page + 14 ? <Clip src="footage/ferry.mp4" from={CUT.letter} to={page + 2} at={8} z0={1.02} z1={1.12} credit="PUGET SOUND, WASHINGTON · RY JONES · CC BY" /> : null}
			<Chart from={page} to={CUT.refuse} at={(g) => {
				const t = tween(g, wf(127, 'letter') - 30, cyc, 0, 1, ease.camera);
				return {cx: 940 - 130 * t, cy: 470, s: 1.12 + 0.62 * t + 0.0001 * (g - page)};
			}}>
				<Ring x={626} w={330} at={cyc} tone="#0b7fb3" />
			</Chart>
			<Pop f={f} at={wf(127, 'july')} style={{left: 96, top: 70}}>
				<Chip text="EARLIER · JUL 2018" size={52} />
			</Pop>
			<Pop f={f} at={wf(127, 'research')} style={{left: 96, bottom: 150}}>
				<Chip text="RESEARCH VESSEL LETTER" size={48} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotRefuse: React.FC = () => <Doc src="pages/roi_p091.jpg" from={CUT.refuse} to={CUT.design} pushTo={wf(128, 'engineers')} focus={{x: 330, y: 1660, w: 1320, h: 270}} hl={[{x: 678, y: 1738, w: 925, h: 46, start: wf(128, 'refused') - 10, draw: wf(128, 'submersible') - wf(128, 'refused')}, {x: 335, y: 1784, w: 285, h: 46, start: wf(128, 'passengers') - 14, draw: 22}]} label="4.7.27 · 18 FEB 2020" source={`${ROI}P. 83`} />;
const ShotDesign: React.FC = () => <Doc src="pages/roi_p091.jpg" from={CUT.design} to={CUT.neither} pushTo={wf(129, 'wrote')} focus={{x: 330, y: 1760, w: 1320, h: 230}} hl={[{x: 789, y: 1829, w: 799, h: 46, start: wf(129, 'design') - 8, draw: wf(129, 'meet') - wf(129, 'design')}, {x: 335, y: 1874, w: 224, h: 46, start: wf(129, 'regulations') - 10, draw: 18}]} label="4.7.27 · 18 FEB 2020" source={`${ROI}P. 83`} inF={8} />;
/** The water the letters were about for the two answers there were; then the chart for the two hulls that had none. */
const ShotNeither: React.FC = () => {
	const f = useCurrentFrame();
	const page = sf(131) - 16;
	return (
		<AbsoluteFill>
			{f < page + 14 ? <Clip src="footage/everett_boats.mp4" from={CUT.neither} to={page + 2} at={10} z0={1.0} z1={1.05} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" /> : null}
			<Chart from={page} to={CUT.john} at={(g) => {
				const t = tween(g, wf(131, 'titan') - 30, wf(131, 'neither'), 0, 1, ease.camera);
				return {cx: 940 + 180 * t, cy: 470 + 90 * t, s: 1.14 + 0.3 * t + 0.0001 * (g - page)};
			}}>
				<Ring x={908} w={345} at={wf(131, 'titan')} tone={colors.red} />
				<Ring x={1205} w={350} at={wf(131, 'titan') + 8} tone={colors.red} />
				<NeitherLine />
			</Chart>
		</AbsoluteFill>
	);
};
const NeitherLine: React.FC = () => {
	const f = useCurrentFrame();
	return <div style={{position: 'absolute', left: 386, top: 754, width: 1132 * tween(f, wf(131, 'neither') - 10, wf(131, 'application') + 10, 0, 1, ease.draw), height: 38, background: 'rgba(250,204,21,0.45)', mixBlendMode: 'multiply'}} />;
};

// ── 10:03 Canada ────────────────────────────────────────────────────────────────────────────────────────────────
const ShotJohn: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<SeaMap from={CUT.john} to={CUT.canada} route={[wf(132, 'diving') - 6, wf(132, 'titanic') + 4]} port={wf(132, 'began') - 6} home={wf(132, 'saint')} wreck={wf(132, 'titanic') - 6} view={[{lat: 45.0, lon: -51.6, k: 78}, {lat: 44.75, lon: -51.4, k: 90}]} />
			<Pop f={f} at={wf(132, 'twentyone')} style={{left: 96, bottom: 150}}>
				<Chip text="2021" size={84} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotCanada: React.FC = () => <Clip src="footage/stj_narrows.mp4" from={CUT.canada} to={CUT.policy} at={3} z1={1.06} credit="ST. JOHN'S, NEWFOUNDLAND · ALICK TSUI · CC BY" />;

type Desk = {x: number; title: string; sub: string};
const DESKS: Desk[] = [
	{x: 330, title: 'FISHERIES', sub: 'DEPARTMENT'},
	{x: 960, title: 'POLICY', sub: 'TRANSPORT CANADA'},
	{x: 1590, title: 'SAFETY', sub: 'TRANSPORT CANADA'},
];
/** Three offices over the harbour they answer for. `lit` per office, 0–1; `path` draws the message between them. */
const Offices: React.FC<{from: number; to: number; at: number; lit: [number, number, number]; shown?: [number, number, number]; src?: string; children?: React.ReactNode}> = ({from, to, at, lit, shown = [1, 1, 1], src = 'footage/stj_aerial.mp4', children}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: vis(f, from, to, 12, 12)}}>
			<Clip src={src} from={from} to={to} at={at} z1={1.1} credit="" />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.62)'}} />
			{DESKS.map((d, i) => (
				<div key={d.title} style={{position: 'absolute', left: d.x - 260, top: 390, width: 520, height: 250, opacity: shown[i], background: `rgba(${Math.round(18 + 60 * lit[i])},${Math.round(26 + 30 * lit[i])},${Math.round(36 - 16 * lit[i])},0.94)`, border: `4px solid ${lit[i] > 0.5 ? colors.amber : '#5b6b7f'}`, boxShadow: `0 0 ${(70 * lit[i]).toFixed(0)}px rgba(245,158,11,${(0.55 * lit[i]).toFixed(2)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, letterSpacing: 4, color: lit[i] > 0.5 ? colors.amber : colors.ink}}>{d.title}</div>
					<div style={T(34, {color: colors.ink, marginTop: 10})}>{d.sub}</div>
				</div>
			))}
			{children}
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} o={Math.max(...shown)} />
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${src.includes('stj_aerial') ? 'MEANDERING NEWFOUNDLANDER' : 'ALICK TSUI'} · CC BY`}</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{TSB}</div>
		</AbsoluteFill>
	);
};
/** The envelope, at (x, y). */
const Letter: React.FC<{x: number; y: number; o?: number; red?: boolean}> = ({x, y, o = 1, red}) => (
	<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
		<g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={o}>
			<rect x={-66} y={-44} width={132} height={88} rx={4} fill="#efe6d2" stroke={red ? colors.red : '#0a0d12'} strokeWidth={red ? 6 : 3} />
			<path d="M -66 -44 L 0 10 L 66 -44" fill="none" stroke="#8d7f61" strokeWidth={4} />
		</g>
	</svg>
);
const ShotPolicy: React.FC = () => {
	const f = useCurrentFrame();
	const told = wf(134, 'told');
	const y = interpolate(f, [told - 26, told + 4], [120, 350], {...clamp, easing: ease.camera});
	const lit = lead(f, told + 8, 16);
	return (
		<Offices from={CUT.policy} to={CUT.ship} at={4} lit={[0, lit, 0]} shown={[0, lead(f, wf(134, 'transport', 1), 16), lead(f, wf(136, 'safety'), 16)]}>
			<Letter x={960} y={y} o={lead(f, told - 20, 12)} />
			<Pop f={f} at={wf(134, 'employees')} style={{left: 700, top: 690}} until={CUT.ship}>
				<Chip text="PAID EMPLOYEES" size={44} tone={colors.ink} />
			</Pop>
			<Pop f={f} at={wf(134, 'passengers')} style={{left: 700, top: 770}} until={CUT.ship}>
				<Chip text="OR PAYING PASSENGERS" size={44} />
			</Pop>
		</Offices>
	);
};
const ShotShip: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/atl_passage.mp4" from={CUT.ship} to={CUT.oversight} at={3} z1={1.08} credit="NORTH ATLANTIC · REAL NAVIGATION · CC BY" />
			<Pop f={f} at={wf(138, 'canadian')} style={{left: 96, bottom: 210}}>
				<Chip text="THE SHIP: CANADIAN" size={46} tone={colors.cyan} />
			</Pop>
			<Pop f={f} at={wf(138, 'certified')} style={{left: 96, bottom: 130}}>
				<Chip text="THE SHIP: CERTIFIED" size={46} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
/** Below the certified ship: the lamps hold through the conclusion and go out on the board's next sentence. */
const ShotHowever: React.FC = () => {
	const f = useCurrentFrame();
	const not = wf(140, 'not');
	const k = clamp01((f - CUT.oversight) / (CUT.mission - CUT.oversight));
	const off = lead(f, not + 4, 16);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.oversight, CUT.mission, 14, 16)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [-8, 4.6, 14], look: [0, 0, 0], fov: 34}, {pos: [1.5, 3.2, 15], look: [0, 0.2, 0], fov: 34}, smooth(k))} fall={f * 0.03} deep={0.25 + 0.6 * k} lamps={1 - off} pitch={-6} o={1 - 0.65 * off} />
			<Illustration />
			<Pop f={f} at={wf(140, 'however')} style={{left: 96, bottom: 150}}>
				<div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 64, color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '12px 24px'}}>“However, this was not the case.”</div>
			</Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), opacity: lead(f, wf(140, 'board\'s'), 14)}}>{TSB}</div>
		</AbsoluteFill>
	);
};

// ── 10:44 the observer ──────────────────────────────────────────────────────────────────────────────────────────
const ShotMission: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/atl_swell.mp4" from={CUT.mission} to={CUT.talk} at={4} z1={1.1} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />
			<Pop f={f} at={wf(141, 'july')} style={{left: 96, bottom: 130}}>
				<Chip text="JUL 2021" size={64} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotTalk: React.FC = () => <Clip src="footage/stj_narrows.mp4" from={CUT.talk} to={CUT.facts} at={9} z0={1.1} z1={1.0} credit="ST. JOHN'S, NEWFOUNDLAND · ALICK TSUI · CC BY" />;
/** Three facts, each lit on the part of the submersible it is about. */
const ShotFacts: React.FC = () => {
	const f = useCurrentFrame();
	const facts = [
		{at: wf(144, 'approved'), text: 'NOT APPROVED OR CERTIFIED'},
		{at: wf(145, 'not'), text: 'MATERIAL NOT WIDELY USED'},
		{at: wf(146, 'insurance'), text: 'NO INSURANCE'},
	];
	const t1 = tween(f, wf(145, 'made') - 30, wf(145, 'material') + 20, 0, 1, ease.camera);
	const t2 = tween(f, sf(146) - 20, CUT.back, 0, 1, ease.camera);
	const cam = mixCam(mixCam({pos: [11, 1.4, 8], look: [0.4, 0, 0], fov: 32}, {pos: [-3, 2, 10], look: [-0.6, 0, 0], fov: 32}, t1), {pos: [-7, 3.4, 16], look: [0.6, -0.4, 0], fov: 34}, t2);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.facts, CUT.back, 14, 12)}}>
			<FallingSub width={W} height={H} cam={cam} fall={f * 0.012} deep={0.12} lamps={0.5} pitch={0} />
			<Illustration />
			{facts.map((x, i) => (
				<Pop key={x.text} f={f} at={x.at} style={{left: 96, top: 720 + i * 78}}>
					<Chip text={x.text} size={44} />
				</Pop>
			))}
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{TSB}</div>
		</AbsoluteFill>
	);
};
const ShotBack: React.FC = () => {
	const f = useCurrentFrame();
	const rep = wf(147, 'reported');
	const y = interpolate(f, [rep - 10, wf(147, 'department')], [120, 350], {...clamp, easing: ease.camera});
	const nores = wf(148, 'no');
	return (
		<Offices src="footage/stj_ice.mp4" from={CUT.back} to={CUT.noproc} at={1} lit={[lead(f, wf(147, 'department'), 14), 0, 0]} shown={[1, 0.001, 0.001]}>
			<Letter x={330} y={y} o={lead(f, rep, 12)} />
			<Pop f={f} at={wf(148, 'application')} style={{left: 760, top: 420}}>
				<Chip text="2022 · ASKED ABOUT OCEANGATE'S APPLICATION" size={36} tone={colors.ink} />
			</Pop>
			<Pop f={f} at={nores} style={{left: 760, top: 500}}>
				<Chip text="NO RESERVATIONS STATED" size={56} />
			</Pop>
		</Offices>
	);
};
/** The message leaves the fisheries department and has no road to the safety side. */
const ShotNoproc: React.FC = () => {
	const f = useCurrentFrame();
	const no = wf(149, 'no');
	const x = interpolate(f, [wf(149, 'transport') - 10, no, no + 24], [330, 640, 625], {...clamp, easing: ease.camera});
	const visit = lead(f, wf(150, 'visit'), 14);
	const contact = lead(f, wf(150, 'contact'), 14);
	const cx = 1180 - 90 * tween(f, wf(150, 'visit') - 30, wf(150, 'contact'), 0, 1, ease.camera);
	return (
		<Offices src="footage/stj_snow.mp4" from={CUT.noproc} to={CUT.outside} at={1} lit={[1 - 0.5 * lead(f, no, 20), 0, 0]} shown={[1, 0.35, lead(f, wf(149, 'transport'), 16)]}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<line x1={330} y1={350} x2={x} y2={350} stroke={colors.amber} strokeWidth={6} />
				<line x1={690} y1={300} x2={690} y2={400} stroke={colors.red} strokeWidth={10} opacity={lead(f, no, 10)} />
				<line x1={690} y1={350} x2={1590} y2={350} stroke="rgba(229,231,235,0.4)" strokeWidth={4} strokeDasharray="6 22" opacity={lead(f, no, 20)} />
			</svg>
			<Letter x={x} y={350} red={f >= no} />
			<div style={{position: 'absolute', left: cx, top: 700, opacity: visit}}><Chip text="DID NOT VISIT" size={44} tone={colors.red} /></div>
			<div style={{position: 'absolute', left: cx, top: 780, opacity: contact}}><Chip text="DID NOT CONTACT OCEANGATE" size={44} tone={colors.red} /></div>
		</Offices>
	);
};
const ShotOutside: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<SeaMap from={CUT.outside} to={CUT.wrong} route={[CUT.outside - 40, CUT.outside - 20]} port={CUT.outside - 40} wreck={CUT.outside - 40} ring={wf(151, 'outside')} view={[{lat: 44.7, lon: -51.2, k: 100}, {lat: 42.6, lon: -50.6, k: 150}]} />
			<Pop f={f} at={wf(151, 'outside')} style={{left: 96, bottom: 150}}>
				<Chip text="OUTSIDE ITS JURISDICTION" size={50} tone={colors.red} />
			</Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{TSB}</div>
		</AbsoluteFill>
	);
};

// ── 11:31 the letter to the court ───────────────────────────────────────────────────────────────────────────────
const ShotWrong: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/noaa_bow.mp4" from={CUT.wrong} to={CUT.letterLaw} at={5} z1={1.14} credit="TITANIC'S BOW · NOAA" />
			<Pop f={f} at={wf(152, 'may')} style={{left: 96, bottom: 130}}>
				<Chip text="18 MAY 2021" size={52} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotLetterLaw: React.FC = () => <Doc src="pages/roi_p212.jpg" from={CUT.letterLaw} to={CUT.bahamas} pushTo={wf(154, 'said')} focus={{x: 430, y: 1770, w: 1160, h: 260}} hl={[{x: 445, y: 1874, w: 1077, h: 46, start: wf(154, 'titan') - 20, draw: 56}, {x: 445, y: 1920, w: 205, h: 46, start: wf(154, 'bahamas') - 14, draw: 18}]} label="4.31.7.1" source={`${ROI}P. 204`} />;
const ShotBahamas: React.FC = () => <Doc src="pages/roi_p212.jpg" from={CUT.bahamas} to={CUT.falsehood} pushTo={wf(155, 'told')} focus={{x: 430, y: 1960, w: 1160, h: 260}} hl={[{x: 445, y: 2057, w: 945, h: 46, start: wf(155, 'asked') - 8, draw: wf(155, 'nineteen') - wf(155, 'asked') + 10}, {x: 445, y: 2148, w: 708, h: 46, start: wf(155, 'never') - 8, draw: 40}]} label="4.31.7.2" source={`${ROI}P. 204`} inF={8} />;
const ShotFalse: React.FC = () => <Doc src="pages/roi_p299.jpg" from={CUT.falsehood} to={CUT.fair} pushTo={wf(156, 'called')} focus={{x: 250, y: 730, w: 1400, h: 260}} hl={[{x: 730, y: 825, w: 378, h: 46, start: wf(156, 'statement') - 8, draw: 36}]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 291`} />;
const ShotFair: React.FC = () => <Photo src={media('photos/hearing_room.jpg')} iw={2400} ih={1600} from={CUT.fair} to={CUT.thirteen} focus={[0.3, 0.55]} z0={1.12} z1={1.26} credit="COAST GUARD HEARING · SEP 2024 · USCG / DVIDS" />;
/** Thirteen descents tick down to the wreck; the inspection count never moves. */
const ShotThirteen: React.FC = () => {
	const f = useCurrentFrame();
	const a = wf(158, 'reached');
	const b = wf(158, 'thirteen') + 6;
	const n = interpolate(f, [a, b], [0, 13], clamp);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.thirteen, CUT.end, 14, 20)}}>
			<Clip src="footage/noaa_bow.mp4" from={CUT.thirteen} to={CUT.end + 24} at={0.5} z0={1.0} z1={1.12} credit="TITANIC'S BOW · NOAA" />
			<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(8,12,16,0.72) 0%, rgba(8,12,16,0.2) 70%, rgba(8,12,16,0) 100%)'}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 13}, (_, i) => {
					const k = clamp01(n - i);
					return (
						<g key={i} opacity={k > 0 ? 1 : 0}>
							<line x1={130 + i * 74} y1={180} x2={130 + i * 74} y2={180 + 380 * k} stroke={colors.cyan} strokeWidth={8} />
							<circle cx={130 + i * 74} cy={180 + 380 * k} r={13} fill={colors.cyan} />
						</g>
					);
				})}
			</svg>
			<div style={{position: 'absolute', left: 116, top: 620, opacity: lead(f, a, 12)}}>
				<Num f={f} keys={[{frame: 0, value: Math.floor(n)}]} fmt={(v) => `${v} DIVES TO THE WRECK`} size={76} tone={colors.cyan} />
			</div>
			<div style={{position: 'absolute', left: 116, top: 730, opacity: lead(f, wf(159, 'no'), 10)}}>
				<span style={T(76, {fontWeight: 700, color: colors.red})}>0 INSPECTIONS</span>
			</div>
		</AbsoluteFill>
	);
};

const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];

export const act4: SceneDef[] = [
	{id: 'three4', from: CUT.three, to: CUT.light + 14, C: ShotThree, cues: [{frame: wf(107, 'down'), sfx: 'pressure_drop', gainDb: -14}, {frame: wf(107, 'feet'), sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'light', from: CUT.light, to: CUT.four + 12, C: ShotLight, cues: [{frame: wf(109, 'light'), sfx: 'relay_click', gainDb: -12}, {frame: wf(109, 'crack'), sfx: 'metal_snap_sub', gainDb: -18}]},
	{id: 'four', from: CUT.four, to: CUT.told + 12, C: ShotFour, cues: [...slide(CUT.four), ...mark(wf(110, 'ran'))]},
	{id: 'told', from: CUT.told, to: CUT.retired + 12, C: ShotTold, cues: [...slide(CUT.told), ...mark(wf(111, 'no'))]},
	{id: 'retired', from: CUT.retired, to: CUT.queue + 12, C: ShotRetired},
	{id: 'queue', from: CUT.queue, to: CUT.diving + 12, C: ShotQueue},
	{id: 'diving', from: CUT.diving, to: CUT.ends + 14, C: ShotDiving, cues: slide(CUT.diving)},
	{id: 'ends', from: CUT.ends, to: CUT.over + 14, C: ShotEnds, cues: [{frame: wf(115, 'first'), sfx: 'relay_click', gainDb: -10}]},
	{id: 'over', from: CUT.over, to: CUT.late + 14, C: ShotOver, cues: mark(wf(117, 'no'))},
	{id: 'late', from: CUT.late, to: CUT.lists + 12, C: ShotLate, cues: [{frame: wf(119, 'arrived'), sfx: 'paper_slide', gainDb: -6}]},
	{id: 'lists', from: CUT.lists, to: CUT.noact + 10, C: ShotLists, cues: [...slide(CUT.lists), ...mark(wf(121, 'open')), ...mark(wf(122, 'settled'))]},
	{id: 'noact', from: CUT.noact, to: CUT.name + 12, C: ShotNoact, cues: mark(wf(123, 'no'))},
	{id: 'name', from: CUT.name, to: CUT.knew + 14, C: ShotName},
	{id: 'knew', from: CUT.knew, to: CUT.letter + 12, C: ShotKnew},
	{id: 'letter4', from: CUT.letter, to: CUT.refuse + 12, C: ShotLetter, cues: [{frame: wf(127, 'cyclops'), sfx: 'relay_click', gainDb: -12}, {frame: wf(127, 'research'), sfx: 'stamp', gainDb: -14}]},
	{id: 'refuse', from: CUT.refuse, to: CUT.design + 10, C: ShotRefuse, cues: [...slide(CUT.refuse), ...mark(wf(128, 'refused'))]},
	{id: 'design', from: CUT.design, to: CUT.neither + 12, C: ShotDesign, cues: mark(wf(129, 'design'))},
	{id: 'neither', from: CUT.neither, to: CUT.john + 12, C: ShotNeither, cues: [{frame: wf(131, 'titan'), sfx: 'relay_click', gainDb: -12}, ...mark(wf(131, 'neither'))]},
	{id: 'john', from: CUT.john, to: CUT.canada + 12, C: ShotJohn},
	{id: 'canada4', from: CUT.canada, to: CUT.policy + 12, C: ShotCanada},
	{id: 'policy', from: CUT.policy, to: CUT.ship + 12, C: ShotPolicy, cues: [{frame: wf(134, 'told'), sfx: 'paper_slide', gainDb: -10}, {frame: wf(134, 'told') + 8, sfx: 'relay_click', gainDb: -12}]},
	{id: 'ship', from: CUT.ship, to: CUT.oversight + 14, C: ShotShip, cues: [{frame: wf(138, 'certified'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'however', from: CUT.oversight, to: CUT.mission + 16, C: ShotHowever, cues: [{frame: wf(140, 'not'), sfx: 'pressure_drop', gainDb: -12}]},
	{id: 'mission', from: CUT.mission, to: CUT.talk + 12, C: ShotMission},
	{id: 'talk', from: CUT.talk, to: CUT.facts + 14, C: ShotTalk},
	{id: 'facts', from: CUT.facts, to: CUT.back + 12, C: ShotFacts, cues: [wf(144, 'approved'), wf(145, 'not'), wf(146, 'insurance')].map((frame) => ({frame, sfx: 'relay_click' as const, gainDb: -12}))},
	{id: 'back', from: CUT.back, to: CUT.noproc + 12, C: ShotBack, cues: [{frame: wf(147, 'department') - 10, sfx: 'paper_slide', gainDb: -10}]},
	{id: 'noproc', from: CUT.noproc, to: CUT.outside + 14, C: ShotNoproc, cues: [{frame: wf(149, 'no'), sfx: 'stamp', gainDb: -12}]},
	{id: 'outside', from: CUT.outside, to: CUT.wrong + 14, C: ShotOutside},
	{id: 'wrong', from: CUT.wrong, to: CUT.letterLaw + 12, C: ShotWrong},
	{id: 'letterLaw', from: CUT.letterLaw, to: CUT.bahamas + 10, C: ShotLetterLaw, cues: [...slide(CUT.letterLaw), ...mark(wf(154, 'registered'))]},
	{id: 'bahamas', from: CUT.bahamas, to: CUT.falsehood + 12, C: ShotBahamas, cues: mark(wf(155, 'never'))},
	{id: 'false', from: CUT.falsehood, to: CUT.fair + 12, C: ShotFalse, cues: [...slide(CUT.falsehood), ...mark(wf(156, 'false'))]},
	{id: 'fair', from: CUT.fair, to: CUT.thirteen + 14, C: ShotFair},
	{id: 'thirteen', from: CUT.thirteen, to: CUT.end + 22, C: ShotThirteen, cues: [{frame: wf(158, 'thirteen') + 6, sfx: 'quartz_tick', gainDb: -10}, {frame: wf(159, 'no'), sfx: 'pressure_drop', gainDb: -14}]},
];
