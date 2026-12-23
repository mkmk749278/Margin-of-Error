import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Exhibit} from '../../../../lib/remotion/Exhibit';
import {colors} from '../../../../lib/remotion/brand';
import {BracketLock, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, project, Tee3D} from '../tee3d';
import {Chip, clamp, media, Pop, prog, T, vis} from '../kit';
import {Photo, photoPt, Pin, Recon} from '../shared';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT I, THE AFTERNOON AND THE QUESTION, 1:00–2:08 (treatment beats 0:32–1:20). The clock of the NTSB's own timeline
// (W34: 4:42, 4:47, 4:53, 4:54; W01: about 4:55) runs over the NTSB's plan of the site (Fig. 4); the thirteen minutes
// (W35) over the conduit where the gas came in (Fig. 12); the explosion is never pictured: the clock turns red and
// cuts to the void; the consequence on the NTSB's site photograph (Fig. 10); the question on the 3D section.

const W = 1920;
const H = 1080;

const F = {
	t442: wf(13, 'fortytwo'),
	four13: wf(13, 'four'),
	odor: wf(13, 'odor'),
	t447: wf(14, 'fortyseven'),
	meter: wf(14, 'meter'),
	t453: wf(15, 'fiftythree'),
	manager15: wf(15, 'manager'),
	t454: wf(16, 'fiftyfour'),
	basement: wf(16, 'basement'),
	building16: wf(16, 'building'),
	many: wf(17, 'many'),
	inside: wf(17, 'inside'),
	thirteen: wf(17, 'thirteen'),
	minutes: wf(17, 'minutes'),
	supervisors: wf(18, 'supervisors'),
	alarm: wf(19, 'alarm'),
	order: wf(19, 'order'),
	why: wf(20, 'why'),
	four21: wf(21, 'four'),
	t455: wf(21, 'fiftyfive'),
	exploded: wf(21, 'exploded'),
	seven22: wf(22, 'seven'),
	looking: wf(23, 'looking'),
	leak: wf(23, 'leak'),
	under: wf(25, 'under'),
	street: wf(25, 'street'),
	gas26: wf(26, 'gas'),
	fifteen27: wf(27, 'fifteen'),
	soil27: wf(27, 'soil'),
	margin: wf(27, 'margin'),
	out: wf(27, 'out'),
};
const BOOM = hold(21);
const TURN = hold(27);

const CUT = {
	plan: sf(13) - 12,
	conduit: sf(17) - 12,
	alarm: sf(19) - 12,
	boom: F.exploded + 22, // the word lands, then the void
	smoke: BOOM.from + BOOM.frames - 4,
	section: sf(24) - 12,
	end: TURN.from + TURN.frames,
};
export const ACT1_FROM = CUT.plan;
export const ACT1_TO = CUT.end;

// minutes after 4:00 p.m.; each said time lands on its word, and the minutes between run as time passing
const CLOCK = [
	{frame: F.four13, value: 42},
	{frame: F.t442 + 4, value: 42},
	{frame: F.t447 + 4, value: 47},
	{frame: F.t453 + 4, value: 53},
	{frame: F.t454 + 4, value: 54},
	{frame: F.t455 + 4, value: 55},
];
const clockAt = (f: number): number => interpolate(f, CLOCK.map((k) => k.frame), CLOCK.map((k) => k.value), {...clamp, easing: ease.camera});

