import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {bump, flash, lead} from '../../../../lib/remotion/Kinetic';
import {ease, settle} from '../../../../lib/remotion/motion';
import {Cam, camOn, Caravan3D, project, Vec3} from '../caravan3d';
import {clamp, comma, Honesty, media, mono, Num, prog, T} from '../kit';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT III, THE BOARDROOM: the paper, the ledger, the company's checks, the regulator and the rule asked for four
// times; sentences 42–114 (treatment beats 5:00–10:00; film 3:31–10:16). Every page is the record itself: the pilot
// flight reports (docket Ops. Att. 14), the NTSB's own weight sheet for flight 445 (Ops. Att. 15), the final report's
// pages (AIR-26-05), the NTSB's four recommendation letters (07 DEC 1989, 08 FEB 2000, 21 AUG 2015, 09 AUG 2024,
// ntsb.gov) and, for the FAA's letter of 04 NOV 2024, which has no public scan, a TRANSCRIPTION of the record CAROL
// holds for A-24-018, labelled as one. Real pictures between the pages: Bering Air's hangar at Nome (2018, public
// domain), the sister aircraft N215BA (CC BY 4.0) and the 3D airplane (RECONSTRUCTION). Numbers: claims C03–C08,
// C14–C24, C28, C35, C48, C50–C53, C55, C57, C66–C71, C76, C79, C80, C84, C89, C90, C94, C107.

const W = 1920;
const H = 1080;
const OPEN = hold(41); // Act III opens after the mid-roll pause that closes Act II
const TURN = hold(114); // Act IV opens in the held silence after "took off from Unalakleet"

// ── Cue frames (measured words, vo/timing.json) ─────────────────────────────────────────────────────────────────
const F = {
	// 42–45 the flight report
	report42: wf(42, 'report'),
	four42: wf(42, 'four'),
	companys42: wf(42, "company's"),
	software: wf(42, 'software'),
	figures: wf(42, 'figures'),
	entered: wf(42, 'entered'),
	fuel43: wf(43, 'fuel'),
	thousand43: wf(43, 'thousand'),
	avionics44: wf(44, 'avionics'),
	one44: wf(44, 'one'),
	four44: wf(44, 'four'),
	sixtyFour: wf(44, 'sixty-four'),
	maximum45: wf(45, 'maximum'),
	sixtyTwo45: wf(45, 'sixty-two'),
	// 46–48 the two limits, the paper, the estimate
	higher46: wf(46, 'higher'),
	company46: wf(46, 'company'),
	icing46: wf(46, 'icing'),
	forecast46: wf(46, 'forecast'),
	total47: wf(47, 'total'),
	fortyFour47: wf(47, 'forty-four'),
	n48: wf(48, 'n'),
	about48: wf(48, 'about'),
	seven48: wf(48, 'seven'),
	ninetyEight: wf(48, 'ninety-eight'),
	// 49–51 the first leg
	not49: wf(49, 'not'),
	flight49: wf(49, 'flight'),
	day50: wf(50, 'day'),
	nome50: wf(50, 'nome'),
	paper50: wf(50, 'paper'),
	one50: wf(50, 'one'),
	two50: wf(50, 'two'),
	fuel50: wf(50, 'fuel'),
	avionics51: wf(51, 'avionics'),
	one51: wf(51, 'one'),
	fortyTwo51: wf(51, 'forty-two'),
	// 52–54 the empty weight; how the estimate was built
	every52: wf(52, 'every'),
	manifest52: wf(52, 'manifest'),
	reviewed52: wf(52, 'reviewed'),
	airplane52: wf(52, 'airplane'),
	empty52: wf(52, 'empty'),
	five52: wf(52, 'five'),
	hundred52: wf(52, 'hundred'),
	formula53: wf(53, 'formula'),
	about53: wf(53, 'about'),
	eighteen53: wf(53, 'eighteen'),
	more53: wf(53, 'more'),
	built54: wf(54, 'built'),
	estimate54: wf(54, 'estimate'),
	manifest54: wf(54, 'manifest'),
	data54: wf(54, 'data'),
	avionics54: wf(54, 'avionics'),
	// 55–56 the NTSB's weight sheet
	names55: wf(55, 'names'),
	gaps55: wf(55, 'gaps'),
	fuel55: wf(55, 'fuel'),
	empty55: wf(55, 'empty'),
	sheet56: wf(56, 'sheet'),
	docket56: wf(56, 'docket'),
	rest56: wf(56, 'rest'),
	fly56: wf(56, 'fly'),
	eighty56: wf(56, 'eighty'),
	ninetyTwo56: wf(56, 'ninety-two'),
	fluid56: wf(56, 'fluid'),
	estimated56: wf(56, 'estimated'),
	// 57–60 the ledger
	went57: wf(57, 'went'),
	records57: wf(57, 'records'),
	thirtyFive57: wf(57, 'thirty-five'),
	legs57: wf(57, 'legs'),
	ten57: wf(57, 'ten'),
	seven58: wf(58, 'seven'),
	both58: wf(58, 'both'),
	every59: wf(59, 'every'),
	paper59: wf(59, 'paper'),
	less59: wf(59, 'less'),
	worst60: wf(60, 'worst'),
	four60: wf(60, 'four'),
	// 61–63 Table 3
	flight61: wf(61, 'flight'),
	four61: wf(61, 'four'),
	zero61: wf(61, 'zero'),
	third61: wf(61, 'third'),
	paper62: wf(62, 'paper'),
	seven62: wf(62, 'seven'),
	thirtyNine62: wf(62, 'thirty-nine'),
	avionics62: wf(62, 'avionics'),
	flew63: wf(63, 'flew'),
	one63: wf(63, 'one'),
	higher63: wf(63, 'higher'),
	// 64 the other legs
	other64: wf(64, 'other'),
	twentyEight64: wf(64, 'twenty-eight'),
	report64: wf(64, 'report'),
	figures64: wf(64, 'figures'),
	// 65–67 the NTSB's words
	words65: wf(65, 'words'),
	pattern65: wf(65, 'pattern'),
	manifests65: wf(65, 'manifests'),
	underreported65: wf(65, 'underreported'),
	report66: wf(66, 'report'),
	not66: wf(66, 'not'),
	deliberate66: wf(66, 'deliberate'),
	finding67: wf(67, 'finding'),
	normalization67: wf(67, 'normalization'),
	// 68–74 the company's checks
	companys68: wf(68, "company's"),
	catch68: wf(68, 'catch'),
	part69: wf(69, 'part'),
	thirtyFive69: wf(69, 'thirty-five'),
	rules69: wf(69, 'rules'),
	commuter69: wf(69, 'commuter'),
	require69: wf(69, 'require'),
	safety69: wf(69, 'safety'),
	may69: wf(69, 'may'),
	twentySeven69: wf(69, 'twenty-seven'),
	director70: wf(70, 'director'),
	described70: wf(70, 'described'),
	management70: wf(70, 'management'),
	company70: wf(70, 'company'),
	infantile70: wf(70, 'infantile'),
	avionics71: wf(71, 'avionics'),
	recorded71: wf(71, 'recorded'),
	fuel71: wf(71, 'fuel'),
	existed71: wf(71, 'existed'),
	company71: wf(71, 'company'),
	switched71: wf(71, 'switched'),
	procedures72: wf(72, 'procedures'),
	tools72: wf(72, 'tools'),
	wrote72: wf(72, 'wrote'),
	could72: wf(72, 'could'),
	pattern72: wf(72, 'pattern'),
	flight73: wf(73, 'flight'),
	monitoring73: wf(73, 'monitoring'),
	routine73: wf(73, 'routine'),
	review73: wf(73, 'review'),
	recorded73: wf(73, 'recorded'),
	shown73: wf(73, 'shown'),
	rule74: wf(74, 'rule'),
	one74: wf(74, 'one'),
	// 75–82 the regulator
	certificate76: wf(76, 'certificate'),
	team76: wf(76, 'team'),
	three76: wf(76, 'three'),
	inspectors76: wf(76, 'inspectors'),
	fairbanks76: wf(76, 'fairbanks'),
	about76: wf(76, 'about'),
	twenty76: wf(76, 'twenty'),
	nome76: wf(76, 'nome'),
	grown77: wf(77, 'grown'),
	found77: wf(77, 'found'),
	competitor77: wf(77, 'competitor'),
	ravn77: wf(77, 'ravn'),
	bankrupt77: wf(77, 'bankrupt'),
	twenty77: wf(77, 'twenty'),
	accident77: wf(77, 'accident'),
	fiftyFour77: wf(77, 'fifty-four'),
	pilots77: wf(77, 'pilots'),
	thirty77: wf(77, 'thirty'),
	airplanes77: wf(77, 'airplanes'),
	president78: wf(78, 'president'),
	company78: wf(78, 'company'),
	accepting78: wf(78, 'accepting'),
	communities78: wf(78, 'communities'),
	lost78: wf(78, 'lost'),
	carrier78: wf(78, 'carrier'),
	assessed79: wf(79, 'assessed'),
	risk79: wf(79, 'risk'),
	twentyTwo79: wf(79, 'twenty-two'),
	twentyFive79: wf(79, 'twenty-five'),
	none80: wf(80, 'none'),
	growth80: wf(80, 'growth'),
	risk80: wf(80, 'risk'),
	every81: wf(81, 'every'),
	action81: wf(81, 'action'),
	required81: wf(81, 'required'),
	twentyFour82: wf(82, 'twenty-four'),
	months82: wf(82, 'months'),
	crash82: wf(82, 'crash'),
	took82: wf(82, 'took'),
	enforcement82: wf(82, 'enforcement'),
	against82: wf(82, 'against'),
	bering82: wf(82, 'bering'),
	// 83–88 the inspector
	inspector83: wf(83, 'inspector'),
	flight83: wf(83, 'flight'),
	told83: wf(83, 'told'),
	investigators83: wf(83, 'investigators'),
	checked83: wf(83, 'checked'),
	reviewed84: wf(84, 'reviewed'),
	archived84: wf(84, 'archived'),
	reports84: wf(84, 'reports'),
	passed84: wf(84, 'passed'),
	smell84: wf(84, 'smell'),
	typically84: wf(84, 'typically'),
	dig84: wf(84, 'dig'),
	weight85: wf(85, 'weight'),
	said85: wf(85, 'said'),
	special85: wf(85, 'special'),
	item85: wf(85, 'item'),
	accident85: wf(85, 'accident'),
	observed86: wf(86, 'observed'),
	indications86: wf(86, 'indications'),
	operations86: wf(86, 'operations'),
	chronic86: wf(86, 'chronic'),
	overweight86: wf(86, 'overweight', 1),
	crash87: wf(87, 'crash'),
	told87: wf(87, 'told'),
	believe87: wf(87, 'believe'),
	four87: wf(87, 'four'),
	first87: wf(87, 'first'),
	flight87: wf(87, 'flight', 1),
	certificate87: wf(87, 'certificate'),
	covered88: wf(88, 'covered'),
	six88: wf(88, 'six'),
	workload88: wf(88, 'workload'),
	manageable88: wf(88, 'manageable'),
	// 89–92 the rule
	now89: wf(89, 'now'),
	rule89: wf(89, 'rule'),
	regulation90: wf(90, 'regulation'),
	thirtyFive90: wf(90, 'thirty-five'),
	six90: wf(90, 'six'),
	paragraph90: wf(90, 'paragraph'),
	requires90: wf(90, 'requires'),
	manifest90: wf(90, 'manifest'),
	written90: wf(90, 'written'),
	record90: wf(90, 'record'),
	applies91: wf(91, 'applies'),
	multiengine91: wf(91, 'multiengine'),
	flight92: wf(92, 'flight'),
	one92: wf(92, 'one'),
	engine92: wf(92, 'engine'),
	// 93–104 four letters, three replies
	december93: wf(93, 'december'),
	eightyNine93: wf(93, 'eighty-nine'),
	asked93: wf(93, 'asked'),
	extend93: wf(93, 'extend'),
	single93: wf(93, 'single-engine'),
	replied94: wf(94, 'replied'),
	operators94: wf(94, 'operators'),
	required94: wf(94, 'required'),
	check94: wf(94, 'check'),
	every94: wf(94, 'every'),
	takeoff94: wf(94, 'takeoff'),
	within94: wf(94, 'within'),
	maximum94: wf(94, 'maximum'),
	weight94: wf(94, 'weight'),
	manifest95: wf(95, 'manifest'),
	said95: wf(95, 'said'),
	not95: wf(95, 'not'),
	enhance95: wf(95, 'enhance'),
	effectiveness95: wf(95, 'effectiveness'),
	efficiency95: wf(95, 'efficiency'),
	programs95: wf(95, 'programs'),
	nineteen96: wf(96, 'nineteen'),
	ninetyNine96: wf(96, 'ninety-nine'),
	caravan96: wf(96, 'caravan'),
	crash96: wf(96, 'crash'),
	colorado96: wf(96, 'colorado'),
	killed96: wf(96, 'killed'),
	eight96: wf(96, 'eight'),
	passengers96: wf(96, 'passengers'),
	asked96: wf(96, 'asked'),
	time97: wf(97, 'time'),
	agreed97: wf(97, 'agreed'),
	intent97: wf(97, 'intent'),
	ten98: wf(98, 'ten'),
	proposed98: wf(98, 'proposed'),
	every98: wf(98, 'every'),
	commuter98: wf(98, 'commuter'),
	aircraft98: wf(98, 'aircraft'),
	fourteen99: wf(99, 'fourteen'),
	final99: wf(99, 'final'),
	left99: wf(99, 'left'),
	citing99: wf(99, 'citing'),
	review99: wf(99, 'review'),
	industry99: wf(99, 'industry'),
	cost99: wf(99, 'cost'),
	justification99: wf(99, 'justification'),
	impact99: wf(99, 'impact'),
	own100: wf(100, 'own'),
	requirement100: wf(100, 'requirement'),
	cost100: wf(100, 'cost'),
	eightyTwo100: wf(100, 'eighty-two'),
	dollars100: wf(100, 'dollars'),
	present100: wf(100, 'present'),
	against100: wf(100, 'against'),
	twenty100: wf(100, 'twenty'),
	benefits100: wf(100, 'benefits'),
	fifteen101: wf(101, 'fifteen'),
	asked101: wf(101, 'asked'),
	third101: wf(101, 'third'),
	answered102: wf(102, 'answered'),
	existing102: wf(102, 'existing'),
	training102: wf(102, 'training'),
	crews102: wf(102, 'crews'),
	sufficient102: wf(102, 'sufficient'),
	past102: wf(102, 'past'),
	experience102: wf(102, 'experience'),
	believe102: wf(102, 'believe'),
	successful102: wf(102, 'successful'),
	review103: wf(103, 'review'),
	oversight103: wf(103, 'oversight'),
	instead103: wf(103, 'instead'),
	twenty104: wf(104, 'twenty', 1),
	review104: wf(104, 'review'),
	systemic104: wf(104, 'systemic'),
	said104: wf(104, 'said'),
	assessments104: wf(104, 'assessments'),
	equal104: wf(104, 'equal'),
	immediate104: wf(104, 'immediate'),
	safety104: wf(104, 'safety'),
	manifest104: wf(104, 'manifest'),
	single104: wf(104, 'single-engine'),
	// 105–111 the fourth letter and the reply
	july105: wf(105, 'july'),
	twentyFour105: wf(105, 'twenty-four'),
	asked105: wf(105, 'asked'),
	fourth105: wf(105, 'fourth'),
	november106: wf(106, 'november'),
	twentyFour106: wf(106, 'twenty-four'),
	administrator106: wf(106, 'administrator'),
	wrote106: wf(106, 'wrote'),
	ten107: wf(107, 'ten'),
	letter107: wf(107, 'letter'),
	driven107: wf(107, 'driven'),
	seven107: wf(107, 'seven'),
	eleven107: wf(107, 'eleven'),
	deaths107: wf(107, 'deaths'),
	latest108: wf(108, 'latest'),
	analysis108: wf(108, 'analysis'),
	four108: wf(108, 'four'),
	one108: wf(108, 'one'),
	costs108: wf(108, 'costs'),
	risen108: wf(108, 'risen'),
	pointed109: wf(109, 'pointed'),
	guidance109: wf(109, 'guidance'),
	balance109: wf(109, 'balance'),
	eighteen109: wf(109, 'eighteen'),
	nineteen109: wf(109, 'nineteen'),
	continue109: wf(109, 'continue'),
	surveillance109: wf(109, 'surveillance'),
	operators109: wf(109, "operators'"),
	programs109: wf(109, 'programs'),
	remains110: wf(110, 'remains'),
	letter110: wf(110, 'letter'),
	costBenefit110: wf(110, 'cost-benefit'),
	improved110: wf(110, 'improved'),
	enough110: wf(110, 'enough'),
	rulemaking110: wf(110, 'rulemaking'),
	considered111: wf(111, 'considered'),
	complete111: wf(111, 'complete'),
	// 112–114 voluntary; what the rule adds; ninety-four days
	already112: wf(112, 'already'),
	kept112: wf(112, 'kept'),
	manifests112: wf(112, 'manifests'),
	flights112: wf(112, 'flights'),
	voluntarily112: wf(112, 'voluntarily'),
	rule113: wf(113, 'rule'),
	add113: wf(113, 'add'),
	wrote113: wf(113, 'wrote'),
	required113: wf(113, 'required'),
	inspectors113: wf(113, 'inspectors'),
	audit113: wf(113, 'audit'),
	ninetyFour114: wf(114, 'ninety-four'),
	later114: wf(114, 'later'),
	four114: wf(114, 'four'),
	took114: wf(114, 'took'),
	unalakleet114: wf(114, 'unalakleet'),
	// gap fillers (sync audit): each drives a camera move, a part, a ring or a pulse
	produced42: wf(42, 'produced'),
	one46: wf(46, 'one'),
	one49: wf(49, 'one'),
	n52: wf(52, 'n'),
	f54: wf(54, 'f'),
	two55: wf(55, 'two'),
	deicing56: wf(56, 'de-icing'),
	one59: wf(59, 'one'),
	weights65: wf(65, 'weights'),
	pilots65: wf(65, 'pilots'),
	deviance67: wf(67, 'deviance'),
	u69: wf(69, 'u'),
	flights69: wf(69, 'flights'),
	system69: wf(69, 'system'),
	overseen76: wf(76, 'overseen'),
	rapidly77: wf(77, 'rapidly'),
	assessments80: wf(80, 'assessments'),
	one81: wf(81, 'one'),
	assigned83: wf(83, 'assigned'),
	bering83: wf(83, 'bering'),
	if84: wf(84, 'if'),
	especially86: wf(86, 'especially'),
	called88: wf(88, 'called'),
	four92: wf(92, 'four'),
	n93: wf(93, 'n'),
	aircraft94: wf(94, 'aircraft'),
	weight95: wf(95, 'weight'),
	after96: wf(96, 'after'),
	n96: wf(96, 'n'),
	f99: wf(99, 'f'),
	operational99: wf(99, 'operational'),
	n101: wf(101, 'n'),
	that102: wf(102, 'that', 1),
	not102: wf(102, 'not'),
	regulator75: wf(75, 'regulator?'),
	weight45: wf(45, 'weight'),
	nine45: wf(45, 'nine'),
	day46: wf(46, 'day'),
	nine47: wf(47, 'nine'),
	estimate48: wf(48, 'estimate'),
	first50: wf(50, 'first'),
	overweight58: wf(58, 'overweight'),
	seven59: wf(59, 'seven'),
	fuel59: wf(59, 'fuel'),
	avionics59: wf(59, 'avionics'),
	less62: wf(62, 'less'),
	sixty63: wf(63, 'sixty'),
	obligation78: wf(78, 'obligation'),
	issues104: wf(104, 'issues'),
	f104: wf(104, 'f'),
	n105: wf(105, 'n'),
	f106: wf(106, 'f'),
	agencys109: wf(109, "agency's"),
	said109: wf(109, 'said'),
	single112: wf(112, 'single-engine'),
};

