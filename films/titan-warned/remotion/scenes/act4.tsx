import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Chip, clamp, comma, Honesty, Num, Pop, T, vis} from '../kit';
import {GAP, MailRack, SLOTS, slotX} from '../mailrack';
import {Caption, Clip, Doc, Illustration} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, hash, mixCam, project, smooth} from '../three';
import {sf, wef, wf} from '../timing';
import {SceneDef} from './types';

// ACT III, THE LOOPHOLE, 4:07-5:47. What the rule allowed against where the Titanic lies, a new name for a customer, and a
// second man inside the company who assumed the message would arrive. No name on screen for the reservist. Claims: T14-T18,
// T41, T51, T54, T71, T85, T92, T100, T116.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
/** Hearing footage cropped to the witness: the crop leaves out the board inset (an official and a name plate). */
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];
const LOCH = {l0: 'clips/h_lochridge_13565-13605.mp4', l2: 'clips/h_lochridge_20900-20945.mp4', l3: 'clips/h_lochridge_21165-21210.mp4', l4: 'clips/h_lochridge_21250-21290.mp4'};
const RES = 'clips/h_mccoy_1990-2100.mp4';
const clip = (id: string) => timing.clips.find((c) => c.clip === id)!;
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const M1 = clip('M1');

const CUT = {
	find: sf(55) - 16,
	law: sf(56) - 14,
	depth: sf(57) - 14,
	under: sf(59) - 14,
	never: sf(60) - 14,
	badge: sf(61) - 14,
	conceal: sf(62) - 14,
	cofounder: sf(63) - 14,
	member: sf(64) - 14,
	reservist: sf(65) - 14,
	paying: sf(66) - 14,
	flag: sf(67) - 14,
	m1: sf(68) - 14,
	account: sf(69) - 14,
	empty: sf(70) - 14,
	resign: sf(71) - 12,
	calm: wf(72, 'thought') - 14,
	gap: sf(73) - 14,
	desks: sf(74) - 16,
	end: sf(76) - 20,
};

