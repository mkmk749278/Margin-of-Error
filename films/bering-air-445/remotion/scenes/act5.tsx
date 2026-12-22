import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease} from '../../../../lib/remotion/motion';
import {Cam, camOn, Caravan3D, project} from '../caravan3d';
import {clamp, Honesty, media, mono, prog, sans, T} from '../kit';
import {ef, hold, sf, wf} from '../timing';
import {SceneDef} from './types';
import {ACT4_TO} from './act4';
import {B445, chipStyle, DocCam, HANGAR, Loupe, masked, Ledger, LedgerStage, LETTER, Mount, NOSE, P1989, page, Parts, PFR, Pop, pulses, Stage} from './act3';

// ACT IV's last findings and ACT V, THE VERDICT: sentences 136–170 (treatment beats 12:45–16:00). Every page is the
// record: the report's findings and probable cause (AIR-26-05 pp. 67–69), its account of the changes since the crash
// (p. 36) and of the manifest rule (p. 61); the FAA accident investigation division's party submission (docket,
// 14 APR 2026); the NTSB's letter to the FAA of 30 JUL 2026; the 1989 letter. The CAROL status and the rule's text are
// typeset as labelled TRANSCRIPTIONS (no scan exists for either). Statements and lawsuits are attributed to their
// outlets and dates, said as allegations, the company's responses given. Claims C05, C09, C38, C40–C42, C57–C64,
// C86, C93, C106.

const W = 1920;
const H = 1080;
const TURN = hold(139); // the act turn after "nor air traffic control"

const F = {
	n136: wf(136, 'n'),
	found136: wf(136, 'found'),
	inputs136: wf(136, 'inputs'),
	accordance136: wf(136, 'accordance'),
	f136: wf(136, 'f'),
	guidance136: wf(136, 'guidance'),
	monitor137: wf(137, 'monitor'),
	maintain137: wf(137, 'maintain'),
	airspeed137: wf(137, 'airspeed'),
	likely137: wf(137, 'likely'),
	increased137: wf(137, 'increased'),
	workload137: wf(137, 'workload'),
	likely138: wf(138, 'likely'),
	recognize138: wf(138, 'recognize'),
	airspeed138: wf(138, 'airspeed'),
	high138: wf(138, 'high'),
	attack138: wf(138, 'attack'),
	time138: wf(138, 'time'),
	found139: wf(139, 'found'),
	qualifications139: wf(139, 'qualifications'),
	medical139: wf(139, 'medical'),
	factors139: wf(139, 'factors'),
	mechanical139: wf(139, 'mechanical'),
	air139: wf(139, 'air'),
	control139: wf(139, 'control'),
	nor139: wf(139, 'nor'),
	condition139: wf(139, 'condition', 1),
	n140: wf(140, 'n'),
	probable140: wf(140, 'probable'),
	whole140: wf(140, 'whole'),
	cause140: wf(140, 'cause'),
	pilots141: wf(141, "pilot's"),
	inadequate141: wf(141, 'inadequate'),
	management141: wf(141, 'management'),
	workload141: wf(141, 'workload'),
	degraded141: wf(141, 'degraded'),
	awareness141: wf(141, 'awareness'),
	improper141: wf(141, 'improper'),
	leading141: wf(141, 'leading'),
	during141: wf(141, 'during'),
	aerodynamic141: wf(141, 'aerodynamic'),
	increased141: wf(141, 'increased'),
	angle141: wf(141, 'angle'),
	stall141: wf(141, 'stall'),
	attack141: wf(141, 'attack'),
	also142: wf(142, 'also'),
	causal142: wf(142, 'causal'),
	operation142: wf(142, 'operation'),
	above142: wf(142, 'above'),
	maximum142: wf(142, 'maximum'),
	weight142: wf(142, 'weight'),
	reduced142: wf(142, 'reduced'),
	stall142: wf(142, 'stall'),
	margin142: wf(142, 'margin'),
	contributing143: wf(143, 'contributing'),
	accident143: wf(143, 'accident'),
	inadequate143: wf(143, 'inadequate'),
	inadequate2143: wf(143, 'inadequate', 1),
	operators143: wf(143, "operator's"),
	safety143: wf(143, 'safety'),
	management143: wf(143, 'management'),
	allowed143: wf(143, 'allowed'),
	routine143: wf(143, 'routine'),
	flights143: wf(143, 'flights'),
	exceeded143: wf(143, 'exceeded'),
	limitations143: wf(143, 'limitations'),
	and143: wf(143, 'and'),
	federal143: wf(143, 'federal'),
	administrations143: wf(143, "administration's"),
	oversight143: wf(143, 'oversight'),
	operator143: wf(143, 'operator'),
	failed143: wf(143, 'failed'),
	identify143: wf(143, 'identify'),
	address143: wf(143, 'address'),
	routine2143: wf(143, 'routine', 1),
	overweight143: wf(143, 'overweight'),
	flights2143: wf(143, 'flights', 1),
	pilots144: wf(144, "pilot's"),
	handling144: wf(144, 'handling'),
	first144: wf(144, 'first'),
	weight145: wf(145, 'weight'),
	causal145: wf(145, 'causal'),
	company146: wf(146, 'company'),
	f146: wf(146, 'f'),
	contributing146: wf(146, 'contributing'),
	n147: wf(147, 'n'),
	chair147: wf(147, 'chair'),
	jennifer147: wf(147, 'jennifer'),
	homendy147: wf(147, 'homendy'),
	said147: wf(147, 'said'),
	crash147: wf(147, 'crash'),
	result147: wf(147, 'result'),
	single147: wf(147, 'single'),
	failure147: wf(147, 'failure'),
	series147: wf(147, 'series'),
	preventable147: wf(147, 'preventable'),
	breakdowns147: wf(147, 'breakdowns'),
	eroded147: wf(147, 'eroded'),
	critical147: wf(147, 'critical'),
	margins147: wf(147, 'margins'),
	since148: wf(148, 'since'),
	crash148: wf(148, 'crash'),
	bering148: wf(148, 'bering'),
	changed148: wf(148, 'changed'),
	released148: wf(148, 'released'),
	system149: wf(149, 'system'),
	n149: wf(149, 'n'),
	reports149: wf(149, 'reports'),
	removes149: wf(149, 'removes'),
	flight149: wf(149, 'flight'),
	release149: wf(149, 'release'),
	overweight149: wf(149, 'overweight'),
	manipulate149: wf(149, 'manipulate'),
	weights149: wf(149, 'weights'),
	f150: wf(150, 'f'),
	inspector150: wf(150, 'inspector'),
	conducts150: wf(150, 'conducts'),
	inDepth150: wf(150, 'in-depth'),
	archived150: wf(150, 'archived'),
	records150: wf(150, 'records'),
	review150: wf(150, 'review'),
	april151: wf(151, 'april'),
	twenty151: wf(151, 'twenty'),
	twentySix151: wf(151, 'twenty-six'),
	f151: wf(151, 'f'),
	accident151: wf(151, 'accident'),
	division151: wf(151, 'division'),
	submission151: wf(151, 'submission'),
	n151: wf(151, 'n'),
	party151: wf(151, 'party'),
	investigation151: wf(151, 'investigation', 1),
	recommended152: wf(152, 'recommended'),
	extending152: wf(152, 'extending'),
	rule152: wf(152, 'rule'),
	single152: wf(152, 'single-engine'),
	wrote153: wf(153, 'wrote'),
	supported153: wf(153, 'supported'),
	n153: wf(153, 'n'),
	earlier153: wf(153, 'earlier'),
	requests153: wf(153, 'requests'),
	origins153: wf(153, 'origins'),
	began153: wf(153, 'began'),
	thirtyFive153: wf(153, 'thirty-five'),
	ago153: wf(153, 'ago'),
	july154: wf(154, 'july'),
	final154: wf(154, 'final'),
	n154: wf(154, 'n'),
	issued154: wf(154, 'issued'),
	two154: wf(154, 'two'),
	recommendations154: wf(154, 'recommendations'),
	f154: wf(154, 'f'),
	upset154: wf(154, 'upset'),
	training154: wf(154, 'training'),
	oversight154: wf(154, 'oversight'),
	fast154: wf(154, 'fast-growing'),
	report154: wf(154, 'report'),
	recovery154: wf(154, 'recovery'),
	reiterated155: wf(155, 'reiterated'),
	request155: wf(155, 'request'),
	commuter155: wf(155, 'commuter'),
	level155: wf(155, 'level'),
	aircraft155: wf(155, 'aircraft'),
	fourth155: wf(155, 'fourth'),
	passengers155: wf(155, 'passengers'),
	single155: wf(155, 'single-engine'),
	wrote155: wf(155, 'wrote'),
	entitled155: wf(155, 'entitled'),
	same155: wf(155, 'same'),
	safety155: wf(155, 'safety'),
	multiengine155: wf(155, 'multiengine'),
	december156: wf(156, 'mid-december'),
	twenty156: wf(156, 'twenty'),
	twentySix156: wf(156, 'twenty-six'),
	no156: wf(156, 'no'),
	reply156: wf(156, 'reply'),
	three156: wf(156, 'three'),
	listed156: wf(156, 'listed'),
	n156: wf(156, 'n'),
	day157: wf(157, 'day'),
	report157: wf(157, 'report'),
	released157: wf(157, 'released'),
	bering157: wf(157, 'bering'),
	declined157: wf(157, 'declined'),
	week158: wf(158, 'week'),
	president158: wf(158, 'president'),
	newspaper158: wf(158, 'newspaper'),
	nugget158: wf(158, 'nugget'),
	email158: wf(158, 'email'),
	safety158: wf(158, 'safety'),
	always158: wf(158, 'always'),
	continue158: wf(158, 'continue'),
	highest158: wf(158, 'highest'),
	priority158: wf(158, 'priority'),
	told158: wf(158, 'told'),
	nome158: wf(158, 'nome'),
	been158: wf(158, 'been'),
	be158: wf(158, 'be'),
	local158: wf(158, 'local'),
	companys159: wf(159, "company's"),
	email159: wf(159, 'email'),
	remain159: wf(159, 'remain'),
	families159: wf(159, 'families'),
	families160: wf(160, 'families'),
	sued160: wf(160, 'sued'),
	victims160: wf(160, 'victims'),
	wrongful160: wf(160, 'wrongful'),
	suits161: wf(161, 'suits'),
	allege161: wf(161, 'allege'),
	negligent161: wf(161, 'negligent'),
	overloaded161: wf(161, 'overloaded'),
	icing161: wf(161, 'icing'),
	flew161: wf(161, 'flew'),
	known161: wf(161, 'known'),
	allegations162: wf(162, 'allegations'),
	cases162: wf(162, 'cases'),
	pending162: wf(162, 'pending'),
	august162: wf(162, 'august'),
	twenty162: wf(162, 'twenty'),
	twentySix162: wf(162, 'twenty-six'),
	bering163: wf(163, 'bering'),
	said163: wf(163, 'said'),
	inappropriate163: wf(163, 'inappropriate'),
	comment163: wf(163, 'comment'),
	respect163: wf(163, 'respect'),
	legal163: wf(163, 'legal'),
	families163: wf(163, 'families'),
	federal164: wf(164, 'federal'),
	manifest164: wf(164, 'load-manifest'),
	still164: wf(164, 'still'),
	begins164: wf(164, 'begins'),
	three164: wf(164, 'three'),
	for164: wf(164, 'for'),
	multiengine164: wf(164, 'multiengine'),
	aircraft164: wf(164, 'aircraft'),
	thirtyFive165: wf(165, 'thirty-five'),
	legs165: wf(165, 'legs'),
	seven166: wf(166, 'seven'),
	over166: wf(166, 'over'),
	required167: wf(167, 'required'),
	manifest167: wf(167, 'manifest'),
	changed167: wf(167, 'changed'),
	written167: wf(167, 'written'),
	rows167: wf(167, 'rows'),
	given168: wf(168, 'given'),
	inspectors168: wf(168, 'inspectors'),
	standard168: wf(168, 'standard'),
	audit168: wf(168, 'audit'),
	against168: wf(168, 'against'),
	n169: wf(169, 'n'),
	first169: wf(169, 'first'),
	asked169: wf(169, 'asked'),
	nineteen169: wf(169, 'nineteen'),
	eightyNine169: wf(169, 'eighty-nine'),
	still170: wf(170, 'still'),
	apply170: wf(170, 'apply'),
	single170: wf(170, 'single-engine'),
	airplanes170: wf(170, 'airplanes'),
	one170: wf(170, 'one'),
};

