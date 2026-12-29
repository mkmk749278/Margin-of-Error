import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, comma, Honesty, media, Num, Pop, T, vis} from '../kit';
import {Layers} from '../layers';
import {GAP, MailRack, RowTag, SLOTS} from '../mailrack';
import {Clip, Doc, HullTag, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, smooth} from '../three';
import {ef, FILM_FRAMES, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT V, THE VERDICT AND THE QUESTION, 9:07-11:40. The fall ends without an impact or an effect; the five are named, never
// pictured. The board's own words stay "may have". Each side is given its own words. The empty slot is filled at the end, and
// the picture's right half stays clear for the end screen. Claims: T20, T35, T36, T38, T39, T41-T44, T53, T69, T75, T77, T86,
// T93, T97, T99, T104, T107, T111, T114.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
/** Hearing footage cropped to the witness: the crop leaves out the board inset (an official and a name plate). */
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];
const LOCH = {l0: 'clips/h_lochridge_13565-13605.mp4', l2: 'clips/h_lochridge_20900-20945.mp4', l3: 'clips/h_lochridge_21165-21210.mp4', l4: 'clips/h_lochridge_21250-21290.mp4'};
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const CUT = {
	fall: sf(118) - 30,
	names: sf(120) - 10,
	article: sf(125) - 20,
	waiting: sf(127) - 14,
	saved: sf(128) - 20,
	covers: sf(129) - 12,
	sequence: sf(130) - 14,
	cause: sf(131) - 14,
	strong: wf(131, 'how') - 12,
	contrib: sf(132) - 14,
	own: sf(133) - 14,
	missed: sf(134) - 14,
	may: sf(136) - 14,
	osha: sf(138) - 14,
	mis: sf(139) - 14,
	negl: ef(139) + 2,
	company: sf(140) - 14,
	since: sf(141) - 14,
	duty: wf(141, 'mailbox') + 24,
	reported: sf(142) - 14,
	line: sf(143) - 14,
	nobody: sf(144) - 14,
	now: sf(145) - 16,
	bridge: sf(146) - 20,
	trace: sf(147) - 14,
	end: FILM_FRAMES,
};

