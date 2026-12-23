import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {Exhibit} from '../../../../lib/remotion/Exhibit';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, Tee3D} from '../tee3d';
import {Chip, Honesty, media, Pop, prog, T, vis} from '../kit';
import {Pin, Recon} from '../shared';
import {hold, sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT III, THE STREET AND THE SYSTEM, 5:00–7:20 (treatment beats 4:40–8:00). The 2021 dig on the hero; the NTSB's
// words on the crewmember (p. 78, W11) and on the dig-safe line (p. 17); the procedure finding (p. 78); "word reached
// the street" on the hero going dark. The second record: the state's complaint (W12, W13) with its label (fairness T3),
// the mediation order cropped to caption and docket (T10); the regulator's withheld reports (p. 65, W15) with the
// June 2023 → 23 APR 2024 bar and the stated reason in the same frame (T6); the NTSB's own balance (p. 92).

const W = 1920;
const H = 1080;
const PAGE = {w: 1700, h: 2200};
const K = 1700 / 612;
type Box = {x: number; y: number; w: number; h: number};
const box = (x0: number, y0: number, x1: number, y1: number): Box => ({x: x0 * K - 6, y: y0 * K - 4, w: (x1 - x0) * K + 12, h: (y1 - y0) * K + 8});
const around = (a: Box, b: Box): Box => ({x: Math.min(a.x, b.x) - 30, y: a.y - 40, w: Math.max(a.x + a.w, b.x + b.w) - Math.min(a.x, b.x) + 60, h: b.y + b.h - a.y + 80});

const F = {
	day58: wf(58, 'day'),
	dug: wf(58, 'dug'),
	crewmember: wf(59, 'crewmember'),
	recalled: wf(59, 'recalled'),
	steam59: wf(59, 'steam'),
	not60: wf(60, 'not'),
	see: wf(60, 'see'),
	digsafe: wf(61, 'digsafe'),
	factorys61: wf(61, "factory's"),
	reading62: wf(62, 'reading'),
	require: wf(62, 'require'),
	records63: wf(63, 'records'),
	procedure63: wf(63, 'procedure'),
	found64: wf(64, 'found'),
	identified: wf(64, 'identified'),
	word65: wf(65, 'word'),
	street65: wf(65, 'street'),
	never66: wf(66, 'never'),
	system66: wf(66, 'system'),
	second67: wf(67, 'second'),
	march68: wf(68, 'march'),
	complaint68: wf(68, 'complaint'),
	knew: wf(68, 'knew'),
	sixtyeight: wf(68, 'sixtyeight'),
	again68: wf(68, 'again'),
	eightytwo68: wf(68, 'eightytwo'),
	manual69: wf(69, 'manual'),
	consideration: wf(69, 'consideration'),
	heat69: wf(69, 'heat'),
	allegations70: wf(70, 'allegations'),
	answer71: wf(71, 'answer'),
	mediation71: wf(71, 'mediation'),
	december71: wf(71, 'december'),
	said72: wf(72, 'said'),
	cooperated: wf(72, 'cooperated'),
	same73: wf(73, 'same'),
	declined: wf(74, 'declined'),
	confidential: wf(74, 'confidential'),
	member75: wf(75, 'member'),
	public75: wf(75, 'public'),
	revoked: wf(76, 'revoked'),
	subpoena: wf(76, 'subpoena'),
	received: wf(76, 'received'),
	nine76: wf(76, 'nine'),
	responsive: wf(77, 'responsive'),
	recognized: wf(77, 'recognized'),
	asked78: wf(78, 'asked'),
	change78: wf(78, 'change'),
};
const DARK = hold(66);

const CUT = {
	dig: sf(58) - 12,
	crew: sf(59) - 12,
	unseen: sf(60) - 12,
	onecall: sf(61) - 12,
	proc: sf(63) - 12,
	street: sf(65) - 12,
	second: sf(67) - 12,
	p8: sf(68) - 12,
	p9: F.again68 - 10,
	p30: sf(69) - 12,
	med: sf(71) - 12,
	p65: sf(73) - 12,
	p92: sf(77) - 12,
	end: sf(79) - 12,
};
export const ACT3_FROM = CUT.dig;
export const ACT3_TO = CUT.end;

/** One record page on the desk: a rostrum push to `focus`, the highlights drawn on their words. */
const Doc: React.FC<{
	src: string;
	from: number;
	to: number;
	pushTo: number;
	focus: Box;
	hl: (Box & {start: number; draw: number})[];
	label: string;
	source: string;
	note?: string;
	page?: {w: number; h: number};
	children?: React.ReactNode;
	inF?: number;
}> = ({src, from, to, pushTo, focus, hl, label, source, note, page = PAGE, children, inF = 12}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, inF, 10);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit page={page} start={from} push={{from: from + 4, to: pushTo, focus}} highlights={hl} label={label} source={source} note={note} move="rostrum">
				<Img src={media(src)} style={{width: page.w, height: page.h}} />
			</Exhibit>
			{children}
		</AbsoluteFill>
	);
};