const END = ef(170);
const CUT = {
	start: ACT4_TO, // sf(136) - 10, the end of Act IV's built scenes
	cause: sf(140) - 8,
	weight: sf(142) - 8,
	contrib: sf(143) - 8,
	three: sf(144) - 8,
	chair: sf(147) - 8,
	since: sf(148) - 8,
	party: sf(151) - 8,
	party5: sf(152) - 8,
	letter: sf(154) - 8,
	entitled: F.passengers155 - 8,
	carol: sf(156) - 8,
	statements: sf(157) - 8,
	suits: sf(160) - 8,
	rule: sf(164) - 8,
	legs: sf(165) - 8,
	rows: sf(167) - 8,
	audit: sf(168) - 8,
	first: sf(169) - 8,
	last: sf(170) - 8,
	outro: END + 24,
	end: 57933,
};

const fadeIn = (f: number, a: number, n = 8): number => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 8): number => 1 - interpolate(f, [b - n, b], [0, 1], clamp);
// the act's first shot cuts straight in from Act IV's last (a fade from the desk reads as a dark flash)
const shotO = (f: number, from: number, to: number): number => Math.min(from === CUT.start ? 1 : fadeIn(f, from, 8), to === CUT.end ? 1 : fadeOut(f, to + 8, 8));
/** A highlight drawn across one line as the voice reads it: starts on its first word, ends on its last. */
const line = (x: number, y: number, w: number, a: number, b: number): {x: number; y: number; w: number; h: number; at: number; draw: number} => ({x, y: y + 4, w, h: 30, at: a + 14, draw: Math.max(10, b - a)});

// ── Insets: the record as a mounted page and a loupe on the line the voice reads, beside the 3D airplane ─────────
// (round 1's cut held report pages for 149 s in a row; slide_audit, PLAYBOOK §6.8). The loupe is the real scan.
type Bx = {x: number; y: number; w: number; h: number};
type LoupeSpec = {src: string; pg: {w: number; h: number}; region: Bx; at: number; out?: number; hlAt?: number; ringAt?: number; label: string; tone?: string; scale?: number};
type MountSpec = {src: string; pg: {w: number; h: number}; at: number; out?: number};
const LOUPE_X = 600;
const LOUPE_Y = 600;
const Header: React.FC<{f: number; from: number; label: string; source: string; pulse?: number[]}> = ({f, from, label, source, pulse = []}) => {
	const sp = pulses(f, pulse);
	return (
		<div style={{position: 'absolute', left: 72, top: 64, opacity: fadeIn(f, from + 6, 14), fontFamily: mono, background: colors.card, border: `1px solid ${sp > 0.05 ? colors.amber : colors.border}`, padding: '10px 18px 8px', display: 'flex', gap: 18, alignItems: 'baseline', boxShadow: `0 0 ${(16 * sp).toFixed(1)}px ${colors.amber}`}}>
			<span style={{fontSize: 26, fontWeight: 700, letterSpacing: 1.5, color: colors.amber}}>{label}</span>
			<span style={{fontSize: 26, letterSpacing: 1, color: colors.ink}}>{source}</span>
		</div>
	);
};
const Loupes: React.FC<{f: number; loupes: LoupeSpec[]; x?: number; y?: number}> = ({f, loupes, x = LOUPE_X, y = LOUPE_Y}) => (
	<>
		{loupes.map((l, i) => (
			<Loupe key={i} f={f} src={l.src} pg={l.pg} region={l.region} x={x} y={y} scale={l.scale ?? Math.min(1.45, (W - x - 96) / l.region.w)} at={l.at} out={l.out} hlAt={l.hlAt} ringAt={l.ringAt} label={l.label} tone={l.tone} />
		))}
	</>
);
const Inset: React.FC<{from: number; to: number; keys: {frame: number; cam: Cam}[]; air?: boolean; load?: number; xray?: number; mounts: MountSpec[]; loupes: LoupeSpec[]; label: string; source: string; pulse?: number[]; children?: React.ReactNode}> = ({from, to, keys, air = false, load = 0, xray = 0, mounts, loupes, label, source, pulse, children}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, from, to)}}>
			<Stage f={f} dim={0.6} air={air} snow={!air} keys={keys} load={load} xray={xray} />
			{mounts.map((m, i) => (
				<Mount key={i} f={f} src={m.src} pg={m.pg} x={96} y={170} w={420} at={m.at} out={m.out} />
			))}
			<Loupes f={f} loupes={loupes} />
			<Header f={f} from={from} label={label} source={source} pulse={pulse} />
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 64}} />
			{children}
		</AbsoluteFill>
	);
};

