import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Chip, clamp, comma, media, Num, Pop, T, vis} from '../kit';
import {Pile, THICK} from '../folders';
import {GAP, MailRack, SLOTS, slotX} from '../mailrack';
import {Caption, Clip, Doc, Illustration, Photo, TwoPlaces} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, project, smooth} from '../three';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT III, THE PRICE AND THE PILE, 4:59-8:22 (scenes/picture_plan.md P47-P76). The seats were sold before the hull was
// finished; two people each thought somebody had been told; one complaint lay under eleven older ones. Signature 2: two
// lit desks. Signature 4: the first hull goes down alone while the folder closes. No name on screen for the reservist or the
// agency's investigator. Claims: T01-T04, T13-T18, T41, T49, T51, T52, T54, T55, T71, T73, T80, T87-T91.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
const clip = (id: string) => timing.clips.find((c) => c.clip === id)!;
const M1 = clip('M1');
const L2 = clip('L2');
const L3 = clip('L3');
const L4 = clip('L4');
/** Hearing footage cropped to the witness: the crop leaves out the board inset (an official and a name plate). */
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];
const LOCH = {l2: 'clips/h_lochridge_20900-20945.mp4', l3: 'clips/h_lochridge_21165-21210.mp4', l4: 'clips/h_lochridge_21250-21290.mp4'};
const RES = 'clips/h_mccoy_1990-2100.mp4';

const CUT = {
	port: sf(66) - 14,
	price: sf(67) - 14,
	seats: sf(69) - 14,
	five: sf(70) - 12,
	unfinished: wf(70, 'submersible') - 20,
	member: sf(71) - 14,
	rules: sf(72) - 12,
	lunch: sf(73) - 12,
	paying: wf(73, 'raised') - 14,
	flag: sf(74) - 14,
	m1: sf(75) - 14,
	account: sf(76) - 14,
	empty: sf(78) - 14,
	resign: sf(79) - 12,
	calm: sf(81) - 14,
	gap: sf(82) - 14,
	desks: sf(84) - 16,
	sued: sf(85) - 20,
	wrote: sf(87) - 14,
	l2: sf(88) - 14,
	pile: sf(89) - 24,
	l3: L3.gapStartFrame,
	backlog: sf(91) - 14,
	flagRed: sf(92) - 14,
	counter: sf(93) - 14,
	settled: sf(94) - 12,
	pull: sf(96) - 14,
	dive: sf(97) - 16,
	closed: sf(99) - 14,
	email: sf(100) - 14,
	never: sf(101) - 14,
	opened: sf(102) - 12,
	why: sf(103) - 14,
	l4: L4.gapStartFrame,
	silence: sf(106) - 14,
	end: sf(107) - 14,
};

