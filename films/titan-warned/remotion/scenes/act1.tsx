import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Chip, clamp, Honesty, media, Num, Pop, prog, T, vis} from '../kit';
import {Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, smooth, Vec3} from '../three';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT I, THE EMAIL, 0:00-1:31 (scenes/picture_plan.md P1-P15). Frame 0 is the real email's date line; Titan falls behind it.
// The first voice after ours is the witness's own (clip L0). Every page and photograph is the record's; the falling
// submersible and its markers are ours and carry ILLUSTRATION. Claims: T05-T07, T09, T10, T12, T23, T29, T42, T77, T78, T103.

const W = 1920;
const H = 1080;
const L0 = timing.clips.find((c) => c.clip === 'L0')!;

const CUT = {
	room: sf(2) - 16,
	clip: L0.gapStartFrame,
	sea: L0.gapEndFrame - 4,
	fall: wf(3, 'titan') - 34,
	search: sf(4) - 12,
	line: sf(5) - 16,
	canada: sf(7) - 14,
	line2: wf(7, 'reported') - 16,
	covers: sf(9) - 14,
	desks: sf(10) - 14,
	man: sf(11) - 14,
	window: wf(12, 'safety') - 24,
	hull1: sf(13) - 14,
	list: wf(13, 'listed') - 16,
	table: wf(13, 'correcting') - 14,
	fired: sf(14) - 14,
	sign: sf(16) - 20,
	water: sf(17) - 16,
	end: sf(18) - 14,
};
export const ACT1_FRAMES = CUT.end;

const camLerp = (a: Cam, b: Cam, t: number): Cam => ({
	pos: a.pos.map((v, i) => v + (b.pos[i] - v) * t) as Vec3,
	look: a.look.map((v, i) => v + (b.look[i] - v) * t) as Vec3,
	fov: a.fov + (b.fov - a.fov) * t,
});

