import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, Honesty, media, Num, Pop, T, vis} from '../kit';
import {GAP, MailRack, RowTag, SLOTS, slotX} from '../mailrack';
import {Doc, Illustration, Photo, TwoPlaces} from '../shared';
import {Cam, clamp01, mixCam, project, smooth} from '../three';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT II, THE EMAIL, 2:44-4:07. Two agencies, one message between them, and the slot where it should be. Signature: the mail
// rack, one empty slot, silence on "This one was not". Claims: T07-T12, T26, T37, T40, T45, T47, T48, T50, T60-T63, T76.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const CUT = {
	filed: sf(32) - 20,
	osha: wf(32, 'osha') - 16,
	swiss: sf(33) - 14,
	fire: sf(34) - 14,
	wire: sf(36) - 14,
	days: sf(38) - 14,
	three: sf(39) - 14,
	to: sf(42) - 16,
	after: sf(44) - 16,
	page: sf(45) - 14,
	log: sf(47) - 16,
	letter: sf(53) - 14,
	end: sf(55) - 16,
};

const ShotFiled: React.FC = () => <Doc src="pages/roi_p149.jpg" from={CUT.filed} to={CUT.osha} pushTo={wf(32, 'filed')} focus={{x: 330, y: 1470, w: 1300, h: 260}} hl={[{x: 335, y: 1556, w: 1292, h: 46, start: wf(32, 'filed') - 8, draw: 40}, {x: 335, y: 1601, w: 325, h: 46, start: wf(32, 'complaint') - 14, draw: 18}]} label="4.20.7" source={`${ROI}P. 141`} />;
const ShotOsha: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/dol_sign.jpg')} iw={3000} ih={2000} from={CUT.osha} to={CUT.swiss} focus={[0.28, 0.42]} z0={1.25} z1={1.45} credit="U.S. DEPARTMENT OF LABOR · CC BY 2.0" />
			<Pop f={f} at={wf(32, 'osha')} style={{right: 110, bottom: 150}}>
				<Chip text="OSHA" size={84} />
			</Pop>
		</AbsoluteFill>
	);
};

const ShotSwiss: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/delam_hull1.jpg')} iw={1950} ih={627} from={CUT.swiss} to={CUT.fire} frame={[[8, 130, 560], [8, 80, 860]]} tag="THE FIRST HULL" credit="TRIMMED END OF THE FIRST HULL · NTSB MIR-25-36, FIG. 18" />
			<Pop f={f} at={wf(33, 'swiss')} style={{left: 96, bottom: 140}}><Chip text="LOCHRIDGE: “LIKE SWISS CHEESE”" size={48} /></Pop>
		</AbsoluteFill>
	);
};

// ── 2:53 two agencies, one line between them ────────────────────────────────────────────────────────────────────
const ShotFire: React.FC = () => <TwoPlaces from={CUT.fire} to={CUT.wire} litL={wf(34, 'osha')} litR={wf(35, 'matter')} darkL={wf(35, 'matter')} part={wf(35, 'but')} />;