// ── 58: back to the 2021 dig ─────────────────────────────────────────────────────────────────────────────────────
const G_A: Cam = {pos: [-4, 46, -60], look: [-6, 10, 6], fov: 34};
const G_B: Cam = {pos: [-4, 22, -46], look: [-4, 4, 4], fov: 34};
const ShotDig: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.dig, cam: G_A},
		{frame: CUT.crew + 10, cam: G_B},
	]);
	const k = vis(f, CUT.dig, CUT.crew + 12, 12, 10);
	const open = prog(f, F.dug - 10, F.dug + 30);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={0} newTee={0.4 + 0.6 * open} soil={1} asphalt={1 - open} exposure={1.5} />
			<Recon />
			<Pop f={f} at={F.day58} style={{left: 96, bottom: 150}}>
				<Chip text="16 FEB 2021 · THE DIG" tone={colors.amber} size={40} />
			</Pop>
		</AbsoluteFill>
	);
};

// p. 78 boxes
const L78CREW = box(72, 319, 534, 365);
const L78PROC = box(72, 350, 531, 396);
const L78FIND = box(72, 397, 537, 490);

const ShotCrew: React.FC = () => (
	<Doc src="pir_p78.png" from={CUT.crew} to={CUT.unseen + 12} pushTo={F.recalled} focus={around(L78CREW, L78CREW)} hl={[{...L78CREW, start: F.crewmember - 20, draw: F.steam59 - F.crewmember + 30}]} label="PIR-25-01 · P. 78" source="NTSB PIR-25-01, SECTION 2.3" />
);

// ── 60: he did not see the pipe itself ──────────────────────────────────────────────────────────────────────────
const U_A: Cam = {pos: [-14, 16, -46], look: [-14, 8, 6], fov: 34};
const U_B: Cam = {pos: [-16, 14, -40], look: [-16, 9, 6], fov: 34};
const ShotUnseen: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.unseen, cam: U_A},
		{frame: CUT.onecall + 10, cam: U_B},
	]);
	const k = vis(f, CUT.unseen, CUT.onecall + 12, 12, 10);
	const ghost = 1 - 0.75 * prog(f, F.not60 - 6, F.see + 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} privates={ghost} soil={1} asphalt={0} exposure={1.5} />
			<Recon />
			<Pin cam={cam} at={[P.steam[0], P.steam[1] + P.steamR, -6]} text="STEAM PIPE · NOT EXPOSED · NTSB" o={lead(f, F.not60, 10)} dx={60} dy={-120} tone={colors.amber} size={30} />
		</AbsoluteFill>
	);
};

// p. 17: the dig-safe line
const L17CALL = box(72, 482, 518, 496);
const L17READ = box(72, 560, 522, 606);
const ShotOneCall: React.FC = () => (
	<Doc src="pir_p17.png" from={CUT.onecall} to={CUT.proc + 12} pushTo={F.digsafe} focus={around(L17CALL, L17READ)} hl={[{...L17CALL, start: F.digsafe - 20, draw: 30}, {...L17READ, start: F.reading62 - 24, draw: F.require - F.reading62 + 40}]} label="PIR-25-01 · P. 17" source="NTSB PIR-25-01, SECTION 1.1.2">
		<PopChip at={F.digsafe} text="PA ONE CALL · THE STATE'S DIG-SAFE LINE" />
	</Doc>
);

const PopChip: React.FC<{at: number; text: string; tone?: string; top?: number}> = ({at, text, tone = colors.amber, top = 120}) => {
	const f = useCurrentFrame();
	return (
		<Pop f={f} at={at} style={{right: 110, top}}>
			<Chip text={text} tone={tone} size={30} />
		</Pop>
	);
};

const ShotProc: React.FC = () => (
	<Doc src="pir_p78.png" from={CUT.proc} to={CUT.street + 12} pushTo={F.records63} focus={around(L78PROC, L78FIND)} hl={[{...L78PROC, start: F.records63 - 30, draw: F.procedure63 - F.records63 + 40}, {...L78FIND, start: F.found64 - 20, draw: F.identified - F.found64 + 40}]} label="PIR-25-01 · P. 78" source="NTSB PIR-25-01, SECTION 2.3">
		<PopChip at={F.found64} text="NTSB CONCLUSION" />
	</Doc>
);