// shot boundaries (absolute frames); a cut lands between words
const CUT = {
	start: OPEN.from + OPEN.frames,
	gauge: sf(46) - 10,
	leg: sf(49) - 8,
	empty: sf(52) - 8,
	sheet: sf(55) - 8,
	ledger: sf(57) - 10,
	table: sf(61) - 10,
	legs28: sf(64) - 8,
	words: sf(65) - 8,
	normal: sf(67) - 8,
	hangar: sf(68) - 8,
	sms: sf(70) - 8,
	g1000: sf(71) - 8,
	latent: sf(72) - 8,
	fdm: sf(73) - 8,
	faa: sf(75) - 8,
	growth: sf(77) - 8,
	obligation: sf(78) - 8,
	chat: sf(79) - 8,
	months: sf(82) - 8,
	paperwork: sf(83) - 8,
	smell: sf(84) - 8,
	first: sf(87) - 8,
	six: sf(88) - 8,
	rule: sf(89) - 8,
	engine: sf(92) - 6,
	desk89: sf(93) - 8,
	reply90: sf(94) - 8,
	colorado: sf(96) - 8,
	nprm: sf(98) - 8,
	third: sf(101) - 8,
	desk15: sf(102) - 8,
	review20: sf(104) - 8,
	desk24: sf(105) - 8,
	faaLetter: sf(107) - 8,
	guidance: sf(109) - 8,
	unlikely: sf(110) - 8,
	voluntary: sf(112) - 10,
	audit: sf(113) - 8,
	days: sf(114) - 8,
	end: TURN.from,
};

// ── Shared pieces ───────────────────────────────────────────────────────────────────────────────────────────────

type Box = {x: number; y: number; w: number; h: number};
type Key = Box & {at: number};
type Hl = Box & {at: number; draw?: number};
type Ring = Box & {at: number; tone?: string};

const fadeIn = (f: number, a: number, n = 8): number => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 8): number => 1 - interpolate(f, [b - n, b], [0, 1], clamp);
/** A shot's opacity: in over 8 frames at its cut, out over the 8 frames after the next cut (a short dissolve). */
const shotO = (f: number, from: number, to: number): number => Math.min(from === CUT.start ? 1 : fadeIn(f, from, 8), to === CUT.end ? 1 : fadeOut(f, to + 8, 8));
export const pulses = (f: number, frames: number[]): number => Math.max(0, ...frames.map((x) => flash(f, x, 0)));
export const chipStyle = (tone: string, size = 30): React.CSSProperties => ({display: 'inline-block', ...T(size, {color: tone}), border: `1px solid ${tone}`, background: 'rgba(10,13,18,0.88)', padding: '6px 14px 4px', whiteSpace: 'nowrap'});

/** A label built part by part, each part arriving on its own word (only arrived parts render). */
export const Parts: React.FC<{f: number; parts: {text: string; at: number; tone?: string}[]; size?: number; border?: string; o?: number}> = ({f, parts, size = 30, border = colors.border, o = 1}) => {
	const k0 = lead(f, parts[0].at, 9) * o;
	if (k0 <= 0) return null;
	return (
		<div style={{display: 'inline-block', fontFamily: mono, fontSize: size, letterSpacing: 1.2, border: `1px solid ${border}`, background: 'rgba(10,13,18,0.88)', padding: '6px 14px 4px', whiteSpace: 'nowrap', opacity: k0}}>
			{parts.map((p, i) => {
				const k = lead(f, p.at, 8);
				if (k <= 0) return null;
				return (
					<span key={i} style={{color: p.tone ?? colors.ink, opacity: k, textShadow: `0 0 ${(14 * flash(f, p.at, 0)).toFixed(1)}px ${p.tone ?? colors.ink}`}}>
						{p.text}
					</span>
				);
			})}
		</div>
	);
};

/** A chip that arrives on its word, bumps, and optionally leaves. */
export const Pop: React.FC<{f: number; at: number; until?: number; style: React.CSSProperties; children: React.ReactNode}> = ({f, at, until, style, children}) => {
	const {fps} = useVideoConfig();
	const o = Math.min(lead(f, at, 9), until === undefined ? 1 : 1 - interpolate(f, [until, until + 10], [0, 1], clamp));
	if (o <= 0) return null;
	return <div style={{position: 'absolute', opacity: o, transform: `translateY(${((1 - Math.min(1, o)) * 12).toFixed(1)}px) scale(${bump(f, fps, at + 2, 0.06).toFixed(4)})`, transformOrigin: '0 50%', ...style}}>{children}</div>;
};

/** A source line, top left, as on every exhibit. */
export const Source: React.FC<{text: string; o?: number; pulse?: number; style?: React.CSSProperties}> = ({text, o = 1, pulse = 0, style}) => (
	<div style={{position: 'absolute', left: 72, top: 64, opacity: o, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${pulse > 0.05 ? colors.amber : colors.border}`, padding: '8px 16px 6px', boxShadow: `0 0 ${(16 * pulse).toFixed(1)}px ${colors.amber}`}), ...style}}>{text}</div>
);

/**
 * A page on the desk under a rostrum camera that travels from one region of the paper to the next, each move landing
 * on its word; between moves it keeps creeping down the page (never a held frame). Yellow highlights draw across
 * lines; rings flash around a figure. Every page lies in the same desk pose (one tilt, one light, one shadow).
 */
export const DocCam: React.FC<{
	f: number;
	page: {w: number; h: number};
	content: React.ReactNode;
	from: number;
	keys: Key[];
	hl?: Hl[];
	rings?: Ring[];
	label: string;
	source: string;
	note?: string;
	sourcePulse?: number[];
	children?: React.ReactNode;
	drift?: number;
}> = ({f, page, content, from, keys, hl = [], rings = [], label, source, note, sourcePulse = [], children, drift = 0.17}) => {
	const {fps} = useVideoConfig();
	const fit = (b: Box): number => Math.min((W * 0.86) / b.w, (H * 0.72) / b.h);
	let s = fit(keys[0]);
	let cx = keys[0].x + keys[0].w / 2;
	let cy = keys[0].y + keys[0].h / 2;
	for (let i = 1; i < keys.length; i++) {
		const k = keys[i];
		const t = interpolate(f, [k.at - 30, k.at], [0, 1], {...clamp, easing: ease.camera});
		if (t <= 0) break;
		s = s * Math.pow(fit(k) / s, t);
		cx += (k.x + k.w / 2 - cx) * t;
		cy += (k.y + k.h / 2 - cy) * t;
	}
	cy += ((f - from) * drift) / s; // ~10 px a second down the paper (long reads pass a smaller drift)
	const arrive = settle(f, fps, from);
	const tilt = 4 + (1 - arrive) * 12;
	const sp = pulses(f, sourcePulse);
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<AbsoluteFill style={{perspective: 1000, perspectiveOrigin: '50% 40%'}}>
				<AbsoluteFill style={{transform: `translateY(${((1 - arrive) * 160).toFixed(1)}px) rotateX(${tilt.toFixed(2)}deg) rotateZ(-1.2deg)`, transformOrigin: '50% 55%'}}>
					<div
						style={{
							position: 'absolute',
							left: 0,
							top: 0,
							width: page.w,
							height: page.h,
							transformOrigin: '0 0',
							transform: `translate(${W / 2 - cx * s}px, ${H / 2 - cy * s}px) scale(${s})`,
							background: colors.paper,
							boxShadow: `0 ${30 / s}px ${80 / s}px rgba(0,0,0,0.55)`,
							overflow: 'hidden',
						}}
					>
						{content}
						<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(118deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%, rgba(15,23,42,0.10) 100%)'}} />
						{hl.map((h, i) => {
							const k = interpolate(f, [h.at - 14, h.at - 14 + (h.draw ?? 22)], [0, 1], {...clamp, easing: ease.draw});
							return k > 0 ? <div key={i} style={{position: 'absolute', left: h.x, top: h.y, width: h.w * k, height: h.h, background: colors.highlight, mixBlendMode: 'multiply'}} /> : null;
						})}
						{rings.map((r, i) => {
							const k = lead(f, r.at, 8);
							if (k <= 0) return null;
							const tone = r.tone ?? colors.amber;
							return <div key={i} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, border: `${(3 / s + (4 / s) * flash(f, r.at, 0)).toFixed(2)}px solid ${tone}`, opacity: k, boxShadow: `0 0 ${(18 * flash(f, r.at, 0)) / s}px ${tone}`}} />;
						})}
					</div>
				</AbsoluteFill>
			</AbsoluteFill>
			{/* the paper passes under a dark band at the top, so a line scrolling up never collides with the label (cut-audit r2) */}
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.94) 0px, rgba(10,13,18,0.7) 120px, rgba(10,13,18,0) 200px)'}} />
			<div style={{position: 'absolute', left: 72, top: 64, opacity: fadeIn(f, from + 6, 14), fontFamily: mono, background: colors.card, border: `1px solid ${sp > 0.05 ? colors.amber : colors.border}`, padding: '10px 18px 8px', display: 'flex', gap: 18, alignItems: 'baseline', boxShadow: `0 0 ${(16 * sp).toFixed(1)}px ${colors.amber}`}}>
				<span style={{fontSize: 26, fontWeight: 700, letterSpacing: 1.5, color: colors.amber}}>{label}</span>
				<span style={{fontSize: 26, letterSpacing: 1, color: colors.ink}}>{source}</span>
				{note ? <span style={{fontSize: 26, letterSpacing: 1, color: colors.amber}}>{note}</span> : null}
			</div>
			{children}
		</AbsoluteFill>
	);
};

export const page = (src: string, w: number, h: number): React.ReactNode => <Img src={media(src)} style={{width: w, height: h, display: 'block'}} />;
/** A page with everything outside the kept bands (page px, top to bottom) dimmed to the desk: the shot reads only the
 *  quoted sentence, never the lines beside it (cropping, PLAYBOOK §9.5; fairness v2 S40). */
export const masked = (src: string, w: number, h: number, keep: [number, number][]): React.ReactNode => {
	const gaps: [number, number][] = [];
	let y = 0;
	for (const [a, b] of keep) {
		if (a > y) gaps.push([y, a]);
		y = Math.max(y, b);
	}
	if (y < h) gaps.push([y, h]);
	return (
		<div style={{position: 'relative', width: w, height: h}}>
			<Img src={media(src)} style={{width: w, height: h, display: 'block'}} />
			{gaps.map(([a, b]) => (
				<div key={a} style={{position: 'absolute', left: 0, top: a, width: w, height: b - a, background: colors.void, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					{/* an elision between two kept passages is marked as one, so it never reads as a glitch (r3 review) */}
					{a > 0 && b < h && b - a >= 36 ? <span style={{fontFamily: mono, fontSize: 24, letterSpacing: 4, color: colors.ink, opacity: 0.85}}>[ … LINES OMITTED … ]</span> : null}
				</div>
			))}
		</div>
	);
};
export const LETTER = {w: 1275, h: 1650};
export const P1989 = {w: 1296, h: 1650};
export const PFR = {w: 1953, h: 2528};

/** The 3D airplane under a camera that moves on its words; dimmed when it is a backdrop. */
export const Stage: React.FC<{f: number; keys: {frame: number; cam: Cam}[]; dim?: number; xray?: number; load?: number; fuel?: number; air?: boolean; snow?: boolean; prop?: number; shift?: number}> = ({f, keys, dim = 1, xray = 0, load = 0, fuel = 0, air = false, snow = true, prop = 0, shift = 0}) => (
	<AbsoluteFill style={{filter: dim < 1 ? `brightness(${dim}) saturate(0.85)` : undefined, transform: shift ? `translateX(${shift}px)` : undefined}}>
		<Caravan3D width={W} height={H} cam={camOn(f, keys)} xray={xray} load={load} fuel={fuel} snowFrame={snow && !air ? f : undefined} prop={prop} air={air ? {frame: f, pitch: 2, speed: 55} : undefined} />
	</AbsoluteFill>
);

/** A page on a mount beside the airplane, with an optional loupe that magnifies one field of the real scan. */
export const Mount: React.FC<{f: number; src: string; pg: {w: number; h: number}; x: number; y: number; w: number; at: number; tilt?: number; out?: number}> = ({f, src, pg, x, y, w, at, tilt = 7, out}) => {
	const k = Math.min(prog(f, at - 14, at + 6), out === undefined ? 1 : 1 - prog(f, out, out + 14));
	if (k <= 0) return null;
	const h = (pg.h / pg.w) * w;
	return (
		<div style={{position: 'absolute', left: x - (1 - k) * (w + 120), top: y, width: w, height: h, opacity: k, transform: `perspective(1000px) rotateY(${tilt}deg) rotateZ(-1.4deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', background: colors.paper}}>
			<Img src={media(src)} style={{width: w, height: h, display: 'block'}} />
		</div>
	);
};
export const Loupe: React.FC<{f: number; src: string; pg: {w: number; h: number}; region: Box; x: number; y: number; scale: number; at: number; label: string; hlAt?: number; ringAt?: number; tone?: string; out?: number}> = ({f, src, pg, region, x, y, scale, at, label, hlAt, ringAt, tone = colors.amber, out}) => {
	const {fps} = useVideoConfig();
	const k = Math.min(lead(f, at, 10), out === undefined ? 1 : 1 - interpolate(f, [out, out + 10], [0, 1], clamp));
	if (k <= 0) return null;
	const w = region.w * scale;
	const h = region.h * scale;
	const hk = hlAt === undefined ? 0 : interpolate(f, [hlAt - 14, hlAt + 8], [0, 1], {...clamp, easing: ease.draw});
	const rk = ringAt === undefined ? 0 : flash(f, ringAt, 0.4) * lead(f, ringAt, 6);
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `scale(${bump(f, fps, at + 2, 0.05).toFixed(4)})`, transformOrigin: '0 0'}}>
			<div style={{position: 'relative', width: w, height: h, overflow: 'hidden', border: `3px solid ${tone}`, boxShadow: `0 0 ${(10 + 20 * rk).toFixed(1)}px ${tone}`, background: colors.paper}}>
				<Img src={media(src)} style={{position: 'absolute', left: -region.x * scale, top: -region.y * scale, width: pg.w * scale, height: pg.h * scale}} />
				{hk > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: w * hk, height: h, background: colors.highlight, mixBlendMode: 'multiply'}} /> : null}
			</div>
			<div style={{marginTop: 8, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '4px 10px 2px', display: 'inline-block'})}}>{label}</div>
		</div>
	);
};

/** A readout box with a rolling figure (the evidence) and its source line. */
export const Readout: React.FC<{f: number; at: number; title: string; keys: {frame: number; value: number}[]; unit?: string; tone?: string; sub?: string; x: number; y: number; size?: number; out?: number}> = ({f, at, title, keys, unit = 'LB', tone = colors.cyan, sub, x, y, size = 92, out}) => {
	const o = Math.min(lead(f, at, 12), out === undefined ? 1 : 1 - interpolate(f, [out, out + 10], [0, 1], clamp));
	if (o <= 0) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: o, background: 'rgba(8,12,18,0.92)', border: `2px solid ${tone}`, padding: '18px 28px 14px'}}>
			<div style={T(28, {color: tone, letterSpacing: 3})}>{title}</div>
			<div style={{marginTop: 2}}>
				<Num f={f} keys={keys} fmt={(v) => comma(v)} size={size} tone={colors.ink} />
				<span style={{fontFamily: mono, fontSize: size * 0.5, color: colors.sub, marginLeft: 14}}>{unit}</span>
			</div>
			{sub ? <div style={T(26, {color: colors.ink, marginTop: 2})}>{sub}</div> : null}
		</div>
	);
};

const LIM_ICE = 8807;
const LIM_MAX = 9062;
/** The weight gauge (hero 1's scale): the icing limit amber, the STC maximum red, a fill, the paper's marker. */
const Gauge: React.FC<{f: number; value: number; x: number; top: number; bottom: number; lo: number; hi: number; ticks: number[]; maxO: number; iceO: number; maxPulse?: number; icePulse?: number; paper?: number; paperO?: number; paperLabel?: string}> = ({f, value, x, top, bottom, lo, hi, ticks, maxO, iceO, maxPulse = 0, icePulse = 0, paper, paperO = 0, paperLabel}) => {
	const gy = (lb: number): number => bottom - ((lb - lo) / (hi - lo)) * (bottom - top);
	const fill = gy(Math.max(lo, Math.min(hi, value)));
	void f;
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
			<rect x={x} y={top} width={44} height={bottom - top} fill="rgba(18,24,36,0.9)" stroke={colors.border} />
			<rect x={x + 6} y={fill} width={32} height={bottom - fill} fill={value > LIM_MAX ? colors.red : value > LIM_ICE ? colors.amber : colors.cyan} opacity={0.85} />
			{ticks.map((v) => (
				<g key={v}>
					<line x1={x + 44} x2={x + 56} y1={gy(v)} y2={gy(v)} stroke={colors.sub} strokeWidth={2} />
					<text x={x + 64} y={gy(v) + 9} fill={colors.ink} fontFamily={mono} fontSize={26}>{comma(v)}</text>
				</g>
			))}
			<g opacity={iceO}>
				<line x1={x - 420} x2={x + 48} y1={gy(LIM_ICE)} y2={gy(LIM_ICE)} stroke={colors.amber} strokeWidth={3 + 3 * icePulse} strokeDasharray="10 7" />
				<rect x={x - 420} y={gy(LIM_ICE) + 8} width={400} height={44} fill="rgba(10,13,18,0.88)" />
				<text x={x - 30} y={gy(LIM_ICE) + 41} fill={colors.amber} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">ICING · 8,807 LB · POH</text>
			</g>
			<g opacity={maxO}>
				<line x1={x - 420} x2={x + 48} y1={gy(LIM_MAX)} y2={gy(LIM_MAX)} stroke={colors.red} strokeWidth={3 + 3 * maxPulse} />
				<rect x={x - 420} y={gy(LIM_MAX) - 52} width={400} height={44} fill="rgba(10,13,18,0.88)" />
				<text x={x - 30} y={gy(LIM_MAX) - 19} fill={colors.red} fontFamily={mono} fontSize={30} fontWeight={700} textAnchor="end">MAX · 9,062 LB · STC</text>
			</g>
			{paper !== undefined && paperO > 0 ? (
				<g opacity={paperO}>
					<polygon points={`${x - 6},${gy(paper)} ${x - 32},${gy(paper) - 14} ${x - 32},${gy(paper) + 14}`} fill={colors.paper} />
					{paperLabel ? (
						<>
							<rect x={x - 330} y={gy(paper) - 22} width={290} height={44} fill="rgba(10,13,18,0.88)" />
							<text x={x - 44} y={gy(paper) + 11} fill={colors.paper} fontFamily={mono} fontSize={28} textAnchor="end">{paperLabel}</text>
						</>
					) : null}
				</g>
			) : null}
		</svg>
	);
};