const ShotWire: React.FC = () => {
	const f = useCurrentFrame();
	const draw = tween(f, wf(36, 'writes') - 4, wf(36, 'coast') + 4, 0, 1, ease.draw);
	const go = tween(f, wf(37, 'heard'), wf(37, 'act') + 4, 0, 1, ease.camera);
	const x0 = 420;
	const x1 = 1500;
	const y = (x: number): number => 560 - 150 * Math.sin(((x - x0) / (x1 - x0)) * Math.PI);
	const pts = Array.from({length: 61}, (_, i) => x0 + ((x1 - x0) * draw * i) / 60).map((x) => `${x.toFixed(1)},${y(x).toFixed(1)}`).join(' ');
	const dx = x0 + (x1 - x0) * go;
	const on = lead(f, wf(37, 'one'), 12);
	return (
		<TwoPlaces from={CUT.wire} to={CUT.days} litL={CUT.wire} litR={wf(36, 'coast')}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<polyline points={pts} fill="none" stroke="rgba(10,13,18,0.75)" strokeWidth={18} strokeLinecap="round" />
				<polyline points={pts} fill="none" stroke={colors.amber} strokeWidth={8} strokeLinecap="round" />
				<circle cx={x0} cy={y(x0)} r={18} fill={colors.amber} opacity={lead(f, CUT.wire, 10)} />
				<circle cx={x1} cy={y(x1)} r={18 + 26 * flash(f, wf(37, 'act'), 0)} fill={colors.amber} opacity={draw > 0.97 ? 1 : 0} />
				<g opacity={on * (1 - clamp01((go - 0.7) / 0.2))} transform={`translate(${dx.toFixed(1)} ${y(dx).toFixed(1)}) rotate(${(-14 + 28 * go).toFixed(1)}) scale(${(0.9 + 0.1 * on).toFixed(3)})`}>
					<rect x={-62} y={-42} width={124} height={84} rx={4} fill="#efe6d2" stroke="#0a0d12" strokeWidth={3} />
					<path d="M -62 -42 L 0 10 L 62 -42" fill="none" stroke="#8d7f61" strokeWidth={4} />
				</g>
			</svg>
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} />
		</TwoPlaces>
	);
};
/** Twenty days: a February calendar strip, the marker walks from the 6th to the 26th. */
const ShotDays: React.FC = () => {
	const f = useCurrentFrame();
	const went = wf(38, 'went');
	const d = interpolate(f, [CUT.days + 4, wf(38, 'twentysixth'), went], [6, 13, 26], {...clamp, easing: ease.camera});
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
								<div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 104, color: colors.void}}>{n}</div>
								<div style={T(28, {color: colors.void})}>FEB</div>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center'}}>
				<Num f={f} keys={[{frame: CUT.days + 4, value: 0}, {frame: wf(38, 'twentysixth'), value: 7}, {frame: went, value: 20}]} fmt={(v) => `${v} DAYS`} step size={110} tone={colors.amber} />
				<div style={T(36, {color: colors.ink})}>AFTER HIS COMPLAINT</div>
			</div>
			<div style={{position: 'absolute', left: 96, top: 64, ...T(36, {color: colors.ink})}}>2018</div>
		</AbsoluteFill>
	);
};
const MAIL = {w: 1236, h: 454};
type Bar = {x: number; y: number; w: number; at: number; dur?: number};

/** The email itself: its three sentences counted, the one word it encloses, and what it leaves out. */
const ShotThree: React.FC = () => {
	const f = useCurrentFrame();
	const three = wf(39, 'three');
	const count = (n: number): number => three + 6 + n * 14;
	const bars: Bar[][] = [
		[{x: 38, y: 300, w: 1152, at: count(0)}, {x: 38, y: 340, w: 1150, at: count(0) + 4}, {x: 38, y: 380, w: 398, at: count(0) + 8}],
		[{x: 440, y: 380, w: 700, at: count(1)}, {x: 38, y: 420, w: 255, at: count(1) + 6}],
		[{x: 297, y: 420, w: 865, at: count(2)}],
	];
	const off = lead(f, sf(40) - 4, 20);
	const a = tween(f, CUT.three, three, 0, 1, ease.camera);
	const c = tween(f, sf(41) - 6, wf(41, 'titanic'), 0, 1, ease.camera);
	const drift = (f - CUT.three) / (CUT.to - CUT.three);
	const s = 1.42 + 0.1 * a + 0.06 * drift - 0.08 * c;
	const cx = 618;
	const cy = 215 + 25 * a + 40 * c;
	const mark = (x: Bar, k: number, i: number | string): React.ReactNode => <div key={i} style={{position: 'absolute', left: x.x, top: x.y, width: x.w * lead(f, x.at, x.dur ?? 16), height: 32, background: `rgba(250,204,21,${(0.42 * k).toFixed(3)})`, mixBlendMode: 'multiply'}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.three, CUT.to, 12, 12), background: 'radial-gradient(ellipse at 50% 40%, #202b38 0%, #0a0d12 78%)', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: MAIL.w * s, height: MAIL.h * s, transform: `rotateX(${(6 - 3 * a).toFixed(2)}deg) rotateZ(-1deg)`, transformOrigin: `${cx * s}px ${cy * s}px`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', background: '#fff'}}>
				<div style={{position: 'absolute', width: MAIL.w, height: MAIL.h, transform: `scale(${s})`, transformOrigin: '0 0'}}>
					<Img src={media('pages/email_fig117.jpg')} style={{width: MAIL.w, height: MAIL.h}} />
					{bars.flatMap((g, gi) => g.map((x, i) => mark(x, 1 - off, `${gi}${i}`)))}
					{mark({x: 38, y: 300, w: 970, at: wf(40, 'complaint'), dur: 24}, 1, 'enc')}
				</div>
			</div>
			<Pop f={f} at={wf(41, 'hull')} style={{left: 96, bottom: 120}}><Chip text="NO HULL" size={52} tone={colors.red} /></Pop>
			<Pop f={f} at={wf(41, 'titanic') - 14} style={{left: 390, bottom: 120}}><Chip text="NO TITANIC" size={52} tone={colors.red} /></Pop>
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{`${ROI}FIG. 117`}</div>
		</AbsoluteFill>
	);
};