// ── 65–66: word reached the street; it never reached the system ──────────────────────────────────────────────────
const W_A: Cam = {pos: [-20, 20, -54], look: [-18, 12, 8], fov: 34};
const W_B: Cam = {pos: [-20, 40, -66], look: [-18, 24, 8], fov: 34};
const ShotStreet: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.street, cam: W_A},
		{frame: F.street65 + 10, cam: W_B},
		{frame: DARK.from + DARK.frames, cam: W_B},
	]);
	const k = vis(f, CUT.street, CUT.second + 12, 12, 10);
	const lit = lead(f, F.word65, 12) * (1 - prog(f, F.never66, F.system66 + 20));
	const dark = prog(f, F.never66, DARK.from + 30);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} steamLit={lit} soil={1} asphalt={1} exposure={1.5 - 0.9 * dark} />
			<Recon />
			<Pin cam={cam} at={[P.steam[0], P.asphalt + 3, 0]} text="TOLD TO THE CREW · 2021" o={lead(f, F.street65, 10) * (1 - prog(f, F.never66 - 6, F.never66 + 10))} dx={60} dy={-110} tone={colors.amber} size={30} />
			<div style={{position: 'absolute', left: 96, bottom: 150, opacity: lead(f, F.system66 - 6, 12) * (1 - prog(f, CUT.second - 20, CUT.second))}}>
				<Chip text="UGI RECORDS · NOT RECORDED · NTSB" tone={colors.ink} size={36} />
			</div>
		</AbsoluteFill>
	);
};

// ── 67–70: the second record ─────────────────────────────────────────────────────────────────────────────────────
const COMPLAINT = {w: 1445, h: 1870};
const LABEL = 'ALLEGATIONS · PENDING · UGI HAS ANSWERED · IN MEDIATION AS OF DEC 2026';
const DOCKET = 'PA PUC DOCKET C-2026-3061133';
const ShotSecond: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="complaint_p1.png" page={COMPLAINT} from={CUT.second} to={CUT.p8 + 12} pushTo={F.second67 + 40} focus={{x: 100, y: 80, w: 1245, h: 760}} hl={[]} label={DOCKET} source="PA PUC BUREAU OF INVESTIGATION AND ENFORCEMENT · COMPLAINT, 18 MAR 2026">
			<Honesty text="ALLEGATIONS · PENDING" o={lead(f, F.second67, 12)} style={{left: 96, bottom: 140}} />
		</Doc>
	);
};
const L8_25 = box(108, 395, 531, 438);
const L9_29 = box(108, 63, 518, 80);
const L30_176 = box(72, 229, 536, 356);
const Labels: React.FC<{big?: boolean}> = ({big}) => {
	const f = useCurrentFrame();
	return <Honesty text={big ? LABEL : 'ALLEGATION · PENDING'} o={1} style={{left: 96, bottom: 140, fontSize: big ? 30 : 36, transform: `scale(${1 + 0.04 * Math.max(0, 1 - Math.abs(f - F.allegations70) / 20)})`, transformOrigin: 'left bottom'}} />;
};
const ShotP8: React.FC = () => (
	<Doc src="complaint_p8.png" from={CUT.p8} to={CUT.p9 + 10} pushTo={F.complaint68} focus={around(L8_25, L8_25)} hl={[{...L8_25, start: F.knew - 20, draw: F.sixtyeight - F.knew + 30}]} label={DOCKET} source="COMPLAINT ¶ 25 · 18 MAR 2026">
		<Labels />
	</Doc>
);
const ShotP9: React.FC = () => (
	<Doc src="complaint_p9.png" from={CUT.p9} to={CUT.p30 + 12} pushTo={F.eightytwo68 - 10} focus={around(L9_29, box(108, 91, 537, 162))} hl={[{...L9_29, start: F.again68 - 6, draw: F.eightytwo68 - F.again68 + 24}]} label={DOCKET} source="COMPLAINT ¶ 29 · 18 MAR 2026" inF={10}>
		<Labels />
	</Doc>
);
const ShotP30: React.FC = () => (
	<Doc src="complaint_p30.png" from={CUT.p30} to={CUT.med + 12} pushTo={F.manual69} focus={around(L30_176, L30_176)} hl={[{...L30_176, start: F.manual69 - 30, draw: F.heat69 - F.manual69 + 40}]} label={DOCKET} source="COMPLAINT ¶ 176 · 18 MAR 2026">
		<Labels big />
	</Doc>
);