// ── 0:00 the email, Titan falling behind it ─────────────────────────────────────────────────────────────────────
const MAIL = {w: 1236, h: 454};
/** Highlight on the email image, in its own pixels. */
const Mark: React.FC<{f: number; at: number; x: number; y: number; w: number; h: number}> = ({f, at, x, y, w, h}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w * lead(f, at, 18), height: h, background: 'rgba(250,204,21,0.38)', mixBlendMode: 'multiply'}} />
);
const ShotEmail: React.FC = () => {
	const f = useCurrentFrame();
	const eighteen = wf(0, 'eighteen');
	const titan = wf(0, 'titan');
	const never = wf(1, 'never');
	const received = wf(1, 'received');
	// camera on paper: the date line, then the whole header, then aside for the submersible, then down into the dark
	const a = tween(f, eighteen + 20, wf(0, 'emailed'), 0, 1, ease.camera);
	const b = tween(f, wf(0, 'building') - 30, titan + 10, 0, 1, ease.camera);
	const c = tween(f, never, CUT.room + 10, 0, 1, ease.camera);
	const s = (2.7 + 0.12 * (f / 90) * (1 - a)) * (1 - a) + (1.38 + 0.0002 * f) * a * (1 - b) + (0.94 + 0.00012 * f) * a * b;
	const cx = 395 * (1 - a) + 618 * a;
	const cy = 107 * (1 - a) + 227 * a;
	const px = W / 2 - 245 * b;
	const py = H * 0.5 + 190 * (1 - a) - 190 * b + 620 * c * c;
	const dark = 1 - 0.78 * lead(f, received, 24);
	const cam = camLerp({pos: [4, 0.2, 16], look: [-0.6, -3.1, 0], fov: 34}, {pos: [6.5, 1.6, 13.5], look: [-1.7, 1.9, 0], fov: 34}, a * 0.8 + 0.2 * smooth(f / 700));
	return (
		<AbsoluteFill style={{opacity: vis(f, -30, CUT.room, 1, 12)}}>
			<FallingSub width={W} height={H} cam={cam} fall={f * 0.035} deep={0.25 + 0.6 * clamp01(f / 800)} lamps={lead(f, titan, 20)} pitch={-8 + 1.5 * Math.sin(f / 80)} roll={1.5 * Math.sin(f / 95)} />
			<AbsoluteFill style={{background: `rgba(8,12,16,${(0.45 * a * (1 - b)).toFixed(3)})`}} />
			<AbsoluteFill style={{perspective: 1000}}>
				<div style={{position: 'absolute', left: px - cx * s, top: py - cy * s, width: MAIL.w * s, height: MAIL.h * s, transform: `rotateX(${(5 - 2 * a + 16 * c).toFixed(2)}deg) rotateZ(${(-1.2 - 1.6 * c).toFixed(2)}deg)`, transformOrigin: `${cx * s}px ${cy * s}px`, filter: `brightness(${dark.toFixed(3)})`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', background: '#fff'}}>
					<div style={{position: 'absolute', width: MAIL.w, height: MAIL.h, transform: `scale(${s})`, transformOrigin: '0 0'}}>
						<Img src={media('pages/email_fig117.jpg')} style={{width: MAIL.w, height: MAIL.h}} />
						<Mark f={f} at={wf(0, 'february')} x={230} y={95} w={222} h={24} />
						<Mark f={f} at={eighteen} x={452} y={95} w={108} h={24} />
						<Mark f={f} at={wf(0, 'company')} x={230} y={67} w={128} h={24} />
						<Mark f={f} at={wf(0, 'coast')} x={40} y={39} w={440} h={26} />
					</div>
				</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), opacity: lead(f, wf(0, 'workplace'), 14)}}>U.S. COAST GUARD REPORT · FIG. 117</div>
			<Honesty text="ILLUSTRATION" style={{right: 96, top: 64}} o={1 - a + a * lead(f, titan - 20, 16)} />
			<Pop f={f} at={received} style={{left: 96, bottom: 150}}>
				<Chip text="NOT RECEIVED" tone={colors.red} size={48} />
			</Pop>
		</AbsoluteFill>
	);
};
// ── 0:14 the hearing room, then the witness ─────────────────────────────────────────────────────────────────────
const ShotRoom: React.FC = () => <Photo src={media('photos/hearing_room.jpg')} iw={2400} ih={1600} from={CUT.room} to={CUT.clip} focus={[0.42, 0.42]} z0={1.02} z1={1.3} credit="COAST GUARD HEARING · SEP 2024 · USCG / DVIDS" />;

const Caption: React.FC<{lines: {at: number; text: string}[]; who: string; until: number}> = ({lines, who, until}) => {
	const f = useCurrentFrame();
	const cur = [...lines].reverse().find((l) => f >= l.at);
	return f > until || !cur ? null : (
		<div style={{position: 'absolute', left: 96, bottom: 120, maxWidth: 1500}}>
			<div style={T(28, {color: colors.amber, background: 'rgba(10,13,18,0.86)', padding: '6px 16px', display: 'inline-block'})}>{who}</div>
			<div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 48, lineHeight: 1.25, color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '10px 18px', marginTop: 6}}>{cur.text}</div>
		</div>
	);
};
const ShotL0: React.FC = () => {
	const a = L0.startFrame;
	return (
		<AbsoluteFill>
			{/* the crop leaves out the board inset, which shows an official's name plate */}
			<Clip src="clips/h_lochridge_13565-13605.mp4" from={CUT.clip} to={CUT.sea} at={L0.in - (a - CUT.clip) / 60} crop={[640, 60, 1240, 697]} z1={1.1} credit="U.S. COAST GUARD HEARING · 17 SEP 2024" />
			<Caption who="DAVID LOCHRIDGE · READING THE AGENCY'S MESSAGE" until={CUT.sea} lines={[{at: a + 6, text: 'The US Coast Guard has also been notified of your complaint.'}]} />
		</AbsoluteFill>
	);
};