// Hero cameras on the ramp (world metres; the nose points +X, the right wing +Z)
export const RAMP_FRONT: Cam = {pos: [12.5, 1.4, 9.8], look: [-0.4, 1.95, 0], fov: 36};
export const RAMP_REAR: Cam = {pos: [-13, 2.4, 10.5], look: [0.4, 2.0, 0], fov: 36};
export const RAMP_HIGH: Cam = {pos: [8, 9.5, 13], look: [-0.5, 1.6, 0], fov: 38};

// ── A · 3:31 the flight report for 445, line by line (Ops. Att. 14 p. 3) ────────────────────────────────────────
export const B445 = {
	header: {x: 250, y: 240, w: 940, h: 130},
	block: {x: 1150, y: 250, w: 760, h: 320},
	fuel: {x: 1205, y: 398, w: 130, h: 44},
	mgtow: {x: 1555, y: 350, w: 120, h: 44},
	tow: {x: 1395, y: 484, w: 100, h: 48},
	owe: {x: 1236, y: 346, w: 124, h: 50},
};
const ShotReport: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.start, CUT.gauge)}}>
			<DocCam
				f={f}
				page={PFR}
				content={page('pfr_445.png', PFR.w, PFR.h)}
				from={CUT.start}
				keys={[
					{x: 0, y: 0, w: 1953, h: 1150, at: CUT.start},
					{x: 220, y: 180, w: 1100, h: 330, at: F.report42},
					{x: 240, y: 200, w: 1000, h: 300, at: F.produced42},
					{x: 700, y: 200, w: 1250, h: 450, at: F.figures},
					{x: 900, y: 240, w: 1050, h: 380, at: F.entered},
					{x: 1080, y: 300, w: 640, h: 220, at: F.fuel43},
					{x: 1300, y: 260, w: 640, h: 300, at: F.maximum45},
					{x: 1350, y: 280, w: 560, h: 260, at: F.weight45},
				]}
				hl={[
					{x: 267, y: 256, w: 395, h: 103, at: F.companys42},
					{x: 762, y: 293, w: 399, h: 64, at: F.software},
					{...B445.fuel, at: F.fuel43},
					{...B445.mgtow, at: F.maximum45},
				]}
				rings={[
					{...B445.fuel, at: F.thousand43, tone: colors.amber},
					{...B445.mgtow, at: F.nine45, tone: colors.amber},
					{...B445.mgtow, at: F.sixtyTwo45, tone: colors.amber},
				]}
				label="PILOT FLIGHT REPORT · 445"
				source="NTSB DOCKET ANC25MA018 · OPS. ATT. 14"
			>
				<Pop f={f} at={F.four42} until={F.fuel43 - 10} style={{right: 96, top: 170}}>
					<span style={chipStyle(colors.ink)}>06 FEB 2025 · UNALAKLEET → NOME</span>
				</Pop>
				<Readout f={f} at={F.avionics44} title="FUEL · AVIONICS RECORD" keys={[{frame: F.one44 - 6, value: 0}, {frame: F.sixtyFour + 4, value: 1464}]} sub="G1000 · NTSB AIR-26-05" x={1200} y={680} size={88} out={F.maximum45 - 6} />
				<div style={{position: 'absolute', left: 1200, top: 610, opacity: lead(f, F.four44, 8) * (1 - prog(f, F.maximum45 - 8, F.maximum45)), ...T(26, {color: colors.amber, background: 'rgba(8,12,18,0.92)', border: `1px solid ${colors.amber}`, padding: '6px 14px 4px'})}}>PAPER 1,000 LB</div>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── B · 3:48 the two limits on the airplane's scale; the paper's total; the NTSB's estimate ─────────────────────
const GAUGE_B = {x: 1640, top: 300, bottom: 960, lo: 8600, hi: 10000};
const ShotGauge: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const v = interpolate(f, [F.total47 - 10, F.fortyFour47 + 4, F.about48 - 6, F.ninetyEight + 4], [8600, 9044, 9044, 9798], {...clamp, easing: ease.camera});
	const label = f < F.n48 - 4 ? 'PAPER · FLIGHT REPORT' : 'NTSB ESTIMATE · OPS. ATT. 15';
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.gauge, CUT.leg)}}>
			<Stage
				f={f}
				shift={-420}
				keys={[
					{frame: CUT.gauge, cam: RAMP_REAR},
					{frame: F.icing46, cam: {pos: [-11.5, 2.0, 9.2], look: [0.6, 2.1, 0], fov: 35}},
					{frame: F.n48, cam: {pos: [-10.6, 2.8, 8.8], look: [0.7, 1.95, 0], fov: 34}},
					{frame: F.estimate48, cam: {pos: [-9.8, 3.4, 8.4], look: [0.8, 1.8, 0], fov: 34}},
				]}
				xray={0.35 + 0.3 * lead(f, F.n48, 14)}
				load={interpolate(f, [F.total47 - 10, F.ninetyEight], [0.4, 1], clamp)}
				fuel={0.5 + 0.2 * lead(f, F.n48, 20)}
			/>
			<Gauge f={f} value={v} {...GAUGE_B} ticks={[8600, 9000, 9400, 9800]} maxO={lead(f, F.higher46, 12)} iceO={lead(f, F.icing46, 12)} maxPulse={pulses(f, [F.higher46, F.company46, F.nine47])} icePulse={pulses(f, [F.icing46, F.day46, F.forecast46])} paper={9062} paperO={lead(f, F.one46, 10) * (1 - prog(f, F.total47 - 10, F.total47))} paperLabel="FLIGHT REPORT" />
			<div style={{position: 'absolute', right: 96, top: 72, textAlign: 'right', opacity: lead(f, F.total47 - 6, 12)}}>
				<div style={T(28, {color: f < F.n48 - 4 ? colors.paper : colors.red, letterSpacing: 2})}>{label}</div>
				<Num f={f} keys={[{frame: F.total47 - 10, value: 8600}, {frame: F.fortyFour47 + 4, value: 9044}, {frame: F.about48 - 6, value: 9044}, {frame: F.ninetyEight + 4, value: 9798}]} fmt={(x) => `${comma(x)} LB`} size={92} tone={v > LIM_MAX ? colors.red : colors.ink} />
			</div>
			<Pop f={f} at={F.forecast46} until={F.total47 - 6} style={{left: 96, top: 120}}>
				<span style={chipStyle(colors.amber)}>06 FEB 2025 · ICING FORECAST</span>
			</Pop>
			<div style={{position: 'absolute', right: 96, top: 214, opacity: lead(f, F.seven48, 10), transform: `scale(${bump(f, fps, F.ninetyEight + 4, 0.07).toFixed(4)})`, transformOrigin: '100% 50%'}}>
				<span style={{...chipStyle(colors.red, 40), fontWeight: 700}}>736 LB OVER · 991 OVER ICING</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── C · 4:03 the first leg out of Nome (Ops. Att. 14 p. 2) ──────────────────────────────────────────────────────
const ShotFirstLeg: React.FC = () => {
	const f = useCurrentFrame();
	const fuel = interpolate(f, [F.one51 - 6, F.fortyTwo51 + 4], [0, 1842], {...clamp, easing: ease.camera});
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.leg, CUT.empty)}}>
			<Stage
				f={f}
				keys={[
					{frame: CUT.leg, cam: {pos: [11.2, 3.2, 10.6], look: [-1.6, 2.0, 0], fov: 36}},
					{frame: F.first50, cam: {pos: [10.8, 3.5, 10.2], look: [-1.5, 2.05, 0.2], fov: 35}},
					{frame: F.day50, cam: {pos: [10.4, 3.9, 9.9], look: [-1.4, 2.1, 0.4], fov: 35}},
					{frame: F.nome50, cam: {pos: [9.6, 4.6, 9.2], look: [-1.2, 2.2, 0.8], fov: 35}},
					{frame: F.avionics51, cam: {pos: [6.2, 6.6, 8.0], look: [0.2, 2.6, 2.0], fov: 35}},
				]}
				xray={0.2 + 0.4 * lead(f, F.avionics51, 14)}
				fuel={fuel / 2000}
				load={0.6}
			/>
			<Mount f={f} src="docs/pfr_830.png" pg={PFR} x={96} y={150} w={540} at={F.not49} />
			<Pop f={f} at={F.one49} style={{left: 96, top: 72}}>
				<Parts f={f} parts={[{text: 'FLIGHT 830', at: F.one49}, {text: ' · 06 FEB 2025', at: F.flight49}, {text: ' · PAOM → PAMK', at: F.nome50, tone: colors.cyan}]} />
			</Pop>
			<Loupe f={f} src="docs/pfr_830.png" pg={PFR} region={{x: 1200, y: 395, w: 280, h: 75}} x={700} y={300} scale={2.2} at={F.paper50} hlAt={F.one50} ringAt={F.two50} label="FUEL · PAPER" />
			<Readout f={f} at={F.avionics51} title="FUEL · AVIONICS RECORD" keys={[{frame: F.one51 - 6, value: 0}, {frame: F.fortyTwo51 + 4, value: 1842}]} sub="G1000 · NTSB AIR-26-05" x={1260} y={640} size={84} />
			<div style={{position: 'absolute', left: 96, bottom: 120, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'}), opacity: lead(f, F.fuel50, 10)}}>PILOT FLIGHT REPORT · 830 · NTSB DOCKET · OPS. ATT. 14</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── D · 4:15 the empty weight on every manifest; how the NTSB built its estimate ───────────────────────────────
const ShotEmpty: React.FC = () => {
	const f = useCurrentFrame();
	const gone = prog(f, F.built54 - 8, F.built54 + 14);
	const loadGlow = lead(f, F.manifest54, 10) * (1 + 0.5 * flash(f, F.manifest54, 0));
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.empty, CUT.sheet)}}>
			<Stage
				f={f}
				keys={[
					{frame: CUT.empty, cam: {pos: [10.5, 6.2, 12.5], look: [-0.6, 1.8, 0], fov: 37}},
					{frame: F.reviewed52, cam: {pos: [9.8, 6.5, 11.8], look: [-0.5, 1.85, 0], fov: 36}},
					{frame: F.airplane52, cam: {pos: [9.0, 6.8, 11.0], look: [-0.4, 1.9, 0], fov: 36}},
					{frame: F.built54, cam: {pos: [6.5, 8.6, 9.5], look: [-0.2, 1.8, 0.4], fov: 38}},
					{frame: F.avionics54, cam: {pos: [5.2, 7.6, 8.8], look: [0.2, 2.2, 1.4], fov: 37}},
				]}
				xray={0.25 + 0.35 * lead(f, F.airplane52, 14) + 0.3 * lead(f, F.data54, 10)}
				load={Math.min(1, 0.5 + 0.5 * loadGlow)}
				fuel={0.35 + 0.5 * lead(f, F.avionics54, 12)}
			/>
			<div style={{opacity: 1 - gone}}>
				<Mount f={f} src="docs/pfr_830.png" pg={PFR} x={80} y={150} w={380} at={F.every52} tilt={9} />
				<Mount f={f} src="pfr_445.png" pg={PFR} x={480} y={180} w={380} at={F.manifest52} tilt={9} />
				<Loupe f={f} src="docs/pfr_830.png" pg={PFR} region={{x: 1200, y: 325, w: 280, h: 95}} x={96} y={700} scale={1.8} at={F.empty52} hlAt={F.five52} ringAt={F.hundred52} label="FLIGHT 830 · O.W.E." />
				<Loupe f={f} src="pfr_445.png" pg={PFR} region={{x: 1200, y: 313, w: 280, h: 95}} x={640} y={700} scale={1.8} at={F.empty52 + 6} hlAt={F.five52 + 6} ringAt={F.hundred52} label="FLIGHT 445 · O.W.E." />
				<Pop f={f} at={F.n52} style={{left: 96, top: 72}}>
					<span style={chipStyle(colors.ink, 26)}>PILOT FLIGHT REPORTS · 06 FEB 2025 · OPS. ATT. 14</span>
				</Pop>
			</div>
			<Readout f={f} at={F.formula53} title="OPERATING EMPTY WEIGHT" keys={[{frame: F.formula53, value: 5500}, {frame: F.about53, value: 5500}, {frame: F.eighteen53 + 4, value: 5618}]} tone={colors.amber} sub="GOM FORMULA · NTSB AIR-26-05" x={1180} y={110} size={84} out={F.built54 - 10} />
			<Pop f={f} at={F.more53} until={F.built54 - 10} style={{left: 1180, top: 370}}>
				<span style={{...chipStyle(colors.amber, 40), fontWeight: 700}}>+118 LB · NTSB</span>
			</Pop>
			<Pop f={f} at={F.estimate54} style={{right: 96, top: 96}}>
				<Parts f={f} parts={[{text: 'NTSB ESTIMATE ·', at: F.estimate54}, {text: ' MANIFEST', at: F.manifest54, tone: colors.amber}, {text: ' · FAA DATA', at: F.f54, tone: colors.cyan}, {text: ' · G1000', at: F.avionics54, tone: colors.cyan}]} />
			</Pop>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── E · 4:30 the NTSB's own weight sheet for 445 (docket Ops. Att. 15) ──────────────────────────────────────────
const ROW15 = (y: number): Box => ({x: 178, y: y + 2, w: 580, h: 28});
const ShotSheet: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.sheet, CUT.ledger)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/att15_445.png', LETTER.w, LETTER.h)}
				from={CUT.sheet}
				keys={[
					{x: 120, y: 520, w: 820, h: 330, at: CUT.sheet},
					{x: 120, y: 560, w: 720, h: 260, at: F.fuel55},
					{x: 80, y: 120, w: 1100, h: 900, at: F.sheet56},
					{x: 120, y: 640, w: 720, h: 200, at: F.fly56},
					{x: 480, y: 1150, w: 640, h: 230, at: F.estimated56},
				]}
				hl={[
					{...ROW15(761), at: F.fuel55},
					{...ROW15(624), at: F.empty55},
					{...ROW15(706), at: F.fly56},
					{...ROW15(733), at: F.ninetyTwo56},
					{x: 535, y: 1254, w: 304, h: 28, at: F.estimated56 - 10},
					{x: 535, y: 1281, w: 520, h: 28, at: F.estimated56},
				]}
				rings={[
					{x: 690, y: 700, w: 66, h: 36, at: F.eighty56},
					{x: 690, y: 727, w: 66, h: 36, at: F.deicing56},
					{x: 690, y: 809, w: 66, h: 36, at: F.gaps55, tone: colors.red},
				]}
				label="NTSB WEIGHT SHEET · FLIGHT 445"
				source="DOCKET ANC25MA018 · OPS. ATT. 15 · 24 NOV 2025"
				sourcePulse={[F.names55, F.docket56, F.rest56, F.fluid56]}
			>
				<Pop f={f} at={F.two55} until={F.sheet56 - 10} style={{right: 96, bottom: 96}}>
					<Parts f={f} parts={[{text: 'GAPS ·', at: F.two55}, {text: ' FUEL', at: F.fuel55, tone: colors.cyan}, {text: ' · EMPTY WEIGHT', at: F.empty55, tone: colors.amber}]} />
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── F · 4:41 hero 3, the ledger: 35 legs over ten days; seven over both limits; fuel on paper vs the avionics ────
type Leg = {day: number; flt?: string; red?: boolean};
const DAYS = ['28 JAN', '29 JAN', '30 JAN', '31 JAN', '01 FEB', '02 FEB', '03 FEB', '04 FEB', '05 FEB', '06 FEB'];
// legs by day, from the NTSB's exemplar list (docket Ops. Att. 16) and the three legs of 06 FEB (AIR-26-05);
// red: the seven of Table 3 (AIR-26-05 pp. 27–28)
const LEGS: Leg[] = [
	...[0, 0, 0, 0].map((day) => ({day})),
	{day: 3, flt: '810', red: true},
	{day: 3},
	{day: 3},
	{day: 5},
	{day: 5},
	{day: 5},
	{day: 5, flt: '846', red: true},
	{day: 5},
	{day: 5},
	{day: 5},
	{day: 6},
	{day: 6},
	{day: 6, flt: '4440', red: true},
	{day: 6},
	{day: 6, flt: '8440', red: true},
	{day: 6},
	{day: 7},
	{day: 7},
	{day: 7},
	{day: 8},
	{day: 8},
	{day: 8},
	{day: 8, flt: '3820', red: true},
	{day: 8},
	{day: 8},
	{day: 8},
	{day: 8},
	{day: 8},
	{day: 9, flt: '830', red: true},
	{day: 9},
	{day: 9, flt: '445', red: true},
];
const ROWS: {flt: string; date: string; g1000: number; paper: number; over: number}[] = [
	{flt: '810', date: '31 JAN', g1000: 2040, paper: 1850, over: 424},
	{flt: '846', date: '02 FEB', g1000: 1990, paper: 1900, over: 248},
	{flt: '4440', date: '03 FEB', g1000: 1589, paper: 850, over: 1160},
	{flt: '8440', date: '03 FEB', g1000: 1273, paper: 975, over: 448},
	{flt: '3820', date: '05 FEB', g1000: 1487, paper: 1200, over: 349},
	{flt: '830', date: '06 FEB', g1000: 1842, paper: 1200, over: 781},
	{flt: '445', date: '06 FEB', g1000: 1464, paper: 1000, over: 736},
];
const LG = {x0: 150, col: 162, tw: 138, th: 36, gap: 6, base: 980};
const tilePos = (i: number): {x: number; y: number} => {
	const leg = LEGS[i];
	const n = LEGS.slice(0, i).filter((l) => l.day === leg.day).length;
	return {x: LG.x0 + leg.day * LG.col, y: LG.base - (n + 1) * (LG.th + LG.gap)};
};
const BAR = {base: 500, top: 170, max: 2100, slot0: 330, slot: 205, w: 44};
const barH = (lb: number): number => ((BAR.base - BAR.top) * lb) / BAR.max;

