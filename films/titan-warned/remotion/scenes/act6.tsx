import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {TwoHulls} from '../ends';
import {Chip, clamp, comma, Honesty, media, Num, Pop, T, vis} from '../kit';
import {Layers} from '../layers';
import {GAP, MailRack, SLOTS, slotX} from '../mailrack';
import {SeaMap} from '../seamap';
import {Clip, Doc, HullTag, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, project, smooth} from '../three';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT IV, THE SECOND HULL, 7:09-9:07. The crack, the new hull, the lists that arrived too late, three facts in Canada, and the
// bang: another hull, the same word. The Canadian board's report is Crown copyright: its findings are credited in words, none of
// its pictures is used. Claims: T22-T32, T40, T46, T56-T59, T64-T67, T72, T74, T81-T84, T95, T107-T109, T115.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const CUT = {
	three: sf(91) - 16,
	light: sf(92) - 14,
	told: sf(94) - 14,
	retired: sf(95) - 14,
	ends: sf(97) - 14,
	over: sf(100) - 14,
	late: sf(101) - 14,
	lists: wf(101, 'two') - 30,
	john: sf(103) - 14,
	mission: sf(104) - 14,
	talk: wf(104, 'came') - 14,
	facts: sf(105) - 14,
	back: sf(108) - 14,
	noproc: sf(108) - 14,
	thirteen: sf(110) - 14,
	bang: sf(111) - 14,
	frame: sf(112) - 14,
	found: sf(113) - 14,
	nothull: sf(115) - 14,
	down: sf(117) - 14,
	end: sf(118) - 24,
};