/** height of the rack's top row (mailrack.tsx) */
const TOPY = 1.55;
const NONE = Array.from({length: SLOTS}, () => 0);
const ShotRack: React.FC = () => {
	const f = useCurrentFrame();
	const over = wf(43, 'someone');
	const k = smooth((f - CUT.to) / (over - CUT.to));
	const cam = mixCam({pos: [-3.5, 3.2, 13], look: [-0.4, 1.5, 0], fov: 34}, {pos: [2.2, -0.2, 17.5], look: [0, 0, 0], fov: 36}, k);
	const end = clamp01((f - over) / (CUT.after - over));
	const c2 = mixCam(cam, {pos: [2.8, -0.6, 17], look: [0, -0.2, 0], fov: 36}, end);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.to, CUT.after, 14, 12)}}>
			<MailRack width={W} height={H} cam={c2} arrive={NONE} forward={NONE} />
			<RowTag cam={c2} row="top" text="THE OLD CONTACT" o={lead(f, wf(42, 'used'), 14)} tone={colors.amber} />
			<RowTag cam={c2} row="bottom" text="THE NEW CONTACT" o={lead(f, wf(43, 'someone'), 14)} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 3:31 what the investigators found ───────────────────────────────────────────────────────────────────────────
/** The search, on the rack itself: the camera goes along the slots and stops at the empty one. */
const ShotAfter: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.after) / (CUT.page - CUT.after));
	const x = -5.6 + 5.8 * k;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.after, CUT.page, 12, 12)}}>
			<MailRack width={W} height={H} cam={{pos: [x + 1.2, 2.1, 8.4 - 1.2 * k], look: [x, 1.4, 0], fov: 34}} arrive={AFTER} forward={NONE} focus={0.8 * lead(f, wf(44, 'records'), 40)} />
			<Illustration />
			<Pop f={f} at={wf(44, 'after')} style={{left: 96, bottom: 130}}><Chip text="SEARCHED AFTER THE IMPLOSION" size={48} tone={colors.cyan} /></Pop>
		</AbsoluteFill>
	);
};
const AFTER = Array.from({length: SLOTS}, (_, i) => (i === GAP ? 0 : 1));