// ── 4:59 the seats ──────────────────────────────────────────────────────────────────────────────────────────────
const ShotPort: React.FC = () => <Photo src={media('photos/everett_port.jpg')} iw={3000} ih={1691} from={CUT.port} to={CUT.price} focus={[0.4, 0.5]} z1={1.12} credit="EVERETT, WASHINGTON · SCOTT CAMERON · CC BY" />;
const ShotPrice: React.FC = () => {
	const f = useCurrentFrame();
	const hundred = wf(67, 'hundred');
	const each = wf(67, 'dollars');
	return (
		<Doc src="pages/roi_p068.jpg" from={CUT.price} to={CUT.seats} pushTo={wf(67, 'titanic')} focus={{x: 330, y: 1400, w: 1270, h: 330}} hl={[
			{x: 500, y: 1483, w: 571, h: 46, start: hundred - 14, draw: each - hundred},
			{x: 335, y: 1528, w: 385, h: 46, start: wf(68, 'suite') - 14, draw: 40},
		]} label="4.6.2" source={`${ROI}P. 60`}>
			<div style={{position: 'absolute', right: 110, bottom: 96, opacity: lead(f, hundred, 14), background: 'rgba(10,13,18,0.92)', border: `1px solid ${colors.amber}`, padding: '10px 28px'}}>
				<Num f={f} keys={[{frame: hundred - 20, value: 0}, {frame: wf(67, 'thousand'), value: 105000}, {frame: each, value: 105129}]} fmt={(v) => `$${comma(v)}`} size={120} tone={colors.amber} />
			</div>
		</Doc>
	);
};
/** Fifty-four seats fill one by one: the report's number, over the water they were sold on. */
const ShotSeats: React.FC = () => {
	const f = useCurrentFrame();
	const a = wf(69, 'fiftyfour');
	const b = wf(69, 'filled');
	const n = interpolate(f, [a, wf(69, 'places') + 10, b], [0, 36, 54], clamp);
	return (
		<AbsoluteFill>
			<Clip src="footage/atl_surface.mp4" from={CUT.seats} to={CUT.five} at={5} z1={1.1} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.35)'}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 54}, (_, i) => {
					const on = clamp01(n - i);
					const x = 226 + (i % 18) * 84;
					const y = 330 + Math.floor(i / 18) * 130;
					return (
						<g key={i} transform={`translate(${x} ${y})`} opacity={lead(f, a - 6, 16)}>
							<path d="M -24 -40 h 48 v 46 h -48 z M -32 12 h 64 v 20 h -64 z" fill={colors.amber} fillOpacity={on} stroke={on > 0.5 ? colors.amber : colors.ink} strokeWidth={3} />
						</g>
					);
				})}
			</svg>
			<div style={{position: 'absolute', left: 190, top: 720, opacity: lead(f, a, 12), background: 'rgba(10,13,18,0.86)', padding: '8px 24px'}}>
				<Num f={f} keys={[{frame: 0, value: Math.floor(n + 0.001)}]} fmt={(v) => `${v} / 54`} size={104} tone={colors.amber} />
				<div style={T(32, {color: colors.ink})}>PLACES FOR 2018, AS THE CEO ANNOUNCED THEM</div>
			</div>
		</AbsoluteFill>
	);
};
const ShotFive: React.FC = () => <Doc src="pages/roi_p068.jpg" from={CUT.five} to={CUT.unfinished} pushTo={wf(70, 'five') + 20} focus={{x: 330, y: 1560, w: 1270, h: 230}} hl={[{x: 1224, y: 1617, w: 320, h: 46, start: wf(70, 'more') - 8, draw: 24}, {x: 335, y: 1662, w: 520, h: 46, start: wf(70, 'million') - 8, draw: 30}]} label="4.6.2" source={`${ROI}P. 60`} />;
const ShotUnfinished: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.unfinished) / (CUT.member - CUT.unfinished));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.unfinished, CUT.member, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [-6, 5, 13], look: [0, 0, 0], fov: 34}, {pos: [2, 6.5, 12.5], look: [0, -0.2, 0], fov: 34}, k)} fall={f * 0.01} deep={0.1} lamps={0} pitch={0} o={1 - 0.8 * lead(f, wf(70, 'yet') + 4, 26)} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 5:26 the reservist ──────────────────────────────────────────────────────────────────────────────────────────
const ShotMember: React.FC = () => <Clip src="footage/everett_marina.mp4" from={CUT.member} to={CUT.rules} at={6} z0={1.1} z1={1.0} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />;
const ShotRules: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.rules} to={CUT.lunch} at={36} crop={WITNESS} z1={1.06} credit={HEARING} />
			<Pop f={f} at={wf(72, 'he')} style={{left: 96, bottom: 130}}>
				<Chip text="FORMER COAST GUARD RESERVIST" size={38} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotLunch: React.FC = () => <Clip src="footage/seattle.mp4" from={CUT.lunch} to={CUT.paying} at={7} z1={1.1} credit="SEATTLE · RICHARD SCHMIT · CC BY" />;