/** The ledger, drawn on the film clock; `phase` frames switch on its states (never more than the record shows). */
export const Ledger: React.FC<{f: number; on: number; tiles: number; red: number; both: number; bars: number; paperBars: number; gaps: number; worst: number; grey28: number; firstSweep?: number; mark445?: number; dimAll?: number; legendAt?: number; legendCyan?: number; legendPaper?: number; legendCount?: number}> = ({f, on, tiles, red, both, bars, paperBars, gaps, worst, grey28, firstSweep, mark445, dimAll = 0, legendAt, legendCyan, legendPaper, legendCount}) => {
	const reds = LEGS.map((l, i) => (l.red ? i : -1)).filter((i) => i >= 0);
	const axisO = lead(f, on, 12);
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.6 * dimAll}}>
			<rect x={100} y={130} width={1720} height={900} fill="rgba(10,13,18,0.62)" opacity={axisO} />
			<line x1={LG.x0 - 10} x2={LG.x0 + 10 * LG.col} y1={LG.base + 4} y2={LG.base + 4} stroke={colors.sub} strokeWidth={2} opacity={axisO} />
			{DAYS.map((d, i) => {
				const flying = LEGS.some((l) => l.day === i);
				return (
					<text key={d} x={LG.x0 + i * LG.col + LG.tw / 2} y={LG.base + 40} fill={flying ? colors.ink : colors.sub} fontFamily={mono} fontSize={26} textAnchor="middle" opacity={lead(f, on + i * 3, 10)}>
						{d}
					</text>
				);
			})}
			{LEGS.map((l, i) => {
				const p = tilePos(i);
				const k = lead(f, tiles + i * 1.2, 8);
				if (k <= 0) return null;
				const ri = reds.indexOf(i);
				const rk = l.red ? lead(f, red + ri * 5, 8) : 0;
				const hatch = !l.red ? lead(f, grey28 + (i % 7) * 2, 10) : 0;
				const sweep = firstSweep !== undefined && l.red && l.flt !== '445' ? flash(f, firstSweep + ri * 7, 0) : 0;
				const is445 = l.flt === '445' && mark445 !== undefined ? lead(f, mark445, 8) : 0;
				const isWorst = l.flt === '4440' ? lead(f, worst, 10) : 0;
				const fill = l.red ? `rgba(239,68,68,${(0.18 + 0.62 * rk + 0.3 * sweep).toFixed(3)})` : `rgba(100,116,139,${(0.22 - 0.08 * hatch).toFixed(3)})`;
				return (
					<g key={i} opacity={k * (1 - 0.55 * (worst > 0 && l.flt !== '4440' ? lead(f, worst, 10) : 0))}>
						<rect x={p.x} y={p.y + (1 - k) * 10} width={LG.tw} height={LG.th} fill={fill} stroke={l.red && rk > 0 ? colors.red : colors.sub} strokeWidth={2 + 3 * (isWorst + is445)} strokeDasharray={hatch > 0.5 ? '6 5' : undefined} />
						{l.red && rk > 0 ? (
							<text x={p.x + LG.tw / 2} y={p.y + 28} fill={colors.ink} fontFamily={mono} fontWeight={700} fontSize={26} textAnchor="middle" opacity={rk}>
								{l.flt}
							</text>
						) : null}
						{l.red ? (
							<g opacity={lead(f, both + ri * 4, 8)}>
								<rect x={p.x + 4} y={p.y + 4} width={8} height={LG.th - 8} fill={colors.amber} />
								<rect x={p.x + 16} y={p.y + 4} width={8} height={LG.th - 8} fill={colors.red} />
							</g>
						) : null}
					</g>
				);
			})}
			{ROWS.map((r, j) => {
				const bk = lead(f, bars + j * 4, 10);
				if (bk <= 0) return null;
				const cx = BAR.slot0 + j * BAR.slot;
				const legIdx = LEGS.findIndex((l) => l.flt === r.flt);
				const tp = tilePos(legIdx);
				const ah = barH(r.g1000) * prog(f, bars + j * 4, bars + j * 4 + 22);
				const ph = barH(r.paper) * prog(f, paperBars + j * 4, paperBars + j * 4 + 22);
				const gk = lead(f, gaps + j * 4, 8);
				const dim = worst > 0 && r.flt !== '4440' ? lead(f, worst, 10) : 0;
				return (
					<g key={r.flt} opacity={bk * (1 - 0.6 * dim)}>
						<line x1={tp.x + LG.tw / 2} y1={tp.y} x2={cx} y2={BAR.base + 52} stroke={colors.red} strokeWidth={1.5} opacity={0.5} />
						<rect x={cx - BAR.w - 4} y={BAR.base - ah} width={BAR.w} height={ah} fill={colors.cyan} opacity={0.9} />
						<rect x={cx + 4} y={BAR.base - ph} width={BAR.w} height={ph} fill={colors.paper} opacity={0.9} />
						<text x={cx} y={BAR.base + 36} fill={colors.ink} fontFamily={mono} fontWeight={700} fontSize={28} textAnchor="middle">{r.flt}</text>
						<text x={cx} y={BAR.base - barH(r.g1000) - 16} fill={colors.amber} fontFamily={mono} fontWeight={700} fontSize={28} textAnchor="middle" opacity={gk}>
							−{comma(r.g1000 - r.paper)}
						</text>
					</g>
				);
			})}
			<g opacity={lead(f, legendAt ?? bars, 10)}>
				<rect x={1500} y={136} width={24} height={24} fill={colors.cyan} opacity={lead(f, legendCyan ?? bars, 8)} />
				<text x={1532} y={158} fill={colors.ink} fontFamily={mono} fontSize={26} opacity={lead(f, legendCyan ?? bars, 8)}>G1000</text>
				<rect x={1650} y={136} width={24} height={24} fill={colors.paper} opacity={lead(f, legendPaper ?? paperBars, 8)} />
				<text x={1682} y={158} fill={colors.ink} fontFamily={mono} fontSize={26} opacity={lead(f, legendPaper ?? paperBars, 8)}>PAPER</text>
				{legendCount !== undefined ? <text x={1500} y={200} fill={colors.red} fontFamily={mono} fontSize={26} opacity={lead(f, legendCount, 8)}>7 OF 7</text> : null}
			</g>
		</svg>
	);
};

export const LedgerStage: React.FC<{f: number; from: number}> = ({f, from}) => (
	<Stage
		f={f}
		dim={0.55}
		keys={[
			{frame: from, cam: RAMP_HIGH},
			{frame: from + 1200, cam: {pos: [5.5, 9.0, 14.5], look: [-0.5, 1.6, 0], fov: 38}},
		]}
		xray={0.3}
		load={1}
		fuel={0.6}
	/>
);

const ShotLedger: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.ledger, CUT.table)}}>
			<LedgerStage f={f} from={CUT.ledger} />
			<Ledger f={f} on={F.records57} tiles={F.thirtyFive57 - 18} red={F.seven58 - 6} both={F.both58 - 6} bars={F.every59} paperBars={F.paper59 - 10} gaps={F.less59 - 6} worst={F.worst60} grey28={1e9} legendAt={F.one59} legendCount={F.seven59} legendPaper={F.fuel59} legendCyan={F.avionics59} />
			<div style={{position: 'absolute', left: 120, top: 64}}>
				<Parts f={f} parts={[{text: 'N321BA', at: F.went57}, {text: ' · 35 LEGS', at: F.legs57, tone: colors.cyan}, {text: ' · 28 JAN – 06 FEB 2025', at: F.ten57}, {text: ' · NTSB', at: F.seven58, tone: colors.red}, {text: ' · 7 > 9,062 LB', at: F.overweight58, tone: colors.red}]} />
			</div>
			<div style={{position: 'absolute', left: 120, bottom: 30, opacity: lead(f, F.less59, 10), ...T(26, {color: colors.ink})}}>
				GAP = G1000 − PAPER, LB · OUR ARITHMETIC FROM TABLE 3
			</div>
			<div style={{position: 'absolute', left: 560, top: 548, opacity: lead(f, F.worst60, 10)}}>
				<span style={{...chipStyle(colors.red), boxShadow: `0 0 ${(14 * flash(f, F.four60, 0)).toFixed(1)}px ${colors.red}`}}>FLIGHT 4440 · 03 FEB 2025</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── G · 5:05 Table 3 itself (AIR-26-05 p. 27) ───────────────────────────────────────────────────────────────────
const ShotTable: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.table, CUT.legs28)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p40.png', LETTER.w, LETTER.h)}
				from={CUT.table}
				keys={[
					{x: 120, y: 760, w: 1040, h: 460, at: CUT.table},
					{x: 140, y: 940, w: 920, h: 200, at: F.four61},
					{x: 480, y: 960, w: 600, h: 160, at: F.paper62},
					{x: 520, y: 980, w: 520, h: 130, at: F.less62},
					{x: 700, y: 960, w: 380, h: 140, at: F.flew63},
					{x: 760, y: 985, w: 300, h: 110, at: F.sixty63},
				]}
				hl={[{x: 158, y: 1039, w: 868, h: 30, at: F.flight61, draw: 30}]}
				rings={[
					{x: 150, y: 1032, w: 290, h: 44, at: F.zero61, tone: colors.red},
					{x: 700, y: 1032, w: 64, h: 44, at: F.paper62, tone: colors.paper},
					{x: 536, y: 1032, w: 72, h: 44, at: F.avionics62, tone: colors.cyan},
					{x: 828, y: 1032, w: 72, h: 44, at: F.one63, tone: colors.red},
				]}
				label="TABLE 3 · OVERWEIGHT FLIGHTS"
				source="NTSB AIR-26-05 · P. 27"
			>
				<Pop f={f} at={F.third61} style={{left: 72, top: 140}}>
					<span style={chipStyle(colors.ink)}>03 FEB 2025 · FLIGHT 4440</span>
				</Pop>
				<div style={{position: 'absolute', right: 96, bottom: 110, opacity: lead(f, F.seven62, 10), background: 'rgba(8,12,18,0.92)', border: `2px solid ${colors.amber}`, padding: '14px 24px 10px', textAlign: 'right'}}>
					<div style={T(28, {color: colors.ink})}>
						<span style={{color: colors.cyan}}>1,589</span> − 850 =
					</div>
					<Num f={f} keys={[{frame: F.seven62 - 6, value: 0}, {frame: F.thirtyNine62 + 4, value: 739}]} fmt={(x) => `${comma(x)} LB`} size={72} tone={colors.amber} />
					<div style={T(26, {color: colors.sub})}>OUR ARITHMETIC</div>
				</div>
				<Pop f={f} at={F.higher63} style={{right: 96, bottom: 330}}>
					<span style={{...chipStyle(colors.red, 34), fontWeight: 700}}>+1,160 LB OVER 9,062</span>
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── H · 5:19 the other twenty-eight legs ────────────────────────────────────────────────────────────────────────
const ShotLegs28: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.legs28, CUT.words)}}>
			<LedgerStage f={f} from={CUT.ledger} />
			<Ledger f={f} on={-1e9} tiles={-1e9} red={-1e9} both={-1e9} bars={1e9} paperBars={1e9} gaps={1e9} worst={-1} grey28={F.twentyEight64 - 10} dimAll={0.5 * prog(f, F.figures64 - 6, F.figures64 + 10)} />
			<div style={{position: 'absolute', left: 120, top: 64}}>
				<Parts f={f} parts={[{text: 'TABLE 3 ·', at: F.other64}, {text: ' 7 OF 35 LEGS', at: F.twentyEight64, tone: colors.red}, {text: ' · NTSB AIR-26-05', at: F.report64}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── I · 5:23 the NTSB's words (AIR-26-05 p. x, the summary; p. 52, the analysis) ────────────────────────────────
const ShotWords: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.words, CUT.normal)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p11.png', LETTER.w, LETTER.h)}
				from={CUT.words}
				keys={[
					{x: 100, y: 1060, w: 1080, h: 420, at: CUT.words},
					{x: 130, y: 1180, w: 960, h: 200, at: F.pattern65},
					{x: 150, y: 1200, w: 920, h: 170, at: F.manifests65},
					{x: 130, y: 1220, w: 900, h: 150, at: F.weights65},
					{x: 100, y: 1100, w: 1100, h: 360, at: F.report66},
					{x: 100, y: 1000, w: 1100, h: 500, at: F.deliberate66},
				]}
				hl={[
					{x: 322, y: 1262, w: 671, h: 30, at: F.pattern65, draw: 40},
					{x: 146, y: 1292, w: 288, h: 30, at: F.underreported65},
				]}
				rings={[{x: 140, y: 1285, w: 300, h: 44, at: F.pilots65, tone: colors.amber}]}
				label="NTSB · EXECUTIVE SUMMARY"
				source="NTSB AIR-26-05 · EXECUTIVE SUMMARY"
				sourcePulse={[F.words65, F.not66]}
			/>
		</AbsoluteFill>
	);
};
const ShotNormal: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.normal, CUT.hangar)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p65.png', LETTER.w, LETTER.h)}
				from={CUT.normal}
				keys={[
					{x: 100, y: 760, w: 1100, h: 380, at: CUT.normal},
					{x: 300, y: 920, w: 760, h: 200, at: F.normalization67},
				]}
				hl={[{x: 438, y: 1013, w: 468, h: 30, at: F.normalization67}]}
				rings={[{x: 140, y: 990, w: 990, h: 74, at: F.finding67, tone: colors.amber}, {x: 432, y: 1006, w: 480, h: 44, at: F.deviance67, tone: colors.red}]}
				label="FINDING"
				source="NTSB AIR-26-05 · P. 52"
			/>
		</AbsoluteFill>
	);
};