const ShotFind: React.FC = () => <Clip src="footage/cg_icebreaker.mp4" from={CUT.find} to={CUT.law} at={1} z1={1.1} credit="U.S. COAST GUARD / DVIDS" />;
const ShotLaw: React.FC = () => (
	<Doc src="pages/mir_p067.jpg" from={CUT.law} to={CUT.depth} pushTo={wf(56, 'submersible') + 20} focus={{x: 220, y: 1540, w: 1430, h: 250}} hl={[
		{x: 236, y: 1645, w: 310, h: 46, start: wf(56, 'passenger') - 16, draw: 26},
		{x: 550, y: 1645, w: 927, h: 46, start: wf(56, 'must') - 8, draw: wf(56, 'inspect') - wf(56, 'must')},
	]} label="NTSB MIR-25-36" source="NTSB REPORT · P. 59" />
);
/** One scale for both numbers: the policy's 150 feet is a line near the top; the camera then has to fall to the Titanic. */
const ShotDepth: React.FC = () => {
	const f = useCurrentFrame();
	const PX = 4.2; // px per foot at the policy line
	const fifty = wf(57, 'fifty');
	const down = wf(58, 'thousand') + 10;
	const ft = interpolate(f, [CUT.depth, wf(57, 'policy'), fifty, wf(58, 'the') - 10], [20, 45, 118, 150], {...clamp, easing: ease.camera}) + 11900 * tween(f, wf(58, 'the') - 6, down, 0, 1, ease.camera);
	const y = (d: number): number => H / 2 + (d - ft) * PX;
	const deep = clamp01(ft / 1500);
	const limit = lead(f, fifty, 14);
	const wreck = lead(f, wf(58, 'feet'), 40);
	const every = ft > 700 ? 100 : 50;
	const first = Math.ceil((ft - 140) / every) * every;
	const sky = y(0);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.depth, CUT.under, 14, 14), background: colors.void, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `linear-gradient(180deg, rgb(${Math.round(38 - 30 * deep)},${Math.round(120 - 104 * deep)},${Math.round(132 - 110 * deep)}) 0%, rgb(${Math.round(16 - 8 * deep)},${Math.round(70 - 57 * deep)},${Math.round(82 - 64 * deep)}) 100%)`}} />
			<AbsoluteFill style={{opacity: 0.55 * (1 - clamp01(ft / 900)), mixBlendMode: 'screen'}}>
				<Clip src="footage/blue_water.mp4" from={CUT.depth} to={wf(58, 'titanic')} at={2} z1={1.2} credit="NOAA OCEAN EXPLORATION" />
			</AbsoluteFill>
			{sky > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: sky, background: 'linear-gradient(180deg, #9fb7bd 0%, #d7dfdc 100%)', borderBottom: '6px solid rgba(255,255,255,0.75)'}} /> : null}
			{/* drifting matter, so the speed of the fall is felt */}
			{Array.from({length: 90}, (_, i) => {
				const px = hash(i, 3) * W;
				const span = H + 200;
				const py = (((hash(i, 4) * span - ft * PX * (0.5 + 0.5 * hash(i, 5))) % span) + span) % span;
				const v = Math.min(160, 2 + 0.012 * Math.max(0, ft - 160) * (f < down ? 1 : 0));
				return <div key={i} style={{position: 'absolute', left: px, top: py - 100, width: 4, height: 4 + v, borderRadius: 2, background: 'rgba(200,232,230,0.35)'}} />;
			})}
			<AbsoluteFill style={{opacity: wreck}}>
				<Clip src="footage/noaa_bow.mp4" from={wf(58, 'feet') - 50} to={CUT.under + 30} at={1} z1={1.1} credit="TITANIC'S BOW · NOAA" />
			</AbsoluteFill>
			{Array.from({length: 8}, (_, i) => first + i * every).filter((d) => d >= 0 && y(d) < H + 40).map((d) => (
				<div key={d} style={{position: 'absolute', left: 96, top: y(d) - 1, display: 'flex', alignItems: 'center', opacity: 1 - wreck}}>
					<div style={{width: 70, height: 3, background: 'rgba(229,231,235,0.7)'}} />
					<div style={T(30, {color: colors.ink, marginLeft: 14})}>{`${comma(d)} ft`}</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 0, top: y(150) - 4, width: W * limit, height: 8, background: colors.amber}} />
			<div style={{position: 'absolute', right: 110, top: y(150) - 170, opacity: limit * (1 - wreck), textAlign: 'right', background: 'rgba(10,13,18,0.82)', padding: '8px 22px'}}>
				<div style={T(84, {fontWeight: 700, color: colors.amber})}>150 ft</div>
				<div style={T(32, {color: colors.ink})}>COAST GUARD POLICY LIMIT · 46 m</div>
			</div>
			<Honesty text="ILLUSTRATION" style={{right: 96, top: 64}} o={1 - wreck} />
			<div style={{position: 'absolute', right: 96, bottom: 130, textAlign: 'right', background: 'rgba(10,13,18,0.82)', padding: '10px 24px', opacity: lead(f, wf(58, 'titanic'), 14)}}>
				<Num f={f} keys={[{frame: 0, value: Math.min(12000, Math.max(0, ft))}]} fmt={(v) => `${comma(v)}${v > 11990 ? '+' : ''} ft`} size={104} tone={colors.ink} />
				<div style={T(32, {color: colors.ink})}>{f > wef(58, 'feet') ? 'TITANIC · ABOUT 3,800 m' : 'SAME SCALE'}</div>
			</div>
		</AbsoluteFill>
	);
};

const ShotUnder: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.under) / (CUT.never - CUT.under));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.under, CUT.never, 14, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [12, 0.8, 4.6], look: [1, 0, 0], fov: 32}, {pos: [6, 4.8, 18], look: [0, 0.4, 0], fov: 34}, k)} fall={f * 0.03} deep={0.4 + 0.5 * k} lamps={lead(f, wf(59, 'passengers'), 12) * 0.9} pitch={-6} />
			<Illustration />
			<Pop f={f} at={wf(59, 'no')} style={{left: 96, bottom: 150}}><Chip text="UNDER THAT POLICY: NOT CERTIFIABLE THIS DEEP" size={40} tone={colors.red} /></Pop>
		</AbsoluteFill>
	);
};


