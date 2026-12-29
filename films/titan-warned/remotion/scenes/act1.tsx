import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Chip, Honesty, media, Pop, T, vis} from '../kit';
import {GAP, MailRack, SLOTS, slotX} from '../mailrack';
import {Caption, Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {clamp01, mixCam, project, smooth} from '../three';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT I, THE WARNING, 0:00-0:57. A man, a danger, and an email that did not arrive. Frame 0 is the thumbnail's promise moving:
// Titan and the 2018 email sinking together (ILLUSTRATION); the witness himself is on screen inside six seconds. Every page,
// photograph and voice is the record's. Claims: T05-T07, T09, T10, T12, T23, T29, T42, T77, T84, T103, T105.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const HEARING = 'U.S. COAST GUARD HEARING · SEP 2024';
/** Hearing footage cropped to the witness: the crop leaves out the board inset (an official and a name plate). */
const WITNESS: [number, number, number, number] = [790, 40, 1100, 619];
const LOCH = {l0: 'clips/h_lochridge_13565-13605.mp4', l2: 'clips/h_lochridge_20900-20945.mp4', l3: 'clips/h_lochridge_21165-21210.mp4', l4: 'clips/h_lochridge_21250-21290.mp4'};
const clip = (id: string) => timing.clips.find((c) => c.clip === id)!;
const FULL = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const L0 = clip('L0');

const CUT = {
	man0: wf(0, 'one') - 14,
	wrong: wf(0, 'something') - 12,
	man: sf(1) - 14,
	window: wf(2, 'responsible') - 10,
	list: sf(3) - 14,
	fired: wf(3, 'was') - 12,
	sign: sf(4) - 14,
	told: wf(4, 'told') - 24,
	clip: L0.gapStartFrame,
	power: L0.gapEndFrame - 4,
	mail: wf(6, 'investigation') - 14,
	slot: wf(6, 'never') - 14,
	fall: sf(7) - 14,
	search: sf(8) - 12,
	water: sf(9) - 16,
	end: sf(10) - 14,
};


// ── 0:00 the email goes down with the submersible ───────────────────────────────────────────────────────────────
/** Frame 0 is the thumbnail's pair, moving: Titan sinking, the 2018 email sinking beside it. */
const ShotOpen: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth(f / CUT.man0);
	const s = 1.02 - 0.16 * k;
	return (
		<AbsoluteFill style={{opacity: vis(f, -30, CUT.man0, 1, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [6.6, 1.6, 13.5], look: [1.7, 1.2, 0], fov: 34}, {pos: [8, 5.4, 18], look: [2.6, 1.5, 0], fov: 34}, k)} fall={f * 0.05} deep={0.12 + 0.75 * k} lamps={0.5 + 0.5 * k} pitch={-9 + 1.5 * Math.sin(f / 60)} roll={1.5 * Math.sin(f / 75)} />
			<AbsoluteFill style={{perspective: 1000}}>
				<div style={{position: 'absolute', left: 850, top: 240 - 50 * k, width: 880, height: 102, transform: `rotateX(${(10 + 8 * k).toFixed(2)}deg) rotateY(${(-13 + 6 * Math.sin(f / 70)).toFixed(2)}deg) rotateZ(${(-3 + 4 * Math.sin(f / 95)).toFixed(2)}deg) scale(${s.toFixed(4)})`, transformOrigin: '50% 50%', overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', filter: `brightness(${(1 - 0.35 * k).toFixed(3)})`}}>
					<Img src={media('pages/email_fig117.jpg')} style={{position: 'absolute', left: -36, top: -100, width: 1236 * 1.62, height: 454 * 1.62}} />
					<div style={{position: 'absolute', left: 334, top: 54, width: 538 * lead(f, wf(0, 'years'), 20), height: 38, background: 'rgba(250,204,21,0.42)', mixBlendMode: 'multiply'}} />
				</div>
			</AbsoluteFill>
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} />
			<div style={{position: 'absolute', right: 96, bottom: 118}}><Chip text="EMAIL TO THE COAST GUARD · 2018" size={44} /></div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>EMAIL: U.S. COAST GUARD REPORT · FIG. 117</div>
		</AbsoluteFill>
	);
};
const ShotMan0: React.FC = () => <Clip src={LOCH.l2} from={CUT.man0} to={CUT.wrong} at={3} crop={WITNESS} z0={1.0} z1={1.14} credit={HEARING} />;
const ShotWrong: React.FC = () => <Photo src={media('photos/delam_hull1.jpg')} iw={1950} ih={627} from={CUT.wrong} to={CUT.man} frame={[[1010, 20, 938], [1014, 28, 918]]} tag="THE FIRST HULL" credit="TRIMMED END OF THE FIRST HULL · NTSB MIR-25-36, FIG. 18" />;

const ShotMan: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="clips/h_lochridge_13565-13605.mp4" from={CUT.man} to={CUT.window} at={28} crop={[700, 60, 1100, 619]} z1={1.14} credit="U.S. COAST GUARD HEARING · 17 SEP 2024" />
			<Pop f={f} at={wf(1, 'lochridge')} style={{left: 96, bottom: 200}}>
				<Chip text="DAVID LOCHRIDGE" size={46} />
			</Pop>
			<Pop f={f} at={wf(2, 'oceangate')} style={{left: 96, bottom: 132}}>
				<Chip text="FORMER DIRECTOR OF MARINE OPERATIONS, OCEANGATE" size={36} tone={colors.ink} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotWindow: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.window) / (CUT.list - CUT.window));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.window, CUT.list, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [11, 1.2, 8], look: [0.6, 0, 0], fov: 34}, {pos: [10.2, 0.3, 2.8], look: [2.2, 0, 0], fov: 30}, k)} fall={f * 0.02} deep={0.6} lamps={0.25 + 0.4 * lead(f, wf(2, 'crews'), 12) + 0.35 * lead(f, wf(2, 'passengers'), 12)} pitch={-3} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 0:20 what he wrote, and what it cost him ────────────────────────────────────────────────────────────────────
