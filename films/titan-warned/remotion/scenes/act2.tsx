import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import timing from '../../vo/timing.json';
import {Chip, clamp, comma, Honesty, media, Num, Pop, T, vis} from '../kit';
import {GAP, MailRack, SLOTS, slotX} from '../mailrack';
import {Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, hash, project, smooth, Vec3} from '../three';
import {hold, sf, wef, wf} from '../timing';
import {SceneDef} from './types';

// ACT II, THE PATH, 1:31-4:59 (scenes/picture_plan.md P18-P45). Two agencies, one message between them, and the slot where it
// should be. Signature 1: the mail rack, one empty slot, silence on "This one was not". The act ends on the real
// distance between what the rules allowed and where the Titanic lies. Claims: T07-T12, T26, T37, T40, T45, T47, T48, T50,
// T60-T63, T76, T79, T85, T92, T100.

const W = 1920;
const H = 1080;
const L0 = timing.clips.find((c) => c.clip === 'L0')!;
const ROI = 'U.S. COAST GUARD REPORT · ';

const CUT = {
	split: sf(18) - 14,
	osha: sf(19) - 14,
	crew: sf(20) - 12,
	hq: sf(22) - 14,
	wire: sf(23) - 14,
	filed: sf(25) - 16,
	hull: sf(26) - 14,
	days: sf(28) - 14,
	three: sf(29) - 14,
	sheet: sf(32) - 16,
	rack: sf(33) - 16,
	after: sf(35) - 16,
	page: wf(35, 'guard') - 12,
	log: sf(38) - 16,
	letter: sf(44) - 14,
	read: sf(46) - 14,
	find: sf(47) - 14,
	paying: sf(48) - 12,
	hulls: sf(49) - 14,
	shallow: wf(49, 'that', 1) - 14,
	plan: sf(50) - 12,
	law: sf(51) - 14,
	never: sf(52) - 14,
	old: sf(54) - 14,
	miami: wf(55, 'miami') - 50,
	frisco: wf(55, 'san') - 14,
	badge: sf(56) - 14,
	conceal: sf(60) - 14,
	inquiry: sf(61) - 14,
	cofounder: sf(62) - 14,
	rules: sf(63) - 14,
	depth: sf(64) - 14,
	end: sf(66) - 14,
};

/** height of the rack's top row (mailrack.tsx) */
const TOPY = 1.55;

const mix = (a: Cam, b: Cam, t: number): Cam => ({
	pos: a.pos.map((v, i) => v + (b.pos[i] - v) * t) as Vec3,
	look: a.look.map((v, i) => v + (b.look[i] - v) * t) as Vec3,
	fov: a.fov + (b.fov - a.fov) * t,
});

// ── 1:31 two agencies, one line between them ────────────────────────────────────────────────────────────────────
/** Two real places side by side; each lights on its own word. The gap between them opens on `part`. */
const TwoPlaces: React.FC<{from: number; to: number; litL: number; litR: number; part?: number; children?: React.ReactNode}> = ({from, to, litL, litR, part, children}) => {
	const f = useCurrentFrame();
	const k = (f - from) / (to - from);
	const gap = part === undefined ? 90 : 10 + 80 * lead(f, part, 16);
	const side = (src: string, iw: number, ih: number, fx: number, right: boolean, at: number): React.ReactNode => {
		const w = W / 2 - gap / 2;
		const s = Math.max(w / iw, H / ih) * (1.04 + 0.1 * k);
		return (
			<div style={{position: 'absolute', left: right ? W / 2 + gap / 2 : 0, top: 0, width: w, height: H, overflow: 'hidden', filter: `brightness(${(0.38 + 0.62 * lead(f, at, 16)).toFixed(3)})`}}>
				<Img src={media(src)} style={{position: 'absolute', width: iw * s, height: ih * s, left: w / 2 - iw * s * (fx + (right ? -0.03 : 0.03) * k), top: (H - ih * s) / 2}} />
			</div>
		);
	};
	return (
		<AbsoluteFill style={{background: colors.void, opacity: vis(f, from, to, 12, 12)}}>
			{side('photos/dol_sign.jpg', 3000, 2000, 0.3, false, litL)}
			{side('photos/cg_hq.jpg', 3000, 2002, 0.52, true, litR)}
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>U.S. DEPARTMENT OF LABOR · CC BY 2.0</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>COAST GUARD HEADQUARTERS · USCG</div>
			{children}
		</AbsoluteFill>
	);
};
const ShotSplit: React.FC = () => <TwoPlaces from={CUT.split} to={CUT.osha} litL={wf(18, 'hears')} litR={wf(18, 'stop')} part={wf(18, 'not')} />;
const ShotOsha: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.osha} to={CUT.crew} focus={[0.28, 0.42]} z0={1.25} z1={1.45} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />
			<Pop f={f} at={wf(19, 'osha')} style={{right: 110, bottom: 150}}>
				<Chip text="OSHA" size={84} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotCrew: React.FC = () => <Clip src="footage/ferry.mp4" from={CUT.crew} to={CUT.hq} at={1} z1={1.12} credit="PUGET SOUND · RY JONES · CC BY" />;