// ── V1 · 12:23 the findings: the pilot's inputs, the airspeed, the stall warning unrecognised; what was not a factor ─
const ShotFindings: React.FC = () => (
	<Inset
		from={CUT.start}
		to={CUT.cause}
		air
		keys={[
			{frame: CUT.start, cam: {pos: [-15, 3.4, 24], look: [-0.6, 2.4, 0], fov: 34}},
			{frame: F.monitor137, cam: {pos: [-11, 2.6, 20], look: [-0.4, 2.4, 0], fov: 34}},
			{frame: F.recognize138, cam: {pos: [-7, 2.2, 17], look: [-0.2, 2.4, 0], fov: 34}},
			{frame: F.found139, cam: {pos: [-13, 5.4, 24], look: [-0.6, 2.4, 0], fov: 34}},
			{frame: CUT.cause, cam: {pos: [-16, 6.4, 28], look: [-0.6, 2.4, 0], fov: 34}},
		]}
		mounts={[
			{src: 'docs/air_p80.png', pg: LETTER, at: CUT.start + 6, out: F.likely138 - 16},
			{src: 'docs/air_p81.png', pg: LETTER, at: F.likely138, out: F.found139 - 16},
			{src: 'docs/air_p80.png', pg: LETTER, at: F.found139},
		]}
		loupes={[
			{src: 'docs/air_p80.png', pg: LETTER, region: {x: 200, y: 725, w: 920, h: 110}, at: F.inputs136, out: F.monitor137 - 22, hlAt: F.accordance136, ringAt: F.guidance136, label: 'FINDING 4 · P. 67'},
			{src: 'docs/air_p80.png', pg: LETTER, region: {x: 200, y: 1272, w: 880, h: 80}, at: F.monitor137, out: F.likely138 - 22, hlAt: F.workload137, ringAt: F.workload137, label: 'FINDING 9 · P. 67'},
			{src: 'docs/air_p81.png', pg: LETTER, region: {x: 175, y: 178, w: 950, h: 96}, at: F.likely138 + 6, out: F.found139 - 22, hlAt: F.attack138, ringAt: F.time138, label: 'FINDING 11 · P. 68', tone: colors.red},
			{src: 'docs/air_p80.png', pg: LETTER, region: {x: 280, y: 372, w: 800, h: 210}, scale: 1.0, at: F.qualifications139, ringAt: F.factors139, label: 'FINDING 1 · P. 67', tone: colors.cyan},
		]}
		label="FINDINGS 4, 9, 11 AND 1"
		source="NTSB AIR-26-05 · PP. 67–68"
		pulse={[F.n136, F.found136, F.f136, F.maintain137, F.airspeed137, F.likely137, F.increased137, F.recognize138, F.airspeed138, F.high138, F.found139, F.medical139, F.mechanical139, F.air139, F.control139, F.nor139, F.condition139]}
	/>
);

// ── V2 · 12:43 the probable cause, whole (p. 69), read line by line; then its three parts ─────────────────────────
const ShotCauseAt: React.FC<{from: number; to: number}> = ({from, to}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<AbsoluteFill style={{opacity: shotO(f, from, to)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p82.png', LETTER.w, LETTER.h)}
				from={from}
				keys={[
					{x: 100, y: 420, w: 1080, h: 480, at: CUT.cause},
					{x: 120, y: 460, w: 1020, h: 180, at: F.probable140},
					{x: 120, y: 540, w: 1020, h: 150, at: F.pilots141},
					{x: 160, y: 555, w: 900, h: 120, at: F.management141},
					{x: 120, y: 580, w: 1020, h: 120, at: F.degraded141},
					{x: 170, y: 590, w: 880, h: 110, at: F.improper141},
					{x: 120, y: 610, w: 1020, h: 120, at: F.aerodynamic141},
					{x: 160, y: 615, w: 920, h: 110, at: F.angle141},
					{x: 120, y: 630, w: 1020, h: 110, at: F.operation142},
					{x: 170, y: 645, w: 880, h: 100, at: F.maximum142},
					{x: 130, y: 665, w: 960, h: 110, at: F.reduced142},
					{x: 120, y: 670, w: 1020, h: 120, at: F.contributing143},
					{x: 170, y: 685, w: 900, h: 110, at: F.safety143},
					{x: 120, y: 700, w: 1020, h: 120, at: F.allowed143},
					{x: 170, y: 715, w: 880, h: 100, at: F.exceeded143},
					{x: 120, y: 735, w: 1020, h: 110, at: F.federal143},
					{x: 170, y: 745, w: 900, h: 100, at: F.administrations143},
					{x: 120, y: 760, w: 1020, h: 110, at: F.operator143},
					{x: 170, y: 770, w: 880, h: 100, at: F.identify143},
					{x: 130, y: 780, w: 960, h: 110, at: F.routine2143},
					{x: 100, y: 500, w: 1080, h: 380, at: F.pilots144},
				]}
				hl={[
					line(146, 572, 942, F.pilots141, F.workload141),
					line(146, 603, 972, F.degraded141, F.during141),
					line(146, 633, 787, F.aerodynamic141, F.attack141 + 10),
					line(931, 633, 185, F.also142, F.causal142 + 20),
					line(146, 663, 980, F.operation142, F.stall142),
					line(146, 694, 147, F.stall142, F.margin142 + 10),
					line(291, 694, 768, F.contributing143, F.management143),
					line(146, 724, 944, F.management143, F.limitations143),
					line(146, 754, 930, F.limitations143, F.oversight143 + 20),
					line(146, 785, 937, F.operator143, F.overweight143 + 20),
					line(146, 815, 84, F.flights2143, F.flights2143 + 14),
				]}
				rings={[
					{x: 138, y: 474, w: 310, h: 58, at: F.whole140, tone: colors.ink},
					{x: 138, y: 568, w: 994, h: 104, at: F.handling144, tone: colors.amber},
					{x: 138, y: 629, w: 994, h: 104, at: F.weight145, tone: colors.amber},
					{x: 138, y: 690, w: 994, h: 166, at: F.company146, tone: colors.amber},
				]}
				label="3.2 PROBABLE CAUSE"
				drift={0.03}
				source="NTSB AIR-26-05 · P. 69"
				sourcePulse={[F.n140, F.probable140, F.cause140, F.inadequate141, F.awareness141, F.leading141, F.stall141, F.increased141, F.above142, F.weight142, F.accident143, F.inadequate143, F.operators143, F.routine143, F.and143, F.inadequate2143, F.flights143, F.failed143, F.address143]}
			>
				<div style={{position: 'absolute', right: 96, bottom: 110, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12}}>
					<span style={{...chipStyle(colors.ink, 30), fontWeight: 700, opacity: lead(f, F.pilots144, 8), transform: `scale(${bump(f, fps, F.handling144, 0.05).toFixed(4)})`, boxShadow: `0 0 ${(14 * pulses(f, [F.first144])).toFixed(1)}px ${colors.amber}`}}>PROBABLE CAUSE · THE PILOT’S HANDLING</span>
					<span style={{...chipStyle(colors.ink, 30), fontWeight: 700, opacity: lead(f, F.weight145, 8), transform: `scale(${bump(f, fps, F.causal145, 0.05).toFixed(4)})`}}>ALSO CAUSAL · THE WEIGHT</span>
					<span style={{...chipStyle(colors.ink, 30), fontWeight: 700, opacity: lead(f, F.company146, 8), transform: `scale(${bump(f, fps, F.contributing146, 0.05).toFixed(4)})`}}>
						CONTRIBUTING · BERING AIR’S SAFETY MANAGEMENT<span style={{opacity: lead(f, F.f146, 6)}}> · THE FAA’S OVERSIGHT</span>
					</span>
				</div>
			</DocCam>
		</AbsoluteFill>
	);
};

const ShotCause: React.FC = () => <ShotCauseAt from={CUT.cause} to={CUT.weight} />;
const ShotCause3: React.FC = () => <ShotCauseAt from={CUT.three} to={CUT.chair} />;

// ── V2a · the weight, also causal: the loaded airplane on the ramp, the line on p. 69 ───────────────────────────
const ShotWeight: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Inset
			from={CUT.weight}
			to={CUT.contrib}
			keys={[
				{frame: CUT.weight, cam: {pos: [11.6, 2.6, 10.8], look: [-0.8, 1.95, 0], fov: 36}},
				{frame: F.weight142, cam: {pos: [9.6, 3.6, 9.6], look: [-0.6, 2.0, 0.4], fov: 35}},
				{frame: CUT.contrib, cam: {pos: [8.8, 4.2, 9.2], look: [-0.5, 2.0, 0.6], fov: 35}},
			]}
			load={0.6 + 0.4 * lead(f, F.maximum142, 14)}
			xray={0.2 + 0.4 * lead(f, F.weight142, 14)}
			mounts={[{src: 'docs/air_p82.png', pg: LETTER, at: CUT.weight + 6}]}
			loupes={[{src: 'docs/air_p82.png', pg: LETTER, region: {x: 130, y: 636, w: 1000, h: 96}, at: F.also142, hlAt: F.maximum142, ringAt: F.margin142, label: 'ALSO CAUSAL · P. 69'}]}
			label="3.2 PROBABLE CAUSE"
			source="NTSB AIR-26-05 · P. 69"
			pulse={[F.causal142, F.operation142, F.above142, F.reduced142, F.stall142]}
		/>
	);
};