// ── 71–72: the answer and mediation; UGI's statement ────────────────────────────────────────────────────────────
const MED_CAPTION = box(72, 140, 476, 349);
const ShotMed: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="mediation_p1.png" from={CUT.med} to={CUT.p65 + 12} pushTo={F.answer71} focus={MED_CAPTION} hl={[{...box(179, 319, 433, 349), start: F.mediation71 - 20, draw: 26}]} label={DOCKET} source="PA PUC · ORDER TRANSFERRING CASE TO MEDIATION UNIT">
			<Honesty text={LABEL} o={1} style={{left: 96, bottom: 140, fontSize: 30}} />
			<Pop f={f} at={F.said72} style={{right: 110, top: 120}}>
				<Chip text="UGI STATEMENT · AFTER THE NTSB REPORT" tone={colors.ink} size={30} />
			</Pop>
		</Doc>
	);
};

// ── 73–76: the regulator's withheld reports, with the bar and the stated reason (T6) ──────────────────────────
const L65ASK = box(72, 380, 524, 410);
const L65DECL = box(72, 412, 539, 442);
const L65PUB = box(72, 443, 496, 473);
const L65REV = box(72, 486, 526, 579);
const months = (y: number, m: number, d = 1): number => y * 12 + (m - 1) + (d - 1) / 30;
const ReportsBar: React.FC<{f: number; o: number}> = ({f, o}) => {
	const x0 = 260;
	const x1 = 1660;
	const a = months(2023, 6);
	const b = months(2024, 4, 23);
	const xOf = (m: number): number => x0 + ((m - a) / (b - a)) * (x1 - x0);
	const ticks = [
		{m: a, at: F.declined, label: 'JUN 2023 · ASKED'},
		{m: months(2023, 9), at: F.revoked, label: 'SEP 2023 · SUBPOENA'},
		{m: b, at: F.received, label: '23 APR 2024 · RECEIVED'},
	];
	const head = tween(f, F.declined, F.received + 10, a, b, ease.camera);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={x0 - 60} y={880} width={x1 - x0 + 120} height={170} fill="rgba(10,13,18,0.92)" />
				<line x1={x0} y1={950} x2={x1} y2={950} stroke={colors.border} strokeWidth={4} />
				<line x1={x0} y1={950} x2={xOf(head)} y2={950} stroke={colors.amber} strokeWidth={4} />
				{ticks.map((t) => {
					const k = lead(f, t.at, 10);
					return k > 0 ? <line key={t.label} x1={xOf(t.m)} y1={932} x2={xOf(t.m)} y2={968} stroke={colors.amber} strokeWidth={3} opacity={k} /> : null;
				})}
			</svg>
			<div style={{position: 'absolute', left: x0, top: 890, ...T(28, {color: colors.amber})}}>WITHHELD: STATE CONFIDENTIAL SECURITY INFORMATION LAWS</div>
			{ticks.map((t, i) => {
				const k = lead(f, t.at, 10);
				const left = i === 0 ? xOf(t.m) - 10 : i === 2 ? xOf(t.m) - 430 : xOf(t.m) - 10;
				return k > 0 ? (
					<div key={t.label} style={{position: 'absolute', left, width: 440, textAlign: i === 2 ? 'right' : 'left', top: 984, opacity: k, ...T(28, {color: colors.ink})}}>
						{t.label}
					</div>
				) : null;
			})}
		</div>
	);
};
const ShotP65: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc
			src="pir_p65.png"
			from={CUT.p65}
			to={CUT.p92 + 12}
			pushTo={F.declined}
			focus={around(L65ASK, L65REV)}
			hl={[
				{...L65DECL, start: F.declined - 20, draw: F.confidential - F.declined + 40},
				{...L65PUB, start: F.member75 - 20, draw: 34},
				{...L65REV, start: F.revoked - 24, draw: F.nine76 - F.revoked + 40},
			]}
			label="PIR-25-01 · P. 65"
			source="NTSB PIR-25-01, SECTION 1.10"
		>
			<ReportsBar f={f} o={lead(f, F.declined - 10, 12)} />
		</Doc>
	);
};