const ShotHq: React.FC = () => <Photo src={media('photos/cg_hq.jpg')} iw={3000} ih={2002} from={CUT.hq} to={CUT.wire} focus={[0.5, 0.55]} z0={1.0} z1={1.3} credit="COAST GUARD HEADQUARTERS · USCG" />;
const ShotWire: React.FC = () => {
	const f = useCurrentFrame();
	const draw = tween(f, wf(23, 'writes') - 4, wf(23, 'coast') + 4, 0, 1, ease.draw);
	const go = tween(f, wf(24, 'heard'), wf(24, 'act') + 4, 0, 1, ease.camera);
	const x0 = 420;
	const x1 = 1500;
	const y = (x: number): number => 560 - 150 * Math.sin(((x - x0) / (x1 - x0)) * Math.PI);
	const pts = Array.from({length: 61}, (_, i) => x0 + ((x1 - x0) * draw * i) / 60).map((x) => `${x.toFixed(1)},${y(x).toFixed(1)}`).join(' ');
	const dx = x0 + (x1 - x0) * go;
	const on = lead(f, wf(24, 'one'), 12);
	return (
		<TwoPlaces from={CUT.wire} to={CUT.filed} litL={wf(23, 'osha')} litR={wf(23, 'coast')}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<polyline points={pts} fill="none" stroke="rgba(10,13,18,0.75)" strokeWidth={18} strokeLinecap="round" />
				<polyline points={pts} fill="none" stroke={colors.amber} strokeWidth={8} strokeLinecap="round" />
				<circle cx={x0} cy={y(x0)} r={18} fill={colors.amber} opacity={lead(f, wf(23, 'osha'), 10)} />
				<circle cx={x1} cy={y(x1)} r={18 + 26 * flash(f, wf(24, 'act'), 0)} fill={colors.amber} opacity={draw > 0.97 ? 1 : 0} />
				<g opacity={on} transform={`translate(${dx.toFixed(1)} ${y(dx).toFixed(1)}) rotate(${(-14 + 28 * go).toFixed(1)}) scale(${(0.9 + 0.1 * on).toFixed(3)})`}>
					<rect x={-62} y={-42} width={124} height={84} rx={4} fill="#efe6d2" stroke="#0a0d12" strokeWidth={3} />
					<path d="M -62 -42 L 0 10 L 62 -42" fill="none" stroke="#8d7f61" strokeWidth={4} />
				</g>
			</svg>
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} />
		</TwoPlaces>
	);
};