const ShotPaying: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.paying) / (CUT.flag - CUT.paying));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.paying, CUT.flag, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [13, 1.4, 7], look: [0.6, 0, 0], fov: 32}, {pos: [9.6, 0.4, 3.4], look: [2, 0, 0], fov: 30}, k)} fall={f * 0.012} deep={0.15} lamps={lead(f, wf(73, 'passengers'), 12) * 0.9} pitch={0} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotFlag: React.FC = () => (
	<Doc src="pages/tr_bahamas.jpg" page={{w: 1630, h: 460}} from={CUT.flag} to={CUT.m1} pushTo={wf(74, 'registered')} focus={{x: 60, y: 10, w: 1520, h: 420}} hl={[
		{x: 780, y: 12, w: 740, h: 54, start: wf(74, 'registered') - 14, draw: wf(74, 'bahamas') - wf(74, 'registered') + 20},
		{x: 150, y: 88, w: 445, h: 54, start: wf(74, 'launched') - 10, draw: wf(74, 'canada') - wf(74, 'launched') + 16},
		{x: 610, y: 88, w: 815, h: 54, start: wf(74, 'stay') - 8, draw: 60},
		{x: 150, y: 164, w: 285, h: 54, start: wf(74, 'jurisdiction') - 12, draw: 16},
	]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112 · HIS TESTIMONY" />
);
const ShotM1: React.FC = () => {
	const a = M1.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.m1} to={CUT.account} at={M1.in - (a - CUT.m1) / 60} crop={WITNESS} z1={1.14} credit={HEARING} />
			<Caption who="FORMER COAST GUARD RESERVIST · UNDER OATH" until={M1.gapEndFrame - 10} lines={[{at: a + 26, text: 'That if the Coast Guard became a problem…'}, {at: a + 145, text: '…that he would buy himself a congressman and make it go away.'}]} />
		</AbsoluteFill>
	);
};
const ShotAccount: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.account} to={CUT.empty} at={80} crop={WITNESS} z0={1.12} z1={1.24} credit={HEARING} />
			<Pop f={f} at={wf(76, 'one')} style={{left: 96, bottom: 130}}>
				<Chip text="ONE MAN'S ACCOUNT · UNDER OATH" size={42} />
			</Pop>
		</AbsoluteFill>
	);
};
/** No answer: the submersible's lamps go out and it leaves the frame. */
const ShotEmpty: React.FC = () => {
	const f = useCurrentFrame();
	const k = clamp01((f - CUT.empty) / (CUT.resign - CUT.empty));
	const off = lead(f, wf(78, 'died') + 6, 16);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.empty, CUT.resign, 14, 14)}}>
			<FallingSub width={W} height={H} cam={{pos: [6, 3 + 5 * k * k, 18], look: [0, 0.4 + 5 * k * k, 0], fov: 34}} fall={f * 0.03} deep={0.7 + 0.3 * k} lamps={1 - off} pitch={-10} o={1 - lead(f, wf(78, 'cannot') + 10, 50)} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotResign: React.FC = () => <Clip src={RES} from={CUT.resign} to={CUT.calm} at={50} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} />;
const ShotCalm: React.FC = () => <Clip src="footage/everett_shore.mp4" from={CUT.calm} to={CUT.gap} at={6} z0={1.0} z1={1.08} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />;

const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const ShotGap: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth((f - CUT.gap) / (CUT.desks - CUT.gap));
	const cam: Cam = mixCam({pos: [3.4, 0.6, 15.5], look: [0, 0.1, 0], fov: 36}, {pos: [1.2, 0.3, 10.5], look: [0, 0.4, 0], fov: 34}, t);
	const [gx, gy] = project(cam, [slotX(GAP), 0.55, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.gap, CUT.desks, 14, 14)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={0.75 * lead(f, wf(83, 'if') + 10, 40)} />
			<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, wf(83, 'passed'), 12)}}>
				<Chip text="26 FEB 2018" tone={colors.red} size={46} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};