const ShotPage: React.FC = () => (
	<Doc src="pages/roi_p150.jpg" from={CUT.page} to={CUT.log} pushTo={wf(45, 'email')} focus={{x: 330, y: 700, w: 1260, h: 340}} hl={[
		{x: 335, y: 828, w: 885, h: 46, start: wf(45, 'not') - 12, draw: wf(45, 'person') - wf(45, 'not') + 12},
		{x: 1414, y: 828, w: 131, h: 46, start: wf(46, 'never') - 10, draw: 12},
		{x: 335, y: 873, w: 460, h: 46, start: wf(46, 'never') + 4, draw: wf(46, 'job') - wf(46, 'never')},
	]} label="4.20.10" source={`${ROI}P. 142`} />
);
const ShotLog: React.FC = () => {
	const f = useCurrentFrame();
	const slots = [0, 1, 2, 4, 5, 6];
	// before that day (left of the gap), after it (right of the gap): each group on its own word, all home by "arrived"
	const t0 = [wf(48, 'written'), wf(48, 'person'), wf(48, 'cases'), wf(48, 'after') - 24, wf(48, 'after') - 8, wf(49, 'arrived') - 40];
	const arrive = Array.from({length: SLOTS}, (_, i) => {
		const n = slots.indexOf(i);
		return n < 0 ? 0 : clamp01((f - (t0[n] - 30)) / 44);
	});
	const go = wf(50, 'forwarded');
	const forward = Array.from({length: SLOTS}, (_, i) => {
		const n = slots.indexOf(i);
		return n < 0 ? 0 : clamp01((f - (go - 34 + n * 5)) / 46);
	});
	const one = wf(51, 'one');
	const not = wf(51, 'not');
	const focus = clamp01((f - (sf(51) - 10)) / (not - sf(51) + 14));
	const wide: Cam = {pos: [-2.4, 1.1, 17.6], look: [0, 0.05, 0], fov: 36};
	const near: Cam = {pos: [0.9, 1.9, 8.6], look: [0, TOPY, 0], fov: 34};
	const a = smooth((f - CUT.log) / (sf(51) - CUT.log));
	const b = tween(f, one - 10, hold(51).from + 20, 0, 1, ease.camera);
	const c = tween(f, sf(52) - 20, CUT.letter + 20, 0, 1, ease.camera);
	const cam = mixCam(mixCam(wide, {pos: [2.2, 0.7, 16.4], look: [0, 0.05, 0], fov: 36}, a), mixCam(near, {pos: [-0.5, 1.7, 9.6], look: [0, TOPY - 0.15, 0], fov: 34}, c), b);
	const [gx, gy] = project(cam, [slotX(GAP), TOPY - 1.0, 0.85]);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.log, CUT.letter, 14, 12)}}>
			<MailRack width={W} height={H} cam={cam} arrive={arrive} forward={forward} focus={focus} />
			<RowTag cam={cam} row="top" text="THE OLD CONTACT" o={lead(f, wf(48, 'written'), 14) * (1 - focus)} tone={colors.amber} />
			<RowTag cam={cam} row="bottom" text="THE NEW CONTACT" o={lead(f, go - 20, 14) * (1 - focus)} />
			<div style={{position: 'absolute', left: gx, top: gy + 6, transform: 'translateX(-50%)', opacity: lead(f, not, 10)}}>
				<Chip text="26 FEB 2018" tone={colors.red} size={52} />
			</div>
			<Illustration />
		</AbsoluteFill>
	);
};
const TR = {w: 1630, h: 460};
const ShotLetter: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pages/tr_notified.jpg" page={TR} from={CUT.letter} to={CUT.end} pushTo={wf(54, 'told')} focus={{x: 60, y: 40, w: 1520, h: 400}} hl={[
			{x: 1030, y: 12, w: 545, h: 52, start: wf(53, 'wrote') - 20, draw: 34},
			{x: 150, y: 164, w: 1125, h: 52, start: wf(54, 'told') - 20, draw: 44},
			{x: 1320, y: 164, w: 190, h: 52, start: wf(54, 'coast') - 26, draw: 18},
			{x: 150, y: 240, w: 1200, h: 52, start: wf(54, 'coast') - 8, draw: wf(54, 'notified') - wf(54, 'coast') + 10},
		]} label="HEARING TRANSCRIPT" source="MBI EXHIBIT CG-112">
			<Pop f={f} at={wf(53, 'nine')} style={{right: 110, top: 80}}>
				<Chip text="07 MAR 2018" size={44} />
			</Pop>
		</Doc>
	);
};
export const act3: SceneDef[] = [
	{id: 'filed', from: CUT.filed, to: CUT.osha + 12, C: ShotFiled, cues: [...slide(CUT.filed)]},
	{id: 'osha', from: CUT.osha, to: CUT.swiss + 12, C: ShotOsha},
	{id: 'swiss', from: CUT.swiss, to: CUT.fire + 12, C: ShotSwiss},
	{id: 'fire', from: CUT.fire, to: CUT.wire + 14, C: ShotFire},
	{id: 'wire', from: CUT.wire, to: CUT.days + 14, C: ShotWire, cues: [{frame: wf(36, 'writes'), sfx: 'pen_scratch', gainDb: -14}, ...hit(wf(37, 'act'), 'relay_click')]},
	{id: 'days', from: CUT.days, to: CUT.three + 14, C: ShotDays, cues: [...hit(wf(38, 'went'), 'stamp', -14)]},
	{id: 'three', from: CUT.three, to: CUT.to + 14, C: ShotThree, cues: [...[0, 1, 2].flatMap((n) => mark(wf(39, 'three') + n * 14)), ...hit(wf(41, 'hull'), 'relay_click', -14), ...hit(wf(41, 'titanic'), 'relay_click', -14)]},
	{id: 'rack', from: CUT.to, to: CUT.after + 14, C: ShotRack},
	{id: 'after', from: CUT.after, to: CUT.page + 12, C: ShotAfter},
	{id: 'page', from: CUT.page, to: CUT.log + 14, C: ShotPage, cues: [...slide(CUT.page), ...mark(wf(45, 'not'))]},
	{id: 'log', from: CUT.log, to: CUT.letter + 14, C: ShotLog, cues: [...slide(wf(49, 'arrived')), ...slide(wf(50, 'forwarded'))]},
	{id: 'letter', from: CUT.letter, to: CUT.end + 26, C: ShotLetter, cues: [...slide(CUT.letter), ...mark(wf(54, 'notified') - 30)]},
];