// ── V2b · contributing: the operator and the regulator (the Bering Air hangar, Nome; the lines on p. 69) ─────────
const ShotContrib: React.FC = () => {
	const f = useCurrentFrame();
	const ps = W / HANGAR.crop; // the source is cropped at x 960 (a person at the right edge stays out of frame)
	const k = 1 + 0.13 * prog(f, CUT.contrib, CUT.three); // ~3% every 4 s (§6.4): a visible push, not a drift
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.contrib, CUT.three), overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden'}}>
				<Img src={media('hangar_nome.jpg')} style={{position: 'absolute', left: 0, top: (H - HANGAR.h * ps) / 2, width: HANGAR.w * ps, height: HANGAR.h * ps, transformOrigin: '30% 50%', transform: `scale(${k.toFixed(4)})`, filter: 'brightness(0.7) saturate(0.9)'}} />
			</div>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 22%, rgba(10,13,18,0) 45%, rgba(10,13,18,0.78) 100%)'}} />
			<Loupes
				f={f}
				x={240}
				y={560}
				loupes={[
					{src: 'docs/air_p82.png', pg: LETTER, region: {x: 130, y: 697, w: 1000, h: 96}, at: F.contributing143, out: F.federal143 - 22, hlAt: F.limitations143, ringAt: F.management143, label: 'CONTRIBUTING · THE OPERATOR · P. 69'},
					{src: 'docs/air_p82.png', pg: LETTER, region: {x: 130, y: 758, w: 1000, h: 92}, at: F.federal143, hlAt: F.overweight143, ringAt: F.oversight143, label: 'CONTRIBUTING · THE FAA · P. 69'},
				]}
			/>
			<Header f={f} from={CUT.contrib} label="3.2 PROBABLE CAUSE" source="NTSB AIR-26-05 · P. 69" pulse={[F.accident143, F.inadequate143, F.operators143, F.safety143, F.allowed143, F.routine143, F.flights143, F.exceeded143, F.and143, F.administrations143, F.operator143, F.failed143, F.identify143, F.address143, F.routine2143, F.inadequate2143, F.flights2143]} />
			<div style={{position: 'absolute', right: 96, top: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>BERING AIR HANGAR · NOME · FILE PHOTO 30 OCT 2018</div>
			<div style={{position: 'absolute', left: 72, bottom: 52, ...T(26, {color: colors.ink, textShadow: '0 1px 4px #0a0d12'})}}>PHOTO U.S. HOUSE OF REPRESENTATIVES · PUBLIC DOMAIN · VIA WIKIMEDIA COMMONS</div>
		</AbsoluteFill>
	);
};

// ── V3 · 13:04 the chair's words, from the NTSB's news release; her signature on the letter of the same day ──────
const ShotChair: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.chair, CUT.since)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/rec_2026_p3.png', LETTER.w, LETTER.h)}
				from={CUT.chair}
				keys={[
					{x: 100, y: 900, w: 1080, h: 600, at: CUT.chair},
					{x: 120, y: 1180, w: 700, h: 200, at: F.jennifer147},
					{x: 120, y: 1200, w: 520, h: 150, at: F.said147},
					{x: 110, y: 1120, w: 900, h: 300, at: F.result147},
					{x: 100, y: 1000, w: 1080, h: 480, at: F.series147},
					{x: 120, y: 1180, w: 640, h: 200, at: F.breakdowns147},
					{x: 80, y: 800, w: 1120, h: 760, at: F.margins147},
				]}
				hl={[
					{x: 146, y: 1253, w: 244, h: 30, at: F.jennifer147, draw: 24},
					{x: 146, y: 1284, w: 153, h: 30, at: F.chair147 + 30, draw: 16},
				]}
				rings={[
					{x: 136, y: 1244, w: 264, h: 48, at: F.homendy147, tone: colors.amber},
					{x: 136, y: 1244, w: 264, h: 80, at: F.preventable147, tone: colors.amber},
				]}
				label="CHAIRWOMAN · NTSB"
				source="LETTER A-26-64/65 · P. 3 · 30 JUL 2026"
				sourcePulse={[F.n147, F.crash147, F.failure147, F.eroded147]}
			>
				<Pop f={f} at={F.said147} style={{right: 96, top: 150}}>
					<Parts f={f} parts={[{text: 'NTSB NEWS RELEASE', at: F.said147}, {text: ' · 30 JUL 2026', at: F.single147, tone: colors.amber}]} />
				</Pop>
				<Pop f={f} at={F.critical147} style={{right: 96, top: 218}}>
					<span style={chipStyle(colors.ink, 26)}>HER WORDS · ATTRIBUTED</span>
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── V4 · 13:13 since the crash: the release system and the inspector's review (p. 36), the airplane on the ramp ─
const ShotSince: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Inset
			from={CUT.since}
			to={CUT.party}
			keys={[
				{frame: CUT.since, cam: {pos: [8, 9.5, 13], look: [-0.5, 1.6, 0], fov: 38}},
				{frame: F.removes149, cam: {pos: [9, 7.5, 12.5], look: [-0.5, 1.6, 0], fov: 37}},
				{frame: F.inspector150, cam: {pos: [10.5, 6.0, 11.5], look: [-0.6, 1.7, 0], fov: 36}},
				{frame: CUT.party, cam: {pos: [11.5, 5.0, 11], look: [-0.6, 1.8, 0], fov: 36}},
			]}
			load={0.6}
			mounts={[{src: 'docs/air_p49.png', pg: LETTER, at: CUT.since + 6}]}
			loupes={[
				{src: 'docs/air_p49.png', pg: LETTER, region: {x: 130, y: 180, w: 1010, h: 96}, at: F.changed148, out: F.f150 - 22, ringAt: F.release149, label: 'SINCE THE CRASH · P. 36', tone: colors.cyan},
				{src: 'docs/air_p49.png', pg: LETTER, region: {x: 130, y: 418, w: 1010, h: 95}, at: F.f150, hlAt: F.inDepth150, ringAt: F.archived150, label: 'THE FAA INSPECTOR · P. 36', tone: colors.cyan},
			]}
			label="SINCE THE CRASH"
			source="NTSB AIR-26-05 · P. 36"
			pulse={[F.since148, F.crash148, F.bering148, F.n149, F.reports149, F.overweight149, F.manipulate149, F.weights149, F.removes149, F.flight149, F.review150, F.records150]}
		>
			<Pop f={f} at={F.released148} style={{right: 96, bottom: 110}}>
				<Parts f={f} parts={[{text: 'GOM BULLETINS 90-10 AND -11', at: F.released148}, {text: ' · 29 MAR 2025', at: F.system149, tone: colors.amber}]} />
			</Pop>
			<Pop f={f} at={F.inspector150} style={{right: 96, bottom: 180}}>
				<Parts f={f} parts={[{text: 'FAA POI', at: F.inspector150, tone: colors.cyan}, {text: ' · AFTER THE ACCIDENT', at: F.conducts150}]} />
			</Pop>
		</Inset>
	);
};