const ShotNever: React.FC = () => (
	<Doc src="pages/roi_p299.jpg" from={CUT.never} to={CUT.badge} pushTo={wf(60, 'asked')} focus={{x: 250, y: 170, w: 1370, h: 330}} hl={[
		{x: 1136, y: 234, w: 511, h: 46, start: wf(60, 'never') - 10, draw: 24},
		{x: 266, y: 279, w: 776, h: 46, start: wf(60, 'asked') - 6, draw: wf(60, 'titan') - wf(60, 'asked')},
	]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 291`} />
);

/** One boarding badge. Its title flips to the company's name for a customer; the line that says the holder has paid does not move. */
const ShotBadge: React.FC = () => {
	const f = useCurrentFrame();
	const paying = wf(61, 'paying');
	const flips = [wf(61, 'mission')];
	const turn = flips.reduce((s, at) => s + 180 * smooth((f - (at - 14)) / 26), 0);
	const word = turn < 90 ? 'CUSTOMER' : 'MISSION SPECIALIST';
	const face = Math.round(turn / 180) * 180;
	const sway = 1.6 * Math.sin(f / 70);
	const space = tween(f, CUT.badge, wf(61, 'mission'), 0, 1, ease.camera);
	const push = tween(f, wf(61, 'mission'), CUT.conceal, 0, 1, ease.camera);
	const paid = lead(f, paying, 14);
	const glow = flash(f, wf(61, 'specialists') + 20, 0.5);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.badge, CUT.conceal, 14, 12), background: colors.void}}>
			<Clip src="footage/blue_water.mp4" from={CUT.badge} to={CUT.conceal} at={0.5} z1={1.12} credit="NOAA OCEAN EXPLORATION" />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.35)', perspective: 1400}}>
				<div style={{position: 'absolute', left: W / 2 - 520, top: 190, width: 1040, height: 640, transform: `translateY(${(-60 * push).toFixed(1)}px) scale(${(0.94 + 0.05 * space + 0.13 * push).toFixed(4)}) rotateZ(${sway.toFixed(2)}deg)`, transformOrigin: '50% -40%'}}>
					<div style={{position: 'absolute', left: 498, top: -420, width: 44, height: 440, background: '#1c3f49'}} />
					<div style={{position: 'absolute', inset: 0, background: '#efece4', borderRadius: 22, boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}} />
					<div style={{position: 'absolute', left: 420, top: 26, width: 200, height: 26, borderRadius: 13, background: '#0a0d12'}} />
					{/* the title plate turns over on each new name */}
					<div style={{position: 'absolute', left: 50, top: 110, width: 940, height: 230, background: '#16323b', transform: `rotateX(${(turn - face).toFixed(2)}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.35)'}}>
						<span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 84, letterSpacing: 2, color: colors.ink, whiteSpace: 'nowrap'}}>{word}</span>
					</div>
					<div style={{position: 'absolute', left: 50, top: 400, width: 940, height: 180, border: `6px solid ${glow > 0.02 ? '#b45309' : '#8d8674'}`, background: `rgba(245,158,11,${(0.12 + 0.5 * glow).toFixed(3)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.25 + 0.75 * paid}}>
						<span style={T(96, {fontWeight: 700, color: colors.void})}>PAID</span>
					</div>
				</div>
			</AbsoluteFill>
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotConceal: React.FC = () => <Doc src="pages/roi_p300.jpg" from={CUT.conceal} to={CUT.cofounder} pushTo={wf(62, 'conceal')} focus={{x: 270, y: 1160, w: 1380, h: 280}} hl={[{x: 306, y: 1277, w: 986, h: 46, start: wf(62, 'used') - 6, draw: wf(62, 'operations') - wf(62, 'used') + 14}]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 292`} />;
const ShotCofounder: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/everett_boats.mp4" from={CUT.cofounder} to={CUT.member} at={1} z0={1.0} z1={1.1} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />
			<Pop f={f} at={wf(63, 'founder')} style={{left: 96, bottom: 214}}><Chip text="THE OTHER FOUNDER · LEFT IN 2013" size={40} tone={colors.ink} /></Pop>
			<Pop f={f} at={wf(63, 'open')} style={{left: 96, bottom: 136}}><Chip text="“I WAS OPEN WITH THEM”" size={48} tone={colors.cyan} /></Pop>
		</AbsoluteFill>
	);
};

// ── 4:50 the reservist ──────────────────────────────────────────────────────────────────────────────────────────
const ShotMember: React.FC = () => <Clip src="footage/everett_marina.mp4" from={CUT.member} to={CUT.reservist} at={6} z0={1.1} z1={1.0} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />;
const ShotRules: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.reservist} to={CUT.paying} at={36} crop={WITNESS} z1={1.06} credit={HEARING} />
			<Pop f={f} at={wf(65, 'guard')} style={{left: 96, bottom: 130}}>
				<Chip text="COMPANY EMPLOYEE · COAST GUARD RESERVIST" size={38} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotPaying: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.paying) / (CUT.flag - CUT.paying));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.paying, CUT.flag, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [13, 1.4, 7], look: [0.6, 0, 0], fov: 32}, {pos: [9.6, 0.4, 3.4], look: [2, 0, 0], fov: 30}, k)} fall={f * 0.012} deep={0.15} lamps={lead(f, wf(66, 'passengers'), 12) * 0.9} pitch={0} />
			<Illustration />
		</AbsoluteFill>
	);
};

