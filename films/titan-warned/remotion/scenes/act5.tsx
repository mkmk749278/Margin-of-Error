import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Pile, THICK} from '../folders';
import {Chip, clamp, comma, media, Num, Pop, T, vis} from '../kit';
import {Caption, Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, mixCam, project, smooth} from '../three';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT III, THE COMPLAINT, 5:47-7:09. The lawsuit, eleven older cases, the settlement; and the first hull going down alone while
// the folder closes. No name on screen for the agency's investigator or the lawyer. Claims: T13, T49, T52, T55, T73, T80, T87-T91.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
/** Hearing footage cropped to the witness: the crop leaves out the board inset (an official and a name plate). */
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];
const LOCH = {l0: 'clips/h_lochridge_13565-13605.mp4', l2: 'clips/h_lochridge_20900-20945.mp4', l3: 'clips/h_lochridge_21165-21210.mp4', l4: 'clips/h_lochridge_21250-21290.mp4'};
const clip = (id: string) => timing.clips.find((c) => c.clip === id)!;
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const L2 = clip('L2');
const L4 = clip('L4');

const CUT = {
	lost: sf(76) - 20,
	sued: sf(77) - 14,
	wrote: sf(79) - 14,
	l2: sf(80) - 14,
	pile: sf(81) - 24,
	backlog: sf(82) - 14,
	why: sf(83) - 14,
	l4: L4.gapStartFrame,
	settled: sf(85) - 14,
	pull: sf(86) - 14,
	silence: sf(87) - 14,
	dive: sf(88) - 16,
	closed: sf(90) - 14,
	end: sf(91) - 16,
};


const ShotLost: React.FC = () => <Clip src={LOCH.l3} from={CUT.lost} to={CUT.sued} at={2} crop={WITNESS} z0={1.0} z1={1.08} credit={HEARING} />;