/** Signature 2: two witnesses, one frame, each lit; both lights go down on the same word. */
const ShotDesks: React.FC = () => {
	const f = useCurrentFrame();
	const two = wf(84, 'two');
	const off = lead(f, wf(84, 'handled') + 10, 26);
	const half = (left: boolean, at: number, src: string, t0: number): React.ReactNode => (
		<div style={{position: 'absolute', left: left ? 0 : 965, top: 0, width: 955, height: H, overflow: 'hidden', filter: `brightness(${(0.25 + 0.75 * lead(f, at, 14) - 0.7 * off).toFixed(3)})`}}>
			<div style={{position: 'absolute', left: left ? -500 : -440, top: 0, width: W, height: H}}>
				<Clip src={src} from={CUT.desks} to={CUT.sued} at={t0} crop={WITNESS} z0={1.0} z1={1.08} credit="" />
			</div>
		</div>
	);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: vis(f, CUT.desks, CUT.sued, 12, 12)}}>
			{half(true, two, RES, 60)}
			{half(false, two + 12, LOCH.l4, 8)}
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{HEARING}</div>
		</AbsoluteFill>
	);
};

// ── 6:33 the lawsuit and the pile ───────────────────────────────────────────────────────────────────────────────
const ShotSued: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.sued} to={CUT.wrote} pushTo={wf(85, 'oceangate')} focus={{x: 330, y: 300, w: 1290, h: 330}} hl={[
		{x: 996, y: 373, w: 623, h: 46, start: wf(85, 'oceangate') - 8, draw: 44},
		{x: 335, y: 418, w: 232, h: 46, start: wf(85, 'lochridge') - 6, draw: 16},
		{x: 1012, y: 510, w: 613, h: 46, start: wf(86, 'sharing') - 10, draw: wf(86, 'with') - wf(86, 'sharing')},
		{x: 335, y: 555, w: 127, h: 46, start: wf(86, 'with'), draw: 16},
	]} label="4.20.9" source={`${ROI}P. 142`}>
		<LateChip at={wf(85, 'june')} text="25 JUN 2018" />
	</Doc>
);
const LateChip: React.FC<{at: number; text: string}> = ({at, text}) => {
	const f = useCurrentFrame();
	return (
		<Pop f={f} at={at} style={{right: 110, top: 24}}>
			<Chip text={text} size={40} />
		</Pop>
	);
};
const ShotWrote: React.FC = () => <Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.wrote} to={CUT.l2} focus={[0.4, 0.35]} z0={1.3} z1={1.18} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />;
const NAME = 'DAVID LOCHRIDGE · READING THE AGENCY\'S REPLY';
/** He reads the reply; on "eleven" the picture is the pile itself, his folder at the bottom. */
const eleven = L2.startFrame + Math.round(7.14 * 60);
const LAND2 = Array.from({length: 11}, (_, i) => eleven - 24 + i * 9);
const ShotL2: React.FC = () => {
	const f = useCurrentFrame();
	const a = L2.startFrame;
	const sw = eleven - 40;
	const k = smooth((f - sw) / (CUT.pile - sw));
	const cam = pileCam(0.25 * k);
	return (
		<AbsoluteFill>
			<Clip src={LOCH.l2} from={CUT.l2} to={sw} at={L2.in - (a - CUT.l2) / 60} crop={WITNESS} z1={1.14} credit={HEARING} />
			{f > sw - 14 ? (
				<AbsoluteFill style={{opacity: lead(f, sw, 14)}}>
					<Pile width={W} height={H} cam={cam} land={LAND2.map((t) => (f - (t - 20)) / 22)} />
					<Tag cam={cam} n={0} text="HIS COMPLAINT" o={lead(f, sw + 14, 14)} tone={colors.amber} />
					<Pop f={f} at={eleven} style={{right: 130, top: 170}}>
						<Chip text="11 OLDER CASES" size={52} tone={colors.ink} />
					</Pop>
					<Illustration />
				</AbsoluteFill>
			) : null}
			<Caption who={NAME} until={L2.gapEndFrame - 6} lines={[{at: a + 10, text: 'I will investigate your complaint as quickly as I can.'}, {at: a + 270, text: 'Please note that at this time, I have 11 cases that are older than yours.'}]} />
		</AbsoluteFill>
	);
};
const pileCam = (t: number): Cam => mixCam({pos: [6.2, 3.4, 9.2], look: [0.2, 0.7, 0], fov: 34}, {pos: [-5.6, 2.7, 8.6], look: [0, 0.75, 0], fov: 34}, t);
const Tag: React.FC<{cam: Cam; n: number; text: string; o: number; tone?: string; x?: number; z?: number}> = ({cam, n, text, o, tone = colors.ink, x = -2.1, z = 1.5}) => {
	const [px, py] = project(cam, [x, THICK * (n + 0.5), z]);
	return (
		<div style={{position: 'absolute', right: W - px + 60, top: py - 28, opacity: o, display: 'flex', alignItems: 'center'}}>
			<span style={T(38, {fontWeight: 700, color: tone, background: 'rgba(10,13,18,0.88)', padding: '6px 16px', whiteSpace: 'nowrap'})}>{text}</span>
			<span style={{width: 56, height: 4, background: tone}} />
		</div>
	);
};
const DONE = Array.from({length: 11}, () => 1);
const ShotPile: React.FC = () => {
	const f = useCurrentFrame();
	const k = (f - CUT.pile) / (CUT.l3 - CUT.pile);
	const cam = pileCam(0.25 + 0.55 * smooth(k));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.pile, CUT.l3, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={DONE} />
			<Tag cam={cam} n={0} text="HIS COMPLAINT" o={1} tone={colors.amber} />
			<Pop f={f} at={wf(89, 'august')} style={{right: 130, top: 170}}>
				<Chip text="29 AUG 2018" size={52} />
			</Pop>
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotL3: React.FC = () => {
	const a = L3.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={LOCH.l3} from={CUT.l3} to={CUT.backlog} at={L3.in - (a - CUT.l3) / 60} crop={WITNESS} z0={1.06} z1={1.2} credit={HEARING} />
			<Caption who={NAME} until={L3.gapEndFrame - 6} lines={[{at: a + 60, text: 'I have not started actively investigating your complaint.'}, {at: a + 288, text: 'I still have several other older complaints that I\'m trying to finish up.'}]} />
		</AbsoluteFill>
	);
};
const INT = 'MBI EXHIBIT CG-082 · INTERVIEW, P. 13';
const ShotBacklog: React.FC = () => <Doc src="pages/cg082_p1093.jpg" from={CUT.backlog} to={CUT.flagRed} pushTo={wf(91, 'inquiry')} focus={{x: 220, y: 300, w: 1600, h: 330}} hl={[{x: 1172, y: 398, w: 395, h: 50, start: wf(91, 'extremely') - 16, draw: 30}, {x: 325, y: 475, w: 232, h: 50, start: wf(91, 'backlogged') - 8, draw: 20}]} label="THE INVESTIGATOR" source={INT} />;
const ShotFlagRed: React.FC = () => <Doc src="pages/cg082_p1093.jpg" from={CUT.flagRed} to={CUT.counter} pushTo={wf(92, 'had')} focus={{x: 220, y: 1220, w: 1600, h: 330}} hl={[{x: 325, y: 1316, w: 1065, h: 50, start: wf(92, 'lawsuit') - 8, draw: 40}, {x: 1400, y: 1316, w: 315, h: 50, start: wf(92, 'been') - 4, draw: 22}, {x: 325, y: 1393, w: 185, h: 50, start: wf(92, 'red') - 6, draw: 18}]} label="THE INVESTIGATOR" source={INT} inF={8} />;
const ShotCounter: React.FC = () => <Photo src={media('photos/everett_port.jpg')} iw={3000} ih={1691} from={CUT.counter} to={CUT.settled} focus={[0.66, 0.4]} z0={1.22} z1={1.06} credit="EVERETT, WASHINGTON · SCOTT CAMERON · CC BY" />;
const ShotSettled: React.FC = () => (
	<Doc src="pages/tr_settle.jpg" page={{w: 1630, h: 305}} from={CUT.settled} to={CUT.pull} pushTo={wf(95, 'ruling')} focus={{x: 60, y: 0, w: 1520, h: 300}} hl={[
		{x: 150, y: 90, w: 392, h: 54, start: wf(95, 'no', 1) - 8, draw: 24},
		{x: 608, y: 167, w: 945, h: 54, start: wf(95, 'money') - 8, draw: 50},
	]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112 · HIS TESTIMONY">
		<LateChip at={wf(94, 'november')} text="28 NOV 2018" />
	</Doc>
);
const ShotPull: React.FC = () => {
	const f = useCurrentFrame();
	const wd = wf(96, 'withdraw');
	const out = tween(f, wd - 16, wf(96, 'complaint') + 24, 0, 1, ease.camera);
	const cam = mixCam({pos: [5.6, 3.2, 9.4], look: [0.4, 0.7, 0], fov: 34}, {pos: [6.4, 4.2, 11.4], look: [2.6, 0.4, 0.3], fov: 34}, smooth((f - CUT.pull) / (CUT.dive - CUT.pull)));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.pull, CUT.dive, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={DONE} out={out} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 8:... signature 4: the dive and the folder ──────────────────────────────────────────────────────────────────
const ShotDive: React.FC = () => {
	const f = useCurrentFrame();
	const feet = wf(97, 'feet');
	const metres = wf(97, 'metres');
	const v = interpolate(f, [wf(97, 'down') - 20, feet + 6], [0, 12923], {...clamp, easing: ease.camera});
	const d = v / 12923;
	const wreck = lead(f, wf(98, 'deeper') + 6, 16);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.dive, CUT.closed, 14, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [7.5, 3.4, 16], look: [2, -0.4, 0], fov: 34}, {pos: [4.4, 6.4, 19], look: [2.6, 0.2, 0], fov: 34}, smooth((f - CUT.dive) / (CUT.closed - CUT.dive)))} fall={f * 0.02 + d * 60} deep={0.15 + 0.85 * smooth(d * 1.4)} lamps={0.35 + 0.65 * d} pitch={-12 + 1.5 * Math.sin(f / 70)} roll={1.5 * Math.sin(f / 90)} />
			<div style={{position: 'absolute', right: 110, bottom: 150, background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.cyan}`, padding: '12px 28px', opacity: lead(f, wf(97, 'down'), 14), textAlign: 'right'}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.cyan} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, metres, 16)})}>3,939 m</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 250 - 170 * wreck, opacity: wreck}}>
				<div style={{height: 4, background: 'rgba(229,231,235,0.6)'}} />
				<div style={T(38, {color: colors.ink, background: 'rgba(10,13,18,0.82)', padding: '6px 16px', display: 'inline-block', marginLeft: 700, marginTop: 8})}>THE TITANIC'S DEPTH, ABOVE</div>
			</div>
			<Illustration />
			<Pop f={f} at={wf(97, 'first')} style={{left: 96, bottom: 150}}>
				<Chip text="THE FIRST HULL · DEC 2018" size={42} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotClosed: React.FC = () => {
	const f = useCurrentFrame();
	const c = wf(99, 'closed');
	const k = smooth((f - CUT.closed) / (CUT.email - CUT.closed));
	const cam = mixCam({pos: [0.8, 5.6, 7.4], look: [0, 0.2, 0.4], fov: 34}, {pos: [-0.6, 4.4, 6.4], look: [0, 0.1, 0], fov: 34}, k);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.closed, CUT.email, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={[]} open={1 - tween(f, c - 34, c + 4, 0, 1, ease.draw)} dim={0.7 * lead(f, c + 40, 40)} />
			<Pop f={f} at={c + 2} style={{left: 96, bottom: 130}}>
				<Chip text="13 DEC 2018 · CLOSED" size={52} tone={colors.red} />
			</Pop>
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 7:49 "currently being conducted" ────────────────────────────────────────────────────────────────────────────
const ShotEmail: React.FC = () => {
	const f = useCurrentFrame();
	const k = tween(f, CUT.email, wf(100, 'conducted'), 0, 1, ease.camera);
	const s = 1.9 + 0.35 * k;
	const cx = 610 + 130 * k;
	const cy = 390;
	const on = lead(f, wf(100, 'being'), 24);
	const dark = 0.75 * lead(f, wf(100, 'conducted') + 34, 26);
	const mark = (x: number, y: number, w: number): React.ReactNode => <div style={{position: 'absolute', left: x, top: y, width: w * on, height: 32, background: 'rgba(250,204,21,0.42)', mixBlendMode: 'multiply'}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.email, CUT.never, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1236 * s, height: 454 * s, transform: 'rotateX(4deg) rotateZ(-1deg)', transformOrigin: `${cx * s}px ${cy * s}px`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', background: '#fff', filter: `brightness(${(1 - dark).toFixed(3)})`}}>
				<div style={{position: 'absolute', width: 1236, height: 454, transform: `scale(${s})`, transformOrigin: '0 0'}}>
					<Img src={media('pages/email_fig117.jpg')} style={{width: 1236, height: 454}} />
					{mark(936, 380, 204)}
					{mark(38, 420, 255)}
				</div>
			</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${ROI}FIG. 117`}</div>
		</AbsoluteFill>
	);
};
const ShotNever: React.FC = () => <Doc src="pages/roi_never.jpg" page={{w: 1380, h: 147}} from={CUT.never} to={CUT.opened} pushTo={wf(101, 'osha')} focus={{x: 20, y: 0, w: 1340, h: 147}} hl={[{x: 1023, y: 4, w: 319, h: 44, start: wf(101, 'never') - 10, draw: 30}, {x: 35, y: 48, w: 858, h: 44, start: wf(101, 'started'), draw: 36}]} label="4.20.12" source={`${ROI}P. 143`} />;
const ShotOpened: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.opened} to={CUT.why} focus={[0.6, 0.45]} z0={1.12} z1={1.26} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />
			<Pop f={f} at={wf(102, 'did')} style={{right: 110, bottom: 150}}>
				<Chip text="OSHA'S STATEMENT, SEP 2024" size={42} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotWhy: React.FC = () => <Clip src={LOCH.l4} from={CUT.why} to={CUT.l4} at={10} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} />;