// ── 0:23 five years later ───────────────────────────────────────────────────────────────────────────────────────
const ShotSea: React.FC = () => <Clip src="footage/atl_swell.mp4" from={CUT.sea} to={CUT.fall} at={1} z0={1.0} z1={1.1} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />;
const ShotFall: React.FC = () => {
	const f = useCurrentFrame();
	const out = wf(3, 'imploded');
	const k = clamp01((f - CUT.fall) / 110);
	const gone = lead(f, out + 6, 10);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.fall, CUT.search, 12, 12)}}>
			<FallingSub width={W} height={H} cam={camLerp({pos: [7, 5, 15], look: [0, 0.6, 0], fov: 34}, {pos: [6, 7.5, 20], look: [0, 0.8, 0], fov: 34}, smooth(k))} fall={f * 0.05} deep={0.9 + 0.1 * gone} lamps={1 - gone} pitch={-12} o={1 - gone} />
			<Illustration />
			<Pop f={f} at={out} style={{left: 96, bottom: 150}}>
				<Chip text="18 JUN 2023" tone={colors.red} size={48} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotSearch: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/search_sea.jpg')} iw={1600} ih={1200} from={CUT.search} to={CUT.line} focus={[0.62, 0.62]} z1={1.22} credit="SEARCH FOR TITAN · 21 JUN 2023 · USCG / DVIDS" />
			<Pop f={f} at={wf(4, 'five')} style={{left: 96, bottom: 150}} until={CUT.line - 8}>
				<Chip text="5 PEOPLE ON BOARD" tone={colors.red} size={44} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 0:31 the fall line: each time an office was told ────────────────────────────────────────────────────────────