// ── J · 5:36 Bering Air's hangar at Nome (2018, public domain); the SMS rule ──────────────────────────────────
export const HANGAR = {w: 1024, h: 768, crop: 960}; // the source is cropped at x 960: a person at the right edge stays out of frame
// 1024 px wide, so it goes on a mount (never blown up to the full frame), over a blurred copy of itself
const ShotHangar: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const keys = [
		{at: CUT.hangar, k: 1.0, x: 0, y: 0},
		{at: F.companys68, k: 1.06, x: 90, y: 40},
		{at: F.catch68, k: 1.1, x: -110, y: -10},
		{at: F.u69, k: 1.07, x: -20, y: 20},
		{at: F.rules69, k: 1.05, x: -40, y: 10},
		{at: F.flights69, k: 1.08, x: 30, y: 0},
		{at: F.require69, k: 1.09, x: -70, y: 0},
	];
	let k = keys[0].k;
	let dx = keys[0].x;
	let dy = keys[0].y;
	for (let i = 1; i < keys.length; i++) {
		const t = interpolate(f, [keys[i].at - 30, keys[i].at], [0, 1], {...clamp, easing: ease.camera});
		if (t <= 0) break;
		k += (keys[i].k - k) * t;
		dx += (keys[i].x - dx) * t;
		dy += (keys[i].y - dy) * t;
	}
	k *= 1 + 0.00015 * (f - CUT.hangar);
	const mw = 1240;
	const mh = (HANGAR.h / HANGAR.crop) * mw;
	const ps = mw / HANGAR.crop;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.hangar, CUT.sms), overflow: 'hidden'}}>
			<Img src={media('hangar_nome.jpg')} style={{position: 'absolute', left: -80, top: -60, width: W + 160, height: H + 120, objectFit: 'cover', filter: 'blur(22px) brightness(0.32) saturate(0.8)'}} />
			<div style={{position: 'absolute', left: (W - mw) / 2 - 120, top: (H - mh) / 2 + 20, width: mw, height: mh, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.65)', border: `1px solid ${colors.border}`}}>
				<Img src={media('hangar_nome.jpg')} style={{position: 'absolute', left: 0, top: 0, width: HANGAR.w * ps, height: HANGAR.h * ps, transformOrigin: '50% 50%', transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${k.toFixed(4)})`, filter: 'brightness(0.86) saturate(0.92)'}} />
			</div>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 25%, rgba(10,13,18,0) 70%, rgba(10,13,18,0.6) 100%)'}} />
			<div style={{position: 'absolute', left: 72, top: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>BERING AIR HANGAR · NOME · FILE PHOTO 30 OCT 2018</div>
			<Pop f={f} at={F.part69} style={{left: 72, top: 150}}>
				<Parts f={f} parts={[{text: '14 CFR PART 1', at: F.part69}, {text: '35', at: F.thirtyFive69, tone: colors.cyan}, {text: ' · SMS RULE', at: F.safety69, tone: colors.amber}]} />
			</Pop>
			<div style={{position: 'absolute', right: 96, top: 150, opacity: lead(f, F.system69, 10), transform: `scale(${bump(f, fps, F.twentySeven69 + 2, 0.06).toFixed(4)})`, transformOrigin: '100% 50%'}}>
				<span style={{...chipStyle(colors.amber, 44), fontWeight: 700}}>
					REQUIRED FROM 28 {f >= F.may69 ? 'MAY' : '···'} {f >= F.twentySeven69 - 4 ? '2027' : '····'}
				</span>
			</div>
			<div style={{position: 'absolute', left: 72, bottom: 52, ...T(26, {color: colors.ink, textShadow: '0 1px 4px #0a0d12'})}}>PHOTO U.S. HOUSE OF REPRESENTATIVES · PUBLIC DOMAIN · VIA WIKIMEDIA COMMONS</div>
			<div style={{position: 'absolute', right: 96, bottom: 52, opacity: lead(f, F.commuter69, 10), ...T(26, {color: colors.ink, textShadow: '0 1px 4px #0a0d12'})}}>NTSB AIR-26-05 · P. 35</div>
		</AbsoluteFill>
	);
};

// ── K · 5:47 "infantile stages" (AIR-26-05 p. 35) ───────────────────────────────────────────────────────────────
const ShotSms: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.sms, CUT.g1000)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p48.png', LETTER.w, LETTER.h)}
				from={CUT.sms}
				keys={[
					{x: 120, y: 300, w: 1060, h: 380, at: CUT.sms},
					{x: 160, y: 330, w: 920, h: 150, at: F.described70},
					{x: 160, y: 470, w: 980, h: 200, at: F.company70},
					{x: 600, y: 520, w: 560, h: 130, at: F.infantile70},
				]}
				hl={[
					{x: 221, y: 368, w: 791, h: 30, at: F.management70},
					{x: 832, y: 581, w: 199, h: 30, at: F.infantile70},
				]}
				rings={[{x: 826, y: 574, w: 212, h: 44, at: F.infantile70 + 12, tone: colors.amber}]}
				label="DIRECTOR OF SAFETY · INTERVIEW"
				source="NTSB AIR-26-05 · P. 35"
				sourcePulse={[F.director70]}
			/>
		</AbsoluteFill>
	);
};

// ── L · 5:53 the avionics recorded because the company switched the recording on ────────────────────────────────
const ShotG1000: React.FC = () => {
	const f = useCurrentFrame();
	const rec = lead(f, F.switched71, 8);
	const blink = rec > 0 ? 0.55 + 0.45 * Math.cos((f - F.switched71) / 9) : 0;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.g1000, CUT.latent)}}>
			<Stage
				f={f}
				keys={[
					{frame: CUT.g1000, cam: {pos: [6.0, 7.2, 9.6], look: [0.6, 2.5, 2.2], fov: 38}},
					{frame: F.fuel71, cam: {pos: [4.8, 6.6, 8.0], look: [0.4, 2.6, 2.6], fov: 36}},
					{frame: F.company71, cam: {pos: [4.4, 4.2, 4.6], look: [1.6, 2.2, 0.2], fov: 34}},
				]}
				xray={0.5}
				fuel={0.2 + 0.6 * lead(f, F.fuel71, 14)}
				load={0.5}
			/>
			<div style={{position: 'absolute', left: 96, top: 120, width: 640, background: 'rgba(8,12,18,0.92)', border: `2px solid ${colors.cyan}`, padding: '20px 28px 16px', opacity: lead(f, F.avionics71, 12)}}>
				<div style={T(28, {color: colors.cyan, letterSpacing: 3})}>G1000 · DATA LOG</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}>
					<div style={{width: 34, height: 34, borderRadius: 17, background: colors.red, opacity: blink, boxShadow: `0 0 ${(18 * blink).toFixed(1)}px ${colors.red}`}} />
					<span style={{fontFamily: mono, fontWeight: 700, fontSize: 56, color: rec > 0 ? colors.ink : colors.sub}}>{rec > 0 ? 'ON · SD CARD' : 'OFF'}</span>
				</div>
				<div style={{...T(28, {color: colors.ink}), marginTop: 12, opacity: lead(f, F.recorded71, 10)}}>
					FUEL · <Num f={f} keys={[{frame: F.recorded71, value: 0}, {frame: F.existed71, value: 1464}]} fmt={(x) => `${comma(x)} LB`} size={28} tone={colors.cyan} /> · FLIGHT 445
				</div>
			</div>
			<div style={{position: 'absolute', left: 96, top: 420, opacity: lead(f, F.company71, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>ENABLED BY THE OPERATOR · NTSB AIR-26-05</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── M · 5:59 "could not detect the latent pattern" (AIR-26-05 p. 55) ────────────────────────────────────────────
const ShotLatent: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.latent, CUT.fdm)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p68.png', LETTER.w, LETTER.h)}
				from={CUT.latent}
				keys={[
					{x: 120, y: 820, w: 1060, h: 320, at: CUT.latent},
					{x: 140, y: 950, w: 980, h: 160, at: F.procedures72},
					{x: 140, y: 990, w: 980, h: 130, at: F.tools72},
					{x: 140, y: 1010, w: 700, h: 110, at: F.could72},
				]}
				hl={[
					{x: 955, y: 1043, w: 117, h: 30, at: F.could72, draw: 14},
					{x: 146, y: 1073, w: 290, h: 30, at: F.pattern72 - 6},
				]}
				label="ANALYSIS"
				source="NTSB AIR-26-05 · P. 55"
				sourcePulse={[F.wrote72]}
			/>
		</AbsoluteFill>
	);
};

// ── N · 6:04 what a flight data monitoring program would have compared (the seven, over the flying airplane) ────
const ShotFdm: React.FC = () => {
	const f = useCurrentFrame();
	const scan = prog(f, F.review73 - 6, F.shown73);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.fdm, CUT.faa)}}>
			<Stage f={f} air dim={0.5} keys={[{frame: CUT.fdm, cam: {pos: [-16, 5.2, 27], look: [-0.6, 2.4, 0], fov: 34}}, {frame: CUT.faa, cam: {pos: [-14, 4.6, 24], look: [-0.6, 2.4, 0], fov: 34}}]} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: (1 - 0.55 * prog(f, F.rule74 - 6, F.rule74 + 12)) * lead(f, F.flight73, 12)}}>
				<rect x={180} y={180} width={1560} height={640} fill="rgba(10,13,18,0.7)" stroke={colors.border} />
				{ROWS.map((r, j) => {
					const cx = 330 + j * 210;
					const base = 700;
					const k = 380 / 2100;
					const glow = flash(f, F.recorded73 + j * 3, 0);
					const red = lead(f, F.shown73 + j * 3, 8);
					return (
						<g key={r.flt} opacity={lead(f, F.monitoring73 + j * 4, 10)}>
							<rect x={cx - 48} y={base - r.g1000 * k} width={44} height={r.g1000 * k} fill={colors.cyan} opacity={0.75 + 0.25 * glow} />
							<rect x={cx + 4} y={base - r.paper * k} width={44} height={r.paper * k} fill={colors.paper} opacity={0.85} />
							<rect x={cx + 4} y={base - r.g1000 * k} width={44} height={(r.g1000 - r.paper) * k} fill={colors.red} opacity={0.7 * red} />
							<text x={cx} y={base + 40} fill={colors.ink} fontFamily={mono} fontWeight={700} fontSize={28} textAnchor="middle">{r.flt}</text>
						</g>
					);
				})}
				<line x1={200 + 1520 * scan} x2={200 + 1520 * scan} y1={200} y2={760} stroke={colors.amber} strokeWidth={3} opacity={scan > 0 && scan < 1 ? 0.9 : 0} />
				<text x={210} y={232} fill={colors.ink} fontFamily={mono} fontSize={28} opacity={lead(f, F.routine73, 10)}>FUEL, LB · G1000 vs FLIGHT REPORT · TABLE 3</text>
			</svg>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.flight73, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>
				FLIGHT DATA MONITORING · THE COMPARISON THE NTSB DESCRIBES · AIR-26-05 P. 55
			</div>
			<div style={{position: 'absolute', left: 72, bottom: 64, opacity: lead(f, F.one74, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>NTSB A-16-34 · A-16-35 · FDM NOT REQUIRED FOR PART 135</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── O · 6:10 the regulator: three inspectors, about 520 miles away ─────────────────────────────────────────────
const ShotFaa: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.faa, CUT.growth)}}>
			<Stage
				f={f}
				air
				dim={0.85}
				keys={[
					{frame: CUT.faa, cam: {pos: [-14, 4.0, 20], look: [-0.6, 2.3, 0], fov: 34}},
					{frame: F.regulator75, cam: {pos: [-12.5, 3.7, 18], look: [-0.5, 2.3, 0], fov: 34}},
					{frame: F.certificate76, cam: {pos: [-10, 3.2, 15], look: [-0.4, 2.3, 0], fov: 34}},
					{frame: F.overseen76, cam: {pos: [-11, 3.8, 16.5], look: [-0.5, 2.3, 0], fov: 34}},
					{frame: F.fairbanks76, cam: {pos: [-18, 6.5, 26], look: [-1.0, 2.0, 0], fov: 36}},
				]}
			/>
			<div style={{position: 'absolute', left: 96, top: 120, opacity: lead(f, F.team76, 10)}}>
				<Parts f={f} parts={[{text: 'FAA ·', at: F.team76}, {text: ' 3 INSPECTORS', at: F.three76, tone: colors.cyan}, {text: ' · FAIRBANKS FSDO', at: F.fairbanks76}]} size={34} />
			</div>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: lead(f, F.three76, 10)}}>
				{[0, 1, 2].map((i) => (
					<circle key={i} cx={130 + i * 56} cy={240} r={18} fill={colors.cyan} opacity={lead(f, F.three76 + i * 5, 6) * (0.7 + 0.3 * flash(f, F.inspectors76, 0))} />
				))}
			</svg>
			<div style={{position: 'absolute', right: 96, bottom: 120, textAlign: 'right', opacity: lead(f, F.about76, 12), background: 'rgba(8,12,18,0.9)', border: `2px solid ${colors.amber}`, padding: '16px 26px 12px'}}>
				<div style={T(28, {color: colors.amber, letterSpacing: 2})}>FAIRBANKS → NOME</div>
				<Num f={f} keys={[{frame: F.about76, value: 0}, {frame: F.twenty76 + 4, value: 520}]} fmt={(x) => `~${comma(x)} MI`} size={88} tone={colors.ink} />
				<div style={T(26, {color: colors.ink, opacity: lead(f, F.nome76, 8)})}>837 KM · NTSB AIR-26-05</div>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── P · 6:20 the growth after Ravn Alaska's bankruptcy (the sister aircraft at Nome) ───────────────────────────
const N215 = {w: 4032, h: 2520};
const ShotGrowth: React.FC = () => {
	const f = useCurrentFrame();
	const t = prog(f, CUT.growth, CUT.obligation + 20);
	const k = interpolate(t, [0, 1], [0.52, 0.6]);
	const cx = interpolate(t, [0, 1], [1900, 2500]);
	const cy = interpolate(t, [0, 1], [1280, 1300]);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.growth, CUT.obligation), overflow: 'hidden'}}>
			<Img src={media('n215ba.jpg')} style={{position: 'absolute', left: 0, top: 0, width: N215.w, height: N215.h, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * k}px, ${H / 2 - cy * k}px) scale(${k})`, filter: 'brightness(0.8) saturate(0.85)'}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.6) 0%, rgba(10,13,18,0) 30%, rgba(10,13,18,0) 62%, rgba(10,13,18,0.7) 100%)'}} />
			<Pop f={f} at={F.ravn77} style={{left: 72, top: 64}}>
				<Parts f={f} parts={[{text: 'RAVN ALASKA', at: F.ravn77}, {text: ' · BANKRUPT', at: F.bankrupt77, tone: colors.amber}, {text: ' 2020', at: F.twenty77, tone: colors.amber}]} size={34} />
			</Pop>
			<div style={{position: 'absolute', right: 96, top: 64}}>
				<Parts f={f} parts={[{text: 'NTSB AIR-26-05', at: F.grown77}, {text: ' · PP. 28, 56', at: F.rapidly77}, {text: ' · GROWTH FROM 2020', at: F.found77, tone: colors.cyan}]} size={26} />
			</div>
			<div style={{position: 'absolute', left: 96, bottom: 190, display: 'flex', gap: 40, opacity: lead(f, F.accident77, 10)}}>
				<div style={{background: 'rgba(8,12,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '12px 24px 8px'}}>
					<Num f={f} keys={[{frame: F.accident77, value: 0}, {frame: F.fiftyFour77 + 4, value: 54}]} fmt={(x) => comma(x)} size={88} tone={colors.ink} />
					<div style={T(28, {color: colors.cyan, opacity: lead(f, F.pilots77, 8)})}>PILOTS</div>
				</div>
				<div style={{background: 'rgba(8,12,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '12px 24px 8px', opacity: lead(f, F.thirty77 - 8, 8)}}>
					<Num f={f} keys={[{frame: F.thirty77 - 8, value: 0}, {frame: F.thirty77 + 6, value: 30}]} fmt={(x) => comma(x)} size={88} tone={colors.ink} />
					<div style={T(28, {color: colors.cyan, opacity: lead(f, F.airplanes77, 8)})}>AIRPLANES</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 96, top: 150, opacity: lead(f, F.competitor77, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>BERING AIR · BY 06 FEB 2025</div>
			<Honesty text="SISTER AIRCRAFT N215BA · NOT THE ACCIDENT AIRPLANE" style={{left: 72, bottom: 96}} />
			<div style={{position: 'absolute', left: 72, bottom: 52, ...T(26, {color: colors.ink, textShadow: '0 1px 4px #0a0d12'})}}>PHOTO QUINTIN SOLOVIEV · CC BY 4.0 · NOME</div>
		</AbsoluteFill>
	);
};

// ── Q · 6:32 the president's words (AIR-26-05 p. 29) ───────────────────────────────────────────────────────────
const ShotObligation: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.obligation, CUT.chat)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p42.png', LETTER.w, LETTER.h)}
				from={CUT.obligation}
				keys={[
					{x: 120, y: 160, w: 1060, h: 340, at: CUT.obligation},
					{x: 150, y: 250, w: 960, h: 150, at: F.company78},
					{x: 140, y: 230, w: 1000, h: 190, at: F.obligation78},
					{x: 150, y: 270, w: 960, h: 130, at: F.communities78},
				]}
				hl={[
					{x: 564, y: 301, w: 418, h: 30, at: F.accepting78, draw: 26},
					{x: 146, y: 331, w: 572, h: 30, at: F.communities78, draw: 30},
				]}
				rings={[{x: 140, y: 324, w: 584, h: 44, at: F.carrier78, tone: colors.amber}]}
				label="PRESIDENT · INTERVIEW"
				source="NTSB AIR-26-05 · P. 29"
				sourcePulse={[F.president78, F.lost78]}
			/>
		</AbsoluteFill>
	);
};

// ── R · 6:39 the risk assessments, 2022–2025 (AIR-26-05 p. 40) ──────────────────────────────────────────────────
const ShotChat: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.chat, CUT.months)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p53.png', LETTER.w, LETTER.h)}
				from={CUT.chat}
				keys={[
					{x: 120, y: 640, w: 1060, h: 320, at: CUT.chat},
					{x: 140, y: 690, w: 1000, h: 200, at: F.risk79},
					{x: 140, y: 740, w: 1000, h: 170, at: F.assessments80},
					{x: 140, y: 770, w: 1000, h: 140, at: F.growth80},
					{x: 140, y: 760, w: 1000, h: 110, at: F.action81},
				]}
				hl={[
					{x: 577, y: 811, w: 470, h: 30, at: F.growth80, draw: 26},
					{x: 146, y: 841, w: 256, h: 30, at: F.risk80},
					{x: 948, y: 781, w: 118, h: 30, at: F.every81, draw: 12},
					{x: 146, y: 811, w: 333, h: 30, at: F.action81},
				]}
				rings={[{x: 942, y: 774, w: 130, h: 44, at: F.one81, tone: colors.amber}]}
				label="FAA OVERSIGHT · CHAT ASSESSMENTS"
				source="NTSB AIR-26-05 · PP. 40, 57"
				sourcePulse={[F.assessed79]}
			>
				<div style={{position: 'absolute', right: 96, top: 170, opacity: lead(f, F.twentyTwo79, 10)}}>
					<span style={{...chipStyle(colors.ink, 34), fontWeight: 700}}>
						2022 → {Math.round(interpolate(f, [F.twentyTwo79, F.twentyFive79 + 4], [2022, 2025], clamp))}
					</span>
				</div>
				<div style={{position: 'absolute', right: 96, bottom: 100, opacity: lead(f, F.none80, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>CHAT: CERTIFICATE HOLDER ASSESSMENT TOOL</div>
				<div style={{position: 'absolute', right: 96, bottom: 160, opacity: lead(f, F.required81, 8)}}>
					<span style={{...chipStyle(colors.amber, 30), fontWeight: 700}}>RISK PROFILE UNCHANGED</span>
				</div>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── S · 6:50 twenty-four months, no enforcement action ──────────────────────────────────────────────────────────
const ShotMonths: React.FC = () => {
	const f = useCurrentFrame();
	const fill = prog(f, F.twentyFour82 - 10, F.crash82 + 6);
	const x0 = 260;
	const x1 = 1660;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.months, CUT.paperwork)}}>
			<Stage f={f} dim={0.6} keys={[{frame: CUT.months, cam: RAMP_FRONT}, {frame: CUT.paperwork + 10, cam: {pos: [11.4, 1.6, 9.0], look: [-0.6, 1.95, 0], fov: 35}}]} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
				<rect x={x0 - 40} y={700} width={x1 - x0 + 80} height={230} fill="rgba(10,13,18,0.78)" opacity={lead(f, F.twentyFour82, 10)} />
				{Array.from({length: 25}, (_, i) => (
					<line key={i} x1={x0 + ((x1 - x0) * i) / 24} x2={x0 + ((x1 - x0) * i) / 24} y1={790} y2={i % 6 === 0 ? 830 : 812} stroke={colors.sub} strokeWidth={2} opacity={lead(f, F.twentyFour82 + i, 6)} />
				))}
				<rect x={x0} y={760} width={(x1 - x0) * fill} height={22} fill={colors.cyan} opacity={0.8} />
				<text x={x0} y={870} fill={colors.ink} fontFamily={mono} fontSize={28} opacity={lead(f, F.months82, 8)}>FEB 2023</text>
				<text x={x1} y={870} fill={colors.red} fontFamily={mono} fontSize={28} textAnchor="end" opacity={lead(f, F.crash82, 8)}>06 FEB 2025</text>
				<text x={(x0 + x1) / 2} y={740} fill={colors.ink} fontFamily={mono} fontSize={30} textAnchor="middle" opacity={lead(f, F.months82, 8)}>24 MONTHS · SAS RECORDS</text>
			</svg>
			<div style={{position: 'absolute', right: 96, top: 120, textAlign: 'right', opacity: lead(f, F.took82, 10), background: 'rgba(8,12,18,0.9)', border: `2px solid ${colors.amber}`, padding: '14px 26px 10px'}}>
				<div style={T(28, {color: colors.amber, letterSpacing: 2})}>FAA ENFORCEMENT ACTIONS</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 110, color: colors.ink, textShadow: `0 0 ${(20 * flash(f, F.enforcement82, 0)).toFixed(1)}px ${colors.amber}`}}>0</div>
				<div style={T(26, {color: colors.ink, opacity: lead(f, F.against82, 8)})}>NTSB AIR-26-05 · P. 61</div>
			</div>
			<div style={{position: 'absolute', left: 96, top: 120, opacity: lead(f, F.bering82, 10)}}>
				<span style={chipStyle(colors.ink, 26)}>CERTIFICATE · BERING AIR</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{left: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── T · 6:56 how the inspector checked the paperwork: the archived reports ─────────────────────────────────────
const ShotPaperwork: React.FC = () => {
	const f = useCurrentFrame();
	const lift = prog(f, F.checked83 - 8, F.checked83 + 16);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.paperwork, CUT.smell)}}>
			<Stage f={f} dim={0.7} keys={[{frame: CUT.paperwork, cam: {pos: [9.6, 2.6, 11.2], look: [-1.4, 1.9, 0], fov: 36}}, {frame: CUT.smell + 10, cam: {pos: [8.4, 2.2, 10.0], look: [-1.8, 1.9, 0], fov: 35}}]} />
			{[0, 1, 2, 3].map((i) => {
				const k = lead(f, [F.inspector83, F.assigned83, F.bering83, F.flight83][i], 10);
				const top = i === 3;
				return (
					<div key={i} style={{position: 'absolute', left: 150 + i * 26, top: 160 + i * 18 - (top ? 60 * lift : 0), width: 420, height: (PFR.h / PFR.w) * 420, opacity: k, transform: `perspective(1000px) rotateY(8deg) rotateZ(${(-3 + i * 1.6).toFixed(1)}deg)`, boxShadow: '0 24px 60px rgba(0,0,0,0.6)', background: colors.paper}}>
						<Img src={media(i % 2 === 0 ? 'docs/pfr_830.png' : 'pfr_445.png')} style={{width: 420, height: (PFR.h / PFR.w) * 420, display: 'block', filter: `blur(7px)${top ? '' : ' brightness(0.85)'}`}} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 96, top: 72, opacity: lead(f, F.flight83, 10)}}>
				<Parts f={f} parts={[{text: 'FAA POI', at: F.flight83}, {text: ' · PRINCIPAL OPERATIONS INSPECTOR', at: F.told83, tone: colors.cyan}]} />
			</div>
			<div style={{position: 'absolute', left: 96, bottom: 120, opacity: lead(f, F.investigators83, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>NTSB INTERVIEW · AIR-26-05 PP. 37–38</div>
			<Honesty text="ILLUSTRATION · ARCHIVED REPORTS" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── U · 7:01 "the smell test" (AIR-26-05 p. 38) ─────────────────────────────────────────────────────────────────
const ShotSmell: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.smell, CUT.first)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p51.png', LETTER.w, LETTER.h)}
				from={CUT.smell}
				keys={[
					{x: 120, y: 240, w: 1060, h: 300, at: CUT.smell},
					{x: 140, y: 280, w: 980, h: 140, at: F.archived84},
					{x: 150, y: 290, w: 960, h: 130, at: F.if84},
					{x: 140, y: 300, w: 980, h: 110, at: F.typically84},
					{x: 120, y: 500, w: 1060, h: 200, at: F.weight85},
					{x: 140, y: 560, w: 980, h: 120, at: F.special85},
					{x: 140, y: 520, w: 1000, h: 110, at: F.indications86},
					{x: 160, y: 530, w: 940, h: 120, at: F.especially86},
					{x: 140, y: 540, w: 980, h: 110, at: F.chronic86},
				]}
				hl={[
					{x: 900, y: 326, w: 179, h: 30, at: F.smell84, draw: 16},
					{x: 146, y: 356, w: 564, h: 30, at: F.typically84, draw: 34},
					{x: 924, y: 593, w: 98, h: 30, at: F.special85, draw: 12},
					{x: 146, y: 624, w: 184, h: 30, at: F.item85},
					{x: 196, y: 563, w: 821, h: 30, at: F.indications86, draw: 40},
					{x: 146, y: 593, w: 147, h: 30, at: F.chronic86},
				]}
				rings={[
					{x: 140, y: 350, w: 576, h: 44, at: F.dig84, tone: colors.amber},
					{x: 140, y: 617, w: 196, h: 44, at: F.accident85, tone: colors.amber},
				]}
				label="FAA POI · INTERVIEW"
				drift={0.06}
				source="NTSB AIR-26-05 · P. 38"
				sourcePulse={[F.reviewed84, F.reports84, F.passed84, F.said85, F.observed86, F.operations86, F.overweight86]}
			/>
		</AbsoluteFill>
	);
};

// ── V · 7:19 "not the first": the ledger again ──────────────────────────────────────────────────────────────────
const ShotFirst: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.first, CUT.six)}}>
			<LedgerStage f={f} from={CUT.first - 600} />
			<Ledger f={f} on={-1e9} tiles={-1e9} red={-1e9} both={-1e9} bars={1e9} paperBars={1e9} gaps={1e9} worst={-1} grey28={-1e9} firstSweep={F.first87 - 4} mark445={F.four87} />
			<div style={{position: 'absolute', left: 120, top: 64, opacity: lead(f, F.told87, 10)}}>
				<Parts f={f} parts={[{text: 'FAA POI', at: F.told87}, {text: ' · AFTER THE ACCIDENT', at: F.believe87, tone: colors.cyan}, {text: ' · NTSB AIR-26-05 P. 57', at: F.certificate87}]} />
			</div>
			<div style={{position: 'absolute', right: 120, top: 64, opacity: lead(f, F.crash87, 10)}}>
				<span style={{...chipStyle(colors.red), boxShadow: `0 0 ${(14 * flash(f, F.flight87, 0)).toFixed(1)}px ${colors.red}`}}>TABLE 3 · 28 JAN – 06 FEB 2025</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 130}} />
		</AbsoluteFill>
	);
};