// ── 77–78: the NTSB's own balance, and its recommendation to Pennsylvania (p. 92) ──────────────────────────────
const L92RESP = box(72, 150, 522, 180);
const L92REC = box(72, 350, 534, 459);
const P92B = F.recognized - 40;
const ShotP92: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			{f < P92B + 10 ? (
				<Doc src="pir_p92.png" from={CUT.p92} to={P92B + 10} pushTo={F.responsive} focus={around(box(72, 87, 534, 133), L92RESP)} hl={[{...L92RESP, start: F.responsive - 24, draw: 34}]} label="PIR-25-01 · P. 92" source="NTSB PIR-25-01, SECTION 2.7" />
			) : null}
			{f >= P92B ? (
				<Doc src="pir_p92.png" from={P92B} to={CUT.end + 12} pushTo={F.recognized + 10} focus={around(L92REC, L92REC)} hl={[{...L92REC, start: F.recognized - 24, draw: F.change78 - F.recognized + 40}]} label="PIR-25-01 · P. 92" source="NTSB PIR-25-01, SECTION 2.7" inF={10}>
					<PopChip at={F.asked78} text="NTSB RECOMMENDATION · TO PENNSYLVANIA" top={180} />
				</Doc>
			) : null}
		</AbsoluteFill>
	);
};

export const act3: SceneDef[] = [
	{id: 'a3-dig', from: CUT.dig, to: CUT.crew + 12, C: ShotDig, cues: [{frame: F.dug, sfx: 'whoosh', gainDb: -16}]},
	{id: 'a3-crew', from: CUT.crew, to: CUT.unseen + 12, C: ShotCrew, cues: [{frame: CUT.crew, sfx: 'paper_slide', gainDb: -14}, {frame: F.crewmember - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a3-unseen', from: CUT.unseen, to: CUT.onecall + 12, C: ShotUnseen, cues: [{frame: F.not60, sfx: 'relay_click', gainDb: -14}]},
	{id: 'a3-onecall', from: CUT.onecall, to: CUT.proc + 12, C: ShotOneCall, cues: [{frame: CUT.onecall, sfx: 'paper_slide', gainDb: -14}, {frame: F.digsafe - 20, sfx: 'highlighter', gainDb: -14}, {frame: F.reading62 - 24, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a3-proc', from: CUT.proc, to: CUT.street + 12, C: ShotProc, cues: [{frame: CUT.proc, sfx: 'paper_slide', gainDb: -14}, {frame: F.found64 - 20, sfx: 'highlighter', gainDb: -12}]},
	{id: 'a3-street', from: CUT.street, to: CUT.second + 12, C: ShotStreet, cues: [{frame: F.word65, sfx: 'relay_click', gainDb: -14}, {frame: F.never66, sfx: 'transformer_hum', gainDb: -14}]},
	{id: 'a3-second', from: CUT.second, to: CUT.p8 + 12, C: ShotSecond, cues: [{frame: CUT.second, sfx: 'paper_slide', gainDb: -10}, {frame: F.second67, sfx: 'stamp', gainDb: -12}]},
	{id: 'a3-p8', from: CUT.p8, to: CUT.p9 + 10, C: ShotP8, cues: [{frame: CUT.p8, sfx: 'paper_slide', gainDb: -14}, {frame: F.knew - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a3-p9', from: CUT.p9, to: CUT.p30 + 12, C: ShotP9, cues: [{frame: CUT.p9, sfx: 'paper_slide', gainDb: -16}, {frame: F.again68 - 6, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a3-p30', from: CUT.p30, to: CUT.med + 12, C: ShotP30, cues: [{frame: CUT.p30, sfx: 'paper_slide', gainDb: -14}, {frame: F.manual69 - 30, sfx: 'highlighter', gainDb: -14}, {frame: F.allegations70, sfx: 'stamp', gainDb: -12}]},
	{id: 'a3-med', from: CUT.med, to: CUT.p65 + 12, C: ShotMed, cues: [{frame: CUT.med, sfx: 'paper_slide', gainDb: -14}, {frame: F.mediation71 - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a3-p65', from: CUT.p65, to: CUT.p92 + 12, C: ShotP65, cues: [{frame: CUT.p65, sfx: 'paper_slide', gainDb: -14}, {frame: F.declined, sfx: 'quartz_tick', gainDb: -12}, {frame: F.revoked, sfx: 'quartz_tick', gainDb: -12}, {frame: F.received, sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'a3-p92', from: CUT.p92, to: CUT.end + 12, C: ShotP92, cues: [{frame: CUT.p92, sfx: 'paper_slide', gainDb: -14}, {frame: F.responsive - 24, sfx: 'highlighter', gainDb: -14}, {frame: F.recognized - 24, sfx: 'highlighter', gainDb: -14}]},
];