const ShotSued: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.sued} to={CUT.wrote} pushTo={wf(77, 'oceangate')} focus={{x: 330, y: 300, w: 1290, h: 330}} hl={[
		{x: 996, y: 373, w: 623, h: 46, start: wf(77, 'oceangate') - 8, draw: 44},
		{x: 335, y: 418, w: 232, h: 46, start: wf(77, 'him') - 6, draw: 16},
		{x: 1012, y: 510, w: 613, h: 46, start: wf(78, 'sharing') - 10, draw: wf(78, 'with') - wf(78, 'sharing')},
		{x: 335, y: 555, w: 127, h: 46, start: wf(78, 'with'), draw: 16},
	]} label="4.20.9" source={`${ROI}P. 142`}>
		<LateChip at={wf(77, 'june')} text="25 JUN 2018" />
	</Doc>
);
const LateChip: React.FC<{at: number; text: string}> = ({at, text}) => {
	const f = useCurrentFrame();
	return (
		<Pop f={f} at={at} style={{right: 110, top: 56}}>
			<Chip text={text} size={40} />
		</Pop>
	);
};
const ShotWrote: React.FC = () => <Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.wrote} to={CUT.l2} focus={[0.4, 0.35]} z0={1.3} z1={1.18} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />;
const NAME = 'DAVID LOCHRIDGE · READING THE AGENCY\'S REPLY';
/** He reads the whole reply on camera; the pile comes only when he has finished. */
const LAND2 = Array.from({length: 11}, (_, i) => sf(81) - 10 + i * 7);
const ShotL2: React.FC = () => {
	const a = L2.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={LOCH.l2} from={CUT.l2} to={CUT.pile} at={L2.in - (a - CUT.l2) / 60} crop={WITNESS} z1={1.18} credit={HEARING} />
			<Caption who={NAME} until={CUT.pile} lines={[{at: a + 10, text: 'I will investigate your complaint as quickly as I can.'}, {at: a + 270, text: 'Please note that at this time, I have 11 cases that are older than yours.'}]} />
		</AbsoluteFill>
	);
};
const pileCam = (t: number): Cam => mixCam({pos: [6.2, 3.4, 9.2], look: [0.2, 0.7, 0], fov: 34}, {pos: [-5.6, 2.7, 8.6], look: [0, 0.75, 0], fov: 34}, t);
const Tag: React.FC<{cam: Cam; n: number; text: string; o: number; tone?: string; x?: number; z?: number}> = ({cam, n, text, o, tone = colors.ink, x = -2.1, z = 1.5}) => {
	const [px, py] = project(cam, [x, THICK * (n + 0.5), z]);
	return (
		<div style={{position: 'absolute', right: Math.min(W - px + 60, W - 460), top: py - 28, opacity: o, display: 'flex', alignItems: 'center'}}>
			<span style={T(38, {fontWeight: 700, color: tone, background: 'rgba(10,13,18,0.88)', padding: '6px 16px', whiteSpace: 'nowrap'})}>{text}</span>
			<span style={{width: 56, height: 4, background: tone}} />
		</div>
	);
};
const DONE = Array.from({length: 11}, () => 1);
const ShotPile: React.FC = () => {
	const f = useCurrentFrame();
	const k = (f - CUT.pile) / (CUT.backlog - CUT.pile);
	const cam = pileCam(0.8 * smooth(k));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.pile, CUT.backlog, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={LAND2.map((t) => (f - (t - 20)) / 22)} />
			<Tag cam={cam} n={0} text="HIS COMPLAINT" o={1} tone={colors.amber} />
			<Pop f={f} at={wf(81, 'weeks')} style={{right: 130, top: 170}}>
				<Chip text="7 WEEKS LATER: NOT STARTED" size={44} />
			</Pop>
			<Pop f={f} at={LAND2[10]} style={{right: 130, top: 250}}>
				<Chip text="11 OLDER CASES" size={52} tone={colors.ink} />
			</Pop>
			<Illustration />
		</AbsoluteFill>
	);
};
const INT = 'MBI EXHIBIT CG-082 · INTERVIEW, P. 13';
const ShotBacklog: React.FC = () => <Doc src="pages/cg082_p1093.jpg" from={CUT.backlog} to={CUT.why} pushTo={wf(82, 'office')} focus={{x: 220, y: 300, w: 1600, h: 330}} hl={[{x: 1172, y: 398, w: 395, h: 50, start: wf(82, 'extremely') - 16, draw: 30}, {x: 325, y: 475, w: 232, h: 50, start: wf(82, 'backlogged') - 8, draw: 20}]} label="THE INVESTIGATOR" source={INT} />;
const ShotWhy: React.FC = () => <Clip src={LOCH.l4} from={CUT.why} to={CUT.l4} at={10} crop={WITNESS} z0={1.0} z1={1.1} credit={HEARING} />;
const ShotL4: React.FC = () => {
	const a = L4.startFrame;
	return (
		<AbsoluteFill>
			<Clip src={LOCH.l4} from={CUT.l4} to={CUT.settled} at={L4.in - (a - CUT.l4) / 60} crop={WITNESS} z0={1.12} z1={1.24} credit={HEARING} />
			<Caption who="DAVID LOCHRIDGE · UNDER OATH" until={L4.gapEndFrame - 6} lines={[{at: a + 4, text: '…that we will deal with that on your behalf.'}, {at: a + 213, text: 'They will pass all the information on to the Coast Guard.'}]} />
		</AbsoluteFill>
	);
};
const ShotSettled: React.FC = () => (
	<Doc src="pages/tr_settle.jpg" page={{w: 1630, h: 460}} from={CUT.settled} to={CUT.pull} pushTo={wf(85, 'lochridge')} focus={{x: 60, y: 160, w: 1520, h: 300}} hl={[
		{x: 150, y: 244, w: 900, h: 54, start: wf(85, 'settled') - 8, draw: 50},
	]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112 · HIS TESTIMONY">
		<LateChip at={wf(85, 'november')} text="NOV 2018" />
	</Doc>
);
const ShotPull: React.FC = () => {
	const f = useCurrentFrame();
	const wd = wf(86, 'withdraw');
	const out = tween(f, wd - 16, wf(86, 'complaint') + 24, 0, 1, ease.camera);
	const cam = mixCam({pos: [5.6, 3.2, 9.4], look: [0.4, 0.7, 0], fov: 34}, {pos: [6.4, 4.2, 11.4], look: [2.6, 0.4, 0.3], fov: 34}, smooth((f - CUT.pull) / (CUT.silence - CUT.pull)));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.pull, CUT.silence, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={DONE} out={out} />
			<Illustration />
			<Pop f={f} at={wd} style={{left: 96, bottom: 130}}><Chip text="HIS STATED REASONS: THE LEGAL FIGHT'S TOLL, AND NO PROGRESS" size={42} /></Pop>
		</AbsoluteFill>
	);
};