// ── W · 7:26 six operators (AIR-26-05 p. 37) ────────────────────────────────────────────────────────────────────
const ShotSix: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.six, CUT.rule)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p50.png', LETTER.w, LETTER.h)}
				from={CUT.six}
				keys={[
					{x: 120, y: 660, w: 1060, h: 260, at: CUT.six},
					{x: 300, y: 760, w: 700, h: 130, at: F.six88},
					{x: 160, y: 760, w: 1000, h: 200, at: F.workload88},
				]}
				hl={[{x: 549, y: 818, w: 315, h: 30, at: F.six88}]}
				rings={[{x: 543, y: 811, w: 327, h: 44, at: F.manageable88, tone: colors.amber}]}
				label="FAA POI"
				source="NTSB AIR-26-05 · PP. 37–38"
				sourcePulse={[F.covered88]}
			>
				<Pop f={f} at={F.called88} style={{right: 96, bottom: 110}}>
					<span style={chipStyle(colors.ink, 26)}>NTSB INTERVIEW · P. 38</span>
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── X · 7:30 the rule: 14 CFR 135.63(c), as the NTSB quoted it in 1989 ─────────────────────────────────────────
const ShotRule: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.rule, CUT.engine)}}>
			<DocCam
				f={f}
				page={P1989}
				content={page('docs/rec_1989.png', P1989.w, P1989.h)}
				from={CUT.rule}
				keys={[
					{x: 80, y: 820, w: 1140, h: 320, at: CUT.rule},
					{x: 130, y: 900, w: 1060, h: 160, at: F.rule89},
					{x: 130, y: 920, w: 1060, h: 130, at: F.paragraph90},
					{x: 130, y: 940, w: 1060, h: 110, at: F.manifest90},
					{x: 480, y: 900, w: 560, h: 100, at: F.multiengine91},
				]}
				hl={[
					{x: 184, y: 937, w: 387, h: 31, at: F.regulation90, draw: 30},
					{x: 147, y: 962, w: 988, h: 31, at: F.manifest90, draw: 30},
					{x: 588, y: 937, w: 335, h: 31, at: F.applies91},
				]}
				rings={[
					{x: 182, y: 931, w: 240, h: 42, at: F.thirtyFive90, tone: colors.cyan},
					{x: 582, y: 931, w: 347, h: 42, at: F.multiengine91, tone: colors.red},
				]}
				label="14 CFR 135.63(c) · AS QUOTED"
				source="NTSB LETTER A-89-135 · 07 DEC 1989"
				sourcePulse={[F.now89, F.six90, F.requires90, F.written90, F.record90]}
			/>
		</AbsoluteFill>
	);
};

// ── Y · 7:42 flight 445 had one engine ──────────────────────────────────────────────────────────────────────────
export const NOSE: Vec3 = [4.6, 1.95, 0];
const ShotEngine: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.engine, cam: {pos: [10.5, 2.4, 7.5], look: [2.4, 1.9, 0], fov: 34}},
		{frame: F.four92, cam: {pos: [9.8, 2.3, 6.8], look: [2.9, 1.92, 0], fov: 33}},
		{frame: F.one92, cam: {pos: [8.6, 2.2, 5.6], look: [3.6, 1.95, 0], fov: 32}},
	]);
	const [nx, ny] = project(cam, NOSE);
	const k = lead(f, F.one92, 8);
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.engine, CUT.desk89)}}>
			<Caravan3D width={W} height={H} cam={cam} snowFrame={f} xray={0.2 * flash(f, F.engine92, 0)} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
				<circle cx={nx} cy={ny} r={70 + 14 * flash(f, F.engine92, 0)} fill="none" stroke={colors.cyan} strokeWidth={4} />
				<line x1={nx - 70} y1={ny - 20} x2={nx - 260} y2={ny - 180} stroke={colors.cyan} strokeWidth={3} />
			</svg>
			<div style={{position: 'absolute', left: nx - 640, top: ny - 250, opacity: k}}>
				<span style={{...chipStyle(colors.cyan, 34), fontWeight: 700}}>1 ENGINE · 208B · N321BA</span>
			</div>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.flight92, 8)}}>
				<span style={chipStyle(colors.ink, 26)}>FLIGHT 445 · 06 FEB 2025</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── Z · 7:45–9:52 the letters on the desk ───────────────────────────────────────────────────────────────────────
type Letter = {src: string; pg: {w: number; h: number}; id: string; date: string; at: number; reply?: {text: string; at: number}};
const LETTERS: Letter[] = [
	{src: 'docs/rec_1989.png', pg: P1989, id: 'A-89-135', date: '07 DEC 1989', at: F.december93, reply: {text: 'FAA REPLY · 05 APR 1990', at: F.replied94}},
	{src: 'docs/rec_2000.png', pg: LETTER, id: 'A-99-61', date: '08 FEB 2000', at: F.nineteen96, reply: {text: 'FINAL RULE · 21 FEB 2014', at: F.fourteen99}},
	{src: 'docs/rec_2015.png', pg: LETTER, id: 'A-15-29', date: '21 AUG 2015', at: F.fifteen101, reply: {text: 'FAA REPLY · 30 OCT 2015', at: F.answered102}},
	{src: 'docs/rec_2024.png', pg: LETTER, id: 'A-24-18', date: '09 AUG 2024', at: F.july105, reply: {text: 'FAA REPLY · 04 NOV 2024', at: F.november106}},
];
const LW = 330;
/** Four real letters laid on the desk in a row, each with its own date; the FAA's reply clipped beneath. */
const Desk: React.FC<{f: number; from: number; focus: {at: number; i: number}[]; shown: number; cam: {at: number; k: number; x: number}[]}> = ({f, from, focus, shown, cam}) => {
	const {fps} = useVideoConfig();
	let k = cam[0].k;
	let x = cam[0].x;
	for (let i = 1; i < cam.length; i++) {
		const t = interpolate(f, [cam[i].at - 30, cam[i].at], [0, 1], {...clamp, easing: ease.camera});
		if (t <= 0) break;
		k += (cam[i].k - k) * t;
		x += (cam[i].x - x) * t;
	}
	k *= 1 + 0.00008 * (f - from);
	let fi = -1;
	for (const fc of focus) if (f >= fc.at - 12) fi = fc.i;
	return (
		<AbsoluteFill style={{perspective: 1000, perspectiveOrigin: '50% 30%'}}>
			<AbsoluteFill style={{transform: `rotateX(14deg) scale(${k.toFixed(4)}) translateX(${x.toFixed(1)}px)`, transformOrigin: '50% 60%'}}>
				{LETTERS.slice(0, shown).map((l, i) => {
					const arrive = interpolate(f, [l.at - 16, l.at + 4], [0, 1], {...clamp, easing: ease.arrive});
					if (arrive <= 0) return null;
					const lh = (l.pg.h / l.pg.w) * LW;
					const on = fi === i;
					const lift = on ? 1 : 0;
					const left = 160 + i * 420;
					const rk = l.reply ? lead(f, l.reply.at, 10) : 0;
					return (
						<div key={l.id} style={{position: 'absolute', left, top: 150 - lift * 18 + (1 - arrive) * 200, width: LW, opacity: arrive}}>
							<div style={{width: LW, height: lh, background: colors.paper, boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 ${(on ? 26 : 0) * 1}px rgba(245,158,11,${on ? 0.55 : 0})`, transform: `rotateZ(${(-2 + i * 1.3).toFixed(1)}deg) scale(${(1 + 0.05 * lift) * bump(f, fps, l.at + 2, 0.04)})`, filter: fi >= 0 && !on ? 'brightness(0.7)' : undefined}}>
								<Img src={media(l.src)} style={{width: LW, height: lh, display: 'block'}} />
							</div>
							<div style={{marginTop: 18, ...T(30, {color: colors.ink, fontWeight: 700})}}>{l.date}</div>
							<div style={T(26, {color: colors.amber})}>NTSB {l.id}</div>
							{rk > 0 && l.reply ? (
								<div style={{marginTop: 10, opacity: rk}}>
									<span style={{...chipStyle(colors.cyan, 26), boxShadow: `0 0 ${(14 * flash(f, l.reply.at, 0)).toFixed(1)}px ${colors.cyan}`}}>{l.reply.text}</span>
								</div>
							) : null}
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const DeskBack: React.FC<{f: number; from: number}> = ({f, from}) => (
	<Stage f={f} dim={0.32} keys={[{frame: from, cam: {pos: [-6, 11, 15], look: [0, 1.2, 0], fov: 40}}, {frame: from + 900, cam: {pos: [-4, 11, 16], look: [0, 1.2, 0], fov: 40}}]} />
);

const ShotDesk89: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.desk89, CUT.reply90)}}>
			<DeskBack f={f} from={CUT.desk89} />
			<Desk f={f} from={CUT.desk89} shown={1} focus={[{at: F.asked93, i: 0}]} cam={[{at: CUT.desk89, k: 1.25, x: 420}, {at: F.n93, k: 1.3, x: 440}, {at: F.asked93, k: 1.35, x: 460}, {at: F.single93, k: 1.3, x: 430}]} />
			<div style={{position: 'absolute', right: 96, top: 72, opacity: lead(f, F.extend93, 10)}}>
				<Parts f={f} parts={[{text: '135.63(c): MULTIENGINE', at: F.extend93, tone: colors.ink}, {text: ' → + SINGLE-ENGINE', at: F.single93, tone: colors.amber}]} />
			</div>
			<Source text="NTSB SAFETY RECOMMENDATION LETTERS · NTSB.GOV" o={lead(f, F.eightyNine93, 10)} />
		</AbsoluteFill>
	);
};

// ── Z2 · 7:52 the FAA's 1990 reply: the check before every takeoff; closed in July 1990 ─────────────────────────
const ShotReply90: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.reply90, CUT.colorado)}}>
			<Stage f={f} shift={-380} keys={[{frame: CUT.reply90, cam: RAMP_FRONT}, {frame: F.takeoff94, cam: {pos: [11.6, 1.6, 9.0], look: [-0.6, 1.95, 0], fov: 35}}, {frame: F.aircraft94, cam: {pos: [11.2, 1.9, 8.8], look: [-0.7, 1.95, 0], fov: 35}}, {frame: F.manifest95, cam: {pos: [10.6, 2.4, 8.6], look: [-0.8, 2.0, 0], fov: 35}}]} xray={0.3 * lead(f, F.check94, 12)} load={0.7} fuel={0.5} />
			<Gauge f={f} value={interpolate(f, [F.check94 - 10, F.within94 + 6], [8600, 8980], {...clamp, easing: ease.camera})} x={1640} top={300} bottom={960} lo={8600} hi={10000} ticks={[8600, 9000, 9400, 9800]} maxO={lead(f, F.maximum94 - 6, 10)} iceO={0} maxPulse={pulses(f, [F.maximum94, F.weight94])} />
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.replied94, 10)}}>
				<Parts f={f} parts={[{text: 'FAA REPLY', at: F.replied94, tone: colors.cyan}, {text: ' · 05 APR 1990', at: F.operators94}, {text: ' · NTSB CAROL A-89-135', at: F.required94}]} />
			</div>
			<Pop f={f} at={F.every94} until={F.manifest95 - 8} style={{left: 72, top: 150}}>
				<span style={chipStyle(colors.ink, 30)}>BEFORE TAKEOFF · WITHIN MAX GROSS WEIGHT · FAA, 1990</span>
			</Pop>
			<Mount f={f} src="docs/rec_1989.png" pg={P1989} x={110} y={230} w={400} at={F.manifest95} tilt={9} />
			<div style={{position: 'absolute', left: 560, top: 640, opacity: lead(f, F.programs95, 8), transform: `scale(${bump(f, fps, F.programs95 + 2, 0.04).toFixed(4)})`}}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 36, color: colors.amber, border: `2px solid ${colors.amber}`, padding: '8px 20px 4px', background: 'rgba(10,13,18,0.85)', letterSpacing: 2}}>NTSB CLASSIFICATION · CLOSED—UNACCEPTABLE ACTION · JUL 1990</span>
			</div>
			<div style={{position: 'absolute', left: 560, top: 560, opacity: lead(f, F.not95, 8) * (1 - lead(f, F.programs95, 8)), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'}), boxShadow: `0 0 ${(14 * pulses(f, [F.said95, F.enhance95, F.effectiveness95, F.efficiency95, F.weight95])).toFixed(1)}px ${colors.cyan}`}}>
				NTSB CAROL · FAA LETTER OF 05 APR 1990
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── Z3 · 8:07 1999: the Colorado Caravan accident (NTSB letter of 08 FEB 2000) ──────────────────────────────────
const ShotColorado: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.colorado, CUT.nprm)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/rec_2000.png', LETTER.w, LETTER.h)}
				from={CUT.colorado}
				keys={[
					{x: 100, y: 120, w: 1100, h: 560, at: CUT.colorado},
					{x: 500, y: 320, w: 700, h: 120, at: F.ninetyNine96},
					{x: 300, y: 500, w: 900, h: 300, at: F.after96},
					{x: 140, y: 620, w: 1000, h: 200, at: F.caravan96},
					{x: 140, y: 720, w: 1000, h: 110, at: F.killed96},
					{x: 120, y: 400, w: 1100, h: 460, at: F.agreed97},
				]}
				hl={[
					{x: 618, y: 364, w: 248, h: 31, at: F.nineteen96, draw: 26},
					{x: 850, y: 679, w: 156, h: 31, at: F.caravan96},
					{x: 146, y: 768, w: 214, h: 31, at: F.colorado96},
					{x: 365, y: 768, w: 466, h: 31, at: F.killed96, draw: 30},
				]}
				rings={[{x: 359, y: 761, w: 478, h: 44, at: F.eight96, tone: colors.red}]}
				label="A-99-59 TO -63 · ADOPTED 26 OCT 1999"
				source="NTSB LETTER · 08 FEB 2000"
				sourcePulse={[F.crash96, F.passengers96, F.n96, F.asked96]}
			>
				<Pop f={f} at={F.time97} style={{right: 96, bottom: 110}}>
					<Parts f={f} parts={[{text: 'A-99-61', at: F.time97, tone: colors.amber}, {text: ' · FAA: AGREES WITH INTENT', at: F.agreed97, tone: colors.cyan}, {text: ' · CAROL', at: F.intent97}]} />
				</Pop>
			</DocCam>
		</AbsoluteFill>
	);
};

// ── Z4 · 8:19 2010 proposed; 2014 left out; the cost estimate (AIR-24-03) ──────────────────────────────────────
const ShotNprm: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const tl = {x0: 260, x1: 1660, y: 330};
	const year = (y: number): number => tl.x0 + ((y - 2009) / 6) * (tl.x1 - tl.x0);
	const drop = prog(f, F.left99 - 4, F.left99 + 26);
	const barsO = lead(f, F.own100, 12);
	const costH = 300 * prog(f, F.cost100 - 8, F.eightyTwo100 + 6);
	const benH = 300 * (20 / 82) * prog(f, F.against100 - 8, F.twenty100 + 6);
	const tlO = 1 - barsO;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.nprm, CUT.third)}}>
			<Stage f={f} air dim={0.5} keys={[{frame: CUT.nprm, cam: {pos: [-16, 6.0, 27], look: [-0.6, 2.4, 0], fov: 34}}, {frame: F.final99, cam: {pos: [-12, 4.2, 22], look: [-0.6, 2.4, 0], fov: 34}}, {frame: F.own100, cam: {pos: [-18, 7.5, 30], look: [-0.6, 2.0, 0], fov: 36}}]} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: tlO}}>
				<rect x={tl.x0 - 60} y={tl.y - 110} width={tl.x1 - tl.x0 + 120} height={490} fill="rgba(10,13,18,0.7)" opacity={lead(f, F.ten98, 10)} />
				<line x1={tl.x0} x2={tl.x0 + (tl.x1 - tl.x0) * prog(f, F.ten98 - 10, F.fourteen99 + 6)} y1={tl.y} y2={tl.y} stroke={colors.sub} strokeWidth={3} />
				{[2010, 2011, 2012, 2013, 2014].map((y) => (
					<g key={y} opacity={lead(f, F.ten98 + (y - 2010) * 10, 8)}>
						<line x1={year(y)} x2={year(y)} y1={tl.y - 10} y2={tl.y + 10} stroke={colors.sub} strokeWidth={2} />
						<text x={year(y)} y={tl.y + 46} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="middle">{y}</text>
					</g>
				))}
				<g opacity={lead(f, F.proposed98, 10)}>
					<circle cx={year(2010.78)} cy={tl.y} r={14 + 6 * flash(f, F.proposed98, 0)} fill={colors.cyan} />
					<text x={year(2010.78)} y={tl.y - 34} fill={colors.cyan} fontFamily={mono} fontWeight={700} fontSize={30} textAnchor="middle">NPRM · 12 OCT 2010</text>
				</g>
				<g opacity={lead(f, F.every98, 10)} transform={`translate(${year(2010.78) - 200}, ${tl.y + 70})`}>
					<rect width={400} height={46} fill="rgba(56,189,248,0.18)" stroke={colors.cyan} strokeWidth={2 + 2 * pulses(f, [F.commuter98, F.aircraft98])} />
					<text x={200} y={32} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="middle">135.63(c) · ALL AIRCRAFT</text>
				</g>
				<g opacity={lead(f, F.final99, 10)}>
					<circle cx={year(2014.14)} cy={tl.y} r={14 + 6 * flash(f, F.final99, 0)} fill={colors.amber} />
					<text x={year(2014.14)} y={tl.y - 34} fill={colors.amber} fontFamily={mono} fontWeight={700} fontSize={30} textAnchor="middle">FINAL RULE · 21 FEB 2014</text>
				</g>
				<g opacity={lead(f, F.final99, 10) * (1 - 0.4 * drop)} transform={`translate(${year(2014.14) - 200}, ${tl.y + 70 + 120 * drop}) rotate(${(8 * drop).toFixed(2)})`}>
					<rect width={400} height={46} fill="rgba(239,68,68,0.18)" stroke={colors.red} strokeWidth={2} />
					<text x={200} y={32} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="middle" textDecoration={drop > 0.5 ? 'line-through' : undefined}>SINGLE-ENGINE MANIFEST</text>
				</g>
				<text x={(tl.x0 + tl.x1) / 2} y={tl.y + 340} fill={colors.ink} fontFamily={mono} fontSize={26} textAnchor="middle" opacity={lead(f, F.citing99, 10)}>
					FAA: FURTHER REVIEW · COMMENTS ON COST · JUSTIFICATION · OPERATIONAL IMPACT
				</text>
				<g opacity={pulses(f, [F.cost99, F.justification99, F.operational99, F.impact99]) * lead(f, F.cost99, 4)}>
					<rect x={(tl.x0 + tl.x1) / 2 - 615} y={tl.y + 310} width={1230} height={44} fill="none" stroke={colors.amber} strokeWidth={2} />
				</g>
				<circle cx={year(2014.14)} cy={tl.y} r={30} fill="none" stroke={colors.cyan} strokeWidth={2} opacity={pulses(f, [F.f99, F.review99, F.industry99])} />
			</svg>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: barsO}}>
				<rect x={560} y={400} width={800} height={560} fill="rgba(10,13,18,0.78)" />
				<rect x={700} y={880 - costH} width={170} height={costH} fill={colors.amber} />
				<rect x={1050} y={880 - benH} width={170} height={benH} fill={colors.cyan} opacity={lead(f, F.against100, 8)} />
				<line x1={620} x2={1300} y1={880} y2={880} stroke={colors.sub} strokeWidth={2} />
				<text x={785} y={920} fill={colors.ink} fontFamily={mono} fontSize={28} textAnchor="middle" opacity={lead(f, F.cost100, 8)}>COST</text>
				<text x={1135} y={920} fill={colors.ink} fontFamily={mono} fontSize={28} textAnchor="middle" opacity={lead(f, F.against100, 8) * (0.7 + 0.3 * lead(f, F.benefits100, 6))}>BENEFITS</text>
			</svg>
			<div style={{position: 'absolute', left: 700, top: 880 - costH - 80, width: 170, textAlign: 'center', opacity: lead(f, F.cost100, 8) * barsO, transform: `scale(${bump(f, fps, F.eightyTwo100 + 4, 0.06).toFixed(4)})`}}>
				<Num f={f} keys={[{frame: F.cost100 - 8, value: 0}, {frame: F.eightyTwo100 + 6, value: 82}]} fmt={(x) => `$${comma(x)}M`} size={54} tone={colors.amber} />
			</div>
			<div style={{position: 'absolute', left: 1030, top: 880 - benH - 80, width: 210, textAlign: 'center', opacity: lead(f, F.against100, 8) * barsO}}>
				<Num f={f} keys={[{frame: F.against100 - 8, value: 0}, {frame: F.twenty100 + 6, value: 20}]} fmt={(x) => `~$${comma(x)}M`} size={54} tone={colors.cyan} />
			</div>
			<div style={{position: 'absolute', left: 600, top: 420, opacity: barsO, ...T(28, {color: colors.ink})}}>
				FAA ESTIMATE · <span style={{opacity: lead(f, F.present100, 8)}}>PRESENT VALUE (2009 $)</span>
			</div>
			<div style={{position: 'absolute', left: 600, top: 460, opacity: barsO * lead(f, F.requirement100, 8), ...T(26, {color: colors.ink, boxShadow: `0 0 ${(12 * flash(f, F.dollars100, 0)).toFixed(1)}px ${colors.amber}`})}}>NTSB AIR-24-03 · P. 25</div>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.ten98, 10) * tlO, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.border}`, padding: '8px 16px 6px'})}}>NTSB CAROL · A-99-61 · CLOSED 11 SEP 2014</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64, opacity: 1 - barsO}} />
		</AbsoluteFill>
	);
};