const ShotThree: React.FC = () => {
	const f = useCurrentFrame();
	const v = interpolate(f, [wf(91, 'down') - 10, wf(91, 'almost') + 4], [0, 12336], {...clamp, easing: ease.camera});
	const d = v / 12336;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.three, CUT.light, 14, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [10.5, -2.4, 9], look: [2.2, 0.4, -1.4], fov: 36}, {pos: [8, -3.6, 14], look: [2.4, 0.6, -2.2], fov: 36}, smooth((f - CUT.three) / (CUT.light - CUT.three)))} fall={f * 0.02 + d * 55} deep={0.1 + 0.9 * smooth(d * 1.4)} lamps={0.4 + 0.6 * d} pitch={-14 + 1.2 * Math.sin(f / 60)} roll={1.5 * Math.sin(f / 85)} />
			<Illustration />
			<Pop f={f} at={wf(91, 'same')} style={{left: 96, bottom: 150}}>
				<Chip text="THE FIRST HULL · 17 APR 2019" size={42} />
			</Pop>
			<div style={{position: 'absolute', right: 110, bottom: 150, background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.cyan}`, padding: '12px 28px', opacity: lead(f, wf(91, 'down'), 14), textAlign: 'right'}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.cyan} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, wf(91, 'deep'), 16)})}>3,760 m</div>
			</div>
		</AbsoluteFill>
	);
};
/** The Coast Guard's photograph of that hull, found in the dark by a light. The circle marks where the crack was ground out (report, Fig. 132). */
const ShotLight: React.FC = () => {
	const f = useCurrentFrame();
	const on = wf(92, 'light');
	const saw = wf(92, 'saw');
	const x = interpolate(f, [on - 6, wf(92, 'lining'), wf(92, 'crack')], [50, 60, 66], {...clamp, easing: ease.camera});
	const y = interpolate(f, [on - 6, wf(92, 'lining'), wf(92, 'crack')], [40, 46, 51], {...clamp, easing: ease.camera});
	const r = interpolate(f, [on - 50, on + 16, saw, wf(92, 'crack') + 24], [12, 20, 24, 150], clamp);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.light, CUT.told, 12, 12)}}>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.light} to={CUT.told} frame={[[0, 700, 1800], [420, 830, 1330]]} ring={{x: 1330, y: 1225, rx: 330, ry: 385, at: wf(92, 'crack')}} credit="" creditStyle={{display: 'none'}} />
			<AbsoluteFill style={{background: `radial-gradient(circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(255,226,170,0.10) 0%, rgba(4,6,9,0) ${(r * 0.55).toFixed(1)}%, rgba(4,6,9,0.8) ${r.toFixed(1)}%)`}} />
			<HullTag text="THE FIRST HULL" />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>PHOTOGRAPHED LATER · USCG / DVIDS</div>
			<div style={{position: 'absolute', right: 96, bottom: 112, opacity: lead(f, wf(92, 'crack'), 12), ...T(30, {color: colors.amber, background: 'rgba(10,13,18,0.85)', padding: '4px 12px'})}}>CIRCLE: WHERE THE CRACK WAS GROUND OUT</div>
			<Pop f={f} at={wf(92, 'month')} until={wf(93, 'director') - 14} style={{left: 96, bottom: 150}}>
				<Chip text="29 MAY 2019" size={46} />
			</Pop>
			<Pop f={f} at={wf(93, 'director')} style={{left: 96, bottom: 214}}>
				<Chip text="A FORMER DIRECTOR OF ENGINEERING" size={38} tone={colors.ink} />
			</Pop>
			<Pop f={f} at={wf(93, 'four')} style={{left: 96, bottom: 136}}>
				<Chip text="ABOUT 4 ft · 1.2 m" size={56} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotTold: React.FC = () => <Doc src="pages/roi_p163.jpg" from={CUT.told} to={CUT.retired} pushTo={wf(94, 'found')} focus={{x: 420, y: 110, w: 1260, h: 300}} hl={[{x: 448, y: 102, w: 360, h: 48, start: wf(94, 'government') - 14, draw: 24}, {x: 1155, y: 102, w: 480, h: 48, start: wf(94, 'authority') - 6, draw: 20}, {x: 448, y: 148, w: 195, h: 48, start: wf(94, 'authority') + 10, draw: 10}]} label="4.22.20 · WHO WAS NOT TOLD" source={`${ROI}P. 155`} />;
const ShotRetired: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.retired} to={CUT.ends} focus={[0.5, 0.45]} z0={1.3} z1={1.0} credit="USCG / DVIDS" />
			<AbsoluteFill style={{background: colors.void, opacity: 0.55 * lead(f, wf(96, 'never') + 10, 40)}} />
			<HullTag text="THE FIRST HULL" />
		</AbsoluteFill>
	);
};
const ShotEnds: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - wf(97, 'oceangate') + 30) / (wf(98, 'method') + 40 - wf(97, 'oceangate')));
	const cam: Cam = mixCam({pos: [-6, 3, 10.5], look: [-3.4, 0.2, 0], fov: 36}, {pos: [3.6, 3.6, 15], look: [0.4, 0.3, 0], fov: 36}, k);
	const away = lead(f, wf(99, 'still'), 40);
	const [ax, ay] = project(cam, [-4.4, -1.9, 1.4]);
	const [bx, by] = project(cam, [4.4, -1.9, 1.4]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.ends, CUT.over, 14, 14)}}>
			<TwoHulls width={W} height={H} cam={cam} second={lead(f, wf(97, 'built'), 40)} move={(f - (wf(98, 'method') - 10)) / (wf(99, 'material') + 6 - wf(98, 'method'))} away={away} />
			<div style={{position: 'absolute', left: ax, top: ay + 20, transform: 'translateX(-50%)', opacity: 1 - 0.6 * away}}><Chip text="FIRST HULL" size={38} tone={colors.ink} /></div>
			<div style={{position: 'absolute', left: bx, top: by + 20, transform: 'translateX(-50%)', opacity: lead(f, wf(97, 'second'), 16)}}><Chip text="SECOND HULL" size={38} /></div>
			<Illustration />
			<Pop f={f} at={wf(98, 'method')} style={{left: 96, bottom: 64}}><Chip text="TITANIUM ENDS REUSED" size={44} tone={colors.ink} /></Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${ROI}P. 160`}</div>
		</AbsoluteFill>
	);
};
const ShotOver: React.FC = () => <Doc src="pages/roi_p300.jpg" from={CUT.over} to={CUT.late} pushTo={wf(100, 'no')} focus={{x: 260, y: 1640, w: 1400, h: 260}} hl={[{x: 1172, y: 1729, w: 463, h: 46, start: wf(100, 'no') - 8, draw: 46}, {x: 266, y: 1775, w: 177, h: 46, start: wf(100, 'either') - 12, draw: 14}]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 292`} />;

// ── 7:45 signature: this one arrives ────────────────────────────────────────────────────────────────────────────
const ShotLate: React.FC = () => {
	const f = useCurrentFrame();
	const arr = wf(101, 'reach');
	const k = smooth((f - CUT.late) / (CUT.lists - CUT.late));
	const cam = mixCam({pos: [-3.2, 0.8, 16.8], look: [0, 0, 0], fov: 36}, {pos: [1.4, -0.4, 10.4], look: [0, -0.7, 0], fov: 34}, k);
	const [gx, gy] = project(cam, [slotX(GAP), -2.2, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.late, CUT.lists, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} late={(f - (arr - 62)) / 66} />
			<div style={{position: 'absolute', left: gx, top: gy + 10, transform: 'translateX(-50%)', opacity: lead(f, arr, 10)}}>
				<Chip text="28 AUG 2019" size={52} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};

const ShotLists: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.lists} to={CUT.john} pushTo={wf(101, 'lists')} focus={{x: 330, y: 1240, w: 1310, h: 290}} hl={[
		{x: 1036, y: 1192, w: 414, h: 46, start: wf(101, 'two') - 6, draw: 30},
		{x: 615, y: 1329, w: 1035, h: 46, start: wf(102, 'latest') - 10, draw: wf(102, 'marked') - wf(102, 'latest')},
		{x: 335, y: 1374, w: 126, h: 46, start: wf(102, 'settled') - 12, draw: 14},
		{x: 720, y: 1419, w: 919, h: 46, start: wf(102, 'guard') - 8, draw: 30},
		{x: 335, y: 1465, w: 911, h: 46, start: wf(102, 'no') - 2, draw: 30},
	]} label="4.20.10" source={`${ROI}P. 142`} />
);

// ── 7:59 Canada ─────────────────────────────────────────────────────────────────────────────────────────────────
const ShotJohn: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<SeaMap from={CUT.john} to={CUT.mission} route={[wf(103, 'diving') - 6, wf(103, 'titanic') + 4]} port={wf(103, 'began') - 6} home={wf(103, 'saint')} wreck={wf(103, 'titanic') - 6} view={[{lat: 45.0, lon: -51.6, k: 78}, {lat: 44.75, lon: -51.4, k: 90}]} />
			<Pop f={f} at={wf(103, 'twentyone')} style={{left: 96, bottom: 150}}>
				<Chip text="2021" size={84} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotMission: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/atl_swell.mp4" from={CUT.mission} to={CUT.talk} at={4} z1={1.1} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />
			<Pop f={f} at={wf(104, 'july')} style={{left: 96, bottom: 130}}>
				<Chip text="JUL 2021" size={64} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotTalk: React.FC = () => <Clip src="footage/stj_narrows.mp4" from={CUT.talk} to={CUT.facts} at={9} z0={1.1} z1={1.0} credit="ST. JOHN'S, NEWFOUNDLAND · ALICK TSUI · CC BY" />;
const TSB = 'TRANSPORTATION SAFETY BOARD OF CANADA · M23A0169';
/** Three facts, each lit on the part of the submersible it is about. */
const ShotFacts: React.FC = () => {
	const f = useCurrentFrame();
	const facts = [
		{at: wf(105, 'approved'), text: 'NOT APPROVED OR CERTIFIED'},
		{at: wf(106, 'not'), text: 'MATERIAL NOT WIDELY USED'},
		{at: wf(107, 'insurance'), text: 'NO INSURANCE'},
	];
	const t1 = tween(f, wf(106, 'made') - 30, wf(106, 'material') + 20, 0, 1, ease.camera);
	const t2 = tween(f, sf(107) - 20, CUT.back, 0, 1, ease.camera);
	const cam = mixCam(mixCam({pos: [11, 1.4, 8], look: [0.4, 0, 0], fov: 32}, {pos: [-3, 2, 10], look: [-0.6, 0, 0], fov: 32}, t1), {pos: [-7, 3.4, 16], look: [0.6, -0.4, 0], fov: 34}, t2);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.facts, CUT.back, 14, 12)}}>
			<FallingSub width={W} height={H} cam={cam} fall={f * 0.012} deep={0.12} lamps={0.5} pitch={0} />
			<Illustration />
			<HullTag text="THE SECOND HULL" style={{left: 520}} />
			{facts.map((x, i) => (
				<Pop key={x.text} f={f} at={x.at} style={{left: 96, top: 720 + i * 78}}>
					<Chip text={x.text} size={44} />
				</Pop>
			))}
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{TSB}</div>
		</AbsoluteFill>
	);
};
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
/** The message leaves the fisheries department and has no road to the safety side. */
const ShotNoproc: React.FC = () => {
	const f = useCurrentFrame();
	const no = wf(109, 'not');
	const x = interpolate(f, [wf(109, 'ministry') - 10, no, no + 24], [330, 640, 625], {...clamp, easing: ease.camera});
	const visit = lead(f, wf(109, 'reported'), 14);
	const contact = lead(f, wf(109, 'process'), 14);
	const cx = 1060 - 90 * tween(f, wf(109, 'reported') - 30, wf(109, 'process'), 0, 1, ease.camera);
	return (
		<Offices from={CUT.noproc} to={CUT.thirteen} at={1} lit={[1 - 0.5 * lead(f, no, 20), 0, 0]} shown={[1, 0, lead(f, wf(109, 'ministry'), 16)]}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<line x1={330} y1={350} x2={x} y2={350} stroke={colors.amber} strokeWidth={6} />
				<line x1={690} y1={300} x2={690} y2={400} stroke={colors.red} strokeWidth={10} opacity={lead(f, no, 10)} />
				<line x1={690} y1={350} x2={1590} y2={350} stroke="rgba(229,231,235,0.4)" strokeWidth={4} strokeDasharray="6 22" opacity={lead(f, no, 20)} />
			</svg>
			<Letter x={x} y={350} red={f >= no} />
			<div style={{position: 'absolute', left: cx, top: 700, opacity: visit}}><Chip text="DID NOT KNOW" size={44} tone={colors.red} /></div>
			<div style={{position: 'absolute', left: cx, top: 780, opacity: contact}}><Chip text="NO PROCESS FOR FINDING OUT" size={44} tone={colors.red} /></div>
		</Offices>
	);
};

/** Thirteen descents tick down to the wreck. */
const ShotThirteen: React.FC = () => {
	const f = useCurrentFrame();
	const a = wf(110, 'reached');
	const b = wf(110, 'thirteen') + 6;
	const n = interpolate(f, [a, b], [0, 13], clamp);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.thirteen, CUT.bang, 14, 20)}}>
			<Clip src="footage/noaa_bow.mp4" from={CUT.thirteen} to={CUT.bang + 24} at={0.5} z0={1.0} z1={1.12} credit="TITANIC'S BOW · NOAA" />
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
		</AbsoluteFill>
	);
};

// ── 8:38 the bang, and the word again ───────────────────────────────────────────────────────────────────────────
/** Nearly home: the submersible rises into daylight, and the bang shakes the whole frame. */
const ShotBang: React.FC = () => {
	const f = useCurrentFrame();
	const bang = wf(111, 'bang');
	const k = smooth((f - CUT.bang) / (CUT.frame - CUT.bang));
	const d = f - bang;
	const shake = d >= 0 ? 16 * Math.exp(-d / 9) : 0;
	const ring = clamp01(d / 50);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.bang, CUT.frame, 14, 12)}}>
			<AbsoluteFill style={{transform: `translate(${(shake * Math.sin(d * 1.9)).toFixed(1)}px, ${(shake * Math.cos(d * 2.3)).toFixed(1)}px) scale(1.02)`}}>
				<FallingSub width={W} height={H} cam={mixCam({pos: [8, -5.5, 14], look: [0, 0.6, 0], fov: 34}, {pos: [5.5, -3.0, 13], look: [0, 0.2, 0], fov: 34}, k)} fall={-f * 0.07} deep={0.75 * (1 - k)} lamps={0.8 - 0.5 * k} pitch={9 + Math.sin(f / 60)} />
				{d >= 0 ? <div style={{position: 'absolute', left: W / 2 - 900 * ring, top: H / 2 - 900 * ring, width: 1800 * ring, height: 1800 * ring, borderRadius: '50%', border: `${(14 * (1 - ring)).toFixed(1)}px solid ${colors.amber}`, opacity: 0.8 * (1 - ring)}} /> : null}
			</AbsoluteFill>
			<Illustration />
			<HullTag text="THE SECOND HULL" style={{left: 520}} />
			<Pop f={f} at={wf(111, 'july')} style={{left: 96, bottom: 150}}><Chip text="DIVE 80 · 15 JUL 2022" size={48} /></Pop>
			<Pop f={f} at={bang} style={{left: 96, bottom: 236}}><Chip text="A LOUD BANG" size={72} tone={colors.red} /></Pop>
		</AbsoluteFill>
	);
};
/** The company's explanation: the hull moved in its frame. The camera goes under, to the frame. */
const ShotFrame: React.FC = () => {
	const f = useCurrentFrame();
	const s = wf(112, 'shifting');
	const k = smooth((f - CUT.frame) / (CUT.found - CUT.frame));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.frame, CUT.found, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [-6.4, -1.6, 12.5], look: [0, -0.1, 0], fov: 34}, {pos: [-2.2, -2.2, 11], look: [0, -0.4, 0], fov: 34}, k)} fall={-f * 0.02} deep={0.12} lamps={0.2} pitch={2 + 2.2 * tween(f, s - 4, s + 16, 0, 1, ease.camera)} />
			<Illustration />
			<HullTag text="THE SECOND HULL" style={{left: 520}} />
			<Pop f={f} at={wf(112, 'company')} style={{left: 96, bottom: 150}}><Chip text="THE COMPANY: IT SHIFTED IN ITS FRAME" size={44} tone={colors.ink} /></Pop>
		</AbsoluteFill>
	);
};
const ShotApart: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.found) / (CUT.nothull - CUT.found));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.found, CUT.nothull, 12, 14)}}>
			<Layers width={W} height={H} cam={mixCam({pos: [-3.2, 1.8, 6.4], look: [0, 0.3, -0.6], fov: 34}, {pos: [1.5, 0.9, 3.5], look: [0, 0.42, 0], fov: 34}, k)} split={tween(f, wf(113, 'layers') - 6, wf(113, 'apart') + 8, 0, 1, ease.camera)} five />
			<Illustration />
			<HullTag text="THE SECOND HULL · NOT TO SCALE" style={{left: 520}} />
			<Pop f={f} at={wf(113, 'investigators')} until={sf(114) - 14} style={{left: 96, bottom: 150}}><Chip text="NTSB: LIKELY, AFTER DIVE 80" size={44} tone={colors.cyan} /></Pop>
			<Pop f={f} at={wf(114, 'delamination')} style={{left: 96, bottom: 150}}><Chip text="DELAMINATION" size={84} tone={colors.red} /></Pop>
		</AbsoluteFill>
	);
};
/** Two hulls in one frame, each named from the first frame to the last; the word is the same on both. */
const ShotSame: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.nothull) / (CUT.down - CUT.nothull));
	const s = 955 / (900 - 90 * k); // the photograph's left picture, its printed label always whole
	const word = lead(f, wf(116, 'word'), 14);
	const dimL = 0.45 * lead(f, wf(115, 'lochridge'), 20) * (1 - word);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.nothull, CUT.down, 12, 14), background: colors.void}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 955, height: H, overflow: 'hidden', filter: `brightness(${(1 - dimL).toFixed(3)})`}}>
				<div style={{position: 'absolute', left: -482, top: 0}}>
					<Layers width={W} height={H} cam={mixCam({pos: [1.5, 0.9, 4.4], look: [0, 0.42, 0], fov: 34}, {pos: [0.7, 0.9, 3.7], look: [0, 0.44, 0], fov: 34}, k)} split={1} five />
				</div>
			</div>
			<div style={{position: 'absolute', left: 965, top: 0, width: 955, height: H, overflow: 'hidden', background: '#10161d'}}>
				<Img src={media('photos/delam_hull1.jpg')} style={{position: 'absolute', left: -8 * s, top: (H - 627 * s) / 2 - 50, width: 1950 * s, height: 627 * s}} />
				<div style={{position: 'absolute', left: 28 * s, top: (H - 627 * s) / 2 - 50 + 240 * s, width: 276 * s * word, height: 10, background: colors.amber}} />
			</div>
			<HullTag text="SECOND HULL · JULY 2022" />
			<HullTag text="FIRST HULL · TRIMMED END" style={{left: 1061}} />
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 134}} />
			<Pop f={f} at={wf(114, 'delamination')} style={{left: 96, bottom: 150}}><Chip text="DELAMINATION" size={64} tone={colors.red} /></Pop>
			<Pop f={f} at={wf(116, 'word')} style={{left: 1061, bottom: 104}}><Chip text="THE SAME WORD" size={64} /></Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>FIRST HULL · NTSB MIR-25-36, FIG. 18</div>
		</AbsoluteFill>
	);
};
const ShotDown: React.FC = () => {
	const f = useCurrentFrame();
	const k = clamp01((f - CUT.down) / (CUT.end - CUT.down));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.down, CUT.end, 14, 24)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [5, 7, 15], look: [0, 0.2, 0], fov: 34}, {pos: [4, 13, 24], look: [0, -2.4, 0], fov: 34}, smooth(k))} fall={f * 0.09} deep={0.2 + 0.8 * k} lamps={0.4 + 0.6 * k} pitch={-14} />
			<Illustration />
			<HullTag text="THE SECOND HULL" style={{left: 520}} />
		</AbsoluteFill>
	);
};

export const act6: SceneDef[] = [
	{id: 'three4', from: CUT.three, to: CUT.light + 14, C: ShotThree, cues: [...hit(wf(91, 'down'), 'pressure_drop', -14), ...hit(wf(91, 'almost'), 'quartz_tick')]},
	{id: 'light', from: CUT.light, to: CUT.told + 12, C: ShotLight, cues: [...hit(wf(92, 'light'), 'relay_click'), ...hit(wf(92, 'crack'), 'metal_snap_sub', -18)]},
	{id: 'told', from: CUT.told, to: CUT.retired + 12, C: ShotTold, cues: [...slide(CUT.told), ...mark(wf(94, 'no'))]},
	{id: 'retired', from: CUT.retired, to: CUT.ends + 14, C: ShotRetired},
	{id: 'ends', from: CUT.ends, to: CUT.over + 14, C: ShotEnds, cues: [...hit(wf(97, 'second'), 'relay_click', -10)]},
	{id: 'over', from: CUT.over, to: CUT.late + 14, C: ShotOver, cues: [...mark(wf(100, 'no'))]},
	{id: 'late', from: CUT.late, to: CUT.lists + 12, C: ShotLate, cues: [...slide(wf(101, 'reach'))]},
	{id: 'lists', from: CUT.lists, to: CUT.john + 12, C: ShotLists, cues: [...slide(CUT.lists), ...mark(wf(102, 'settled')), ...mark(wf(102, 'no'))]},
	{id: 'john', from: CUT.john, to: CUT.mission + 12, C: ShotJohn},
	{id: 'mission', from: CUT.mission, to: CUT.talk + 12, C: ShotMission},
	{id: 'talk', from: CUT.talk, to: CUT.facts + 14, C: ShotTalk},
	{id: 'facts', from: CUT.facts, to: CUT.back + 12, C: ShotFacts, cues: [...[wf(105, 'approved'), wf(106, 'not'), wf(107, 'insurance')].flatMap((x) => hit(x, 'relay_click'))]},
	{id: 'noproc', from: CUT.noproc, to: CUT.thirteen + 14, C: ShotNoproc, cues: [...hit(wf(109, 'not'), 'stamp')]},
	{id: 'thirteen', from: CUT.thirteen, to: CUT.bang + 14, C: ShotThirteen, cues: [...hit(wf(110, 'thirteen') + 6, 'quartz_tick', -10)]},
	{id: 'bang', from: CUT.bang, to: CUT.frame + 12, C: ShotBang, cues: [...hit(wf(111, 'bang'), 'metal_snap_sub', -8)]},
	{id: 'frame', from: CUT.frame, to: CUT.found + 12, C: ShotFrame, cues: [...hit(wf(112, 'shifting'), 'relay_click', -10)]},
	{id: 'found', from: CUT.found, to: CUT.nothull + 14, C: ShotApart, cues: [...hit(wf(113, 'apart'), 'metal_snap_sub', -18)]},
	{id: 'same', from: CUT.nothull, to: CUT.down + 14, C: ShotSame, cues: [...hit(wf(116, 'word'), 'relay_click', -14)]},
	{id: 'down', from: CUT.down, to: CUT.end + 26, C: ShotDown, cues: [...hit(CUT.down + 6, 'pressure_drop', -12)]},
];