// ── 2:01 the complaint and the email ────────────────────────────────────────────────────────────────────────────
const ShotFiled: React.FC = () => <Doc src="pages/roi_p149.jpg" from={CUT.filed} to={CUT.hull} pushTo={wf(25, 'sixth')} focus={{x: 330, y: 1470, w: 1300, h: 260}} hl={[{x: 335, y: 1556, w: 1292, h: 46, start: wf(25, 'filed') - 8, draw: 40}, {x: 335, y: 1601, w: 325, h: 46, start: wf(25, 'february') - 14, draw: 18}]} label="4.20.7" source={`${ROI}P. 141`} />;
const ShotHull: React.FC = () => {
	const f = useCurrentFrame();
	const scrap = wf(27, 'scrap');
	return (
		<AbsoluteFill>
			<Photo src={media('photos/delam_hull1.jpg')} iw={1950} ih={627} from={CUT.hull} to={CUT.days} focus={[0.3, 0.52]} z0={1.0} z1={1.16} credit="FIRST HULL, SECTION · NTSB MIR-25-36, FIG. 18" creditStyle={{right: undefined, left: 96}} />
			<Pop f={f} at={wf(26, 'swiss')} style={{left: 96, top: 90}}>
				<Chip text="LOCHRIDGE: “LIKE SWISS CHEESE”" size={44} />
			</Pop>
			<Pop f={f} at={scrap} style={{right: 96, top: 90}}>
				<Chip text="THE CEO: “SCRAP”" size={44} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
/** Twenty days: a February calendar strip, the marker walks from the 6th to the 26th. */
const ShotDays: React.FC = () => {
	const f = useCurrentFrame();
	const went = wf(28, 'went');
	const d = interpolate(f, [CUT.days + 4, wf(28, 'after'), went], [6, 13, 26], {...clamp, easing: ease.camera});
	const cell = 190;
	const x = W / 2 - (d - 0.5) * cell;
	const env = lead(f, went, 16);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.days, CUT.three, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)'}}>
			<AbsoluteFill style={{perspective: 1000}}>
				<div style={{position: 'absolute', left: x, top: 330, height: 300, transform: 'rotateX(12deg)', display: 'flex', background: '#efece4', boxShadow: '0 40px 80px rgba(0,0,0,0.6)'}}>
					{Array.from({length: 28}, (_, i) => {
						const n = i + 1;
						const past = n >= 6 && n <= Math.round(d);
						const key = n === 6 || (n === 26 && env > 0.5);
						return (
							<div key={n} style={{width: cell, height: 300, borderRight: '2px solid #bdb7a8', background: key ? colors.amber : past ? '#e3d4b2' : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
								<div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 104, color: '#1a1f26'}}>{n}</div>
								<div style={T(28, {color: '#4a4538'})}>FEB</div>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center'}}>
				<Num f={f} keys={[{frame: CUT.days + 4, value: 0}, {frame: wf(28, 'after'), value: 7}, {frame: went, value: 20}]} fmt={(v) => `${v} DAYS`} step size={110} tone={colors.amber} />
			</div>
			<div style={{position: 'absolute', left: 96, top: 64, ...T(36, {color: colors.ink})}}>2018</div>
		</AbsoluteFill>
	);
};

const MAIL = {w: 1236, h: 454};
type Bar = {x: number; y: number; w: number; at: number; dur?: number};
/** The email itself, its three sentences lit one after another; the last one named stays lit. */
const ShotThree: React.FC = () => {
	const f = useCurrentFrame();
	const three = wf(29, 'three');
	const enc = wf(31, 'enclosed');
	const inv = wf(31, 'investigation');
	const cur = wf(31, 'currently');
	const count = (n: number): number => three + 6 + n * 14;
	const bars: Bar[][] = [
		[{x: 38, y: 300, w: 1152, at: count(0)}, {x: 38, y: 340, w: 1150, at: count(0) + 4}, {x: 38, y: 380, w: 398, at: count(0) + 8}],
		[{x: 440, y: 380, w: 700, at: count(1)}, {x: 38, y: 420, w: 255, at: count(1) + 6}],
		[{x: 297, y: 420, w: 865, at: count(2)}],
	];
	const none = lead(f, wf(30, 'none'), 30);
	const a = tween(f, CUT.three, three, 0, 1, ease.camera);
	const b = tween(f, wf(31, 'investigation') - 30, cur + 10, 0, 1, ease.camera);
	const drift = (f - CUT.three) / (CUT.sheet - CUT.three);
	const s = 1.42 + 0.1 * a + 0.1 * drift + 0.55 * b;
	const cx = 618 - 30 * a + 90 * b;
	const cy = 215 + 105 * a + 65 * b;
	const mark = (x: Bar, k: number, i: number | string): React.ReactNode => <div key={i} style={{position: 'absolute', left: x.x, top: x.y, width: x.w * lead(f, x.at, x.dur ?? 16), height: 32, background: `rgba(250,204,21,${(0.42 * k).toFixed(3)})`, mixBlendMode: 'multiply'}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.three, CUT.sheet, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: MAIL.w * s, height: MAIL.h * s, transform: `rotateX(${(6 - 3 * a).toFixed(2)}deg) rotateZ(-1deg)`, transformOrigin: `${cx * s}px ${cy * s}px`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', background: '#fff'}}>
				<div style={{position: 'absolute', width: MAIL.w, height: MAIL.h, transform: `scale(${s})`, transformOrigin: '0 0'}}>
					<Img src={media('pages/email_fig117.jpg')} style={{width: MAIL.w, height: MAIL.h}} />
					{bars.flatMap((g, gi) => g.map((x, i) => mark(x, 1 - none, `${gi}${i}`)))}
					{mark({x: 38, y: 300, w: 640, at: enc, dur: 24}, 1, 'enc')}
					{mark({x: 688, y: 300, w: 270, at: wf(31, 'retaliation')}, 1, 'ret')}
					{mark({x: 440, y: 380, w: 440, at: inv + 6, dur: 24}, 1, 'inv')}
					{mark({x: 890, y: 380, w: 250, at: cur + 12, dur: 24}, 1, 'cur')}
					{mark({x: 38, y: 420, w: 255, at: wf(31, 'conducted'), dur: 14}, 1, 'con')}
				</div>
			</div>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>U.S. COAST GUARD REPORT · FIG. 117</div>
		</AbsoluteFill>
	);
};
/** The worksheet's one line, over the thing it was about: a submersible in shallow, sunlit water. */
const ShotSheet: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.sheet) / (CUT.rack - CUT.sheet));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.sheet, CUT.rack, 14, 14)}}>
			<FallingSub width={W} height={H} cam={mix({pos: [-9, 1.6, 15], look: [0.4, 0.5, 0], fov: 34}, {pos: [6.5, 1.2, 12], look: [0.6, 0.2, 0], fov: 34}, k)} fall={f * 0.012} deep={0.08} lamps={0.4} pitch={-2 + Math.sin(f / 90)} roll={1.2 * Math.sin(f / 75)} />
			<Illustration />
			<Pop f={f} at={wf(32, 'discharged')} style={{left: 96, bottom: 190}}>
				<Chip text="“DISCHARGED IN RETALIATION”" size={48} />
			</Pop>
			<Pop f={f} at={wf(32, 'safety')} style={{left: 96, bottom: 116}}>
				<Chip text="HIS ALLEGATION · READ OUT AT THE HEARING, 2024" size={32} tone={colors.ink} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 2:40 the mail rack (signature 1) ────────────────────────────────────────────────────────────────────────────