// ── Z5 · 8:43 2015, the third time (NTSB letter of 21 AUG 2015) ─────────────────────────────────────────────────
const ShotThird: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.third, CUT.desk15)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/rec_2015.png', LETTER.w, LETTER.h)}
				from={CUT.third}
				keys={[
					{x: 100, y: 200, w: 1100, h: 640, at: CUT.third},
					{x: 200, y: 260, w: 1000, h: 560, at: F.n101},
					{x: 300, y: 300, w: 900, h: 480, at: F.asked101},
				]}
				hl={[
					{x: 618, y: 365, w: 244, h: 31, at: F.fifteen101, draw: 18},
					{x: 556, y: 730, w: 394, h: 31, at: F.asked101},
				]}
				rings={[{x: 612, y: 389, w: 260, h: 40, at: F.third101, tone: colors.amber}]}
				label="A-15-29 · THE THIRD REQUEST"
				source="NTSB LETTER · 21 AUG 2015"
			/>
		</AbsoluteFill>
	);
};

// ── Z6 · 8:47 the FAA's 2015 answer: training and testing suffice; it would review its oversight ────────────────
const ShotDesk15: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.desk15, CUT.review20)}}>
			<DeskBack f={f} from={CUT.desk15} />
			<Desk
				f={f}
				from={CUT.desk15}
				shown={3}
				focus={[
					{at: F.answered102, i: 2},
					{at: F.past102, i: 1},
					{at: F.believe102, i: 2},
				]}
				cam={[
					{at: CUT.desk15, k: 1.0, x: 160},
					{at: F.training102, k: 1.08, x: 60},
					{at: F.that102, k: 1.06, x: 120},
					{at: F.past102, k: 1.04, x: 180},
					{at: F.not102, k: 1.08, x: 110},
					{at: F.successful102, k: 1.12, x: 40},
					{at: F.oversight103, k: 1.02, x: 120},
				]}
			/>
			<div style={{position: 'absolute', right: 96, top: 140, opacity: lead(f, F.existing102, 10)}}>
				<Parts f={f} parts={[{text: 'FAA ·', at: F.existing102}, {text: ' TRAINING & CHECKING SUFFICE', at: F.crews102, tone: colors.cyan}, {text: ' · CAROL A-15-29', at: F.sufficient102}]} />
			</div>
			<div style={{position: 'absolute', right: 96, top: 210, opacity: lead(f, F.experience102, 10)}}>
				<span style={chipStyle(colors.ink, 26)}>FAA LETTER · 30 OCT 2015 · AFTER THE 2014 FINAL RULE</span>
			</div>
			<div style={{position: 'absolute', right: 96, top: 272, opacity: lead(f, F.review103, 10)}}>
				<Parts f={f} parts={[{text: 'INSTEAD: A REVIEW OF', at: F.review103, tone: colors.amber}, {text: ' SAS INSPECTION TOOLS', at: F.oversight103, tone: colors.amber}, {text: ' · NTSB AIR-26-05 P. 60', at: F.instead103}]} />
			</div>
			<Source text="NTSB SAFETY RECOMMENDATION LETTERS · NTSB.GOV" />
		</AbsoluteFill>
	);
};

// ── Z7 · 9:00 2020: no systemic issues (AIR-26-05 p. 60) ────────────────────────────────────────────────────────
const ShotReview20: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.review20, CUT.desk24)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={page('docs/air_p73.png', LETTER.w, LETTER.h)}
				from={CUT.review20}
				keys={[
					{x: 120, y: 940, w: 1060, h: 300, at: CUT.review20},
					{x: 140, y: 1040, w: 980, h: 120, at: F.systemic104},
					{x: 130, y: 1100, w: 1040, h: 240, at: F.f104},
					{x: 120, y: 1180, w: 1060, h: 260, at: F.assessments104},
					{x: 140, y: 1290, w: 980, h: 120, at: F.equal104},
				]}
				hl={[
					{x: 265, y: 1098, w: 331, h: 30, at: F.systemic104},
					{x: 146, y: 1336, w: 906, h: 30, at: F.equal104, draw: 40},
				]}
				rings={[
					{x: 259, y: 1091, w: 343, h: 44, at: F.issues104, tone: colors.amber},
					{x: 140, y: 1329, w: 918, h: 44, at: F.manifest104, tone: colors.cyan},
				]}
				label="FAA REVIEW · 2020"
				source="NTSB AIR-26-05 · P. 60"
				sourcePulse={[F.review104, F.twenty104, F.said104, F.immediate104, F.safety104, F.single104]}
			/>
		</AbsoluteFill>
	);
};