const ShotL4: React.FC = () => {
	const a = L4.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={LOCH.l4} from={CUT.l4} to={CUT.silence} at={L4.in - (a - CUT.l4) / 60} crop={WITNESS} z0={1.12} z1={1.24} credit={HEARING} />
			<Caption who="DAVID LOCHRIDGE · UNDER OATH" until={L4.gapEndFrame - 6} lines={[{at: a + 34, text: '…that we will deal with that on your behalf.'}, {at: a + 262, text: 'They will pass all the information on to the Coast Guard.'}]} />
		</AbsoluteFill>
	);
};
/** Both doors go dark, each on its own word; the dark runs into the act turn. */
const ShotSilence: React.FC = () => <TwoPlaces from={CUT.silence} to={CUT.end} litL={CUT.silence} litR={CUT.silence} darkR={wf(106, 'coast') + 20} darkL={wf(106, 'other') + 16} />;

const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];

export const act3: SceneDef[] = [
	{id: 'port', from: CUT.port, to: CUT.price + 12, C: ShotPort},
	{id: 'price', from: CUT.price, to: CUT.seats + 12, C: ShotPrice, cues: [...slide(CUT.price), {frame: wf(67, 'dollars'), sfx: 'quartz_tick', gainDb: -10}]},
	{id: 'seats', from: CUT.seats, to: CUT.five + 12, C: ShotSeats, cues: [{frame: wf(69, 'filled'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'five', from: CUT.five, to: CUT.unfinished + 12, C: ShotFive, cues: slide(CUT.five)},
	{id: 'unfinished', from: CUT.unfinished, to: CUT.member + 14, C: ShotUnfinished},
	{id: 'member', from: CUT.member, to: CUT.rules + 12, C: ShotMember},
	{id: 'rules3', from: CUT.rules, to: CUT.lunch + 12, C: ShotRules},
	{id: 'lunch', from: CUT.lunch, to: CUT.paying + 12, C: ShotLunch},
	{id: 'paying3', from: CUT.paying, to: CUT.flag + 14, C: ShotPaying},
	{id: 'flag', from: CUT.flag, to: CUT.m1 + 12, C: ShotFlag, cues: [...slide(CUT.flag), {frame: wf(74, 'registered'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'M1', from: CUT.m1, to: CUT.account + 12, C: ShotM1},
	{id: 'account', from: CUT.account, to: CUT.empty + 14, C: ShotAccount},
	{id: 'empty', from: CUT.empty, to: CUT.resign + 14, C: ShotEmpty},
	{id: 'resign', from: CUT.resign, to: CUT.calm + 12, C: ShotResign},
	{id: 'calm', from: CUT.calm, to: CUT.gap + 14, C: ShotCalm},
	{id: 'gap', from: CUT.gap, to: CUT.desks + 14, C: ShotGap},
	{id: 'desks', from: CUT.desks, to: CUT.sued + 12, C: ShotDesks, cues: [{frame: wf(84, 'two'), sfx: 'relay_click', gainDb: -12}, {frame: wf(84, 'handled') + 10, sfx: 'pressure_drop', gainDb: -14}]},
	{id: 'sued', from: CUT.sued, to: CUT.wrote + 12, C: ShotSued, cues: [...slide(CUT.sued), {frame: wf(86, 'sharing'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'wrote', from: CUT.wrote, to: CUT.l2 + 12, C: ShotWrote},
	{id: 'L2', from: CUT.l2, to: CUT.pile + 12, C: ShotL2, cues: LAND2.map((frame) => ({frame, sfx: 'paper_slide' as const, gainDb: -14}))},
	{id: 'pile', from: CUT.pile, to: CUT.l3 + 12, C: ShotPile},
	{id: 'L3', from: CUT.l3, to: CUT.backlog + 12, C: ShotL3},
	{id: 'backlog', from: CUT.backlog, to: CUT.flagRed + 10, C: ShotBacklog, cues: slide(CUT.backlog)},
	{id: 'flagRed', from: CUT.flagRed, to: CUT.counter + 12, C: ShotFlagRed, cues: [{frame: wf(92, 'red'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'counter', from: CUT.counter, to: CUT.settled + 12, C: ShotCounter},
	{id: 'settled', from: CUT.settled, to: CUT.pull + 12, C: ShotSettled, cues: slide(CUT.settled)},
	{id: 'pull', from: CUT.pull, to: CUT.dive + 14, C: ShotPull, cues: slide(wf(96, 'withdraw'))},
	{id: 'dive', from: CUT.dive, to: CUT.closed + 14, C: ShotDive, cues: [{frame: wf(97, 'down'), sfx: 'pressure_drop', gainDb: -14}, {frame: wf(97, 'feet'), sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'closed', from: CUT.closed, to: CUT.email + 12, C: ShotClosed, cues: [{frame: wf(99, 'closed'), sfx: 'stamp', gainDb: -10}]},
	{id: 'email3', from: CUT.email, to: CUT.never + 12, C: ShotEmail, cues: [{frame: wf(100, 'being'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'never3', from: CUT.never, to: CUT.opened + 12, C: ShotNever, cues: slide(CUT.never)},
	{id: 'opened', from: CUT.opened, to: CUT.why + 12, C: ShotOpened},
	{id: 'why', from: CUT.why, to: CUT.l4 + 12, C: ShotWhy},
	{id: 'L4', from: CUT.l4, to: CUT.silence + 14, C: ShotL4},
	{id: 'silence', from: CUT.silence, to: CUT.end + 16, C: ShotSilence, cues: [{frame: wf(106, 'coast') + 20, sfx: 'relay_click', gainDb: -12}, {frame: wf(106, 'other') + 16, sfx: 'relay_click', gainDb: -12}]},
];