const Source: React.FC<{text: string}> = ({text}) => <div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{text}</div>;
const NAMES: {s: number; name: string; age: number}[] = [
	{s: 120, name: 'STOCKTON RUSH', age: 61},
	{s: 121, name: 'PAUL-HENRI NARGEOLET', age: 77},
	{s: 122, name: 'HAMISH HARDING', age: 58},
	{s: 123, name: 'SHAHZADA DAWOOD', age: 48},
	{s: 124, name: 'SULEMAN DAWOOD', age: 19},
];
/** The fall line runs to the depth the record gives and stops. The water stays; the submersible is gone. */
const ShotFall: React.FC = () => {
	const f = useCurrentFrame();
	const failed = wf(118, 'failed');
	const v = interpolate(f, [CUT.fall, wf(118, 'about'), wf(118, 'feet') + 4], [0, 1800, 11032], {...clamp, easing: ease.camera});
	const d = v / 11032;
	const gone = lead(f, failed + 4, 8);
	const drift = f * 0.02 + d * 60;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.fall, CUT.article, 20, 16)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [7, 5.4, 17], look: [2.4, 0.2, 0], fov: 34}, {pos: [6, 7.5, 21], look: [2.8, 0.4, 0], fov: 34}, smooth((f - CUT.fall) / (failed - CUT.fall)))} fall={drift} deep={0.2 + 0.8 * smooth(d * 1.3)} lamps={(0.4 + 0.6 * d) * (1 - gone)} pitch={-12 + 1.2 * Math.sin(f / 70)} o={1 - gone} />
			{f < CUT.names ? <><Illustration /><HullTag text="THE SECOND HULL" style={{left: 520}} /></> : null}
			<div style={{position: 'absolute', right: 110, bottom: 150, textAlign: 'right', background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.red}`, padding: '12px 28px', opacity: 1 - lead(f, CUT.names, 24)}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.red} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, wf(118, 'down'), 16)})}>3,363 m</div>
			</div>
			<Pop f={f} at={wf(118, 'eighteenth')} style={{left: 96, bottom: 150}} until={CUT.names - 14}>
				<Chip text="18 JUN 2023" tone={colors.red} size={52} />
			</Pop>
			{/* the names stand over the real ocean, darkened: a place, not a card */}
			{f >= CUT.names ? (
				<AbsoluteFill style={{opacity: lead(f, CUT.names, 40)}}>
					<Clip src="footage/atl_passage.mp4" from={CUT.names} to={CUT.article + 30} at={1} crop={[250, 180, 1100, 619]} z1={1.08} credit="NORTH ATLANTIC · REAL NAVIGATION · CC BY" />
					<AbsoluteFill style={{background: 'rgba(8,12,17,0.5)'}} />
				</AbsoluteFill>
			) : null}
			{NAMES.map((n, i) => (
				<div key={n.name} style={{position: 'absolute', left: 0, right: 0, top: 290 + i * 100, textAlign: 'center', opacity: lead(f, sf(n.s) + 8, 18), fontFamily: 'Inter', fontWeight: 600, fontSize: 60, letterSpacing: 8, color: colors.ink, textShadow: '0 2px 18px rgba(0,0,0,0.8)'}}>{n.name}<span style={{color: colors.ink, fontWeight: 400}}>{`  ${n.age}`}</span></div>
			))}
		</AbsoluteFill>
	);
};
const INT = 'MBI EXHIBIT CG-082 · INTERVIEW, P. 19';
const ShotArticle: React.FC = () => (
	<Doc src="pages/cg082_p1099.jpg" from={CUT.article} to={CUT.waiting} pushTo={wf(125, 'investigator')} focus={{x: 220, y: 660, w: 1600, h: 440}} hl={[
		{x: 1360, y: 705, w: 395, h: 50, start: wf(125, 'few') - 12, draw: 30},
		{x: 525, y: 781, w: 535, h: 50, start: wf(125, 'reading') - 8, draw: 26},
		{x: 1140, y: 858, w: 490, h: 50, start: wf(125, 'recognized') - 6, draw: 36},
		{x: 1425, y: 781, w: 205, h: 50, start: wf(126, 'oceangate') - 12, draw: 16},
	]} label="THE INVESTIGATOR" source={INT} />
);
const ShotWaiting: React.FC = () => (
	<Doc src="pages/cg082_p1099.jpg" from={CUT.waiting} to={CUT.saved} pushTo={wf(127, 'called')} focus={{x: 220, y: 1290, w: 1600, h: 320}} hl={[{x: 765, y: 1394, w: 665, h: 50, start: wf(127, 'accident') - 8, draw: wf(127, 'happen') - wf(127, 'accident') + 14}]} label="THE INVESTIGATOR" source={INT} inF={8} />
);
const ShotSaved: React.FC = () => <Clip src="footage/atl_swell.mp4" from={CUT.saved} to={CUT.covers} at={9} z0={1.08} z1={1.0} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />;
const ShotCovers: React.FC = () => {
	const f = useCurrentFrame();
	const k = (f - CUT.covers) / (CUT.cause - CUT.covers);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.covers, CUT.cause, 10, 10), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			{['pages/roi_p001.jpg', 'pages/mir_p001.jpg'].map((src, i) => (
				<Img key={src} src={media(src)} style={{position: 'absolute', left: 110 + i * 590, top: 150 - 40 * k, width: 530, height: 530 * (2420 / 1870), transform: `rotateX(9deg) rotateZ(${i ? 1.6 : -2.4}deg) scale(${(1 + 0.05 * k).toFixed(4)})`, boxShadow: '0 40px 80px rgba(0,0,0,0.6)', opacity: lead(f, wf(129, 'no') + i * 10, 16)}} />
			))}
			{/* the Canadian report is Crown copyright: its name is set in type, its cover is never shown */}
			<div style={{position: 'absolute', left: 1300, top: 260 - 40 * k, width: 510, opacity: lead(f, wf(129, 'no') + 20, 16), background: '#223044', border: '1px solid #4b5f7a', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', padding: '26px 28px', transform: `rotateX(9deg) rotateZ(2deg) scale(${(1 + 0.05 * k).toFixed(4)})`}}>
				<div style={T(28, {color: colors.amber})}>TSB M23A0169</div>
				<div style={T(32, {color: colors.ink, lineHeight: 1.35, marginTop: 8})}>TRANSPORTATION SAFETY BOARD OF CANADA</div>
			</div>
		</AbsoluteFill>
	);
};

/** The NTSB's sequence, on the wall itself: apart, further damage, and the light goes. No implosion is drawn. */
const ShotSequence: React.FC = () => {
	const f = useCurrentFrame();
	const split = 0.42 * tween(f, wf(130, 'layers') - 8, wf(130, 'apart') + 8, 0, 1, ease.camera) + 0.58 * tween(f, wf(130, 'more') - 6, wf(130, 'followed') + 10, 0, 1, ease.camera);
	const k = smooth((f - CUT.sequence) / (CUT.cause - CUT.sequence));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.sequence, CUT.cause, 12, 14)}}>
			<Layers width={W} height={H} cam={mixCam({pos: [4.0, 2.4, 7.4], look: [0, 0.2, -1], fov: 34}, {pos: [-1.3, 1.0, 3.9], look: [0, 0.42, 0], fov: 34}, k)} split={split} squeeze={0.9 * lead(f, wf(130, 'weakened') - 4, 30)} dim={lead(f, wf(130, 'gave'), 14)} five />
			<Illustration />
			<HullTag text="THE SECOND HULL · NOT TO SCALE" style={{left: 520}} />
			<Pop f={f} at={wf(130, 's')} style={{left: 96, bottom: 150}}><Chip text="NTSB · MIR-25-36" size={48} tone={colors.cyan} /></Pop>
		</AbsoluteFill>
	);
};

const ShotCause: React.FC = () => (
	<Doc src="pages/mir_p008.jpg" from={CUT.cause} to={CUT.strong} pushTo={wf(131, 'cause')} focus={{x: 205, y: 610, w: 1460, h: 330}} hl={[
		{x: 665, y: 676, w: 341, h: 46, start: wf(131, 'cause') - 10, draw: 34},
		{x: 815, y: 724, w: 825, h: 46, start: wf(131, 'inside') - 8, draw: wf(131, 'company') - wf(131, 'inside') + 10},
		{x: 211, y: 772, w: 727, h: 46, start: wf(131, 'never') - 8, draw: wf(131, 'established') - wf(131, 'never') + 20},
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
	<Doc src="pages/mir_p008.jpg" from={CUT.contrib} to={CUT.own} pushTo={wf(132, 'rules')} focus={{x: 205, y: 900, w: 1460, h: 300}} hl={[
		{x: 858, y: 964, w: 673, h: 46, start: wf(132, 'rules') - 16, draw: 26},
		{x: 211, y: 1012, w: 1411, h: 46, start: wf(132, 'weak') - 8, draw: 40},
		{x: 211, y: 1060, w: 1099, h: 46, start: wf(132, 'hold') - 8, draw: wf(132, 'standards') - wf(132, 'hold') + 10},
	]} label="NTSB MIR-25-36" source="NTSB REPORT · P. VII" inF={8} />
);
const ShotOwn: React.FC = () => <Photo src={media('photos/cg_hq.jpg')} iw={3000} ih={2002} from={CUT.own} to={CUT.missed} focus={[0.4, 0.45]} z0={1.25} z1={1.08} credit="COAST GUARD HEADQUARTERS · USCG" />;
const MissedPage: React.FC<{from: number; to: number; pushTo: number}> = ({from, to, pushTo}) => (
	<Doc src="pages/roi_p008.jpg" from={from} to={to} pushTo={pushTo} focus={{x: 200, y: 330, w: 1450, h: 340}} hl={[
		{x: 782, y: 381, w: 833, h: 46, start: wf(134, 'never') - 8, draw: 30},
		{x: 211, y: 424, w: 439, h: 46, start: wf(134, 'investigation') - 8, draw: 22},
		{x: 211, y: 467, w: 750, h: 46, start: wf(134, 'two') - 8, draw: 40},
		{x: 211, y: 552, w: 301, h: 46, start: wf(135, 'missed') - 10, draw: 36},
		{x: 1145, y: 552, w: 462, h: 46, start: wf(135, 'before') - 8, draw: 34},
		{x: 211, y: 595, w: 455, h: 46, start: wf(135, 'first') - 8, draw: 40},
	]} label="THE BOARD'S FINDING" source={`${ROI}P. VIII`} />
);
/** The finding on its page; on "lack of effective communication" the picture goes to the empty slot it is about, then back. */
const ShotMissed: React.FC = () => {
	const f = useCurrentFrame();
	const away = wf(134, 'two') - 14;
	const back = wf(135, 'missed') - 20;
	const cam = mixCam({pos: [-2.4, 2.4, 10.6], look: [0, 1.1, 0], fov: 34}, {pos: [0.6, 1.7, 7.6], look: [0, 1.4, 0], fov: 34}, smooth((f - away) / (back - away)));
	return (
		<AbsoluteFill>
			{f < away + 14 ? <Doc src="pages/roi_never.jpg" page={{w: 1380, h: 147}} from={CUT.missed} to={away + 12} pushTo={wf(134, 'never')} focus={{x: 30, y: 0, w: 1320, h: 147}} hl={[{x: 1094, y: 6, w: 240, h: 42, start: wf(134, 'never') - 8, draw: 16}, {x: 40, y: 52, w: 850, h: 42, start: wf(134, 'started') - 4, draw: 36}]} label="4.20.12" source={`${ROI}P. 143`} /> : null}
			{f >= back - 2 ? <MissedPage from={back} to={CUT.may} pushTo={back + 40} /> : null}
			{f >= away && f < back + 14 ? (
				<AbsoluteFill style={{opacity: vis(f, away, back + 12, 12, 12)}}>
					<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(134, 'communicate'), 40)} />
					<Illustration />
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};
/** "May have" is the only thing that stays lit. */
const ShotMay: React.FC = () => {
	const f = useCurrentFrame();
	const again = sf(137);
	const z = tween(f, wf(136, 'give'), again + 6, 0, 1, ease.camera);
	const s = 1.12 + 0.05 * clamp01((f - CUT.may) / 300) + 1.5 * z;
	const cx = 930 + 100 * z;
	const cy = 640 - 22 * z;
	const all = 1 - lead(f, again - 6, 24);
	const bar = (x: number, y: number, w: number, at: number, dur: number, k: number): React.ReactNode => <div style={{position: 'absolute', left: x, top: y, width: w * lead(f, at + dur, dur), height: 46, background: `rgba(250,204,21,${(0.42 * k).toFixed(3)})`, mixBlendMode: 'multiply'}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.may, CUT.osha, 10, 16), background: colors.void, perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1870, height: 2420, transform: `scale(${s.toFixed(4)}) rotateZ(-1deg)`, transformOrigin: '0 0', filter: `brightness(${(1 - 0.35 * z).toFixed(3)})`}}>
				<Img src={media('pages/roi_p008.jpg')} style={{width: 1870, height: 2420}} />
				{bar(674, 595, 270, wf(136, 'early') - 14, 30, all)}
				{bar(1115, 595, 466, wf(136, 'oceangate') - 14, 40, all)}
				{bar(211, 638, 1125, wf(136, 'rules') - 14, wf(136, 'titanic') - wf(136, 'rules'), all)}
				{bar(945, 595, 165, wf(136, 'may') - 14, 22, 1)}
			</div>
			<Source text={`${ROI}P. VIII`} />
		</AbsoluteFill>
	);
};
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
const ShotOsha: React.FC = () => <Statement {...DOL} from={CUT.osha} to={CUT.mis} who="OSHA'S STATEMENT · SEP 2024" at={wf(138, 'osha')} focus={[0.3, 0.45]} z0={1.1} z1={1.42}>
	<Said lines={[{at: wf(138, 'open'), text: 'OPENED AN INVESTIGATION'}, {at: wf(138, 'normal'), text: 'FOLLOWED ITS NORMAL PROCESS'}, {at: wf(138, 'passed'), text: 'PASSED THE SAFETY ALLEGATIONS ON'}]} />
</Statement>;
/** What a statement says, one line at a time, each on its own word. */
const Said: React.FC<{lines: {at: number; text: string}[]}> = ({lines}) => {
	const f = useCurrentFrame();
	return <>{lines.map((l, i) => <Pop key={l.text} f={f} at={l.at} until={lines[i + 1] ? lines[i + 1].at - 14 : undefined} style={{right: 96, bottom: 150}}><Chip text={l.text} size={44} tone={colors.ink} /></Pop>)}</>;
};
const ShotMis: React.FC = () => (
	<Doc src="pages/roi_p329.jpg" from={CUT.mis} to={CUT.negl} pushTo={wf(139, 'found')} focus={{x: 260, y: 1230, w: 1400, h: 190}} hl={[
		{x: 1470, y: 1260, w: 184, h: 46, start: CUT.mis + 14, draw: 12},
		{x: 266, y: 1305, w: 1310, h: 46, start: wf(139, 'no') - 8, draw: wf(139, 'guard') - wf(139, 'no')},
		{x: 266, y: 1349, w: 1099, h: 46, start: wf(139, 'employees') - 8, draw: wf(139, 'loss') - wf(139, 'employees')},
	]} label="6.3" source={`${ROI}P. 321`} />
);
/** The same report's finding on the man who ran the company, read on its page in the pause. */
const ShotNegl: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pages/roi_p330.jpg" from={CUT.negl} to={CUT.company} pushTo={CUT.negl + 40} focus={{x: 250, y: 1780, w: 1420, h: 220}} hl={[
			{x: 1422, y: 1872, w: 146, h: 50, start: CUT.negl + 12, draw: 10},
			{x: 269, y: 1916, w: 900, h: 50, start: CUT.negl + 22, draw: 40},
		]} label="6.5" source={`${ROI}P. 322`}>
			<Pop f={f} at={CUT.negl + 16} style={{right: 110, top: 56}}><Chip text="THE SAME REPORT, ON MR. RUSH" size={40} /></Pop>
		</Doc>
	);
};
const ShotCompany: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/everett_shore.mp4" from={CUT.company} to={CUT.since} at={5} z0={1.0} z1={1.1} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />
			<Pop f={f} at={wf(140, 'oceangate')} style={{left: 96, top: 80}}><Chip text="OCEANGATE'S STATEMENT · AUG 2025" size={40} tone={colors.ink} /></Pop>
			<Said lines={[{at: wf(140, 'condolences'), text: 'CONDOLENCES TO THE FAMILIES'}, {at: wf(140, 'cooperating'), text: 'COOPERATING WITH THE INVESTIGATION'}]} />
		</AbsoluteFill>
	);
};
const slotCam = (t: number): Cam => mixCam({pos: [-3, 0.6, 15.4], look: [0, 0, 0], fov: 36}, {pos: [1.6, -0.6, 10.2], look: [0, -0.5, 0], fov: 34}, t);
const ShotSince: React.FC = () => {
	const f = useCurrentFrame();
	const box = wf(141, 'mailbox');
	const cam = slotCam(smooth((f - CUT.since) / (CUT.duty - CUT.since)));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.since, CUT.duty, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} late={(f - (wf(141, 'sends') - 6)) / (box - 6 - wf(141, 'sends'))} />
			<RowTag cam={cam} row="bottom" text="A SHARED MAILBOX" o={lead(f, wf(141, 'shared'), 14)} tone={colors.cyan} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotDuty: React.FC = () => <Doc src="pages/roi_p331.jpg" from={CUT.duty} to={CUT.reported} pushTo={wf(141, 'watched') + 20} focus={{x: 260, y: 1720, w: 1400, h: 260}} hl={[{x: 1325, y: 1844, w: 327, h: 46, start: wf(141, 'watched') - 14, draw: 14}, {x: 266, y: 1889, w: 1282, h: 46, start: wf(141, 'watched'), draw: 40}]} label="7.1" source={`${ROI}P. 323`} inF={8} />;

// ── 11:03 the man, the message, the reader ──────────────────────────────────────────────────────────────────────
const ShotReported: React.FC = () => {
	const f = useCurrentFrame();
	const sw = wf(142, 'layers') - 14;
	return (
		<AbsoluteFill>
			{f < sw + 14 ? <Clip src={LOCH.l2} from={CUT.reported} to={sw + 2} at={2} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} /> : null}
			{f >= sw ? <Photo src={media('photos/delam_hull1.jpg')} iw={1950} ih={627} from={sw} to={CUT.line} frame={[[8, 80, 860], [8, 110, 680]]} tag="THE FIRST HULL" credit="TRIMMED END OF THE FIRST HULL · NTSB MIR-25-36, FIG. 18" /> : null}
		</AbsoluteFill>
	);
};

/** What he was told, on the page he read it from. */
const ShotLine: React.FC = () => <Doc src="pages/tr_notified.jpg" page={{w: 1630, h: 460}} from={CUT.line} to={CUT.nobody} pushTo={wf(143, 'coast')} focus={{x: 60, y: 60, w: 1520, h: 330}} hl={[{x: 1320, y: 164, w: 190, h: 52, start: wf(143, 'told') - 4, draw: 12}, {x: 150, y: 240, w: 1200, h: 52, start: wf(143, 'coast') - 10, draw: wf(143, 'notified') - wf(143, 'coast') + 12}]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112" />;

const ShotNobody: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth((f - CUT.nobody) / (CUT.now - CUT.nobody));
	const cam = mixCam({pos: [2.6, 0.8, 15], look: [0, 0.2, 0], fov: 36}, {pos: [0.4, 1.8, 7.4], look: [0, 1.5, 0], fov: 34}, t);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.nobody, CUT.now, 14, 14)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(144, 'checking'), 60)} />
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
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={0.7 * (1 - lead(f, wf(145, 'someone') + 20, 60))} late={(f - (wf(145, 'someone') - 20)) / (wf(145, 'read') - wf(145, 'someone') + 20)} />
			<RowTag cam={cam} row="bottom" text="ON DUTY" o={lead(f, wf(145, 'duty'), 14)} tone={colors.cyan} />
			<Illustration />
		</AbsoluteFill>
	);
};
/** The sound plot of dive 80 (report, Fig. 260): quiet all day, then one line to the top of the chart, back near the surface. */
const FIG = {x: 283, y: 117, w: 1319, h: 868};
const SPIKE = {x: 1307, y: 420};
const ShotBridge: React.FC = () => {
	const f = useCurrentFrame();
	const show = lead(f, CUT.trace + 6, 24);
	const s = 0.8;
	const bang = lead(f, wf(147, 'bang'), 14);
	const back = tween(f, wf(148, 'the') - 10, wf(149, 'next'), 0, 1, ease.camera);
	const z = 1; // the whole day stays in view: the quiet is what makes the spike readable
	const out = lead(f, wf(149, 'next') + 60, 60);
	const w = FIG.w * s;
	const h = FIG.h * s;
	const px = Math.min(0, Math.max(w - w * z, w * 0.6 - (SPIKE.x - FIG.x) * s * z));
	const py = Math.min(0, Math.max(h - h * z, h * 0.5 - (SPIKE.y - FIG.y) * s * z));
	const at = (x: number, y: number): [number, number] => [px + (x - FIG.x) * s * z, py + (y - FIG.y) * s * z];
	const [sx, sy] = at(SPIKE.x, 187);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.bridge, CUT.end + 40, 24, 30)}}>
			<FallingSub width={W} height={H} cam={{pos: [7.5, 4.4, 24], look: [-6.6, -2.2 + 1.2 * back, 0], fov: 34}} fall={f * 0.05} deep={0.75} lamps={0.9} pitch={-8 + 2.5 * Math.sin(f / 80)} roll={2.5 * Math.sin(f / 95)} />
			<Honesty text="ILLUSTRATION" style={{right: 96, bottom: 64}} />
			<div style={{position: 'absolute', left: 96, top: 90, width: w, height: h, overflow: 'hidden', opacity: show, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', background: '#fff'}}>
				<Img src={media('pages/roi_p284.jpg')} style={{position: 'absolute', left: px - FIG.x * s * z, top: py - FIG.y * s * z, width: 1870 * s * z, height: 2420 * s * z}} />
				<div style={{position: 'absolute', left: sx - 38, top: sy - 10, width: 76, height: 720 * s * z, border: `6px solid ${colors.red}`, borderRadius: 38, opacity: bang}} />
			</div>
			<div style={{position: 'absolute', left: 96, top: 90 + h + 14, opacity: show, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'}), whiteSpace: 'nowrap'}}>{`${ROI}FIG. 260 · SOUND SENSOR 2, OCEANGATE'S DATA`}</div>
			<Pop f={f} at={wf(147, 'bang')} style={{left: 96, top: 90 + h + 72}}><Chip text="DIVE 80 · 15 JUL 2022 · THE LOUD BANG" size={44} /></Pop>
			<div style={{position: 'absolute', right: 96, top: 64, opacity: out, fontFamily: 'Inter', fontWeight: 800, fontSize: 44, letterSpacing: 10, color: colors.ink}}>MARGIN OF ERROR</div>
		</AbsoluteFill>
	);
};
export const act7: SceneDef[] = [
	{id: 'fall5', from: CUT.fall, to: CUT.article + 18, C: ShotFall},
	{id: 'article', from: CUT.article, to: CUT.waiting + 10, C: ShotArticle, cues: [...slide(CUT.article), ...mark(wf(126, 'oceangate'))]},
	{id: 'waiting', from: CUT.waiting, to: CUT.saved + 14, C: ShotWaiting, cues: [...mark(wf(127, 'accident'))]},
	{id: 'saved', from: CUT.saved, to: CUT.covers + 12, C: ShotSaved},
	{id: 'covers5', from: CUT.covers, to: CUT.sequence + 12, C: ShotCovers, cues: [...slide(CUT.covers)]},
	{id: 'sequence', from: CUT.sequence, to: CUT.cause + 14, C: ShotSequence, cues: [...hit(wf(130, 'apart'), 'relay_click', -14)]},
	{id: 'cause', from: CUT.cause, to: CUT.strong + 12, C: ShotCause, cues: [...slide(CUT.cause), ...mark(wf(131, 'inside'))]},
	{id: 'strong', from: CUT.strong, to: CUT.contrib + 10, C: ShotStrong},
	{id: 'contrib', from: CUT.contrib, to: CUT.own + 12, C: ShotContrib, cues: [...mark(wf(132, 'weak'))]},
	{id: 'own', from: CUT.own, to: CUT.missed + 12, C: ShotOwn},
	{id: 'missed', from: CUT.missed, to: CUT.may + 12, C: ShotMissed, cues: [...slide(CUT.missed), ...mark(wf(135, 'missed'))]},
	{id: 'may', from: CUT.may, to: CUT.osha + 18, C: ShotMay, cues: [...mark(wf(136, 'may'))]},
	{id: 'osha5', from: CUT.osha, to: CUT.mis + 14, C: ShotOsha},
	{id: 'mis', from: CUT.mis, to: CUT.negl + 12, C: ShotMis, cues: [...slide(CUT.mis), ...mark(wf(139, 'no'))]},
	{id: 'negl', from: CUT.negl, to: CUT.company + 12, C: ShotNegl, cues: [...slide(CUT.negl), ...mark(CUT.negl + 22)]},
	{id: 'company', from: CUT.company, to: CUT.since + 14, C: ShotCompany},
	{id: 'since', from: CUT.since, to: CUT.duty + 12, C: ShotSince, cues: [...slide(wf(141, 'mailbox') - 6)]},
	{id: 'duty', from: CUT.duty, to: CUT.reported + 12, C: ShotDuty, cues: [...mark(wf(141, 'watched'))]},
	{id: 'reported', from: CUT.reported, to: CUT.line + 12, C: ShotReported},
	{id: 'line', from: CUT.line, to: CUT.nobody + 14, C: ShotLine, cues: [...slide(CUT.line), ...mark(wf(143, 'told'))]},
	{id: 'nobody', from: CUT.nobody, to: CUT.now + 14, C: ShotNobody},
	{id: 'now', from: CUT.now, to: CUT.bridge + 32, C: ShotNow, cues: [...slide(wf(145, 'read'))]},
	{id: 'bridge', from: CUT.bridge, to: CUT.end + 0, C: ShotBridge, cues: [...hit(wf(147, 'bang'), 'metal_snap_sub', -14)]},
];