// ── Z8 · 9:13 July 2024, the fourth request; 04 NOV 2024, the Administrator's reply ─────────────────────────────
const ShotDesk24: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const rk = interpolate(f, [F.november106 - 14, F.november106 + 6], [0, 1], {...clamp, easing: ease.arrive});
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.desk24, CUT.faaLetter)}}>
			<DeskBack f={f} from={CUT.desk24} />
			<Desk
				f={f}
				from={CUT.desk24}
				shown={4}
				focus={[{at: F.asked105, i: 3}]}
				cam={[
					{at: CUT.desk24, k: 1.0, x: 0},
					{at: F.n105, k: 1.03, x: -60},
					{at: F.fourth105, k: 1.06, x: -120},
					{at: F.twentyFour106, k: 1.08, x: -170},
					{at: F.administrator106, k: 1.1, x: -220},
				]}
			/>
			<div style={{position: 'absolute', right: 96, top: 72, opacity: lead(f, F.twentyFour105, 10)}}>
				<span style={{...chipStyle(colors.amber, 34), fontWeight: 700, transform: `scale(${bump(f, fps, F.fourth105 + 2, 0.06)})`, display: 'inline-block'}}>
					REQUEST 4 OF 4 · NTSB AIR-24-03
				</span>
			</div>
			<div style={{position: 'absolute', right: 140, top: 420, width: 400, height: (LETTER.h / LETTER.w) * 400, overflow: 'hidden', opacity: rk, transform: `translateY(${((1 - rk) * 240).toFixed(1)}px) rotate(3deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
				<div style={{transform: `scale(${400 / LETTER.w})`, transformOrigin: '0 0'}}>
					<Transcription />
				</div>
			</div>
			<div style={{position: 'absolute', right: 140, top: 360, opacity: lead(f, F.f106, 8)}}>
				<span style={{...chipStyle(colors.cyan, 30), boxShadow: `0 0 ${(14 * flash(f, F.administrator106, 0)).toFixed(1)}px ${colors.cyan}`}}>FAA · 04 NOV 2024</span>
			</div>
			<div style={{position: 'absolute', right: 140, bottom: 64, opacity: lead(f, F.wrote106, 10)}}>
				<Honesty text="TRANSCRIPTION · NTSB CAROL" style={{position: 'relative'}} />
			</div>
			<Source text="NTSB SAFETY RECOMMENDATION LETTERS · NTSB.GOV" />
		</AbsoluteFill>
	);
};

// ── Z9/Z11 · 9:23 and 9:46 the FAA's letter of 04 NOV 2024, as NTSB CAROL holds it (TRANSCRIPTION) ─────────────
// Verbatim extracts of the record (CAROL A-24-018, correspondence of 04 NOV 2024; read 20 DEC 2026); "[…]" marks a cut.
const TR_LINES = [
	'In 2010, the FAA initiated rulemaking to require single',
	'engine aircraft to comply with 14 CFR § 135.63(c) […]',
	'Specifically, the rulemaking effort was driven by seven',
	'accidents in a 12-year period resulting in 11 fatalities',
	"and 10 minor injuries, as compared to the Board's latest",
	'analysis showing four accidents with 1 fatality and 6',
	'serious injuries. Based on this reduction in accidents,',
	'combined with increased costs over the last 14 years, it',
	'remains unlikely that the cost-benefit factors have',
	'improved significantly enough to support a new rulemaking.',
	'',
	'Additionally, on October 2, 2018, the FAA published Safety',
	'Alert for Operators (SAFO) 18012 […] AC 120-27F […]',
	'',
	'Currently, the FAA does not intend to re-initiate',
	'rulemaking […] We will continue to conduct routine',
	'surveillance of Part 135 certificate holders’ aircraft',
	'weight and balance programs […]',
	'',
	'I believe the FAA has effectively addressed Safety',
	'Recommendation A-24-18 and consider our actions complete.',
];
const TR = {x: 120, y0: 300, lh: 50, cw: 16.8, size: 28};
const trHl = (line: number, sub: string, at: number, nth = 0): Hl => {
	let c0 = -1;
	for (let i = 0; i <= nth; i++) c0 = TR_LINES[line].indexOf(sub, c0 + 1);
	if (c0 < 0) throw new Error(`transcription: "${sub}" not on line ${line}`);
	return {x: TR.x + c0 * TR.cw - 2, y: TR.y0 + line * TR.lh - 34, w: sub.length * TR.cw + 4, h: 42, at};
};
const trBox = (l0: number, l1: number): Box => ({x: 80, y: TR.y0 + l0 * TR.lh - 60, w: 1115, h: (l1 - l0 + 1) * TR.lh + 40});
const Transcription: React.FC = () => (
	<div style={{position: 'relative', width: LETTER.w, height: LETTER.h, background: colors.paper}}>
		<div style={{position: 'absolute', left: TR.x, top: 110, fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#111827'}}>FAA → NTSB · SAFETY RECOMMENDATION A-24-18</div>
		<div style={{position: 'absolute', left: TR.x, top: 156, fontFamily: mono, fontSize: 26, color: '#374151'}}>04 NOV 2024 · FROM THE FAA ADMINISTRATOR · EXTRACTS</div>
		<div style={{position: 'absolute', left: TR.x, top: 204, width: 1035, height: 2, background: '#9ca3af'}} />
		{TR_LINES.map((l, i) => (
			<div key={i} style={{position: 'absolute', left: TR.x, top: TR.y0 + i * TR.lh - 32, fontFamily: mono, fontSize: TR.size, color: '#111827', whiteSpace: 'pre'}}>
				{l}
			</div>
		))}
	</div>
);

const ShotFaaLetter: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.faaLetter, CUT.guidance)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={<Transcription />}
				from={CUT.faaLetter}
				keys={[
					{...trBox(0, 6), at: CUT.faaLetter},
					{...trBox(2, 4), at: F.driven107},
					{...trBox(4, 7), at: F.latest108},
					{...trBox(6, 8), at: F.costs108},
				]}
				hl={[
					trHl(2, 'the rulemaking effort was driven by seven', F.ten107),
					trHl(3, 'accidents', F.seven107),
					trHl(3, '11 fatalities', F.eleven107),
					trHl(4, "the Board's latest", F.latest108),
					trHl(5, 'analysis showing four accidents with 1 fatality', F.four108),
					trHl(7, 'increased costs over the last 14 years', F.costs108),
				]}
				rings={[
					{...trHl(2, 'seven', F.seven107), tone: colors.amber},
					{...trHl(5, 'four', F.four108), tone: colors.cyan},
					{...trHl(5, '1 fatality', F.one108), tone: colors.cyan},
				]}
				label="FAA LETTER · 04 NOV 2024"
				source="NTSB CAROL · A-24-18"
				note="TRANSCRIPTION"
				sourcePulse={[F.letter107, F.analysis108, F.risen108, F.deaths107]}
			/>
		</AbsoluteFill>
	);
};

// ── Z10 · 9:34 the guidance it pointed to, 2018 and 2019; routine surveillance ──────────────────────────────────
const ShotGuidance: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.guidance, CUT.unlikely)}}>
			<Stage f={f} dim={0.6} keys={[{frame: CUT.guidance, cam: RAMP_HIGH}, {frame: F.said109, cam: {pos: [9, 7.5, 12.5], look: [-0.5, 1.6, 0], fov: 37}}, {frame: F.continue109, cam: {pos: [10, 6.5, 11.5], look: [-0.5, 1.6, 0], fov: 37}}, {frame: CUT.unlikely + 10, cam: {pos: [11, 5.0, 10.5], look: [-0.5, 1.7, 0], fov: 36}}]} xray={0.3} load={0.7} fuel={0.5} />
			<div style={{position: 'absolute', left: 96, top: 160, display: 'flex', flexDirection: 'column', gap: 22}}>
				<Pop f={f} at={F.agencys109} style={{position: 'relative'}}>
					<span style={{...chipStyle(colors.cyan, 34), boxShadow: `0 0 ${(14 * pulses(f, [F.guidance109, F.balance109])).toFixed(1)}px ${colors.cyan}`}}>FAA GUIDANCE ON WEIGHT AND BALANCE</span>
				</Pop>
				<Pop f={f} at={F.eighteen109} style={{position: 'relative'}}>
					<span style={chipStyle(colors.ink, 34)}>SAFO 18012 · 02 OCT 2018</span>
				</Pop>
				<Pop f={f} at={F.nineteen109} style={{position: 'relative'}}>
					<span style={chipStyle(colors.ink, 34)}>AC 120-27F · 2019</span>
				</Pop>
				<Pop f={f} at={F.surveillance109} style={{position: 'relative'}}>
					<Parts f={f} parts={[{text: 'ROUTINE SURVEILLANCE', at: F.surveillance109, tone: colors.amber}, {text: ' · OPERATORS', at: F.operators109}, {text: ' · W&B PROGRAMS', at: F.programs109}]} size={34} />
				</Pop>
			</div>
			<div style={{position: 'absolute', left: 96, bottom: 120, opacity: lead(f, F.pointed109, 10), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.86)', padding: '6px 12px 4px'})}}>FAA LETTER · 04 NOV 2024 · NTSB CAROL A-24-018</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

const ShotUnlikely: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.unlikely, CUT.voluntary)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={<Transcription />}
				from={CUT.unlikely}
				keys={[
					{...trBox(6, 10), at: CUT.unlikely},
					{...trBox(7, 9), at: F.remains110},
					{...trBox(8, 9), at: F.improved110},
					{...trBox(18, 20), at: F.considered111},
				]}
				hl={[
					trHl(7, 'it', F.remains110, 1),
					trHl(8, 'remains unlikely that the cost-benefit factors have', F.remains110 + 6),
					trHl(9, 'improved significantly enough to support a new rulemaking.', F.improved110),
					trHl(20, 'consider our actions complete.', F.considered111),
				]}
				rings={[
					{...trHl(8, 'cost-benefit', F.costBenefit110), tone: colors.amber},
					{...trHl(9, 'support a new rulemaking.', F.rulemaking110), tone: colors.amber},
					{...trHl(20, 'complete.', F.complete111), tone: colors.amber},
				]}
				label="FAA LETTER · 04 NOV 2024"
				source="NTSB CAROL · A-24-18"
				note="TRANSCRIPTION"
				sourcePulse={[F.letter110, F.enough110]}
			/>
		</AbsoluteFill>
	);
};

// ── Z12 · 9:58 the voluntary manifest: the flight report itself ─────────────────────────────────────────────────
const ShotVoluntary: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.voluntary, CUT.audit)}}>
			<Stage f={f} keys={[{frame: CUT.voluntary, cam: {pos: [11, 1.6, 9.4], look: [-1.8, 1.9, 0], fov: 37}}, {frame: CUT.audit + 10, cam: {pos: [10, 1.7, 8.8], look: [-2.1, 1.95, 0], fov: 36}}]} />
			<Mount f={f} src="pfr_445.png" pg={PFR} x={96} y={150} w={520} at={F.kept112} />
			<div style={{position: 'absolute', left: 96, top: 72, opacity: lead(f, F.already112, 10)}}>
				<Parts f={f} parts={[{text: 'PILOT FLIGHT REPORT · 445', at: F.already112}, {text: ' · KEPT BY BERING AIR', at: F.manifests112, tone: colors.cyan}, {text: ' · SINGLE-ENGINE', at: F.single112}]} />
			</div>
			<div style={{position: 'absolute', left: 680, bottom: 140, opacity: lead(f, F.flights112, 10)}}>
				<span style={{...chipStyle(colors.amber, 30), boxShadow: `0 0 ${(14 * flash(f, F.voluntarily112, 0)).toFixed(1)}px ${colors.amber}`}}>OUTSIDE 135.63(c) · NTSB AIR-26-05 P. 60</span>
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, bottom: 64}} />
		</AbsoluteFill>
	);
};

// ── Z13 · 10:03 "a required standard for inspectors to audit against" (AIR-26-05 p. 61) ────────────────────────
const ShotAudit: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity: shotO(f, CUT.audit, CUT.days)}}>
			<DocCam
				f={f}
				page={LETTER}
				content={masked('docs/air_p74.png', LETTER.w, LETTER.h, [[960, 1069]])}
				from={CUT.audit}
				keys={[
					{x: 120, y: 900, w: 1060, h: 300, at: CUT.audit},
					{x: 300, y: 980, w: 900, h: 130, at: F.required113},
				]}
				hl={[{x: 489, y: 1038, w: 578, h: 30, at: F.required113, draw: 36}]}
				rings={[{x: 483, y: 1031, w: 590, h: 44, at: F.audit113, tone: colors.amber}]}
				label="ANALYSIS"
				source="NTSB AIR-26-05 · P. 61"
				sourcePulse={[F.rule113, F.add113, F.wrote113, F.inspectors113]}
			/>
		</AbsoluteFill>
	);
};

// ── Z14 · 10:10 ninety-four days: 04 NOV 2024 → 06 FEB 2025, the airplane on the Unalakleet ramp ────────────────
const ShotDays: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const x0 = 300;
	const x1 = 1620;
	const fill = prog(f, F.ninetyFour114 - 16, F.later114 + 6);
	const prop = f >= F.took114 ? ((f - F.took114) * 0.9) % (Math.PI * 2) : 0;
	return (
		<AbsoluteFill style={{background: colors.void, opacity: shotO(f, CUT.days, CUT.end)}}>
			<Stage f={f} keys={[{frame: CUT.days, cam: {pos: [12.5, 1.3, 9.8], look: [-0.2, 1.95, 0], fov: 36}}, {frame: CUT.end + 120, cam: {pos: [10.4, 1.5, 8.5], look: [-0.4, 2.0, 0], fov: 35}}]} prop={prop} />
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
				<rect x={x0 - 40} y={740} width={x1 - x0 + 80} height={250} fill="rgba(10,13,18,0.8)" opacity={lead(f, F.ninetyFour114 - 6, 10)} />
				<line x1={x0} x2={x1} y1={880} y2={880} stroke={colors.sub} strokeWidth={2} opacity={lead(f, F.ninetyFour114 - 6, 10)} />
				<rect x={x0} y={866} width={(x1 - x0) * fill} height={28} fill={colors.amber} />
				<text x={x0} y={950} fill={colors.ink} fontFamily={mono} fontSize={30} opacity={lead(f, F.ninetyFour114 - 6, 10)}>04 NOV 2024 · FAA LETTER</text>
				<text x={x1} y={950} fill={colors.ink} fontFamily={mono} fontWeight={700} fontSize={30} textAnchor="end" opacity={lead(f, F.later114, 8)}>06 FEB 2025 · FLIGHT 445 DEPARTS</text>
			</svg>
			<div style={{position: 'absolute', left: (x0 + x1) / 2 - 160, top: 756, width: 320, textAlign: 'center', opacity: lead(f, F.ninetyFour114 - 6, 10), transform: `scale(${bump(f, fps, F.ninetyFour114 + 30, 0.06).toFixed(4)})`}}>
				<Num f={f} keys={[{frame: F.ninetyFour114 - 16, value: 0}, {frame: F.ninetyFour114 + 30, value: 94}]} fmt={(x) => `${comma(x)} DAYS`} size={72} tone={colors.ink} />
			</div>
			<div style={{position: 'absolute', left: 72, top: 64, opacity: lead(f, F.four114, 10)}}>
				<Parts f={f} parts={[{text: 'FLIGHT 445', at: F.four114}, {text: ' · UNALAKLEET (PAUN)', at: F.unalakleet114, tone: colors.cyan}]} />
			</div>
			<Honesty text="RECONSTRUCTION" style={{right: 72, top: 64}} />
		</AbsoluteFill>
	);
};

// ── The act on the film clock ───────────────────────────────────────────────────────────────────────────────────
const sc = (id: string, from: number, to: number, C: React.FC, cues: SceneDef['cues'] = []): SceneDef => ({id, from: from - 2, to: to === CUT.end ? to : to + 8, C, cues});
export const act3: SceneDef[] = [
	sc('a3-report', CUT.start, CUT.gauge, ShotReport, [
		{frame: CUT.start, sfx: 'paper_slide', gainDb: -12},
		{frame: F.companys42 - 14, sfx: 'highlighter', gainDb: -16},
		{frame: F.fuel43 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.sixtyFour + 4, sfx: 'relay_click', gainDb: -14},
		{frame: F.maximum45 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-gauge', CUT.gauge, CUT.leg, ShotGauge, [
		{frame: F.higher46, sfx: 'relay_click', gainDb: -14},
		{frame: F.icing46, sfx: 'relay_click', gainDb: -16},
		{frame: F.total47 - 10, sfx: 'quartz_tick', gainDb: -16},
		{frame: F.ninetyEight + 4, sfx: 'stamp', gainDb: -10},
	]),
	sc('a3-firstleg', CUT.leg, CUT.empty, ShotFirstLeg, [
		{frame: F.not49 - 14, sfx: 'paper_slide', gainDb: -12},
		{frame: F.paper50, sfx: 'highlighter', gainDb: -14},
		{frame: F.fortyTwo51 + 4, sfx: 'relay_click', gainDb: -14},
	]),
	sc('a3-empty', CUT.empty, CUT.sheet, ShotEmpty, [
		{frame: F.every52 - 14, sfx: 'paper_slide', gainDb: -14},
		{frame: F.five52 - 14, sfx: 'highlighter', gainDb: -16},
		{frame: F.eighteen53 + 4, sfx: 'stamp', gainDb: -14},
		{frame: F.manifest54, sfx: 'relay_click', gainDb: -18},
	]),
	sc('a3-sheet', CUT.sheet, CUT.ledger, ShotSheet, [
		{frame: CUT.sheet, sfx: 'paper_slide', gainDb: -12},
		{frame: F.fuel55 - 14, sfx: 'highlighter', gainDb: -16},
		{frame: F.fly56 - 14, sfx: 'highlighter', gainDb: -16},
		{frame: F.ninetyTwo56 - 14, sfx: 'highlighter', gainDb: -16},
	]),
	sc('a3-ledger', CUT.ledger, CUT.table, ShotLedger, [
		{frame: F.thirtyFive57 - 18, sfx: 'quartz_tick', gainDb: -16},
		...[0, 1, 2, 3, 4, 5, 6].map((i) => ({frame: F.seven58 - 6 + i * 5, sfx: 'relay_click' as const, gainDb: -18})),
		{frame: F.every59, sfx: 'pen_scratch', gainDb: -18},
		{frame: F.worst60, sfx: 'stamp', gainDb: -14},
	]),
	sc('a3-table', CUT.table, CUT.legs28, ShotTable, [
		{frame: CUT.table, sfx: 'paper_slide', gainDb: -12},
		{frame: F.flight61 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.thirtyNine62 + 4, sfx: 'quartz_tick', gainDb: -14},
		{frame: F.higher63, sfx: 'stamp', gainDb: -12},
	]),
	sc('a3-legs28', CUT.legs28, CUT.words, ShotLegs28, [{frame: F.twentyEight64 - 10, sfx: 'quartz_tick', gainDb: -18}]),
	sc('a3-words', CUT.words, CUT.normal, ShotWords, [
		{frame: CUT.words, sfx: 'paper_slide', gainDb: -12},
		{frame: F.pattern65 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-normal', CUT.normal, CUT.hangar, ShotNormal, [{frame: F.normalization67 - 14, sfx: 'highlighter', gainDb: -12}]),
	sc('a3-hangar', CUT.hangar, CUT.sms, ShotHangar, [
		{frame: CUT.hangar, sfx: 'whoosh', gainDb: -22},
		{frame: F.twentySeven69 + 2, sfx: 'stamp', gainDb: -16},
	]),
	sc('a3-sms', CUT.sms, CUT.g1000, ShotSms, [
		{frame: CUT.sms, sfx: 'paper_slide', gainDb: -12},
		{frame: F.infantile70 - 14, sfx: 'highlighter', gainDb: -12},
	]),
	sc('a3-g1000', CUT.g1000, CUT.latent, ShotG1000, [{frame: F.switched71, sfx: 'relay_click', gainDb: -12}]),
	sc('a3-latent', CUT.latent, CUT.fdm, ShotLatent, [
		{frame: CUT.latent, sfx: 'paper_slide', gainDb: -12},
		{frame: F.could72 - 14, sfx: 'highlighter', gainDb: -12},
	]),
	sc('a3-fdm', CUT.fdm, CUT.faa, ShotFdm, [
		{frame: F.review73 - 6, sfx: 'pen_scratch', gainDb: -16},
		{frame: F.shown73, sfx: 'relay_click', gainDb: -14},
	]),
	sc('a3-faa', CUT.faa, CUT.growth, ShotFaa, [
		{frame: F.three76, sfx: 'relay_click', gainDb: -16},
		{frame: F.twenty76 + 4, sfx: 'quartz_tick', gainDb: -14},
	]),
	sc('a3-growth', CUT.growth, CUT.obligation, ShotGrowth, [
		{frame: CUT.growth, sfx: 'whoosh', gainDb: -22},
		{frame: F.fiftyFour77 + 4, sfx: 'quartz_tick', gainDb: -16},
		{frame: F.thirty77 + 6, sfx: 'quartz_tick', gainDb: -16},
	]),
	sc('a3-obligation', CUT.obligation, CUT.chat, ShotObligation, [
		{frame: CUT.obligation, sfx: 'paper_slide', gainDb: -12},
		{frame: F.accepting78 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-chat', CUT.chat, CUT.months, ShotChat, [
		{frame: CUT.chat, sfx: 'paper_slide', gainDb: -12},
		{frame: F.growth80 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.action81 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-months', CUT.months, CUT.paperwork, ShotMonths, [
		{frame: F.twentyFour82 - 10, sfx: 'pen_scratch', gainDb: -16},
		{frame: F.enforcement82, sfx: 'stamp', gainDb: -12},
	]),
	sc('a3-paperwork', CUT.paperwork, CUT.smell, ShotPaperwork, [{frame: F.inspector83, sfx: 'paper_slide', gainDb: -12}]),
	sc('a3-smell', CUT.smell, CUT.first, ShotSmell, [
		{frame: F.smell84 - 14, sfx: 'highlighter', gainDb: -12},
		{frame: F.special85 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.indications86 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-first', CUT.first, CUT.six, ShotFirst, [
		...[0, 1, 2, 3, 4, 5].map((i) => ({frame: F.first87 - 4 + i * 7, sfx: 'relay_click' as const, gainDb: -20})),
		{frame: F.four87, sfx: 'stamp', gainDb: -16},
	]),
	sc('a3-six', CUT.six, CUT.rule, ShotSix, [{frame: F.six88 - 14, sfx: 'highlighter', gainDb: -14}]),
	sc('a3-rule', CUT.rule, CUT.engine, ShotRule, [
		{frame: CUT.rule, sfx: 'paper_slide', gainDb: -10},
		{frame: F.regulation90 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.multiengine91, sfx: 'relay_click', gainDb: -12},
	]),
	sc('a3-engine', CUT.engine, CUT.desk89, ShotEngine, [{frame: F.one92, sfx: 'relay_click', gainDb: -12}]),
	sc('a3-desk89', CUT.desk89, CUT.reply90, ShotDesk89, [{frame: F.december93 - 16, sfx: 'paper_slide', gainDb: -10}]),
	sc('a3-reply90', CUT.reply90, CUT.colorado, ShotReply90, [
		{frame: F.replied94, sfx: 'relay_click', gainDb: -16},
		{frame: F.manifest95 - 14, sfx: 'paper_slide', gainDb: -14},
		{frame: F.programs95 + 2, sfx: 'relay_click', gainDb: -16},
	]),
	sc('a3-colorado', CUT.colorado, CUT.nprm, ShotColorado, [
		{frame: CUT.colorado, sfx: 'paper_slide', gainDb: -10},
		{frame: F.killed96 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-nprm', CUT.nprm, CUT.third, ShotNprm, [
		{frame: F.proposed98, sfx: 'relay_click', gainDb: -16},
		{frame: F.final99, sfx: 'relay_click', gainDb: -16},
		{frame: F.left99, sfx: 'stamp', gainDb: -12},
		{frame: F.eightyTwo100 + 6, sfx: 'quartz_tick', gainDb: -14},
		{frame: F.twenty100 + 6, sfx: 'quartz_tick', gainDb: -14},
	]),
	sc('a3-third', CUT.third, CUT.desk15, ShotThird, [
		{frame: CUT.third, sfx: 'paper_slide', gainDb: -10},
		{frame: F.asked101 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-desk15', CUT.desk15, CUT.review20, ShotDesk15, [{frame: F.answered102, sfx: 'relay_click', gainDb: -16}]),
	sc('a3-review20', CUT.review20, CUT.desk24, ShotReview20, [
		{frame: CUT.review20, sfx: 'paper_slide', gainDb: -12},
		{frame: F.systemic104 - 14, sfx: 'highlighter', gainDb: -12},
		{frame: F.equal104 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-desk24', CUT.desk24, CUT.faaLetter, ShotDesk24, [
		{frame: F.july105 - 16, sfx: 'paper_slide', gainDb: -10},
		{frame: F.november106 - 14, sfx: 'paper_slide', gainDb: -10},
	]),
	sc('a3-faaletter', CUT.faaLetter, CUT.guidance, ShotFaaLetter, [
		{frame: F.ten107 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.four108 - 14, sfx: 'highlighter', gainDb: -14},
		{frame: F.costs108 - 14, sfx: 'highlighter', gainDb: -14},
	]),
	sc('a3-guidance', CUT.guidance, CUT.unlikely, ShotGuidance, [
		{frame: F.eighteen109, sfx: 'relay_click', gainDb: -16},
		{frame: F.nineteen109, sfx: 'relay_click', gainDb: -16},
	]),
	sc('a3-unlikely', CUT.unlikely, CUT.voluntary, ShotUnlikely, [
		{frame: F.remains110 - 8, sfx: 'highlighter', gainDb: -12},
		{frame: F.considered111 - 14, sfx: 'highlighter', gainDb: -10},
		{frame: F.complete111, sfx: 'relay_click', gainDb: -16},
	]),
	sc('a3-voluntary', CUT.voluntary, CUT.audit, ShotVoluntary, [{frame: F.kept112 - 14, sfx: 'paper_slide', gainDb: -12}]),
	sc('a3-audit', CUT.audit, CUT.days, ShotAudit, [{frame: F.required113 - 14, sfx: 'highlighter', gainDb: -12}]),
	sc('a3-days', CUT.days, CUT.end, ShotDays, [
		{frame: F.ninetyFour114 - 16, sfx: 'pen_scratch', gainDb: -14},
		{frame: F.ninetyFour114 + 30, sfx: 'stamp', gainDb: -12},
	]),
];

/** Act III on its own (dev and review): render with --frames=ACT3_FROM-ACT3_TO; scenes read the absolute film frame. */
export const ACT3_FROM = CUT.start;
export const ACT3_TO = CUT.end;
export const Act3: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{act3
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};