/** The NTSB timeline as a clock and a bar, 4:42 → 4:55; the bar's ticks land on their words. */
const Timeline: React.FC<{f: number; o: number; red?: number}> = ({f, o, red = 0}) => {
	const m = clockAt(f);
	const mm = Math.floor(m);
	const x0 = 220;
	const x1 = 1700;
	const xOf = (v: number): number => x0 + ((v - 42) / 13) * (x1 - x0);
	const ticks = [
		{v: 42, at: F.t442, label: '4:42'},
		{v: 47, at: F.t447, label: '4:47'},
		{v: 53, at: F.t453, label: '4:53'},
		{v: 54, at: F.t454, label: '4:54'},
		{v: 55, at: F.t455, label: '4:55'},
	];
	const tone = red > 0.5 ? colors.red : colors.amber;
	const span = lead(f, F.thirteen, 18);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<div style={{position: 'absolute', right: 110, top: 70, background: 'rgba(10,13,18,0.9)', border: `2px solid ${tone}`, padding: '10px 22px 8px'}}>
				<div style={T(26, {color: colors.ink})}>24 MAR 2023 · P.M.</div>
				<div style={T(92, {fontWeight: 700, color: tone, letterSpacing: 2, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 ${(24 * flash(f, F.t455, 0)).toFixed(1)}px ${colors.red}`})}>{`4:${String(mm).padStart(2, '0')}`}</div>
			</div>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={x0 - 20} y={938} width={x1 - x0 + 40} height={92} fill="rgba(10,13,18,0.86)" />
				<line x1={x0} y1={968} x2={x1} y2={968} stroke={colors.border} strokeWidth={4} />
				<line x1={x0} y1={968} x2={xOf(m)} y2={968} stroke={tone} strokeWidth={4} />
				{ticks.map((t) => {
					const k = lead(f, t.at, 10);
					return k > 0 ? <line key={t.v} x1={xOf(t.v)} y1={950} x2={xOf(t.v)} y2={986} stroke={t.v === 55 ? colors.red : colors.amber} strokeWidth={3} opacity={k} /> : null;
				})}
				{span > 0 ? (
					<g opacity={span} stroke={colors.red} strokeWidth={2} fill="none">
						<line x1={x0} y1={946} x2={x0 + (x1 - x0) * span} y2={946} />
					</g>
				) : null}
			</svg>
			{ticks.map((t) => {
				const k = lead(f, t.at, 10);
				return k > 0 ? (
					<div key={t.v} style={{position: 'absolute', left: xOf(t.v) - 40, top: 990, width: 80, textAlign: 'center', opacity: k, ...T(28, {color: t.v === 55 ? colors.red : colors.ink})}}>
						{t.label}
					</div>
				) : null;
			})}
			{span > 0 ? <div style={{position: 'absolute', left: x0 - 20, top: 884, opacity: span, ...T(30, {color: colors.red, background: 'rgba(10,13,18,0.9)', padding: '4px 12px'})}}>AT LEAST 13 MIN · NTSB</div> : null}
		</div>
	);
};

// Fig. 4, the NTSB's plan: 1428 × 1005. Building 2 occupies about x 347–1377, y 163–271; the retired tee at (398, 371)
const F4 = {w: 1428, h: 1005, focus: [0.42, 0.3] as [number, number]};
const ShotPlan: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = vis(f, CUT.plan, CUT.conduit, 12, 10);
	const [bx0, by0] = photoPt(f, F4.w, F4.h, CUT.plan, CUT.conduit, F4.focus, 345, 160, 0.92, 1.12);
	const [bx1, by1] = photoPt(f, F4.w, F4.h, CUT.plan, CUT.conduit, F4.focus, 1380, 274, 0.92, 1.12);
	return (
		<AbsoluteFill style={{opacity: k, background: '#ffffff'}}>
			<Photo src={media('fig04_plan.png')} iw={F4.w} ih={F4.h} from={CUT.plan} to={CUT.conduit} focus={F4.focus} z0={0.92} z1={1.12} credit="NTSB PIR-25-01 · FIG. 4 · NOT TO SCALE" creditStyle={{top: 250, bottom: undefined, right: 110}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<BracketLock f={f} fps={fps} word={F.building16} x={bx0} y={by0} w={bx1 - bx0} h={by1 - by0} tone="amber" arm={40} />
			</svg>
			<Timeline f={f} o={lead(f, F.four13 - 6, 10)} />
		</AbsoluteFill>
	);
};

// Fig. 12: the chocolate-pipe conduit from the Building 2 basement, where the gas came in (880 × 1173)
const F12 = {w: 880, h: 1173, focus: [0.42, 0.62] as [number, number]};
const ShotConduit: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.conduit, CUT.alarm, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Photo src={media('fig12_conduit.png')} iw={F12.w} ih={F12.h} from={CUT.conduit} to={CUT.alarm + 10} focus={F12.focus} z0={1.0} z1={1.2} credit="NTSB PIR-25-01 · FIG. 12 · BUILDING 2 BASEMENT" creditStyle={{top: 250, bottom: undefined, right: 110}} />
			<Timeline f={f} o={1} />
		</AbsoluteFill>
	);
};

// The report's page 23: "Palmer management did not evacuate Building 2 ... no employees pulled the fire alarm",
// highlighted as the voice says it; the clock runs on to 4:55 and turns red
const P23 = {w: 1700, h: 2200};
const K23 = 1700 / 612;
const ALARM1 = {x: 340 * K23, y: 85 * K23, w: 200 * K23, h: 17 * K23};
const ALARM2 = {x: 70 * K23, y: 101 * K23, w: 454 * K23, h: 17 * K23};
const ShotAlarm: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.alarm, CUT.boom - 1, 12, 1);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit
				bezel={{top: 252, bottom: 215}}
				page={P23}
				start={CUT.alarm}
				push={{from: CUT.alarm + 4, to: F.alarm, focus: {x: ALARM2.x - 40, y: ALARM1.y - 60, w: ALARM2.w + 80, h: 360}}}
				highlights={[
					{...ALARM2, start: F.alarm - 40, draw: 40},
					{...ALARM1, start: F.order - 30, draw: 24},
				]}
				label="PIR-25-01 · P. 12"
				source="NTSB PIR-25-01, SECTION 1.1.3.2"
				move="rostrum"
			>
				<Img src={media('pir_p23_alarm.png')} style={{width: P23.w, height: P23.h}} />
			</Exhibit>
			<Timeline f={f} o={1} red={f >= F.t455 ? 1 : 0} />
		</AbsoluteFill>
	);
};

// The explosion is not pictured: the void and the red clock through the hold
const ShotBoom: React.FC = () => {
	const f = useCurrentFrame();
	const fade = interpolate(f, [CUT.smoke - 20, CUT.smoke], [1, 0], clamp);
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: fade}}>
				<div style={T(150, {fontWeight: 700, color: colors.red, letterSpacing: 4})}>4:55</div>
				<div style={T(30, {color: colors.ink, marginTop: 8})}>ABOUT 4:55 P.M. · BUILDING 2</div>
			</div>
		</AbsoluteFill>
	);
};

// Fig. 10: smoke leaving the excavation at the site, after the explosion (1375 × 777)
const F10 = {w: 1375, h: 777, focus: [0.62, 0.45] as [number, number]};
const ShotSmoke: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('fig10_smoke.png')} iw={F10.w} ih={F10.h} from={CUT.smoke} to={CUT.section} focus={F10.focus} z0={1.0} z1={1.14} credit="NTSB PIR-25-01 · FIG. 10 · AFTER THE EXPLOSION" />
			<Pop f={f} at={F.seven22} style={{left: 96, bottom: 150}}>
				<Chip text="7 KILLED" tone={colors.red} size={44} />
			</Pop>
		</AbsoluteFill>
	);
};

// Under the street: from above the asphalt down into the cut, the tee lit on "gas", fifteen inches on "fifteen";
// the act turn holds on the open question
const CAM_A: Cam = {pos: [-12, 44, -84], look: [-12, 14, 8], fov: 34};
const CAM_B: Cam = {pos: [-12, 18, -60], look: [-11, 8, 4], fov: 34};
const CAM_C: Cam = {pos: [-9, 11, -44], look: [-10, 7.5, 4], fov: 34};
const ShotUnder: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.section, cam: CAM_A},
		{frame: F.under - 10, cam: CAM_A},
		{frame: F.street + 40, cam: CAM_B},
		{frame: F.fifteen27, cam: CAM_B},
		{frame: CUT.end + 30, cam: CAM_C},
	]);
	const k = vis(f, CUT.section, CUT.end + 40, 14, 10);
	const asphaltOff = prog(f, F.under - 6, F.street + 24);
	const gas = prog(f, F.gas26 - 10, F.gas26 + 16);
	const grow = prog(f, F.fifteen27 - 6, F.fifteen27 + 18);
	const [bx, by] = project(cam, [-3, P.teeTop - 2.3, -1]);
	const [, ty] = project(cam, [-3, P.steam[1], -1]);
	const yy = by + (ty - by) * grow;
	const drift = tween(f, F.margin, CUT.end + 40, 0, 1, ease.camera);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} context={1} soil={1} asphalt={1 - asphaltOff} ball={1} heat={0.2 + 0.3 * drift} gas={0.2 + 0.8 * gas} />
			<Recon />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{grow > 0 ? (
					<g stroke={colors.red} strokeWidth={3} fill="none">
						<line x1={bx} y1={by} x2={bx} y2={yy} />
						<line x1={bx - 14} y1={by} x2={bx + 14} y2={by} />
						<line x1={bx - 14} y1={yy} x2={bx + 14} y2={yy} />
					</g>
				) : null}
			</svg>
			<div style={{position: 'absolute', left: bx + 24, top: (by + yy) / 2 - 26, opacity: grow}}>
				<Chip text="15 IN (38 cm)" tone={colors.red} size={36} />
			</div>
			<Pin cam={cam} at={[0, 3.2, -0.8]} text="RETIRED TEE · LIVE GAS" o={lead(f, F.gas26, 12)} dx={-90} dy={-110} tone={colors.cyan} size={30} />
		</AbsoluteFill>
	);
};

export const act1: SceneDef[] = [
	{id: 'a1-plan', from: CUT.plan, to: CUT.conduit + 12, C: ShotPlan, cues: [{frame: F.t442, sfx: 'quartz_tick', gainDb: -12}, {frame: F.t447, sfx: 'quartz_tick', gainDb: -12}, {frame: F.t453, sfx: 'quartz_tick', gainDb: -12}, {frame: F.t454, sfx: 'quartz_tick', gainDb: -12}, {frame: F.building16, sfx: 'relay_click', gainDb: -14}]},
	{id: 'a1-conduit', from: CUT.conduit, to: CUT.alarm + 12, C: ShotConduit, cues: [{frame: F.thirteen, sfx: 'pen_scratch', gainDb: -14}]},
	{id: 'a1-alarm', from: CUT.alarm, to: CUT.boom, C: ShotAlarm, cues: [{frame: CUT.alarm, sfx: 'paper_slide', gainDb: -14}, {frame: F.alarm - 40, sfx: 'highlighter', gainDb: -14}, {frame: F.t455, sfx: 'quartz_tick', gainDb: -10}]},
	{id: 'a1-boom', from: CUT.boom, to: CUT.smoke + 2, C: ShotBoom, cues: [{frame: CUT.boom, sfx: 'metal_snap_sub', gainDb: -6}]},
	{id: 'a1-smoke', from: CUT.smoke, to: CUT.section + 12, C: ShotSmoke, cues: [{frame: F.seven22, sfx: 'stamp', gainDb: -12}]},
	{id: 'a1-under', from: CUT.section, to: CUT.end + 40, C: ShotUnder, cues: [{frame: F.under, sfx: 'whoosh', gainDb: -18}, {frame: F.gas26, sfx: 'relay_click', gainDb: -14}, {frame: F.fifteen27, sfx: 'pen_scratch', gainDb: -14}]},
];