const RowTag: React.FC<{cam: Cam; row: 'top' | 'bottom'; text: string; o: number; tone?: string}> = ({cam, row, text, o, tone = colors.ink}) => {
	const [, y] = project(cam, [0, row === 'top' ? 2.55 : -2.3, 0.85]);
	return <div style={{position: 'absolute', left: 0, right: 0, top: y - (row === 'top' ? 86 : -14), textAlign: 'center', opacity: o}}><span style={T(38, {fontWeight: 700, color: tone, background: 'rgba(10,13,18,0.86)', padding: '6px 18px'})}>{text}</span></div>;
};
const NONE = Array.from({length: SLOTS}, () => 0);
const ShotRack: React.FC = () => {
	const f = useCurrentFrame();
	const over = wf(34, 'taken');
	const k = smooth((f - CUT.rack) / (over - CUT.rack));
	const cam = mix({pos: [-3.5, 3.2, 13], look: [-0.4, 1.5, 0], fov: 34}, {pos: [2.2, -0.2, 17.5], look: [0, 0, 0], fov: 36}, k);
	const end = clamp01((f - over) / (CUT.after - over));
	const c2 = mix(cam, {pos: [2.8, -0.6, 17], look: [0, -0.2, 0], fov: 36}, end);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.rack, CUT.after, 14, 12)}}>
			<MailRack width={W} height={H} cam={c2} arrive={NONE} forward={NONE} />
			<RowTag cam={c2} row="top" text="THE PERSON WHO USED TO HAVE THE JOB" o={lead(f, wf(33, 'used'), 14)} tone={colors.amber} />
			<RowTag cam={c2} row="bottom" text="THE PERSON WHO HAD THE JOB" o={lead(f, wf(34, 'someone'), 14)} />
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotAfter: React.FC = () => <Clip src="footage/atl_surface.mp4" from={CUT.after} to={CUT.page} at={1} z1={1.08} credit="NORTH ATLANTIC · SAGA47SWAN SAILING · CC BY" />;
const ShotPage: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.page} to={CUT.log} pushTo={wf(36, 'email')} focus={{x: 330, y: 700, w: 1260, h: 340}} hl={[
		{x: 335, y: 828, w: 885, h: 46, start: wf(36, 'not') - 12, draw: wf(36, 'person') - wf(36, 'not') + 12},
		{x: 1414, y: 828, w: 131, h: 46, start: wf(37, 'never') - 10, draw: 12},
		{x: 335, y: 873, w: 460, h: 46, start: wf(37, 'never') + 4, draw: wf(37, 'job') - wf(37, 'never')},
	]} label="4.20.10" source={`${ROI}P. 142`} />
);
const ShotLog: React.FC = () => {
	const f = useCurrentFrame();
	const slots = [0, 1, 2, 4, 5, 6];
	// before that day (left of the gap), after it (right of the gap): each group on its own word, all home by "arrived"
	const t0 = [wf(39, 'written'), wf(39, 'person'), wf(39, 'cases'), wf(39, 'after') - 24, wf(39, 'after') - 8, wf(40, 'arrived') - 40];
	const arrive = Array.from({length: SLOTS}, (_, i) => {
		const n = slots.indexOf(i);
		return n < 0 ? 0 : clamp01((f - (t0[n] - 30)) / 44);
	});
	const go = wf(41, 'forwarded');
	const forward = Array.from({length: SLOTS}, (_, i) => {
		const n = slots.indexOf(i);
		return n < 0 ? 0 : clamp01((f - (go - 34 + n * 5)) / 46);
	});
	const one = wf(42, 'one');
	const not = wf(42, 'not');
	const focus = clamp01((f - (sf(42) - 10)) / (not - sf(42) + 14));
	const wide: Cam = {pos: [-2.4, 1.1, 17.6], look: [0, 0.05, 0], fov: 36};
	const near: Cam = {pos: [0.9, 1.9, 8.6], look: [0, TOPY, 0], fov: 34};
	const a = smooth((f - CUT.log) / (sf(42) - CUT.log));
	const b = tween(f, one - 10, hold(42).from + 20, 0, 1, ease.camera);
	const c = tween(f, sf(43) - 20, CUT.letter + 20, 0, 1, ease.camera);
	const cam = mix(mix(wide, {pos: [2.2, 0.7, 16.4], look: [0, 0.05, 0], fov: 36}, a), mix(near, {pos: [-0.5, 1.7, 9.6], look: [0, TOPY - 0.15, 0], fov: 34}, c), b);
	const [gx, gy] = project(cam, [slotX(GAP), TOPY - 1.0, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.log, CUT.letter, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={arrive} forward={forward} focus={focus} />
			<RowTag cam={cam} row="top" text="USED TO HAVE THE JOB" o={lead(f, wf(39, 'written'), 14) * (1 - focus)} tone={colors.amber} />
			<RowTag cam={cam} row="bottom" text="HAD THE JOB" o={lead(f, go - 20, 14) * (1 - focus)} />
			<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, not, 10)}}>
				<Chip text="26 FEB 2018" tone={colors.red} size={52} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 3:18 what he was told ───────────────────────────────────────────────────────────────────────────────────────