// ── V5 · 13:24 the FAA's own investigators: the party submission of 14 APR 2026 (docket); its cover beside the airplane
const ShotPartyCover: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Inset
			from={CUT.party}
			to={CUT.party5}
			keys={[
				{frame: CUT.party, cam: {pos: [-6, 11, 15], look: [0, 1.2, 0], fov: 40}},
				{frame: CUT.party5, cam: {pos: [-3.5, 10, 15.5], look: [0, 1.3, 0], fov: 39}},
			]}
			mounts={[{src: 'docs/faa_sub_p1.png', pg: LETTER, at: CUT.party + 6}]}
			loupes={[
				{src: 'docs/faa_sub_p1.png', pg: LETTER, region: {x: 470, y: 1330, w: 360, h: 90}, at: F.april151, out: F.division151 - 22, hlAt: F.twentySix151, label: 'SUBMITTED · P. 1'},
				{src: 'docs/faa_sub_p1.png', pg: LETTER, region: {x: 200, y: 608, w: 870, h: 116}, at: F.division151, ringAt: F.submission151, label: 'FAA PARTY SUBMISSION · AVP-110 · P. 1', tone: colors.cyan},
			]}
			label="FAA PARTY SUBMISSION · AVP-110"
			source="NTSB DOCKET ANC25MA018 · 14 APR 2026"
			pulse={[F.f151, F.n151, F.party151, F.investigation151, F.accident151]}
		>
			<Pop f={f} at={F.twenty151} style={{right: 96, bottom: 110}}>
				<Parts f={f} parts={[{text: '14 APR 20', at: F.twenty151}, {text: '26', at: F.twentySix151, tone: colors.amber}, {text: ' · ACCIDENT INVESTIGATION DIVISION', at: F.accident151}]} />
			</Pop>
		</Inset>
	);
};
const ShotParty: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.party5, CUT.letter)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/faa_sub_p5.png', LETTER.w, LETTER.h)}
				from={CUT.party5}
				keys={[
					{x: 150, y: 440, w: 980, h: 220, at: CUT.party5},
					{x: 160, y: 480, w: 960, h: 140, at: F.single152},
					{x: 140, y: 1080, w: 1000, h: 220, at: F.supported153},
					{x: 520, y: 1140, w: 560, h: 120, at: F.thirtyFive153},
				]}
				hl={[
					line(183, 508, 908, F.recommended152, F.rule152),
					line(221, 541, 871, F.single152 - 6, F.single152 + 50),
					line(146, 1141, 946, F.supported153, F.requests153),
					line(146, 1174, 946, F.origins153, F.ago153 + 10),
				]}
				rings={[{x: 590, y: 1166, w: 240, h: 50, at: F.thirtyFive153, tone: colors.amber}]}
				label="FAA PARTY SUBMISSION · AVP-110"
				drift={0.05}
				source="NTSB DOCKET ANC25MA018 · P. 5"
				sourcePulse={[F.n153, F.earlier153]}
			>
				<Pop f={f} at={F.extending152} style={{right: 96, bottom: 110}}>
					<span style={chipStyle(colors.cyan, 28)}>14 CFR 135.63(c) · + SINGLE-ENGINE</span>
				</Pop>
				<Pop f={f} at={F.wrote153} style={{right: 96, bottom: 180}}>
					<Parts f={f} parts={[{text: 'A-89-135', at: F.wrote153}, {text: ' · A-99-61', at: F.supported153 + 10}, {text: ' · A-15-29', at: F.supported153 + 24}, {text: ' · 1989 →', at: F.began153, tone: colors.amber}]} />
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── V6 · 13:46 the letter of 30 JUL 2026: two new recommendations, the fourth request reiterated (beside the airplane)
const ShotLetter26: React.FC = () => (
	<Inset
		from={CUT.letter}
		to={CUT.entitled}
		keys={[
			{frame: CUT.letter, cam: {pos: [12.5, 1.4, 9.8], look: [-0.4, 1.95, 0], fov: 36}},
			{frame: F.two154, cam: {pos: [11.6, 1.6, 9.0], look: [-0.6, 1.95, 0], fov: 35}},
			{frame: F.reiterated155, cam: {pos: [10.6, 1.8, 8.4], look: [-0.8, 1.95, 0], fov: 35}},
			{frame: CUT.entitled, cam: {pos: [10.2, 1.9, 8.1], look: [-0.9, 1.95, 0], fov: 35}},
		]}
		mounts={[
			{src: 'docs/rec_2026.png', pg: LETTER, at: CUT.letter + 6, out: F.oversight154 - 16},
			{src: 'docs/rec_2026_p2.png', pg: LETTER, at: F.oversight154},
		]}
		loupes={[
			{src: 'docs/rec_2026.png', pg: LETTER, region: {x: 130, y: 295, w: 320, h: 70}, at: F.july154, out: F.two154 - 22, hlAt: F.report154, label: '30 JUL 2026 · P. 1'},
			{src: 'docs/rec_2026.png', pg: LETTER, region: {x: 240, y: 1300, w: 820, h: 180}, at: F.two154, out: F.oversight154 - 22, hlAt: F.training154, ringAt: F.recovery154, label: 'A-26-64 · P. 1', tone: colors.cyan},
			{src: 'docs/rec_2026_p2.png', pg: LETTER, region: {x: 240, y: 250, w: 840, h: 98}, at: F.oversight154, out: F.reiterated155 - 22, hlAt: F.fast154, label: 'A-26-65 · P. 2', tone: colors.cyan},
			{src: 'docs/rec_2026_p2.png', pg: LETTER, region: {x: 240, y: 1074, w: 840, h: 97}, at: F.reiterated155, hlAt: F.fourth155, ringAt: F.fourth155, label: 'A-24-18 · REITERATED · P. 2'},
		]}
		label="NTSB LETTER TO THE FAA · A-26-64 AND -65"
		source="30 JUL 2026 · NTSB.GOV"
		pulse={[F.final154, F.n154, F.issued154, F.f154, F.upset154, F.recommendations154, F.request155]}
	/>
);
const ShotEntitled: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.entitled, CUT.carol)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={masked('docs/air_p74.png', LETTER.w, LETTER.h, [[960, 1069], [1131, 1650]])}
				from={CUT.entitled}
				keys={[
					{x: 120, y: 1040, w: 1040, h: 260, at: CUT.entitled},
					{x: 140, y: 1120, w: 1000, h: 140, at: F.single155},
					{x: 140, y: 1140, w: 980, h: 110, at: F.entitled155},
					{x: 140, y: 1150, w: 720, h: 100, at: F.multiengine155},
				]}
				hl={[line(146, 1156, 954, F.passengers155 - 10, F.same155), line(146, 1186, 445, F.safety155, F.multiengine155 + 30)]}
				rings={[{x: 600, y: 1151, w: 236, h: 46, at: F.entitled155, tone: colors.amber}]}
				label="THE NTSB'S CONCLUSION"
				source="NTSB AIR-26-05 · P. 61"
				sourcePulse={[F.commuter155, F.wrote155, F.level155, F.aircraft155]}
			/>
		</AbsoluteFill>
	);
};