type Mk = {y: number; at: number; lit: number | null; dark?: number; date: string; what: string};
const MARKS: Mk[] = [
	{y: 0, at: wf(5, 'email'), lit: null, date: '26 FEB 2018', what: 'THE EMAIL'},
	{y: 620, at: wf(6, 'list'), lit: wf(6, 'list'), date: '28 AUG 2019', what: 'A LIST OF CASES'},
	{y: 1500, at: wf(7, 'reported'), lit: wf(7, 'no'), date: 'JUL 2021', what: 'AN OBSERVER, CANADA'},
	{y: 2020, at: wf(8, 'ministry'), lit: wf(8, 'ministry'), dark: wf(8, 'not'), date: 'NOT TOLD', what: 'THE SAFETY MINISTRY'},
];
const LX = 1080;
const ShotLine: React.FC<{from: number; to: number}> = ({from, to}) => {
	const f = useCurrentFrame();
	const y = interpolate(f, [CUT.line, wf(6, 'next'), wf(6, 'list'), CUT.canada, CUT.line2, wf(7, 'certified'), wf(8, 'ministry'), CUT.covers], [-260, 60, 560, 660, 1380, 1520, 1960, 2100], {...clamp, easing: ease.camera});
	return (
		<AbsoluteFill style={{opacity: vis(f, from, to, 12, 12)}}>
			<FallingSub width={W} height={H} cam={{pos: [6.5, 2.4 + y / 1400, 20], look: [4.4, 0.4, 0], fov: 34}} fall={y / 60 + f * 0.02} deep={0.35 + 0.6 * clamp01(y / 2100)} lamps={0.8} pitch={-10 + Math.sin(f / 60)} roll={1.4 * Math.sin(f / 85)} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<line x1={LX} y1={0} x2={LX} y2={H} stroke="rgba(229,231,235,0.35)" strokeWidth={3} />
				{Array.from({length: 60}, (_, i) => 540 + i * 90 - 1500 - y).filter((v) => v > -5 && v < H + 5).map((v, i) => <line key={i} x1={LX - 12} x2={LX + 12} y1={v} y2={v} stroke="rgba(229,231,235,0.3)" strokeWidth={2} />)}
				{MARKS.map((m) => {
					const my = 540 + m.y - y;
					const on = m.lit === null ? 0 : lead(f, m.lit, 10) * (m.dark === undefined ? 1 : 1 - lead(f, m.dark, 12));
					const o = lead(f, m.at, 14);
					return (
						<g key={m.date} opacity={o}>
							<circle cx={LX} cy={my} r={70} fill={colors.amber} opacity={0.18 * on} />
							<circle cx={LX} cy={my} r={24} fill={on > 0.02 ? colors.amber : colors.void} fillOpacity={on > 0.02 ? 0.25 + 0.75 * on : 1} stroke={m.lit === null || (m.dark !== undefined && f >= m.dark) ? colors.red : colors.amber} strokeWidth={5} />
						</g>
					);
				})}
			</svg>
			{MARKS.map((m) => {
				const bad = m.lit === null || (m.dark !== undefined && f >= m.dark - 6);
				return (
					<div key={m.what} style={{position: 'absolute', left: LX + 56, top: 540 + m.y - y - 50, opacity: lead(f, m.at, 14), background: 'rgba(10,13,18,0.82)', padding: '8px 18px'}}>
						{m.dark === undefined || bad ? <div style={T(44, {fontWeight: 700, color: bad ? colors.red : colors.amber})}>{m.date}</div> : null}
						<div style={T(34, {color: colors.ink})}>{m.what}</div>
					</div>
				);
			})}
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotCanada: React.FC = () => <Clip src="footage/stj_narrows.mp4" from={CUT.canada} to={CUT.line2} at={2} z1={1.1} credit="ST. JOHN'S, NEWFOUNDLAND · ALICK TSUI · CC BY" />;

// ── 0:50 whose story this is ────────────────────────────────────────────────────────────────────────────────────
const ShotLeave: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.covers} to={CUT.desks} focus={[0.5, 0.42]} z0={1.25} z1={1.0} credit="FIRST TITAN HULL · USCG / DVIDS" />
			<AbsoluteFill style={{background: colors.void, opacity: 0.75 * lead(f, wf(9, 'hull') + 14, 26)}} />
		</AbsoluteFill>
	);
};
const COVERS = [
	{src: 'pages/roi_p001.jpg', at: wf(10, 'story'), x: 130, rz: -3, h: 2420, w: 1870, label: 'U.S. COAST GUARD · 2025'},
	{src: 'pages/mir_p001.jpg', at: wf(10, 'who'), x: 700, rz: 1.5, h: 2420, w: 1870, label: 'NTSB · MIR-25-36'},
];
const ShotCovers: React.FC = () => {
	const f = useCurrentFrame();
	const push = 1 + 0.07 * clamp01((f - CUT.desks) / (CUT.man - CUT.desks));
	const line = prog(f, wf(10, 'told') - 6, wf(10, 'message'));
	const stop = lead(f, wf(10, 'stopped'), 10);
	const xEnd = 300 + 1080 * line;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.desks, CUT.man, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)'}}>
			<AbsoluteFill style={{perspective: 1000, transform: `scale(${push.toFixed(4)})`}}>
				{COVERS.map((c) => {
					const k = lead(f, c.at, 22);
					return (
						<div key={c.src} style={{position: 'absolute', left: c.x, top: 110 - 500 * (1 - k), width: 520, height: 520 * (c.h / c.w), opacity: k, transform: `rotateX(9deg) rotateZ(${c.rz + 7 * (1 - k)}deg)`, boxShadow: '0 40px 80px rgba(0,0,0,0.6)'}}>
							<Img src={media(c.src)} style={{width: '100%', height: '100%'}} />
							<div style={{position: 'absolute', left: 0, bottom: -58, ...T(28, {color: colors.ink})}}>{c.label}</div>
						</div>
					);
				})}
				<div style={{position: 'absolute', left: 1280, top: 300, opacity: lead(f, wf(10, 'told'), 18), width: 500, background: '#223044', border: '1px solid #4b5f7a', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', padding: '26px 28px', transform: 'rotateX(9deg) rotateZ(2deg)'}}>
					<div style={T(28, {color: colors.amber})}>TSB M23A0169</div>
					<div style={T(32, {color: colors.ink, lineHeight: 1.35, marginTop: 8})}>TRANSPORTATION SAFETY BOARD OF CANADA</div>
				</div>
			</AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<path d={`M 300 930 L ${xEnd} 930`} stroke={colors.amber} strokeWidth={6} opacity={line > 0 ? 1 : 0} />
				<circle cx={xEnd} cy={930} r={12 + 8 * stop} fill={stop > 0 ? colors.red : colors.amber} opacity={line > 0 ? 1 : 0} />
			</svg>
		</AbsoluteFill>
	);
};