const TR = {w: 1630, h: 460};
const ShotLetter: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pages/tr_notified.jpg" page={TR} from={CUT.letter} to={CUT.read} pushTo={wf(45, 'investigating')} focus={{x: 60, y: 40, w: 1520, h: 400}} hl={[
			{x: 1030, y: 12, w: 545, h: 52, start: wf(44, 'wrote') - 20, draw: 34},
			{x: 150, y: 164, w: 1125, h: 52, start: wf(45, 'investigating') - 20, draw: 44},
			{x: 1320, y: 164, w: 190, h: 52, start: wf(45, 'coast') - 26, draw: 18},
			{x: 150, y: 240, w: 1200, h: 52, start: wf(45, 'coast') - 8, draw: wf(45, 'notified') - wf(45, 'coast') + 10},
		]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112">
			<Pop f={f} at={wf(44, 'nine')} style={{right: 110, top: 80}}>
				<Chip text="07 MAR 2018" size={44} />
			</Pop>
		</Doc>
	);
};
const ShotRead: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="clips/h_lochridge_13565-13605.mp4" from={CUT.read} to={CUT.find} at={Math.max(0, L0.in - 6)} crop={[640, 60, 1240, 697]} z0={1.12} z1={1.0} credit="U.S. COAST GUARD HEARING · 17 SEP 2024" />
			<Pop f={f} at={wf(46, 'six')} style={{left: 96, bottom: 130}}>
				<Chip text="6 YEARS LATER" size={46} />
			</Pop>
		</AbsoluteFill>
	);
};

// ── 3:31 what there was to find ─────────────────────────────────────────────────────────────────────────────────
const ShotFind: React.FC = () => <Clip src="footage/cg_icebreaker.mp4" from={CUT.find} to={CUT.paying} at={1} z1={1.1} credit="U.S. COAST GUARD / DVIDS" />;
const ShotPaying: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.paying) / (CUT.hulls - CUT.paying));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.paying, CUT.hulls, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mix({pos: [12, 0.6, 3.4], look: [1, 0, 0], fov: 32}, {pos: [9, 0.2, 1.6], look: [2.4, 0, 0], fov: 30}, k)} fall={f * 0.012} deep={0.12} lamps={0.15} pitch={0} />
			<Illustration />
		</AbsoluteFill>
	);
};
/** The board's own chart of the two Titan hulls (Figure 272): each boxed on its word. */
const ShotHulls: React.FC = () => {
	const f = useCurrentFrame();
	const a = tween(f, CUT.hulls, wf(49, 'implode'), 0, 1, ease.camera);
	const b = tween(f, wf(49, 'the', 1) - 10, wf(49, 'first'), 0, 1, ease.camera);
	const s = 1.35 + 0.35 * a + 0.12 * b + 0.00015 * (f - CUT.hulls);
	const cx = 1000 + 330 * a - 330 * b;
	const cy = 460;
	const ring = (x: number, w: number, at: number, tone: string, off = 0): React.ReactNode => <div style={{position: 'absolute', left: x, top: 246, width: w, height: 442, border: `7px solid ${tone}`, opacity: lead(f, at, 14) * (1 - off), transform: `scale(${(1.12 - 0.12 * lead(f, at, 14)).toFixed(3)})`}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.hulls, CUT.shallow, 12, 12), background: colors.void, overflow: 'hidden', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1870, height: 2420, transform: `scale(${s})`, transformOrigin: '0 0'}}>
				<Img src={media('pages/roi_p300.jpg')} style={{width: 1870, height: 2420}} />
				{ring(1205, 350, wf(49, 'implode'), colors.red, lead(f, wf(49, 'inspected'), 14))}
				{ring(908, 345, wf(49, 'inspected'), '#0b7fb3')}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 124, background: colors.void}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink})}}>{`${ROI}P. 292 · FIG. 272`}</div>
		</AbsoluteFill>
	);
};
const ShotShallow: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/everett_marina.mp4" from={CUT.shallow} to={CUT.plan} at={1} z1={1.1} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />
			<Pop f={f} at={wf(49, 'shallow')} style={{left: 96, bottom: 130}}>
				<Chip text="12 FEB 2018 · 3 m / 10 ft" size={46} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotPlan: React.FC = () => <Clip src="footage/everett_shore.mp4" from={CUT.plan} to={CUT.law} at={2} z0={1.08} z1={1.0} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />;