// ── V7 · 13:58 the record's status: CAROL as read on 20 DEC 2026 (TRANSCRIPTION) ────────────────────────────────
const CAROL_ROWS: {id: string; what: string; at: number}[] = [
	{id: 'A-24-18', what: 'MANIFEST RULE · REITERATED 30 JUL 2026', at: 0},
	{id: 'A-26-64', what: 'UPSET RECOVERY TRAINING · 30 JUL 2026', at: 1},
	{id: 'A-26-65', what: 'OVERSIGHT OF FAST GROWTH · 30 JUL 2026', at: 2},
];
const ShotCarol: React.FC = () => {
	const f = useCurrentFrame();
	const rowAt = [F.reply156, wf(156, 'on'), F.three156];
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.carol, CUT.statements)}}>
			<Stage f={f} dim={0.45} air snow={false} keys={[{frame: CUT.carol, cam: {pos: [-16, 6.0, 27], look: [-0.6, 2.4, 0], fov: 34}}, {frame: F.listed156, cam: {pos: [-13, 5.0, 23], look: [-0.6, 2.4, 0], fov: 34}}]} />
			<div style={{position: 'absolute', left: 200, top: 250, width: 1520, background: 'rgba(8,12,18,0.94)', border: `1px solid ${colors.border}`, padding: '26px 36px 22px', opacity: lead(f, F.december156 - 6, 10)}}>
				<div style={{display: 'flex', justifyContent: 'space-between', ...T(28, {color: colors.ink, letterSpacing: 2})}}>
					<span>NTSB CAROL · SAFETY RECOMMENDATIONS TO THE FAA</span>
					<span style={{color: colors.amber}}>
						AS OF 19 DEC <span style={{opacity: lead(f, F.twenty156, 6)}}>20</span><span style={{opacity: lead(f, F.twentySix156, 6)}}>26</span>
					</span>
				</div>
				{CAROL_ROWS.map((r, i) => (
					<div key={r.id} style={{display: 'flex', alignItems: 'baseline', gap: 30, marginTop: 26, opacity: lead(f, F.december156 + 6 + 8 * i, 10), fontFamily: mono}}>
						<span style={{fontSize: 40, fontWeight: 700, color: colors.ink, width: 220}}>{r.id}</span>
						<span style={{fontSize: 28, color: colors.ink, flex: 1}}>{r.what}</span>
						{/* the rows are on the card from its entry (cut-audit r3: no empty card); each reply chip lands on its word */}
						<span style={{opacity: lead(f, rowAt[i] - 6, 8), fontSize: 32, fontWeight: 700, color: colors.amber, boxShadow: `0 0 ${(14 * pulses(f, [F.no156, F.listed156])).toFixed(1)}px ${colors.amber}`, border: `1px solid ${colors.amber}`, padding: '4px 12px 2px'}}>FAA REPLY: NONE LISTED</span>
					</div>
				))}
			</div>
			<Honesty text="TRANSCRIPTION · NTSB CAROL" style={{right: 72, bottom: 64}} o={lead(f, F.n156, 8) * 0.6 + 0.4} />
			<div style={{position: 'absolute', left: 72, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>DATA.NTSB.GOV · CAROL</div>
		</AbsoluteFill>
	);
};