const ShotFlag: React.FC = () => (
	<Doc src="pages/tr_bahamas.jpg" page={{w: 1630, h: 460}} from={CUT.flag} to={CUT.m1} pushTo={wf(67, 'register')} focus={{x: 60, y: 10, w: 1520, h: 420}} hl={[
		{x: 780, y: 12, w: 740, h: 54, start: wf(67, 'register') - 14, draw: wf(67, 'bahamas') - wf(67, 'register') + 20},
		{x: 150, y: 88, w: 445, h: 54, start: wf(67, 'launch') - 10, draw: wf(67, 'canada') - wf(67, 'launch') + 16},
		{x: 610, y: 88, w: 815, h: 54, start: wf(67, 'fall') - 8, draw: 60},
		{x: 150, y: 164, w: 285, h: 54, start: wf(67, 'jurisdiction') - 12, draw: 16},
	]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112 · HIS TESTIMONY" />
);

const ShotM1: React.FC = () => {
	const a = M1.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.m1} to={CUT.account} at={M1.in - (a - CUT.m1) / 60} crop={WITNESS} z1={1.14} credit={HEARING} />
			<Caption who="FORMER COAST GUARD RESERVIST · UNDER OATH" until={M1.gapEndFrame - 10} lines={[{at: a + 2, text: 'That if the Coast Guard became a problem…'}, {at: a + 108, text: '…that he would buy himself a congressman and make it go away.'}]} />
		</AbsoluteFill>
	);
};
const ShotAccount: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src={RES} from={CUT.account} to={CUT.empty} at={80} crop={WITNESS} z0={1.12} z1={1.24} credit={HEARING} />
			<Pop f={f} at={wf(69, 'one')} style={{left: 96, bottom: 130}}>
				<Chip text="ONE MAN'S ACCOUNT · UNDER OATH" size={42} />
			</Pop>
			<Pop f={f} at={wf(69, 'account') + 6} style={{left: 96, bottom: 208}}>
				<Chip text="“TRYING TO EITHER INTIMIDATE ME OR IMPRESS ME”" size={38} tone={colors.ink} />
			</Pop>
		</AbsoluteFill>
	);
};
/** No answer: the submersible's lamps go out and it leaves the frame. */
const ShotEmpty: React.FC = () => {
	const f = useCurrentFrame();
	const k = clamp01((f - CUT.empty) / (CUT.resign - CUT.empty));
	const off = lead(f, wf(70, 'died') + 6, 16);
	const sea = wf(70, 'cannot') - 14; // the real ocean, not an empty frame
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.empty, CUT.resign, 14, 14)}}>
			<FallingSub width={W} height={H} cam={{pos: [6, 3 + 5 * k * k, 18], look: [0, 0.4 + 5 * k * k, 0], fov: 34}} fall={f * 0.03} deep={0.7 + 0.3 * k} lamps={1 - off} pitch={-10} o={1 - lead(f, wf(70, 'cannot') + 10, 50)} />
			{f < sea ? <Illustration /> : null}
			{f >= sea ? (
				<AbsoluteFill style={{opacity: lead(f, sea, 24)}}>
					<Clip src="footage/atl_passage.mp4" from={sea} to={CUT.resign + 20} at={11} crop={[250, 180, 1100, 619]} z1={1.05} credit="NORTH ATLANTIC · REAL NAVIGATION · CC BY" />
					<AbsoluteFill style={{background: 'rgba(8,12,17,0.35)'}} />
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};
const ShotResign: React.FC = () => <Clip src={RES} from={CUT.resign} to={CUT.calm} at={50} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} />;
const ShotCalm: React.FC = () => <Clip src={RES} from={CUT.calm} to={CUT.gap} at={5} crop={WITNESS} z0={1.12} z1={1.22} credit={HEARING} />;
const ShotGap: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth((f - CUT.gap) / (CUT.desks - CUT.gap));
	const cam: Cam = mixCam({pos: [3.4, 0.6, 15.5], look: [0, 0.1, 0], fov: 36}, {pos: [1.2, 0.3, 10.5], look: [0, 0.4, 0], fov: 34}, t);
	const [gx, gy] = project(cam, [slotX(GAP), 0.55, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.gap, CUT.desks, 14, 14)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={0.75 * lead(f, wf(73, 'assumed') + 10, 40)} />
			<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, wf(73, 'get'), 12)}}>
				<Chip text="26 FEB 2018" tone={colors.red} size={46} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};