/** His own row for the hull (Figure 116): what he could not see, and what he did. */
const ShotList: React.FC = () => {
	const w = wf(3, 'wrote');
	return <Doc src="pages/roi_p147.jpg" from={CUT.list} to={CUT.fired} pushTo={w + 10} focus={{x: 330, y: 1440, w: 1270, h: 250}} hl={[{x: 682, y: 1452, w: 338, h: 26, start: CUT.list + 26, draw: 18}, {x: 682, y: 1552, w: 338, h: 24, start: w - 8, draw: 18}, {x: 682, y: 1576, w: 338, h: 24, start: w + 8, draw: 18}, {x: 682, y: 1600, w: 180, h: 24, start: wf(3, 'saw') - 10, draw: 12}, {x: 1484, y: 1452, w: 60, h: 28, start: wf(3, 'saw'), draw: 8}]} label="FIG. 116" source={`${ROI}P. 139 · HIS REPORT, 18 JAN 2018`} />;
};
const ShotFired: React.FC = () => <Doc src="pages/roi_p149.jpg" from={CUT.fired} to={CUT.sign} pushTo={wf(3, 'fired')} focus={{x: 330, y: 1210, w: 1340, h: 200}} hl={[{x: 453, y: 1238, w: 1103, h: 46, start: wf(3, 'fired') - 14, draw: 26}]} label="4.20.6" source={`${ROI}P. 141`} inF={8} />;
const ShotSign: React.FC = () => <Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.sign} to={CUT.told} focus={[0.3, 0.5]} z1={1.18} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />;
/** The line he was sent, as read into the record: no face beside it. */
const ShotTold: React.FC = () => <Doc src="pages/tr_notified.jpg" page={{w: 1630, h: 460}} from={CUT.told} to={CUT.clip} pushTo={wf(4, 'complaint')} focus={{x: 60, y: 60, w: 1520, h: 330}} hl={[{x: 1320, y: 164, w: 190, h: 52, start: wf(4, 'complaint') - 10, draw: 12}, {x: 150, y: 240, w: 1200, h: 52, start: wf(4, 'complaint'), draw: wf(4, 'on') - wf(4, 'complaint') + 6}]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112" />;

const ShotL0: React.FC = () => {
	const a = L0.startFrame;
	return (
		<AbsoluteFill>
			{/* the crop leaves out the board inset, which shows an official's name plate */}
			<Clip src="clips/h_lochridge_13565-13605.mp4" from={CUT.clip} to={CUT.power} at={L0.in - (a - CUT.clip) / 60} crop={[640, 60, 1240, 697]} z1={1.1} credit="U.S. COAST GUARD HEARING · 17 SEP 2024" />
			<Caption who="DAVID LOCHRIDGE · READING THE AGENCY'S MESSAGE" until={CUT.power} lines={[{at: a + 6, text: 'The US Coast Guard has also been notified of your complaint.'}]} />
		</AbsoluteFill>
	);
};

// ── 0:34 the power, and the email that did not arrive ───────────────────────────────────────────────────────────
const ShotPower: React.FC = () => <Clip src="footage/cg_cutter.mp4" from={CUT.power} to={CUT.mail} at={0} z1={1.1} credit="U.S. COAST GUARD / DVIDS" />;
const ShotMail: React.FC = () => {
	const f = useCurrentFrame();
	const to = wf(6, 'email');
	const k = tween(f, CUT.mail, wf(6, 'complaint'), 0, 1, ease.camera);
	const s = 1.38 + 0.12 * k;
	const cx = 618;
	const cy = 232 + 6 * k;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.mail, CUT.slot, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1236 * s, height: 454 * s, transform: 'rotateX(5deg) rotateZ(-1.2deg)', transformOrigin: `${cx * s}px ${cy * s}px`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', background: '#fff'}}>
				<div style={{position: 'absolute', width: 1236, height: 454, transform: `scale(${s})`, transformOrigin: '0 0'}}>
					<Img src={media('pages/email_fig117.jpg')} style={{width: 1236, height: 454}} />
					<div style={{position: 'absolute', left: 230, top: 95, width: 330 * lead(f, to, 20), height: 24, background: 'rgba(250,204,21,0.42)', mixBlendMode: 'multiply'}} />
					<div style={{position: 'absolute', left: 38, top: 300, width: 830 * lead(f, wf(6, 'complaint'), 26), height: 32, background: 'rgba(250,204,21,0.42)', mixBlendMode: 'multiply'}} />
				</div>
			</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${ROI}FIG. 117`}</div>
		</AbsoluteFill>
	);
};
/** The slot where it should be. */
const ShotSlot: React.FC = () => {
	const f = useCurrentFrame();
	const cam = mixCam({pos: [2.2, 2.2, 11], look: [0, 1.2, 0], fov: 34}, {pos: [0.4, 1.8, 7.8], look: [0, 1.5, 0], fov: 34}, smooth((f - CUT.slot) / (CUT.fall - CUT.slot)));
	const [gx, gy] = project(cam, [slotX(GAP), 0.55, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.slot, CUT.fall, 12, 14)}}>
			<MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} focus={lead(f, wf(6, 'reached'), 36)} />
			<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, wf(6, 'reached'), 12)}}><Chip text="NOT RECEIVED" tone={colors.red} size={52} /></div>
			<Illustration />
		</AbsoluteFill>
	);
};

const ShotFall: React.FC = () => {
	const f = useCurrentFrame();
	const out = wf(7, 'imploded');
	const k = clamp01((f - CUT.fall) / 110);
	const gone = lead(f, out + 6, 10);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.fall, CUT.search, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [7, 5, 15], look: [0, 0.6, 0], fov: 34}, {pos: [6, 7.5, 20], look: [0, 0.8, 0], fov: 34}, smooth(k))} fall={f * 0.05} deep={0.9 + 0.1 * gone} lamps={1 - gone} pitch={-12} o={1 - gone} />
			<Illustration />
			<Pop f={f} at={wf(7, 'second')} style={{left: 96, bottom: 236}}>
				<Chip text="A SECOND HULL" size={48} />
			</Pop>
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
			<Photo src={media('photos/search_sea.jpg')} iw={1600} ih={1200} from={CUT.search} to={CUT.water} focus={[0.62, 0.62]} z1={1.22} credit="SEARCH FOR TITAN · 21 JUN 2023 · USCG / DVIDS" />
			<Pop f={f} at={wf(8, 'five')} style={{left: 96, bottom: 150}} until={CUT.water - 8}>
				<Chip text="5 PEOPLE ON BOARD TITAN" tone={colors.red} size={44} />
			</Pop>
		</AbsoluteFill>
	);
};
/** The question: the submersible sinks out of the frame, and his complaint's email comes down after it, alone in the water. */
const ShotWater: React.FC = () => {
	const f = useCurrentFrame();
	const k = clamp01((f - CUT.water) / (hold(9).from - CUT.water));
	const up = 11 * k * k;
	const fallIn = smooth((f - wf(9, 'happened')) / 110);
	const d = Math.max(0, f - wf(9, 'happened'));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.water, CUT.end, 14, 24)}}>
			<FallingSub width={W} height={H} cam={{pos: [5, 3 + up, 19], look: [0, 0.6 + up, 0], fov: 34}} fall={f * 0.03 - up} deep={0.35 + 0.6 * k} lamps={1 - 0.7 * k} pitch={-12} />
			<AbsoluteFill style={{perspective: 1000}}>
				<div style={{position: 'absolute', left: 430, top: -260 + 620 * fallIn + 0.35 * d, width: 1130, height: 130, transform: `rotateX(${(14 + 5 * Math.sin(f / 60)).toFixed(2)}deg) rotateY(${(9 * Math.sin(f / 70)).toFixed(2)}deg) rotateZ(${(-4 + 5 * Math.sin(f / 85)).toFixed(2)}deg)`, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', filter: `brightness(${(1 - 0.0012 * d).toFixed(3)})`}}>
					<Img src={media('pages/email_fig117.jpg')} style={{position: 'absolute', left: -46, top: -129, width: 1236 * 2.08, height: 454 * 2.08}} />
				</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', right: 96, bottom: 64, opacity: fallIn, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>EMAIL: U.S. COAST GUARD REPORT · FIG. 117</div>
			<Illustration />
		</AbsoluteFill>
	);
};
export const act1: SceneDef[] = [
	{id: 'open', from: 0, to: CUT.man0 + 14, C: ShotOpen, cues: [...mark(wf(0, 'years'))]},
	{id: 'man0', from: CUT.man0, to: CUT.wrong + 12, C: ShotMan0},
	{id: 'wrong', from: CUT.wrong, to: CUT.man + 12, C: ShotWrong},
	{id: 'man', from: CUT.man, to: CUT.window + 12, C: ShotMan},
	{id: 'window', from: CUT.window, to: CUT.list + 14, C: ShotWindow},
	{id: 'list', from: CUT.list, to: CUT.fired + 12, C: ShotList, cues: [...slide(CUT.list), ...mark(wf(3, 'wrote'))]},
	{id: 'fired', from: CUT.fired, to: CUT.sign + 12, C: ShotFired, cues: [...hit(wf(3, 'fired'), 'stamp', -12)]},
	{id: 'sign', from: CUT.sign, to: CUT.told + 12, C: ShotSign},
	{id: 'told', from: CUT.told, to: CUT.clip + 12, C: ShotTold, cues: [...slide(CUT.told)]},
	{id: 'L0', from: CUT.clip, to: CUT.power + 12, C: ShotL0},
	{id: 'power', from: CUT.power, to: CUT.mail + 12, C: ShotPower},
	{id: 'mail', from: CUT.mail, to: CUT.slot + 14, C: ShotMail, cues: [...slide(CUT.mail), ...mark(wf(6, 'email'))]},
	{id: 'slot', from: CUT.slot, to: CUT.fall + 16, C: ShotSlot, cues: [...hit(wf(6, 'reached'), 'pressure_drop', -14)]},
	{id: 'fall', from: CUT.fall, to: CUT.search + 14, C: ShotFall},
	{id: 'search', from: CUT.search, to: CUT.water + 12, C: ShotSearch},
	{id: 'water', from: CUT.water, to: CUT.end + 24, C: ShotWater},
];