// ── 3:48 the rule ───────────────────────────────────────────────────────────────────────────────────────────────
const ShotLaw: React.FC = () => (
	<Doc src="pages/mir_p067.jpg" from={CUT.law} to={CUT.never} pushTo={wf(51, 'submersible') + 20} focus={{x: 220, y: 1540, w: 1430, h: 250}} hl={[
		{x: 236, y: 1645, w: 310, h: 46, start: wf(51, 'paying') - 16, draw: 26},
		{x: 550, y: 1645, w: 927, h: 46, start: wf(51, 'must') - 8, draw: wf(51, 'guard') - wf(51, 'must')},
	]} label="NTSB MIR-25-36" source="NTSB REPORT · P. 59" />
);
const ShotNever: React.FC = () => (
	<Doc src="pages/roi_p299.jpg" from={CUT.never} to={CUT.old} pushTo={wf(52, 'applied')} focus={{x: 250, y: 170, w: 1370, h: 330}} hl={[
		{x: 1136, y: 234, w: 511, h: 46, start: wf(52, 'never') - 10, draw: 24},
		{x: 266, y: 279, w: 776, h: 46, start: wf(52, 'applied') - 6, draw: wf(52, 'inspection') - wf(52, 'applied') + 6},
		{x: 805, y: 325, w: 798, h: 46, start: wf(53, 'never') - 10, draw: wf(53, 'state') - wf(53, 'never')},
		{x: 266, y: 370, w: 473, h: 46, start: wf(53, 'state'), draw: wf(53, 'country') - wf(53, 'state') + 8},
	]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 291`} />
);
const ShotOld: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/seattle.mp4" from={CUT.old} to={CUT.miami} at={1} z1={1.1} credit="SEATTLE · RICHARD SCHMIT · CC BY" />
			<Pop f={f} at={wf(55, 'twelve')} style={{left: 96, bottom: 130}}>
				<Chip text="2012" size={84} />
			</Pop>
		</AbsoluteFill>
	);
};
const ShotMiami: React.FC = () => <Doc src="pages/roi_p089.jpg" from={CUT.miami} to={CUT.frisco} pushTo={wf(55, 'miami') + 10} focus={{x: 320, y: 1430, w: 1300, h: 300}} hl={[{x: 335, y: 1511, w: 979, h: 46, start: wf(55, 'miami') - 16, draw: 30}, {x: 1394, y: 1601, w: 219, h: 46, start: wf(55, 'miami') + 8, draw: 12}, {x: 335, y: 1647, w: 424, h: 46, start: wf(55, 'miami') + 20, draw: 16}]} label="4.7.17 · MIAMI" source={`${ROI}P. 81`} inF={8} />;
const ShotFrisco: React.FC = () => (
	<Doc src="pages/roi_p091.jpg" from={CUT.frisco} to={CUT.badge} pushTo={wf(55, 'told')} focus={{x: 320, y: 90, w: 1300, h: 300}} hl={[
		{x: 453, y: 145, w: 530, h: 46, start: wf(55, 'san') - 6, draw: 30},
		{x: 983, y: 145, w: 511, h: 46, start: wf(55, 'counted') - 20, draw: 30},
		{x: 335, y: 191, w: 711, h: 46, start: wf(55, 'passengers') - 6, draw: wf(55, 'hire') - wf(55, 'passengers') + 10},
	]} label="4.7.22 · SAN FRANCISCO" source={`${ROI}P. 83`} />
);

// ── 4:15 the label ──────────────────────────────────────────────────────────────────────────────────────────────
/** One boarding badge. Its title flips; the line that says the holder has paid does not move. */
const ShotBadge: React.FC = () => {
	const f = useCurrentFrame();
	const paying = wf(56, 'paying');
	const flips = [wf(56, 'citizen'), wf(57, 'mission')];
	const turn = flips.reduce((s, at) => s + 180 * smooth((f - (at - 14)) / 26), 0);
	const word = turn < 90 ? 'PASSENGER' : turn < 270 ? 'CITIZEN SCIENTIST' : 'MISSION SPECIALIST';
	const face = Math.round(turn / 180) * 180;
	const sway = 1.6 * Math.sin(f / 70);
	const space = tween(f, wf(57, 'borrowing') - 10, wf(57, 'industry') + 10, 0, 1, ease.camera);
	const push = tween(f, sf(59) - 20, CUT.conceal, 0, 1, ease.camera);
	const paid = lead(f, paying, 14);
	const glow = flash(f, wf(59, 'not'), 0.5) * (f > wf(59, 'payment') - 6 ? 1 : 0);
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
						<span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 84, letterSpacing: 2, color: '#f3f4f6', whiteSpace: 'nowrap'}}>{word}</span>
					</div>
					<div style={{position: 'absolute', left: 50, top: 400, width: 940, height: 180, border: `6px solid ${glow > 0.02 ? '#b45309' : '#8d8674'}`, background: `rgba(245,158,11,${(0.12 + 0.5 * glow).toFixed(3)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.25 + 0.75 * paid}}>
						<span style={T(96, {fontWeight: 700, color: '#1a1f26'})}>PAID</span>
					</div>
				</div>
			</AbsoluteFill>
			<Illustration />
		</AbsoluteFill>
	);
};
const ShotConceal: React.FC = () => <Doc src="pages/roi_p300.jpg" from={CUT.conceal} to={CUT.inquiry} pushTo={wf(60, 'conceal')} focus={{x: 270, y: 1160, w: 1380, h: 280}} hl={[{x: 306, y: 1277, w: 986, h: 46, start: wf(60, 'used') - 6, draw: wf(60, 'operations') - wf(60, 'used') + 14}]} label="THE BOARD'S ANALYSIS" source={`${ROI}P. 292`} />;
const ShotInquiry: React.FC = () => <Photo src={media('photos/board.jpg')} iw={2400} ih={1600} from={CUT.inquiry} to={CUT.cofounder} focus={[0.62, 0.3]} z1={1.16} credit="THE MARINE BOARD · SEP 2024 · USCG / DVIDS" />;
const ShotCofounder: React.FC = () => <Photo src={media('photos/hearing_room.jpg')} iw={2400} ih={1600} from={CUT.cofounder} to={CUT.rules} focus={[0.56, 0.5]} z0={1.3} z1={1.08} credit="COAST GUARD HEARING · SEP 2024 · USCG / DVIDS" />;