/** Signature 2: the man who was told, and the slot the other man trusted; both lights go down on the same word. No second face:
 * nobody from the Coast Guard is ever shown beside a line about the missing email. */
const ShotDesks: React.FC = () => {
	const f = useCurrentFrame();
	const off = lead(f, wf(75, 'would') + 10, 26);
	const lit = (at: number): string => `brightness(${(0.25 + 0.75 * lead(f, at, 14) - 0.7 * off).toFixed(3)})`;
	const t = smooth((f - CUT.desks) / (CUT.end - CUT.desks));
	const cam = mixCam({pos: [1.4, 2.0, 10.4], look: [0, 1.3, 0], fov: 34}, {pos: [-0.8, 1.7, 8.2], look: [0, 1.4, 0], fov: 34}, t);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: vis(f, CUT.desks, CUT.end, 12, 12)}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 955, height: H, overflow: 'hidden', filter: lit(wf(74, 'one'))}}>
				<div style={{position: 'absolute', left: -420, top: 0, width: W, height: H}}>
					<Clip src={LOCH.l4} from={CUT.desks} to={CUT.end} at={8} crop={WITNESS} z0={1.0} z1={1.08} credit="" />
				</div>
			</div>
			<div style={{position: 'absolute', left: 965, top: 0, width: 955, height: H, overflow: 'hidden', filter: lit(wf(75, 'other'))}}>
				<div style={{position: 'absolute', left: -482, top: 0, width: W, height: H}}>
					<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={0.8} />
				</div>
			</div>
			<Honesty text="ILLUSTRATION" style={{right: 96, top: 64}} />
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{HEARING}</div>
		</AbsoluteFill>
	);
};
export const act4: SceneDef[] = [
	{id: 'find', from: CUT.find, to: CUT.law + 12, C: ShotFind},
	{id: 'law', from: CUT.law, to: CUT.depth + 12, C: ShotLaw, cues: [...slide(CUT.law)]},
	{id: 'depth', from: CUT.depth, to: CUT.under + 16, C: ShotDepth, cues: [...hit(wf(57, 'fifty'), 'quartz_tick'), ...hit(wf(58, 'the'), 'pressure_drop')]},
	{id: 'under', from: CUT.under, to: CUT.never + 14, C: ShotUnder},
	{id: 'never', from: CUT.never, to: CUT.badge + 12, C: ShotNever, cues: [...slide(CUT.never), ...mark(wf(60, 'never'))]},
	{id: 'badge', from: CUT.badge, to: CUT.conceal + 14, C: ShotBadge, cues: [...hit(wf(61, 'mission'), 'relay_click', -10)]},
	{id: 'conceal', from: CUT.conceal, to: CUT.cofounder + 12, C: ShotConceal, cues: [...slide(CUT.conceal)]},
	{id: 'cofounder', from: CUT.cofounder, to: CUT.member + 12, C: ShotCofounder},
	{id: 'member', from: CUT.member, to: CUT.reservist + 12, C: ShotMember},
	{id: 'reservist', from: CUT.reservist, to: CUT.paying + 12, C: ShotRules},
	{id: 'paying', from: CUT.paying, to: CUT.flag + 14, C: ShotPaying},
	{id: 'flag', from: CUT.flag, to: CUT.m1 + 12, C: ShotFlag, cues: [...slide(CUT.flag), ...mark(wf(67, 'register'))]},
	{id: 'M1', from: CUT.m1, to: CUT.account + 12, C: ShotM1},
	{id: 'account', from: CUT.account, to: CUT.empty + 14, C: ShotAccount},
	{id: 'empty', from: CUT.empty, to: CUT.resign + 14, C: ShotEmpty},
	{id: 'resign', from: CUT.resign, to: CUT.calm + 12, C: ShotResign},
	{id: 'calm', from: CUT.calm, to: CUT.gap + 14, C: ShotCalm},
	{id: 'gap', from: CUT.gap, to: CUT.desks + 14, C: ShotGap},
	{id: 'desks', from: CUT.desks, to: CUT.end + 30, C: ShotDesks, cues: [...hit(wf(74, 'one'), 'relay_click'), ...hit(wf(75, 'other'), 'relay_click'), ...hit(wf(75, 'would') + 10, 'pressure_drop', -14)]},
];
