import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, comma, media, Num, Pop, T, vis} from '../kit';
import {GAP, MailRack, RowTag, SLOTS, slotX} from '../mailrack';
import {Clip, Doc, Illustration, Photo, TwoPlaces} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, project, smooth} from '../three';
import {FILM_FRAMES, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT V, THE READER, 12:04-15:12, and the bridge to the next film (scenes/picture_plan.md P113-P137). The fall ends without
// an impact or an effect; the five are named, never pictured. The board's own words stay "may have". Each side is given
// the same time on screen. The empty slot is filled at the end, and the picture's right half stays clear for the end screen.
// Claims: T20, T35, T36, T38, T39, T41-T44, T53, T69, T75, T77, T86, T93, T97, T99, T104.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];

const CUT = {
	fall: sf(160) - 30,
	names: sf(161) - 10,
	article: sf(166) - 20,
	waiting: sf(169) - 14,
	saved: sf(170) - 16,
	covers: sf(171) - 12,
	cause: sf(172) - 14,
	strong: wf(172, 'how') - 12,
	contrib: sf(173) - 14,
	own: sf(174) - 14,
	missed: sf(175) - 14,
	may: sf(176) - 14,
	built: sf(178) - 18,
	looking: sf(179) - 14,
	mis: sf(180) - 14,
	osha: sf(181) - 14,
	juris: wf(181, 'and') - 14,
	normal: sf(182) - 14,
	sent: sf(183) - 14,
	company: sf(185) - 16,
	since: sf(187) - 14,
	mailbox: sf(188) - 14,
	duty: wf(188, 'mailbox') + 24,
	train: sf(189) - 14,
	formal: sf(190) - 14,
	response: sf(191) - 14,
	canada: sf(192) - 14,
	date: sf(193) - 18,
	worker: sf(194) - 14,
	opened: sf(195) - 14,
	reply: sf(196) - 14,
	nobody: sf(197) - 16,
	now: sf(198) - 16,
	bridge: sf(199) - 20,
	trace: sf(200) - 14,
	end: FILM_FRAMES,
};
const Source: React.FC<{text: string}> = ({text}) => <div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{text}</div>;

// ── 12:04 eleven thousand feet ──────────────────────────────────────────────────────────────────────────────────
const NAMES: {s: number; name: string}[] = [
	{s: 161, name: 'STOCKTON RUSH'},
	{s: 162, name: 'PAUL-HENRI NARGEOLET'},
	{s: 163, name: 'SHAHZADA DAWOOD'},
	{s: 164, name: 'SULEMAN DAWOOD'},
	{s: 165, name: 'HAMISH HARDING'},
];
/** The fall line runs to the depth the record gives and stops. The water stays; the submersible is gone. */
const ShotFall: React.FC = () => {
	const f = useCurrentFrame();
	const failed = wf(160, 'failed');
	const v = interpolate(f, [CUT.fall, wf(160, 'about'), wf(160, 'feet') + 4], [0, 1800, 11032], {...clamp, easing: ease.camera});
	const d = v / 11032;
	const gone = lead(f, failed + 4, 8);
	const drift = f * 0.02 + d * 60;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.fall, CUT.article, 20, 16)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [7, 5.4, 17], look: [2.4, 0.2, 0], fov: 34}, {pos: [6, 7.5, 21], look: [2.8, 0.4, 0], fov: 34}, smooth((f - CUT.fall) / (failed - CUT.fall)))} fall={drift} deep={0.2 + 0.8 * smooth(d * 1.3)} lamps={(0.4 + 0.6 * d) * (1 - gone)} pitch={-12 + 1.2 * Math.sin(f / 70)} o={1 - gone} />
			{f < CUT.names ? <Illustration /> : null}
			<div style={{position: 'absolute', right: 110, bottom: 150, textAlign: 'right', background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.red}`, padding: '12px 28px', opacity: 1 - lead(f, CUT.names, 24)}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.red} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, wf(160, 'metres'), 16)})}>3,363 m</div>
			</div>
			<Pop f={f} at={wf(160, 'eighteenth')} style={{left: 96, bottom: 150}} until={CUT.names - 14}>
				<Chip text="18 JUN 2023" tone={colors.red} size={52} />
			</Pop>
			{NAMES.map((n, i) => (
				<div key={n.name} style={{position: 'absolute', left: 0, right: 0, top: 290 + i * 100, textAlign: 'center', opacity: lead(f, sf(n.s) + 8, 18), fontFamily: 'Inter', fontWeight: 600, fontSize: 60, letterSpacing: 8, color: colors.ink}}>{n.name}</div>
			))}
		</AbsoluteFill>
	);
};

// ── 12:43 the investigator ──────────────────────────────────────────────────────────────────────────────────────
const INT = 'MBI EXHIBIT CG-082 · INTERVIEW, P. 19';
const ShotArticle: React.FC = () => (
	<Doc src="pages/cg082_p1099.jpg" from={CUT.article} to={CUT.waiting} pushTo={wf(166, 'inquiry')} focus={{x: 220, y: 660, w: 1600, h: 440}} hl={[
		{x: 1360, y: 705, w: 395, h: 50, start: wf(166, 'few') - 12, draw: 30},
		{x: 525, y: 781, w: 535, h: 50, start: wf(166, 'reading') - 8, draw: 26},
		{x: 1140, y: 858, w: 490, h: 50, start: wf(166, 'recognized') - 6, draw: 36},
		{x: 1425, y: 781, w: 205, h: 50, start: wf(167, 'oceangate') - 12, draw: 16},
		{x: 325, y: 1011, w: 560, h: 50, start: wf(168, 'came') - 8, draw: 26},
	]} label="THE INVESTIGATOR" source={INT} />
);
const ShotWaiting: React.FC = () => (
	<Doc src="pages/cg082_p1099.jpg" from={CUT.waiting} to={CUT.saved} pushTo={wf(169, 'called')} focus={{x: 220, y: 1290, w: 1600, h: 320}} hl={[{x: 765, y: 1394, w: 665, h: 50, start: wf(169, 'accident') - 8, draw: wf(169, 'happen') - wf(169, 'accident') + 14}]} label="THE INVESTIGATOR" source={INT} inF={8} />
);

// ── 12:58 what the reports say ──────────────────────────────────────────────────────────────────────────────────
const ShotSaved: React.FC = () => <Clip src="footage/atl_swell.mp4" from={CUT.saved} to={CUT.covers} at={9} z0={1.08} z1={1.0} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />;
const ShotCovers: React.FC = () => {
	const f = useCurrentFrame();
	const k = (f - CUT.covers) / (CUT.cause - CUT.covers);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.covers, CUT.cause, 10, 10), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			{['pages/roi_p001.jpg', 'pages/mir_p001.jpg'].map((src, i) => (
				<Img key={src} src={media(src)} style={{position: 'absolute', left: 110 + i * 590, top: 150 - 40 * k, width: 530, height: 530 * (2420 / 1870), transform: `rotateX(9deg) rotateZ(${i ? 1.6 : -2.4}deg) scale(${(1 + 0.05 * k).toFixed(4)})`, boxShadow: '0 40px 80px rgba(0,0,0,0.6)', opacity: lead(f, wf(171, 'none') + i * 10, 16)}} />
			))}
			{/* the Canadian report is Crown copyright: its name is set in type, its cover is never shown */}
			<div style={{position: 'absolute', left: 1300, top: 260 - 40 * k, width: 510, opacity: lead(f, wf(171, 'none') + 20, 16), background: '#223044', border: '1px solid #4b5f7a', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', padding: '26px 28px', transform: `rotateX(9deg) rotateZ(2deg) scale(${(1 + 0.05 * k).toFixed(4)})`}}>
				<div style={T(28, {color: colors.amber})}>TSB M23A0169</div>
				<div style={T(32, {color: colors.ink, lineHeight: 1.35, marginTop: 8})}>TRANSPORTATION SAFETY BOARD OF CANADA</div>
			</div>
		</AbsoluteFill>
	);
};
const ShotCause: React.FC = () => (
	<Doc src="pages/mir_p008.jpg" from={CUT.cause} to={CUT.strong} pushTo={wf(172, 'probable')} focus={{x: 205, y: 610, w: 1460, h: 330}} hl={[
		{x: 665, y: 676, w: 341, h: 46, start: wf(172, 'probable') - 10, draw: 34},
		{x: 815, y: 724, w: 825, h: 46, start: wf(172, 'inadequate') - 8, draw: wf(172, 'never') - wf(172, 'inadequate')},
		{x: 211, y: 772, w: 727, h: 46, start: wf(172, 'established') - 8, draw: CUT.strong - wf(172, 'established') - 2},
	]} label="NTSB MIR-25-36" source="NTSB REPORT · P. VII" />
);
/** The question the process never answered, asked of the hull itself: the camera closes on the cylinder. */
const ShotStrong: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth(clamp01((f - CUT.strong) / (CUT.contrib - CUT.strong)));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.strong, CUT.contrib, 10, 10)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [6, 3.6, 13], look: [0, 0, 0], fov: 34}, {pos: [2.6, 1.7, 7.4], look: [0, 0, 0], fov: 34}, k)} fall={f * 0.02} deep={0.55} lamps={0.7} pitch={-4} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotContrib: React.FC = () => (
	<Doc src="pages/mir_p008.jpg" from={CUT.contrib} to={CUT.own} pushTo={wf(173, 'contributing')} focus={{x: 205, y: 900, w: 1460, h: 300}} hl={[
		{x: 858, y: 964, w: 673, h: 46, start: wf(173, 'contributing') - 6, draw: wf(173, 'rules') - wf(173, 'contributing')},
		{x: 211, y: 1012, w: 1411, h: 46, start: wf(173, 'international') - 8, draw: wf(173, 'enough') - wf(173, 'international')},
		{x: 211, y: 1060, w: 1099, h: 46, start: wf(173, 'hold') - 8, draw: wf(173, 'standards') - wf(173, 'hold') + 10},
	]} label="NTSB MIR-25-36" source="NTSB REPORT · P. VII" inF={8} />
);
const ShotOwn: React.FC = () => <Photo src={media('photos/cg_hq.jpg')} iw={3000} ih={2002} from={CUT.own} to={CUT.missed} focus={[0.4, 0.45]} z0={1.25} z1={1.08} credit="COAST GUARD HEADQUARTERS · USCG" />;
const MissedPage: React.FC<{from: number; to: number; pushTo: number}> = ({from, to, pushTo}) => (
	<Doc src="pages/roi_p008.jpg" from={from} to={to} pushTo={pushTo} focus={{x: 200, y: 330, w: 1450, h: 340}} hl={[
		{x: 782, y: 381, w: 833, h: 46, start: wf(175, 'absence') - 8, draw: wf(175, 'investigation') - wf(175, 'absence')},
		{x: 211, y: 424, w: 439, h: 46, start: wf(175, 'investigation') - 8, draw: 22},
		{x: 211, y: 467, w: 750, h: 46, start: wf(175, 'lack') - 8, draw: wf(175, 'between') - wf(175, 'lack')},
		{x: 211, y: 552, w: 301, h: 46, start: wf(175, 'missed') - 10, draw: 36},
		{x: 1145, y: 552, w: 462, h: 46, start: wf(175, 'before') - 8, draw: 34},
		{x: 211, y: 595, w: 455, h: 46, start: wf(175, 'first') - 8, draw: 40},
	]} label="THE BOARD'S FINDING" source={`${ROI}P. VIII`} />
);
/** The finding on its page; on "lack of effective communication" the picture goes to the empty slot it is about, then back. */
const ShotMissed: React.FC = () => {
	const f = useCurrentFrame();
	const away = wf(175, 'lack') - 14;
	const back = wf(175, 'missed') - 20;
	const cam = mixCam({pos: [-2.4, 2.4, 10.6], look: [0, 1.1, 0], fov: 34}, {pos: [0.6, 1.7, 7.6], look: [0, 1.4, 0], fov: 34}, smooth((f - away) / (back - away)));
	return (
		<AbsoluteFill>
			{f < away + 14 ? <MissedPage from={CUT.missed} to={away + 12} pushTo={wf(175, 'timely')} /> : null}
			{f >= back - 2 ? <MissedPage from={back} to={CUT.may} pushTo={back + 40} /> : null}
			{f >= away && f < back + 14 ? (
				<AbsoluteFill style={{opacity: vis(f, away, back + 12, 12, 12)}}>
					<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(175, 'communication'), 40)} />
					<Illustration />
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};
/** "May have" is the only thing that stays lit. */
const ShotMay: React.FC = () => {
	const f = useCurrentFrame();
	const again = sf(177);
	const z = tween(f, wf(176, 'plans'), again + 6, 0, 1, ease.camera);
	const s = 1.12 + 0.05 * clamp01((f - CUT.may) / 300) + 1.5 * z;
	const cx = 930 + 100 * z;
	const cy = 640 - 22 * z;
	const all = 1 - lead(f, again - 6, 24);
	const bar = (x: number, y: number, w: number, at: number, dur: number, k: number): React.ReactNode => <div style={{position: 'absolute', left: x, top: y, width: w * lead(f, at + dur, dur), height: 46, background: `rgba(250,204,21,${(0.42 * k).toFixed(3)})`, mixBlendMode: 'multiply'}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.may, CUT.built, 10, 16), background: colors.void, perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1870, height: 2420, transform: `scale(${s.toFixed(4)}) rotateZ(-1deg)`, transformOrigin: '0 0', filter: `brightness(${(1 - 0.35 * z).toFixed(3)})`}}>
				<Img src={media('pages/roi_p008.jpg')} style={{width: 1870, height: 2420}} />
				{bar(674, 595, 270, wf(176, 'early') - 14, 30, all)}
				{bar(1115, 595, 466, wf(176, 'oceangate') - 14, 40, all)}
				{bar(211, 638, 1125, wf(176, 'comply') - 14, wf(176, 'titanic') - wf(176, 'comply'), all)}
				{bar(945, 595, 165, wf(176, 'may') - 14, 22, 1)}
			</div>
			<Source text={`${ROI}P. VIII`} />
		</AbsoluteFill>
	);
};
const ShotBuilt: React.FC = () => <Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.built} to={CUT.looking} focus={[0.45, 0.5]} z0={1.05} z1={1.25} credit="FIRST TITAN HULL, PHOTOGRAPHED LATER · USCG / DVIDS" />;
const ShotLooking: React.FC = () => <TwoPlaces from={CUT.looking} to={CUT.mis} litL={wf(179, 'anyone')} litR={wf(179, 'outside')} />;

// ── 13:30 each side ─────────────────────────────────────────────────────────────────────────────────────────────
const ShotMis: React.FC = () => (
	<Doc src="pages/roi_p329.jpg" from={CUT.mis} to={CUT.osha} pushTo={wf(180, 'found')} focus={{x: 260, y: 1200, w: 1400, h: 280}} hl={[
		{x: 1470, y: 1260, w: 184, h: 46, start: CUT.mis + 14, draw: 12},
		{x: 266, y: 1305, w: 1310, h: 46, start: wf(180, 'no') - 8, draw: wf(180, 'any') - wf(180, 'no') + 20},
		{x: 266, y: 1349, w: 1099, h: 46, start: wf(180, 'employee') - 24, draw: wf(180, 'loss') - wf(180, 'employee') + 24},
	]} label="6.3" source={`${ROI}P. 321`} />
);
const Statement: React.FC<{from: number; to: number; who: string; at: number; children?: React.ReactNode; src: string; iw: number; ih: number; focus: [number, number]; credit: string; z0?: number; z1?: number; tone?: string}> = ({from, to, who, at, children, tone = colors.cyan, ...p}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo {...p} src={media(p.src)} from={from} to={to} />
			<Pop f={f} at={at} style={{left: 96, top: 80}}>
				<Chip text={who} size={40} tone={tone} />
			</Pop>
			{children}
		</AbsoluteFill>
	);
};
const DOL = {src: 'photos/dol_sign.jpg', iw: 3000, ih: 2000, credit: 'U.S. DEPARTMENT OF LABOR · CC BY 2.0'};
const ShotOsha: React.FC = () => <Statement {...DOL} from={CUT.osha} to={CUT.juris} who="OSHA'S STATEMENT · SEP 2024" at={wf(181, 'osha')} focus={[0.3, 0.45]} z0={1.1} z1={1.24} />;
/** The agency's own ship for the authority, then the harbour full of hulls for what it is an authority over. */
const ShotJuris: React.FC = () => {
	const f = useCurrentFrame();
	const how = wf(181, 'how') - 10;
	return (
		<AbsoluteFill>
			<Clip src="footage/cg_cutter.mp4" from={CUT.juris} to={how + 10} at={0} z1={1.06} credit="U.S. COAST GUARD / DVIDS" />
			{f >= how ? <Clip src="footage/everett_boats.mp4" from={how} to={CUT.normal + 10} at={3} z1={1.08} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" /> : null}
			<Pop f={f} at={CUT.juris - 4} style={{left: 96, top: 80}}>
				<Chip text="OSHA'S STATEMENT · SEP 2024" size={40} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotNormal: React.FC = () => <Statement {...DOL} from={CUT.normal} to={CUT.sent} who="OSHA'S STATEMENT · SEP 2024" at={CUT.normal - 4} focus={[0.7, 0.4]} z0={1.28} z1={1.14} />;
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
/** The email's own date line, then the slot where it should be: sent, not received. */
const ShotSent: React.FC = () => {
	const f = useCurrentFrame();
	const sw = sf(184) - 14;
	const cam = mixCam({pos: [2, 2.2, 11], look: [0, 1.2, 0], fov: 34}, {pos: [0.5, 1.8, 8], look: [0, 1.5, 0], fov: 34}, smooth((f - sw) / (CUT.company - sw)));
	const [gx, gy] = project(cam, [slotX(GAP), 0.55, 0.85]);
	return (
		<AbsoluteFill>
			<EmailLine from={CUT.sent} to={sw} at={wf(183, 'sent') - 24} />
			{f > sw - 14 ? (
				<AbsoluteFill style={{opacity: vis(f, sw, CUT.company, 12, 14)}}>
					<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(184, 'not'), 30)} />
					<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, wf(184, 'received'), 12)}}>
						<Chip text="26 FEB 2018" tone={colors.red} size={52} />
					</div>
					<Illustration />
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};
/** The email's header, close: the date line lights on `at` and goes dark last on `out`. */
const EmailLine: React.FC<{from: number; to: number; at: number; out?: number}> = ({from, to, at, out}) => {
	const f = useCurrentFrame();
	const k = (f - from) / (to - from);
	const s = 2.5 + 0.25 * k;
	const cx = 395;
	const cy = 122;
	const dark = out === undefined ? 0 : lead(f, out, 40);
	return (
		<AbsoluteFill style={{opacity: vis(f, from, to, 14, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1236 * s, height: 454 * s, transform: 'rotateX(4deg) rotateZ(-1.2deg)', transformOrigin: `${cx * s}px ${cy * s}px`, background: '#fff', boxShadow: '0 30px 90px rgba(0,0,0,0.6)'}}>
				<div style={{position: 'absolute', width: 1236, height: 454, transform: `scale(${s})`, transformOrigin: '0 0'}}>
					<Img src={media('pages/email_fig117.jpg')} style={{width: 1236, height: 454}} />
					<div style={{position: 'absolute', left: 230, top: 95, width: 330 * lead(f, at, 24), height: 24, background: 'rgba(250,204,21,0.42)', mixBlendMode: 'multiply'}} />
					{/* the page goes dark around the date line first */}
					<div style={{position: 'absolute', left: 0, top: 0, width: 1236, height: 93, background: '#0a0d12', opacity: 0.86 * dark}} />
					<div style={{position: 'absolute', left: 0, top: 121, width: 1236, height: 333, background: '#0a0d12', opacity: 0.86 * dark}} />
				</div>
			</div>
			<Source text={`${ROI}FIG. 117`} />
		</AbsoluteFill>
	);
};
const ShotCompany: React.FC = () => <Statement src="photos/everett_port.jpg" iw={3000} ih={1691} credit="EVERETT, WASHINGTON · SCOTT CAMERON · CC BY" from={CUT.company} to={CUT.since} who="OCEANGATE'S STATEMENT · AUG 2025" at={wf(185, 'oceangate')} focus={[0.5, 0.45]} z0={1.18} z1={1.02} tone={colors.ink} />;

// ── 14:09 what was repaired ─────────────────────────────────────────────────────────────────────────────────────
const slotCam = (t: number): Cam => mixCam({pos: [-3, 0.6, 15.4], look: [0, 0, 0], fov: 36}, {pos: [1.6, -0.6, 10.2], look: [0, -0.5, 0], fov: 34}, t);
const ShotSince: React.FC = () => {
	const f = useCurrentFrame();
	const box = wf(188, 'mailbox');
	const cam = slotCam(smooth((f - CUT.since) / (CUT.duty - CUT.since)));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.since, CUT.duty, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} late={(f - (wf(188, 'sends') - 6)) / (box - 6 - wf(188, 'sends'))} />
			<RowTag cam={cam} row="bottom" text="A SHARED MAILBOX" o={lead(f, wf(188, 'shared'), 14)} tone={colors.cyan} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotDuty: React.FC = () => <Doc src="pages/roi_p331.jpg" from={CUT.duty} to={CUT.train} pushTo={wf(188, 'watched') + 20} focus={{x: 260, y: 1720, w: 1400, h: 260}} hl={[{x: 1325, y: 1844, w: 327, h: 46, start: wf(188, 'watched') - 14, draw: 14}, {x: 266, y: 1889, w: 1282, h: 46, start: wf(188, 'watched'), draw: wf(188, 'rotation') - wf(188, 'watched') + 12}]} label="7.1" source={`${ROI}P. 323`} inF={8} />;
const ShotTrain: React.FC = () => <Doc src="pages/roi_p332.jpg" from={CUT.train} to={CUT.formal} pushTo={wf(189, 'agencies')} focus={{x: 260, y: 300, w: 1400, h: 250}} hl={[{x: 1181, y: 373, w: 419, h: 46, start: wf(189, 'agreed') - 8, draw: 22}, {x: 266, y: 418, w: 531, h: 46, start: wf(189, 'train') - 8, draw: 30}]} label="7.1" source={`${ROI}P. 324`} />;
const ShotFormal: React.FC = () => <Doc src="pages/roi_p334.jpg" from={CUT.formal} to={CUT.response} pushTo={wf(190, 'recommended')} focus={{x: 330, y: 640, w: 1340, h: 280}} hl={[{x: 755, y: 691, w: 897, h: 46, start: wf(190, 'recommended') - 8, draw: wf(190, 'agreement') - wf(190, 'recommended')}, {x: 335, y: 737, w: 104, h: 46, start: wf(190, 'agreement'), draw: 14}]} label="RECOMMENDATION 9" source={`${ROI}P. 326`} />;
const ShotResponse: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/cg_hq.jpg')} iw={3000} ih={2002} from={CUT.response} to={CUT.canada} focus={[0.55, 0.6]} z0={1.06} z1={1.26} credit="COAST GUARD HEADQUARTERS · USCG" />
			<Pop f={f} at={wf(191, 'not')} style={{left: 96, bottom: 130}}>
				<Chip text="NOT PUBLISHED · AS OF 22 OCT 2026" size={46} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotCanada: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/stj_aerial.mp4" from={CUT.canada} to={CUT.date} at={6} z1={1.1} credit="ST. JOHN'S, NEWFOUNDLAND · MEANDERING NEWFOUNDLANDER · CC BY" />
			<Pop f={f} at={wf(192, 'published')} style={{left: 96, bottom: 130}}>
				<Chip text="08 APR 2026 · REQUIREMENTS PUBLISHED" size={46} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 14:38 1:44 in the afternoon ─────────────────────────────────────────────────────────────────────────────────
const ShotDate: React.FC = () => <EmailLine from={CUT.date} to={CUT.worker} at={wf(193, 'one')} out={wf(193, 'afternoon') + 30} />;
const ShotWorker: React.FC = () => <Clip src="clips/h_lochridge_20900-20945.mp4" from={CUT.worker} to={CUT.opened} at={2} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} />;
const ShotOpened: React.FC = () => <TwoPlaces from={CUT.opened} to={CUT.reply} litL={wf(195, 'opened')} litR={wf(195, 'act')} />;
const ShotReply: React.FC = () => (
	<Doc src="pages/cg082_p1104.jpg" from={CUT.reply} to={CUT.nobody} pushTo={wf(196, 'uncommon') + 10} focus={{x: 220, y: 560, w: 1600, h: 400}} hl={[
		{x: 806, y: 705, w: 979, h: 50, start: wf(196, 'not') - 10, draw: wf(196, 'agency') - wf(196, 'not')},
		{x: 324, y: 781, w: 671, h: 50, start: wf(196, 'not', 1) - 10, draw: 34},
	]} label="THE INVESTIGATOR" source="MBI EXHIBIT CG-082 · INTERVIEW, P. 24" />
);
const ShotNobody: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth((f - CUT.nobody) / (CUT.now - CUT.nobody));
	const cam = mixCam({pos: [2.6, 0.8, 15], look: [0, 0.2, 0], fov: 36}, {pos: [0.4, 1.8, 7.4], look: [0, 1.5, 0], fov: 34}, t);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.nobody, CUT.now, 14, 14)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(197, 'checking'), 60)} />
			<Illustration />
		</AbsoluteFill>
	);
};
/** The light comes back over the whole rack and the empty place below is filled: somebody is there to read it. */
const ShotNow: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth((f - CUT.now) / (CUT.bridge - CUT.now));
	const cam = mixCam({pos: [0.6, -0.6, 8.6], look: [0, -1.1, 0], fov: 34}, {pos: [2.6, 0.9, 16.8], look: [0, 0.05, 0], fov: 36}, t);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.now, CUT.bridge, 14, 30)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={0.7 * (1 - lead(f, wf(198, 'someone') + 20, 60))} late={(f - (wf(198, 'someone') - 20)) / (wf(198, 'read') - wf(198, 'someone') + 20)} />
			<RowTag cam={cam} row="bottom" text="ON DUTY" o={lead(f, wf(198, 'duty'), 14)} tone={colors.cyan} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 15:11 the bridge: the right half stays clear for the end screen ─────────────────────────────────────────────
const FIG = {x: 262, y: 96, w: 1360, h: 850};
const ShotBridge: React.FC = () => {
	const f = useCurrentFrame();
	const show = lead(f, CUT.trace + 30, 30);
	const s = 0.76;
	const bang = lead(f, wf(200, 'bang'), 14);
	const strain = lead(f, wf(200, 'strain'), 14);
	const out = lead(f, wf(201, 'next') + 90, 60);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.bridge, CUT.end + 40, 24, 30)}}>
			<FallingSub width={W} height={H} cam={{pos: [7.5, 4.4, 24], look: [-6.6, -2.2, 0], fov: 34}} fall={f * 0.03} deep={0.75} lamps={0.9} pitch={-8 + 1.5 * Math.sin(f / 80)} roll={1.5 * Math.sin(f / 95)} />
			<Illustration />
			<div style={{position: 'absolute', left: 96, top: 170, width: FIG.w * s, height: FIG.h * s, overflow: 'hidden', opacity: show, filter: `brightness(${(1 - 0.3 * out).toFixed(3)})`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: `scale(${(0.985 + 0.00004 * (f - CUT.trace)).toFixed(4)})`}}>
				<Img src={media('pages/roi_p285.jpg')} style={{position: 'absolute', left: -FIG.x * s, top: -FIG.y * s, width: 1870 * s, height: 2420 * s}} />
				<div style={{position: 'absolute', left: (1285 - 165 - FIG.x) * s, top: (760 - 165 - FIG.y) * s, width: 330 * s, height: 330 * s, borderRadius: '50%', border: `8px solid ${colors.red}`, opacity: bang, transform: `scale(${(1.5 - 0.5 * bang).toFixed(3)})`}} />
			</div>
			<div style={{position: 'absolute', left: 96, top: 840, opacity: show}}>
				<Pop f={f} at={wf(200, 'dive')} style={{left: 0, top: 0}}><Chip text="DIVE 80 · 15 JUL 2022" size={44} /></Pop>
				<div style={{position: 'absolute', left: 0, top: 78, opacity: strain}}><Chip text="STRAIN GAUGE GROUP 4" size={32} tone={colors.ink} /></div>
			</div>
			<div style={{position: 'absolute', left: 640, top: 926, opacity: show, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), whiteSpace: 'nowrap'}}>{`${ROI}FIG. 261`}</div>
			<div style={{position: 'absolute', right: 96, top: 64, opacity: out, fontFamily: 'Inter', fontWeight: 800, fontSize: 44, letterSpacing: 10, color: colors.ink}}>MARGIN OF ERROR</div>
		</AbsoluteFill>
	);
};

const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];

export const act5: SceneDef[] = [
	{id: 'fall5', from: CUT.fall, to: CUT.article + 18, C: ShotFall},
	{id: 'article', from: CUT.article, to: CUT.waiting + 10, C: ShotArticle, cues: [...slide(CUT.article), ...mark(wf(167, 'oceangate'))]},
	{id: 'waiting', from: CUT.waiting, to: CUT.saved + 14, C: ShotWaiting, cues: mark(wf(169, 'accident'))},
	{id: 'saved', from: CUT.saved, to: CUT.covers + 12, C: ShotSaved},
	{id: 'covers5', from: CUT.covers, to: CUT.cause + 12, C: ShotCovers, cues: slide(CUT.covers)},
	{id: 'cause', from: CUT.cause, to: CUT.strong + 12, C: ShotCause, cues: [...slide(CUT.cause), ...mark(wf(172, 'inadequate'))]},
	{id: 'strong', from: CUT.strong, to: CUT.contrib + 10, C: ShotStrong},
	{id: 'contrib', from: CUT.contrib, to: CUT.own + 12, C: ShotContrib, cues: mark(wf(173, 'international'))},
	{id: 'own', from: CUT.own, to: CUT.missed + 12, C: ShotOwn},
	{id: 'missed', from: CUT.missed, to: CUT.may + 12, C: ShotMissed, cues: [...slide(CUT.missed), ...mark(wf(175, 'missed'))]},
	{id: 'may', from: CUT.may, to: CUT.built + 18, C: ShotMay, cues: mark(wf(176, 'may'))},
	{id: 'built', from: CUT.built, to: CUT.looking + 12, C: ShotBuilt},
	{id: 'looking', from: CUT.looking, to: CUT.mis + 14, C: ShotLooking, cues: [{frame: wf(179, 'outside'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'mis', from: CUT.mis, to: CUT.osha + 12, C: ShotMis, cues: [...slide(CUT.mis), ...mark(wf(180, 'no'))]},
	{id: 'osha5', from: CUT.osha, to: CUT.juris + 12, C: ShotOsha},
	{id: 'juris', from: CUT.juris, to: CUT.normal + 12, C: ShotJuris},
	{id: 'normal', from: CUT.normal, to: CUT.sent + 14, C: ShotNormal},
	{id: 'sent', from: CUT.sent, to: CUT.company + 16, C: ShotSent, cues: [...mark(wf(183, 'sent') - 20), {frame: wf(184, 'not'), sfx: 'pressure_drop', gainDb: -14}]},
	{id: 'company', from: CUT.company, to: CUT.since + 14, C: ShotCompany},
	{id: 'since', from: CUT.since, to: CUT.duty + 12, C: ShotSince, cues: [{frame: wf(188, 'mailbox') - 6, sfx: 'paper_slide', gainDb: -8}]},
	{id: 'duty', from: CUT.duty, to: CUT.train + 12, C: ShotDuty, cues: mark(wf(188, 'watched'))},
	{id: 'train', from: CUT.train, to: CUT.formal + 12, C: ShotTrain, cues: slide(CUT.train)},
	{id: 'formal', from: CUT.formal, to: CUT.response + 12, C: ShotFormal, cues: [...slide(CUT.formal), ...mark(wf(190, 'recommended'))]},
	{id: 'response', from: CUT.response, to: CUT.canada + 12, C: ShotResponse},
	{id: 'canada5', from: CUT.canada, to: CUT.date + 14, C: ShotCanada},
	{id: 'date', from: CUT.date, to: CUT.worker + 14, C: ShotDate, cues: mark(wf(193, 'one'))},
	{id: 'worker', from: CUT.worker, to: CUT.opened + 12, C: ShotWorker},
	{id: 'opened5', from: CUT.opened, to: CUT.reply + 14, C: ShotOpened, cues: [{frame: wf(195, 'opened'), sfx: 'relay_click', gainDb: -12}, {frame: wf(195, 'act'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'reply', from: CUT.reply, to: CUT.nobody + 14, C: ShotReply},
	{id: 'nobody', from: CUT.nobody, to: CUT.now + 14, C: ShotNobody},
	{id: 'now', from: CUT.now, to: CUT.bridge + 32, C: ShotNow, cues: [{frame: wf(198, 'read'), sfx: 'paper_slide', gainDb: -8}]},
	{id: 'bridge', from: CUT.bridge, to: CUT.end, C: ShotBridge, cues: [{frame: wf(200, 'bang'), sfx: 'metal_snap_sub', gainDb: -14}]},
];