// ── V8 · 14:05 the company's responses, attributed (sister aircraft photo) ──────────────────────────────────────
const N215 = {w: 4032, h: 2520};
const ShotStatements: React.FC = () => {
	const f = useCurrentFrame();
	const keys = [
		{at: CUT.statements, k: 0.5, cx: 2000, cy: 1250},
		{at: F.declined157, k: 0.56, cx: 2100, cy: 1280},
		{at: F.president158, k: 0.6, cx: 1900, cy: 1300},
		{at: F.nugget158, k: 0.64, cx: 1700, cy: 1300},
		{at: F.safety158, k: 0.6, cx: 1500, cy: 1290},
		{at: F.priority158, k: 0.66, cx: 1400, cy: 1300},
		{at: wf(159, 'hearts'), k: 0.62, cx: 1600, cy: 1280},
		{at: F.families159, k: 0.55, cx: 2000, cy: 1260},
	];
	let k = keys[0].k;
	let cx = keys[0].cx;
	let cy = keys[0].cy;
	for (let i = 1; i < keys.length; i++) {
		const t = interpolate(f, [keys[i].at - 30, keys[i].at], [0, 1], {...clamp, easing: ease.camera});
		if (t <= 0) break;
		k += (keys[i].k - k) * t;
		cx += (keys[i].cx - cx) * t;
		cy += (keys[i].cy - cy) * t;
	}
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.statements, CUT.suits), overflow: 'hidden'}}>
			<Img src={media('n215ba.jpg')} style={{position: 'absolute', left: 0, top: 0, width: N215.w, height: N215.h, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * k}px, ${H / 2 - cy * k}px) scale(${k})`, filter: 'saturate(0.8) brightness(0.62)'}} />
			<div style={{position: 'absolute', left: 72, top: 64, display: 'flex', flexDirection: 'column', gap: 14}}>
				<Pop f={f} at={F.day157} style={{position: 'relative'}}>
					<Parts f={f} parts={[{text: '30 JUL 2026', at: F.day157}, {text: ' · REPORT', at: F.report157}, {text: ' RELEASED', at: F.released157}, {text: ' · NO COMMENT', at: F.declined157, tone: colors.amber}, {text: ' · KNBA VIA KYUK', at: F.declined157 + 30}]} />
				</Pop>
				<Pop f={f} at={F.week158} style={{position: 'relative'}}>
					<Parts f={f} parts={[{text: 'THE NOME NUGGET', at: F.week158}, {text: ' · PUBLISHED 05 AUG 2026', at: F.president158, tone: colors.amber}, {text: ' · BERING AIR’S PRESIDENT', at: F.nome158}, {text: ' · BY EMAIL', at: F.email158}]} />
				</Pop>
			</div>
			<div style={{position: 'absolute', right: 96, top: 230, opacity: lead(f, F.safety158, 10), boxShadow: `0 0 ${(12 * pulses(f, [F.told158, F.local158, F.newspaper158, F.been158, F.be158, F.nugget158, F.always158, F.continue158, F.highest158, F.email159, F.remain159])).toFixed(1)}px ${colors.cyan}`}}>
				<span style={chipStyle(colors.cyan, 26)}>THE COMPANY’S RESPONSE · ATTRIBUTED</span>
			</div>
			<Honesty text="SISTER AIRCRAFT N215BA · NOT THE ACCIDENT AIRPLANE" style={{left: 72, bottom: 96}} o={lead(f, CUT.statements + 6, 10)} />
			<div style={{position: 'absolute', left: 72, bottom: 56, ...T(26, {color: colors.ink})}}>PHOTO QUINTIN SOLOVIEV · CC BY 4.0 · NOME</div>
			<div style={{position: 'absolute', right: 96, bottom: 110, opacity: lead(f, F.bering157, 8) * (0.6 + 0.4 * lead(f, F.companys159, 8)), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>BERING AIR · NOME</div>
		</AbsoluteFill>
	);
};

// ── V9 · 14:15 the lawsuits: allegations, pending, the company's answer ────────────────────────────────────────
const ShotSuits: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.suits, CUT.rule)}}>
			<Stage
				f={f}
				dim={0.55}
				keys={[
					{frame: CUT.suits, cam: {pos: [-13, 2.4, 10.5], look: [0.4, 2.0, 0], fov: 36}},
					{frame: F.sued160, cam: {pos: [-11.5, 2.6, 9.5], look: [0.4, 2.0, 0], fov: 35}},
					{frame: F.allege161, cam: {pos: [-9.5, 3.6, 11.5], look: [0.2, 2.0, 0], fov: 35}},
					{frame: F.flew161, cam: {pos: [-8.5, 4.0, 12], look: [0.1, 2.0, 0], fov: 35}},
					{frame: F.overloaded161, cam: {pos: [-7.5, 4.6, 12.5], look: [0, 2.0, 0], fov: 35}},
					{frame: F.known161, cam: {pos: [-8.5, 5.0, 13.5], look: [0, 2.0, 0], fov: 35}},
					{frame: F.allegations162, cam: {pos: [-10, 5.5, 15], look: [-0.2, 2.0, 0], fov: 36}},
					{frame: F.august162, cam: {pos: [-11, 5.8, 16.5], look: [-0.2, 2.0, 0], fov: 36}},
					{frame: F.said163, cam: {pos: [-13, 6.0, 18], look: [-0.3, 2.0, 0], fov: 36}},
					{frame: F.legal163, cam: {pos: [-15, 6.5, 20], look: [-0.3, 2.0, 0], fov: 36}},
				]}
			/>
			<div style={{position: 'absolute', left: 72, top: 64, display: 'flex', flexDirection: 'column', gap: 14}}>
				<Pop f={f} at={F.families160} style={{position: 'relative'}}>
					<Parts f={f} parts={[{text: 'NOME SUPERIOR COURT', at: F.families160}, {text: ' · SEVERAL FAMILIES', at: F.victims160}, {text: ' · WRONGFUL DEATH', at: F.wrongful160, tone: colors.amber}, {text: ' · FILED FROM FEB 2026', at: F.sued160}]} />
				</Pop>
				<Pop f={f} at={F.suits161} style={{position: 'relative'}}>
					<Parts f={f} parts={[{text: 'THE COMPLAINTS ALLEGE', at: F.suits161}, {text: ' · KTUU 11 FEB 2026', at: F.negligent161}, {text: ' · NOME NUGGET 18 FEB 2026', at: F.icing161}]} />
				</Pop>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: lead(f, F.allegations162, 10)}}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 52, letterSpacing: 3, color: colors.amber, border: `3px solid ${colors.amber}`, background: 'rgba(10,13,18,0.9)', padding: '12px 30px 8px', transform: `scale(${(bump(f, fps, F.allegations162 + 2, 0.05) * bump(f, fps, F.cases162, 0.03)).toFixed(4)})`}}>
					ALLEGATIONS<span style={{opacity: lead(f, F.pending162, 8)}}> · PENDING</span>
					<span style={{opacity: lead(f, F.august162, 8)}}> AS OF AUG</span>
					<span style={{opacity: lead(f, F.twenty162, 6)}}> 20</span>
					<span style={{opacity: lead(f, F.twentySix162, 6)}}>26</span>
				</span>
			</div>
			<Pop f={f} at={F.bering163} style={{right: 96, bottom: 120}}>
				<Parts f={f} parts={[{text: 'BERING AIR’S PRESIDENT', at: F.bering163}, {text: ' · STATEMENT', at: F.inappropriate163, tone: colors.cyan}, {text: ' · ALASKA PUBLIC · 11 FEB 2026', at: F.respect163}]} />
			</Pop>
			<div style={{position: 'absolute', right: 96, bottom: 186, opacity: lead(f, F.comment163, 8)}}>
				<span style={{...chipStyle(colors.ink, 26), boxShadow: `0 0 ${(12 * pulses(f, [F.comment163, F.families163])).toFixed(1)}px ${colors.cyan}`}}>THE COMPANY’S RESPONSE · ATTRIBUTED</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── V10 · 14:52 the rule as it stands: 14 CFR 135.63(c), eCFR (TRANSCRIPTION) ──────────────────────────────────
const RULE_LINES = [
	'§ 135.63 Recordkeeping requirements.',
	'',
	'(c) For multiengine aircraft, each certificate',
	'holder is responsible for the preparation and',
	'accuracy of a load manifest in duplicate',
	'containing information concerning the loading',
	'of the aircraft. The manifest must be prepared',
	'before each takeoff and must include: [...]',
];
const RULE_PAGE = {w: 1275, h: 900};
const ShotRule: React.FC = () => {
	const f = useCurrentFrame();
	const lx = 120;
	const ly = 200;
	const lh = 64;
	const cw = 0.6 * 36;
	const box = (l: number, c0: number, n: number): {x: number; y: number; w: number; h: number} => ({x: lx + c0 * cw - 6, y: ly + l * lh - 36, w: n * cw + 12, h: 48});
	const content = (
		<div style={{position: 'relative', width: RULE_PAGE.w, height: RULE_PAGE.h, background: colors.paper}}>
			<div style={{position: 'absolute', left: lx, top: 90, fontFamily: mono, fontSize: 24, color: '#334155', letterSpacing: 1}}>TITLE 14 · CHAPTER I · SUBCHAPTER G · PART 135 · SUBPART A</div>
			{RULE_LINES.map((t, i) => (
				<div key={i} style={{position: 'absolute', left: lx, top: ly + i * lh - 36, fontFamily: mono, fontSize: 36, lineHeight: '48px', color: '#0f172a', whiteSpace: 'pre', fontWeight: i === 0 ? 700 : 400}}>
					{t}
				</div>
			))}
		</div>
	);
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.rule, CUT.legs)}}>
			<DocCam
				f={f}
				page={RULE_PAGE}
				content={content}
				from={CUT.rule}
				keys={[
					{x: 60, y: 40, w: 1150, h: 760, at: CUT.rule},
					{x: 70, y: 90, w: 1130, h: 520, at: F.still164},
					{x: 90, y: 170, w: 1020, h: 330, at: F.three164},
					{x: 100, y: 200, w: 900, h: 240, at: F.multiengine164},
				]}
				hl={[
					{...box(2, 4, 3), at: F.for164, draw: 10},
					{...box(2, 8, 11), at: F.multiengine164, draw: 22},
					{...box(2, 20, 9), at: F.aircraft164, draw: 18},
				]}
				rings={[{...box(2, 4, 25), at: F.three164, tone: colors.red}]}
				label="14 CFR 135.63(c) · AS OF 15 DEC 2026"
				source="ECFR.GOV"
				note="TRANSCRIPTION"
				sourcePulse={[F.federal164, F.manifest164, F.begins164]}
			/>
		</AbsoluteFill>
	);
};

// ── V11 · 15:01 thirty-five legs, seven over: the ledger once more (RECONSTRUCTION from Table 3) ─────────────────
const ShotLegs: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.legs, CUT.rows)}}>
			<LedgerStage f={f} from={CUT.legs - 600} />
			<Ledger f={f} on={CUT.legs - 20} tiles={F.thirtyFive165 - 18} red={F.seven166 - 6} both={F.over166 - 6} bars={1e9} paperBars={1e9} gaps={1e9} worst={-1} grey28={1e9} />
			<div style={{position: 'absolute', left: 120, top: 64}}>
				<Parts f={f} parts={[{text: 'N321BA', at: CUT.legs}, {text: ' · 35 LEGS', at: F.legs165, tone: colors.cyan}, {text: ' · 7 OVER', at: F.over166, tone: colors.red}, {text: ' · NTSB AIR-26-05 TABLE 3', at: F.over166 + 30}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── V12 · 15:10 what was written on these rows; the standard to audit against ───────────────────────────────────
const ShotRows: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.rows, CUT.audit)}}>
			<DocCam
				f={f}
				page={PFR}
				content={page('pfr_445.png', PFR.w, PFR.h)}
				from={CUT.rows}
				keys={[
					{x: 200, y: 160, w: 1750, h: 700, at: CUT.rows},
					{x: 900, y: 240, w: 1050, h: 380, at: F.manifest167},
					{x: 1100, y: 330, w: 640, h: 240, at: F.written167},
					{x: 700, y: 200, w: 1250, h: 500, at: F.rows167},
				]}
				hl={[
					{...B445.fuel, at: F.written167},
					{...B445.tow, at: F.rows167 - 6},
				]}
				rings={[{x: 1150, y: 250, w: 760, h: 320, at: F.changed167, tone: colors.amber}]}
				label="PILOT FLIGHT REPORT · 445"
				source="NTSB DOCKET ANC25MA018 · OPS. ATT. 14"
				sourcePulse={[F.required167]}
			/>
		</AbsoluteFill>
	);
};
const ShotAudit: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.audit, CUT.first)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={masked('docs/air_p74.png', LETTER.w, LETTER.h, [[960, 1069]])}
				from={CUT.audit}
				keys={[
					{x: 120, y: 940, w: 1040, h: 240, at: CUT.audit},
					{x: 300, y: 990, w: 860, h: 120, at: F.inspectors168},
					{x: 460, y: 1010, w: 640, h: 90, at: F.audit168},
				]}
				hl={[{x: 489, y: 1038, w: 578, h: 30, at: F.inspectors168, draw: Math.max(20, F.against168 - F.inspectors168)}]}
				rings={[{x: 480, y: 1030, w: 596, h: 46, at: F.standard168, tone: colors.amber}]}
				label="THE NTSB'S CONCLUSION"
				source="NTSB AIR-26-05 · P. 61"
				sourcePulse={[F.given168]}
			/>
		</AbsoluteFill>
	);
};

// ── V13 · 15:20 the first request, 07 DEC 1989 ────────────────────────────────────────────────────────────────
const ShotFirst: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.first, CUT.last)}}>
			<DocCam
				f={f}
				page={P1989}
				content={page('docs/rec_1989.png', P1989.w, P1989.h)}
				from={CUT.first}
				keys={[
					{x: 80, y: 100, w: 1140, h: 700, at: CUT.first},
					{x: 520, y: 220, w: 600, h: 140, at: F.first169},
					{x: 600, y: 240, w: 420, h: 100, at: F.nineteen169},
				]}
				hl={[{x: 690, y: 267, w: 212, h: 31, at: F.nineteen169, draw: 24}]}
				rings={[{x: 584, y: 258, w: 330, h: 48, at: F.eightyNine169, tone: colors.amber}]}
				label="A-89-135 · THE FIRST REQUEST"
				source="NTSB LETTER · 07 DEC 1989"
				sourcePulse={[F.n169, F.asked169]}
			/>
		</AbsoluteFill>
	);
};

// ── V14 · 15:26 the last line, and the channel's name ─────────────────────────────────────────────────────────
const ShotLast: React.FC = () => {
	const f = useCurrentFrame();
	const cam: Cam = camOn(f, [
		{frame: CUT.last, cam: {pos: [11.2, 1.7, 9.0], look: [-0.3, 1.95, 0], fov: 35}},
		{frame: F.apply170, cam: {pos: [12.5, 2.0, 10.2], look: [-0.3, 1.95, 0], fov: 35}},
		{frame: F.single170, cam: {pos: [10.0, 2.2, 7.6], look: [1.6, 1.95, 0], fov: 34}},
		{frame: CUT.outro, cam: {pos: [16, 4.0, 14], look: [-0.3, 1.9, 0], fov: 36}},
	]);
	const [nx, ny] = project(cam, NOSE);
	const ek = lead(f, F.single170, 8) * (1 - prog(f, CUT.outro - 20, CUT.outro));
	const out = prog(f, CUT.outro - 10, CUT.outro + 20);
	const name = lead(f, CUT.outro + 10, 20);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.last, CUT.end)}}>
			<AbsoluteFill style={{filter: `brightness(${(1 - 0.7 * out).toFixed(3)})`}}>
				<Caravan3D width={W} height={H} cam={cam} snowFrame={f} />
			</AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: ek}}>
				<circle cx={nx} cy={ny} r={70 + 14 * flash(f, F.single170, 0)} fill="none" stroke={colors.cyan} strokeWidth={4} />
			</svg>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.still170, 10) * (1 - out)}}>
				<Parts f={f} parts={[{text: '14 CFR 135.63(c)', at: F.still170}, {text: ' · MULTIENGINE ONLY', at: F.apply170, tone: colors.red}, {text: ' · AS OF 15 DEC 2026', at: F.airplanes170}]} />
			</div>
			<div style={{position: 'absolute', left: nx - 520, top: ny - 210, opacity: ek}}>
				<span style={{...chipStyle(colors.cyan, 34), fontWeight: 700}}>
					1 ENGINE<span style={{opacity: lead(f, F.one170, 6)}}> · N321BA</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', opacity: name, fontFamily: sans, fontWeight: 700, fontSize: 64, letterSpacing: 14, color: colors.ink, transform: `translateY(${((1 - name) * 12).toFixed(1)}px)`}}>MARGIN OF ERROR</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} o={1 - out} />
		</AbsoluteFill>
	);
};

const sc = (id: string, from: number, to: number, C: React.FC, cues: SceneDef['cues'] = []): SceneDef => ({id, from: from - 2, to: to === CUT.end ? to : to + 8, C, cues});
export const act5: SceneDef[] = [
	sc('a5-findings', CUT.start + 2, CUT.cause, ShotFindings, [
		{frame: CUT.start, sfx: 'paper_slide', gainDb: -16},
		{frame: F.inputs136, sfx: 'highlighter', gainDb: -16},
		{frame: F.monitor137, sfx: 'highlighter', gainDb: -16},
		{frame: F.recognize138, sfx: 'highlighter', gainDb: -16},
		{frame: F.factors139, sfx: 'relay_click', gainDb: -16},
	]),
	sc('a5-cause', CUT.cause, CUT.weight, ShotCause, [
		{frame: CUT.cause, sfx: 'paper_slide', gainDb: -14},
		{frame: F.pilots141, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-weight', CUT.weight, CUT.contrib, ShotWeight, [{frame: F.also142, sfx: 'highlighter', gainDb: -14}]),
	sc('a5-contrib', CUT.contrib, CUT.three, ShotContrib, [
		{frame: F.contributing143, sfx: 'highlighter', gainDb: -14},
		{frame: F.federal143, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-cause3', CUT.three, CUT.chair, ShotCause3, [
		{frame: CUT.three, sfx: 'paper_slide', gainDb: -16},
		{frame: F.handling144, sfx: 'relay_click', gainDb: -14},
		{frame: F.weight145, sfx: 'relay_click', gainDb: -14},
		{frame: F.company146, sfx: 'relay_click', gainDb: -14},
	]),
	sc('a5-chair', CUT.chair, CUT.since, ShotChair, [
		{frame: CUT.chair, sfx: 'paper_slide', gainDb: -16},
		{frame: F.jennifer147, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-since', CUT.since, CUT.party, ShotSince, [
		{frame: CUT.since, sfx: 'paper_slide', gainDb: -16},
		{frame: F.changed148, sfx: 'highlighter', gainDb: -16},
		{frame: F.f150, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-partycover', CUT.party, CUT.party5, ShotPartyCover, [
		{frame: CUT.party, sfx: 'paper_slide', gainDb: -16},
		{frame: F.april151, sfx: 'highlighter', gainDb: -16},
		{frame: F.division151, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-party', CUT.party5, CUT.letter, ShotParty, [
		{frame: CUT.party5, sfx: 'paper_slide', gainDb: -16},
		{frame: F.recommended152, sfx: 'highlighter', gainDb: -14},
		{frame: F.supported153, sfx: 'highlighter', gainDb: -16},
		{frame: F.thirtyFive153, sfx: 'stamp', gainDb: -14},
	]),
	sc('a5-letter', CUT.letter, CUT.entitled, ShotLetter26, [
		{frame: CUT.letter, sfx: 'paper_slide', gainDb: -16},
		{frame: F.july154, sfx: 'highlighter', gainDb: -18},
		{frame: F.two154, sfx: 'highlighter', gainDb: -16},
		{frame: F.oversight154, sfx: 'highlighter', gainDb: -16},
		{frame: F.reiterated155, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a5-entitled', CUT.entitled, CUT.carol, ShotEntitled, [{frame: F.entitled155, sfx: 'highlighter', gainDb: -14}]),
	sc('a5-carol', CUT.carol, CUT.statements, ShotCarol, [
		{frame: F.reply156, sfx: 'relay_click', gainDb: -16},
		{frame: F.three156, sfx: 'relay_click', gainDb: -16},
	]),
	sc('a5-statements', CUT.statements, CUT.suits, ShotStatements, [
		{frame: CUT.statements, sfx: 'paper_slide', gainDb: -18},
		{frame: F.declined157, sfx: 'relay_click', gainDb: -20},
		{frame: F.week158, sfx: 'relay_click', gainDb: -20},
		{frame: F.email159, sfx: 'relay_click', gainDb: -22},
	]),
	sc('a5-suits', CUT.suits, CUT.rule, ShotSuits, [
		{frame: F.families160, sfx: 'paper_slide', gainDb: -18},
		{frame: F.suits161, sfx: 'relay_click', gainDb: -20},
		{frame: F.allegations162, sfx: 'stamp', gainDb: -14},
		{frame: F.bering163, sfx: 'relay_click', gainDb: -20},
	]),
	sc('a5-rule', CUT.rule, CUT.legs, ShotRule, [
		{frame: CUT.rule, sfx: 'paper_slide', gainDb: -16},
		{frame: F.multiengine164 - 14, sfx: 'highlighter', gainDb: -12},
	]),
	sc('a5-legs', CUT.legs, CUT.rows, ShotLegs, [
		{frame: F.thirtyFive165, sfx: 'quartz_tick', gainDb: -16},
		...[0, 1, 2, 3, 4, 5, 6].map((i) => ({frame: F.seven166 - 6 + i * 4, sfx: 'relay_click' as const, gainDb: -18})),
	]),
	sc('a5-rows', CUT.rows, CUT.audit, ShotRows, [{frame: F.written167 - 14, sfx: 'highlighter', gainDb: -16}]),
	sc('a5-audit', CUT.audit, CUT.first, ShotAudit, [{frame: F.inspectors168, sfx: 'highlighter', gainDb: -14}]),
	sc('a5-first', CUT.first, CUT.last, ShotFirst, [
		{frame: CUT.first, sfx: 'paper_slide', gainDb: -16},
		{frame: F.nineteen169, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a5-last', CUT.last, CUT.end, ShotLast, [{frame: F.single170, sfx: 'relay_click', gainDb: -16}]),
];
export const ACT5_FROM = CUT.start;
export const ACT5_TO = CUT.end;
export const Act5: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{act5
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
void TURN;