// ── 0:57 the man ────────────────────────────────────────────────────────────────────────────────────────────────
const ShotMan: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="clips/h_lochridge_13565-13605.mp4" from={CUT.man} to={CUT.window} at={28} crop={[700, 60, 1100, 619]} z1={1.14} credit="U.S. COAST GUARD HEARING · 17 SEP 2024" />
			<Pop f={f} at={wf(11, 'lochridge')} style={{left: 96, bottom: 200}}>
				<Chip text="DAVID LOCHRIDGE" size={46} />
			</Pop>
			<Pop f={f} at={wf(12, 'director')} style={{left: 96, bottom: 132}}>
				<Chip text="DIRECTOR OF MARINE OPERATIONS, OCEANGATE" size={32} tone={colors.ink} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotWindow: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.window) / (CUT.hull1 - CUT.window));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.window, CUT.hull1, 12, 12)}}>
			<FallingSub width={W} height={H} cam={camLerp({pos: [11, 1.2, 8], look: [0.6, 0, 0], fov: 34}, {pos: [10.2, 0.3, 2.8], look: [2.2, 0, 0], fov: 30}, k)} fall={f * 0.02} deep={0.6} lamps={0.25 + 0.4 * lead(f, wf(12, 'crews'), 12) + 0.35 * lead(f, wf(12, 'clients'), 12)} pitch={-3} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 1:05 the list and the letter ────────────────────────────────────────────────────────────────────────────────
const ShotHull1: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.hull1} to={CUT.list} focus={[0.55, 0.52]} z0={1.0} z1={1.2} credit="PHOTOGRAPHED LATER, IN STORAGE · USCG / DVIDS" />
			<Pop f={f} at={wf(13, 'first')} style={{left: 96, bottom: 150}}>
				<Chip text="THE FIRST HULL" size={46} />
			</Pop>
		</AbsoluteFill>
	);
};
const SRC = 'U.S. COAST GUARD REPORT · ';
const ShotList: React.FC = () => {
	const f = useCurrentFrame();
	const n = wf(13, 'twentysix');
	return (
		<Doc src="pages/roi_p146.jpg" from={CUT.list} to={CUT.table} pushTo={n + 6} focus={{x: 320, y: 940, w: 1260, h: 260}} hl={[{x: 946, y: 1010, w: 610, h: 46, start: n - 14, draw: 20}, {x: 335, y: 1056, w: 560, h: 46, start: n + 10, draw: 24}]} label="4.20.3" source={`${SRC}P. 138`}>
			<div style={{position: 'absolute', right: 110, bottom: 96, opacity: lead(f, n - 22, 10), background: 'rgba(10,13,18,0.88)', border: `1px solid ${colors.amber}`, padding: '10px 26px'}}>
				<Num f={f} keys={[{frame: n - 26, value: 0}, {frame: n + 2, value: 26}]} fmt={(v) => String(v)} step size={120} tone={colors.amber} />
			</div>
		</Doc>
	);
};
const ShotTable: React.FC = () => {
	const c = wf(13, 'closer');
	return <Doc src="pages/roi_p148.jpg" from={CUT.table} to={CUT.fired} pushTo={c + 30} focus={{x: 330, y: 700, w: 1290, h: 560}} hl={[{x: 335, y: 1130, w: 1275, h: 62, start: wf(13, 'correcting') - 8, draw: 26}, {x: 335, y: 1006, w: 1275, h: 120, start: c - 12, draw: 26}]} label="FIG. 116" source={`${SRC}P. 140 · HIS REPORT, 18 JAN 2018`} />;
};
const ShotFired: React.FC = () => {
	const fired = wf(14, 'fired');
	const imp = wf(15, 'impasse');
	return <Doc src="pages/roi_p149.jpg" from={CUT.fired} to={CUT.sign} pushTo={fired} focus={{x: 330, y: 1210, w: 1340, h: 270}} hl={[{x: 453, y: 1238, w: 1103, h: 46, start: fired - 26, draw: 28}, {x: 810, y: 1329, w: 844, h: 46, start: imp - 30, draw: 40}, {x: 335, y: 1374, w: 118, h: 46, start: wf(15, 'hull') - 12, draw: 14}]} label="4.20.6" source={`${SRC}P. 141`} />;
};
const ShotSign: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.sign} to={CUT.water} focus={[0.3, 0.5]} z1={1.2} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />
			<Pop f={f} at={wf(16, 'filed')} style={{right: 110, bottom: 150}}>
				<Chip text="06 FEB 2018 · COMPLAINT FILED" size={42} />
			</Pop>
		</AbsoluteFill>
	);
};
/** The question falls on empty water: the submersible sinks out of the frame. */
const ShotWater: React.FC = () => {
	const f = useCurrentFrame();
	const k = clamp01((f - CUT.water) / (hold(17).from - CUT.water));
	const up = 11 * k * k;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.water, CUT.end, 14, 24)}}>
			<FallingSub width={W} height={H} cam={{pos: [5, 3 + up, 19], look: [0, 0.6 + up, 0], fov: 34}} fall={f * 0.03 - up} deep={0.35 + 0.6 * k} lamps={1 - 0.7 * k} pitch={-12} />
			<Illustration />
		</AbsoluteFill>
	);
};