const ShotRules: React.FC = () => <Clip src="footage/white_boat.mp4" from={CUT.rules} to={CUT.depth} at={1} z0={1.1} z1={1.0} credit="EVERETT, WASHINGTON · BRIGHT2026 · CC BY" />;

// ── 4:43 how far down ───────────────────────────────────────────────────────────────────────────────────────────
/** One scale for both numbers: the policy's 150 feet is a line near the top; the camera then has to fall to the Titanic. */
const ShotDepth: React.FC = () => {
	const f = useCurrentFrame();
	const PX = 4.2; // px per foot at the policy line
	const fifty = wf(64, 'fifty');
	const down = wf(65, 'thousand') + 10;
	const ft = interpolate(f, [CUT.depth, wf(64, 'policy'), fifty, wf(65, 'the') - 10], [20, 45, 118, 150], {...clamp, easing: ease.camera}) + 11900 * tween(f, wf(65, 'the') - 6, down, 0, 1, ease.camera);
	const y = (d: number): number => H / 2 + (d - ft) * PX;
	const deep = clamp01(ft / 1500);
	const limit = lead(f, fifty, 14);
	const wreck = lead(f, wf(65, 'feet'), 40);
	const every = ft > 700 ? 100 : 50;
	const first = Math.ceil((ft - 140) / every) * every;
	const sky = y(0);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.depth, CUT.end, 14, 14), background: colors.void, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `linear-gradient(180deg, rgb(${Math.round(38 - 30 * deep)},${Math.round(120 - 104 * deep)},${Math.round(132 - 110 * deep)}) 0%, rgb(${Math.round(16 - 8 * deep)},${Math.round(70 - 57 * deep)},${Math.round(82 - 64 * deep)}) 100%)`}} />
			<AbsoluteFill style={{opacity: 0.55 * (1 - clamp01(ft / 900)), mixBlendMode: 'screen'}}>
				<Clip src="footage/blue_water.mp4" from={CUT.depth} to={wf(65, 'titanic')} at={2} z1={1.2} credit="NOAA OCEAN EXPLORATION" />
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
				<Clip src="footage/noaa_bow.mp4" from={wf(65, 'feet') - 50} to={CUT.end + 30} at={1} z1={1.1} credit="TITANIC'S BOW · NOAA" />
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
			<div style={{position: 'absolute', left: 96, bottom: 120, background: 'rgba(10,13,18,0.82)', padding: '10px 24px', opacity: lead(f, wf(65, 'titanic'), 14)}}>
				<Num f={f} keys={[{frame: 0, value: Math.min(12000, Math.max(0, ft))}]} fmt={(v) => `${comma(v)}${v > 11990 ? '+' : ''} ft`} size={104} tone={colors.ink} />
				<div style={T(32, {color: colors.ink})}>{f > wef(65, 'feet') ? 'TITANIC · 3,658+ m' : 'SAME SCALE'}</div>
			</div>
		</AbsoluteFill>
	);
};