/** The man who could no longer call, and the place he understood he could not call. */
const ShotSilence: React.FC = () => {
	const f = useCurrentFrame();
	const sw = wf(87, 'could') - 10;
	return (
		<AbsoluteFill>
			{f < sw + 14 ? <Clip src={LOCH.l3} from={CUT.silence} to={sw + 2} at={6} crop={WITNESS} z0={1.08} z1={1.18} credit={HEARING} /> : null}
			{f >= sw ? (
				<AbsoluteFill>
					<Photo src={media('photos/cg_hq.jpg')} iw={3000} ih={2002} from={sw} to={CUT.dive} focus={[0.5, 0.55]} z0={1.0} z1={1.2} credit="COAST GUARD HEADQUARTERS · USCG" />
					<AbsoluteFill style={{background: colors.void, opacity: 0.7 * lead(f, wf(87, 'himself'), 24)}} />
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};

const ShotDive: React.FC = () => {
	const f = useCurrentFrame();
	const feet = wf(88, 'feet');
	const metres = wf(89, 'that');
	const v = interpolate(f, [wf(88, 'down') - 20, feet + 6], [0, 12923], {...clamp, easing: ease.camera});
	const d = v / 12923;
	const wreck = lead(f, wf(89, 'deeper') + 6, 16);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.dive, CUT.closed, 14, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [7.5, 3.4, 16], look: [2, -0.4, 0], fov: 34}, {pos: [4.4, 6.4, 19], look: [2.6, 0.2, 0], fov: 34}, smooth((f - CUT.dive) / (CUT.closed - CUT.dive)))} fall={f * 0.02 + d * 60} deep={0.15 + 0.85 * smooth(d * 1.4)} lamps={0.35 + 0.65 * d} pitch={-12 + 1.5 * Math.sin(f / 70)} roll={1.5 * Math.sin(f / 90)} />
			<div style={{position: 'absolute', right: 110, bottom: 150, background: 'rgba(10,13,18,0.84)', border: `1px solid ${colors.cyan}`, padding: '12px 28px', opacity: lead(f, wf(88, 'down'), 14), textAlign: 'right'}}>
				<Num f={f} keys={[{frame: 0, value: v}]} fmt={(x) => `${comma(x)} ft`} size={110} tone={colors.cyan} />
				<div style={T(56, {fontWeight: 700, color: colors.ink, opacity: lead(f, metres, 16)})}>3,939 m</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 250 - 170 * wreck, opacity: wreck}}>
				<div style={{height: 4, background: 'rgba(229,231,235,0.6)'}} />
				<div style={T(38, {color: colors.ink, background: 'rgba(10,13,18,0.82)', padding: '6px 16px', display: 'inline-block', marginLeft: 700, marginTop: 8})}>THE TITANIC'S DEPTH, ABOVE</div>
			</div>
			<Illustration />
			<Pop f={f} at={wf(88, 'first')} style={{left: 96, bottom: 150}}>
				<Chip text="THE FIRST HULL · DEC 2018" size={42} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotClosed: React.FC = () => {
	const f = useCurrentFrame();
	const c = wf(90, 'closed');
	const k = smooth((f - CUT.closed) / (CUT.end - CUT.closed));
	const cam = mixCam({pos: [0.8, 5.6, 7.4], look: [0, 0.2, 0.4], fov: 34}, {pos: [-0.6, 4.4, 6.4], look: [0, 0.1, 0], fov: 34}, k);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.closed, CUT.end, 12, 12)}}>
			<Pile width={W} height={H} cam={cam} land={[]} open={1 - tween(f, c - 34, c + 4, 0, 1, ease.draw)} dim={0.6 * lead(f, c + 230, 50)} />
			<Pop f={f} at={c + 2} style={{left: 96, bottom: 130}}>
				<Chip text="13 DEC 2018 · WITHDRAWN" size={52} tone={colors.red} />
			</Pop>
			<Pop f={f} at={c + 62} style={{left: 96, top: 170}}><Chip text="LOCHRIDGE SAYS OSHA THEN TOLD THE COAST GUARD AGAIN" size={44} /></Pop>
			<Pop f={f} at={c + 160} style={{left: 96, top: 250}}><Chip text="THE COAST GUARD'S SEARCH LISTS NO SUCH MESSAGE" size={44} tone={colors.ink} /></Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, opacity: lead(f, c + 62, 12), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>MBI EXHIBIT CG-082 · COAST GUARD REPORT, P. 142</div>
			<Illustration />
		</AbsoluteFill>
	);
};
export const act5: SceneDef[] = [
	{id: 'lost', from: CUT.lost, to: CUT.sued + 12, C: ShotLost},
	{id: 'sued', from: CUT.sued, to: CUT.wrote + 12, C: ShotSued, cues: [...slide(CUT.sued), ...mark(wf(78, 'sharing'))]},
	{id: 'wrote', from: CUT.wrote, to: CUT.l2 + 12, C: ShotWrote},
	{id: 'L2', from: CUT.l2, to: CUT.pile + 12, C: ShotL2},
	{id: 'pile', from: CUT.pile, to: CUT.backlog + 12, C: ShotPile, cues: [0, 3, 6, 10].map((n) => ({frame: LAND2[n], sfx: 'paper_slide' as const, gainDb: -14}))},
	{id: 'backlog', from: CUT.backlog, to: CUT.why + 12, C: ShotBacklog, cues: [...slide(CUT.backlog)]},
	{id: 'why', from: CUT.why, to: CUT.l4 + 12, C: ShotWhy},
	{id: 'L4', from: CUT.l4, to: CUT.settled + 12, C: ShotL4},
	{id: 'settled', from: CUT.settled, to: CUT.pull + 12, C: ShotSettled, cues: [...slide(CUT.settled)]},
	{id: 'pull', from: CUT.pull, to: CUT.silence + 12, C: ShotPull, cues: [...slide(wf(86, 'withdraw'))]},
	{id: 'silence', from: CUT.silence, to: CUT.dive + 14, C: ShotSilence, cues: [...hit(wf(87, 'himself'), 'relay_click', -14)]},
	{id: 'dive', from: CUT.dive, to: CUT.closed + 14, C: ShotDive, cues: [...hit(wf(88, 'down'), 'pressure_drop', -14), ...hit(wf(88, 'feet'), 'quartz_tick')]},
	{id: 'closed', from: CUT.closed, to: CUT.end + 26, C: ShotClosed, cues: [...hit(wf(90, 'closed'), 'stamp', -10)]},
];