export const act1: SceneDef[] = [
	{id: 'email', from: 0, to: CUT.room + 14, C: ShotEmail, cues: [{frame: wf(0, 'february') - 12, sfx: 'highlighter', gainDb: -14}, {frame: wf(0, 'company') - 12, sfx: 'highlighter', gainDb: -16}, {frame: wf(1, 'received'), sfx: 'pressure_drop', gainDb: -12}]},
	{id: 'room', from: CUT.room, to: CUT.clip + 12, C: ShotRoom},
	{id: 'L0', from: CUT.clip, to: CUT.sea + 12, C: ShotL0},
	{id: 'sea', from: CUT.sea, to: CUT.fall + 14, C: ShotSea},
	{id: 'fall', from: CUT.fall, to: CUT.search + 14, C: ShotFall, cues: [{frame: wf(3, 'imploded'), sfx: 'metal_snap_sub', gainDb: -14}]},
	{id: 'search', from: CUT.search, to: CUT.line + 12, C: ShotSearch},
	{id: 'line', from: CUT.line, to: CUT.canada + 14, C: () => <ShotLine from={CUT.line} to={CUT.canada} />, cues: [{frame: wf(6, 'list'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'canada', from: CUT.canada, to: CUT.line2 + 14, C: ShotCanada},
	{id: 'line2', from: CUT.line2, to: CUT.covers + 14, C: () => <ShotLine from={CUT.line2} to={CUT.covers} />, cues: [{frame: wf(7, 'no'), sfx: 'relay_click', gainDb: -12}, {frame: wf(8, 'not'), sfx: 'pressure_drop', gainDb: -14}]},
	{id: 'leave', from: CUT.covers, to: CUT.desks + 12, C: ShotLeave},
	{id: 'covers', from: CUT.desks, to: CUT.man + 14, C: ShotCovers, cues: COVERS.map((c) => ({frame: c.at - 14, sfx: 'paper_slide' as const, gainDb: -12}))},
	{id: 'man', from: CUT.man, to: CUT.window + 12, C: ShotMan},
	{id: 'window', from: CUT.window, to: CUT.hull1 + 14, C: ShotWindow},
	{id: 'hull1', from: CUT.hull1, to: CUT.list + 12, C: ShotHull1},
	{id: 'list', from: CUT.list, to: CUT.table + 12, C: ShotList, cues: [{frame: CUT.list, sfx: 'paper_slide', gainDb: -12}, {frame: wf(13, 'twentysix'), sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'table', from: CUT.table, to: CUT.fired + 12, C: ShotTable},
	{id: 'fired', from: CUT.fired, to: CUT.sign + 12, C: ShotFired, cues: [{frame: CUT.fired, sfx: 'paper_slide', gainDb: -12}, {frame: wf(15, 'impasse') - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'sign', from: CUT.sign, to: CUT.water + 12, C: ShotSign},
	{id: 'water', from: CUT.water, to: CUT.end + 24, C: ShotWater},
];