export const act2: SceneDef[] = [
	{id: 'split', from: CUT.split, to: CUT.osha + 14, C: ShotSplit},
	{id: 'osha', from: CUT.osha, to: CUT.crew + 12, C: ShotOsha},
	{id: 'crew', from: CUT.crew, to: CUT.hq + 12, C: ShotCrew},
	{id: 'hq', from: CUT.hq, to: CUT.wire + 14, C: ShotHq},
	{id: 'wire', from: CUT.wire, to: CUT.filed + 14, C: ShotWire, cues: [{frame: wf(23, 'writes'), sfx: 'pen_scratch', gainDb: -14}, {frame: wf(24, 'act'), sfx: 'relay_click', gainDb: -12}]},
	{id: 'filed', from: CUT.filed, to: CUT.hull + 12, C: ShotFiled, cues: [{frame: CUT.filed, sfx: 'paper_slide', gainDb: -12}]},
	{id: 'hull', from: CUT.hull, to: CUT.days + 12, C: ShotHull},
	{id: 'days', from: CUT.days, to: CUT.three + 14, C: ShotDays, cues: [{frame: wf(28, 'went'), sfx: 'stamp', gainDb: -14}]},
	{id: 'three', from: CUT.three, to: CUT.sheet + 14, C: ShotThree, cues: [0, 1, 2].map((n) => ({frame: wf(29, 'three') + n * 14, sfx: 'highlighter' as const, gainDb: -16})).concat([{frame: wf(31, 'currently'), sfx: 'highlighter' as const, gainDb: -14}])},
	{id: 'sheet', from: CUT.sheet, to: CUT.rack + 16, C: ShotSheet},
	{id: 'rack', from: CUT.rack, to: CUT.after + 14, C: ShotRack},
	{id: 'after', from: CUT.after, to: CUT.page + 12, C: ShotAfter},
	{id: 'page', from: CUT.page, to: CUT.log + 14, C: ShotPage, cues: [{frame: CUT.page, sfx: 'paper_slide', gainDb: -12}, {frame: wf(36, 'not'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'log', from: CUT.log, to: CUT.letter + 14, C: ShotLog, cues: [{frame: wf(40, 'arrived'), sfx: 'paper_slide', gainDb: -8}, {frame: wf(41, 'forwarded'), sfx: 'paper_slide', gainDb: -8}]},
	{id: 'letter', from: CUT.letter, to: CUT.read + 12, C: ShotLetter, cues: [{frame: CUT.letter, sfx: 'paper_slide', gainDb: -12}, {frame: wf(45, 'notified') - 30, sfx: 'highlighter', gainDb: -14}]},
	{id: 'read', from: CUT.read, to: CUT.find + 12, C: ShotRead},
	{id: 'find', from: CUT.find, to: CUT.paying + 12, C: ShotFind},
	{id: 'paying', from: CUT.paying, to: CUT.hulls + 14, C: ShotPaying},
	{id: 'hulls', from: CUT.hulls, to: CUT.shallow + 14, C: ShotHulls, cues: [{frame: wf(49, 'implode'), sfx: 'relay_click', gainDb: -14}, {frame: wf(49, 'inspected'), sfx: 'relay_click', gainDb: -14}]},
	{id: 'shallow', from: CUT.shallow, to: CUT.plan + 12, C: ShotShallow},
	{id: 'plan', from: CUT.plan, to: CUT.law + 12, C: ShotPlan},
	{id: 'law', from: CUT.law, to: CUT.never + 12, C: ShotLaw, cues: [{frame: CUT.law, sfx: 'paper_slide', gainDb: -12}]},
	{id: 'never', from: CUT.never, to: CUT.old + 12, C: ShotNever, cues: [{frame: wf(52, 'never'), sfx: 'highlighter', gainDb: -14}, {frame: wf(53, 'never'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'old', from: CUT.old, to: CUT.miami + 12, C: ShotOld},
	{id: 'miami', from: CUT.miami, to: CUT.frisco + 12, C: ShotMiami},
	{id: 'frisco', from: CUT.frisco, to: CUT.badge + 12, C: ShotFrisco, cues: [{frame: wf(55, 'counted'), sfx: 'highlighter', gainDb: -14}]},
	{id: 'badge', from: CUT.badge, to: CUT.conceal + 14, C: ShotBadge, cues: [{frame: wf(56, 'citizen'), sfx: 'relay_click', gainDb: -10}, {frame: wf(57, 'mission'), sfx: 'relay_click', gainDb: -10}]},
	{id: 'conceal', from: CUT.conceal, to: CUT.inquiry + 12, C: ShotConceal, cues: [{frame: CUT.conceal, sfx: 'paper_slide', gainDb: -12}]},
	{id: 'inquiry', from: CUT.inquiry, to: CUT.cofounder + 12, C: ShotInquiry},
	{id: 'cofounder', from: CUT.cofounder, to: CUT.rules + 14, C: ShotCofounder},
	{id: 'rules', from: CUT.rules, to: CUT.depth + 14, C: ShotRules},
	{id: 'depth', from: CUT.depth, to: CUT.end + 16, C: ShotDepth, cues: [{frame: wf(64, 'fifty'), sfx: 'quartz_tick', gainDb: -12}, {frame: wf(65, 'the'), sfx: 'pressure_drop', gainDb: -12}]},
];
