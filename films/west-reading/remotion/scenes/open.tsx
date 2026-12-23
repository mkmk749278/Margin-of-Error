import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {Exhibit} from '../../../../lib/remotion/Exhibit';
import {BracketLock, DatePill, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, P, project, Tee3D, Vec3} from '../tee3d';
import {Chip, Honesty, media, Num, Pop, prog, T, vis} from '../kit';
import {hold, sf, wef, wf} from '../timing';
import {SceneDef} from './types';

// THE COLD OPEN, 0:00–1:00 (script/opening.md, shot by shot; treatment beats 0:00–0:32). Frame 0 is the record's own
// photograph of the crack (NTSB Fig. 13); the fitting becomes our 3D tee; the spec line is read on the report's page;
// the steam pipe rises fifteen inches above it; the place on the NTSB's excavation photograph; the retirement on the
// 3D tee; two records answering differently, the complaint labelled ALLEGATION. Every number is the record's: W01–W04,
// W20, W71–W73. The 3D section is ours and always carries RECONSTRUCTION.

const W = 1920;
const H = 1080;

// ── Cue frames (measured words, vo/timing.json) ─────────────────────────────────────────────────────────────────
const F = {
	crack: wf(0, 'crack'),
	gas: wf(0, 'gas'),
	seven: wf(0, 'seven'),
	fitting: wf(1, 'fitting'),
	nineteen: wf(1, 'nineteen'),
	specifications: wf(1, 'specifications'),
	maximum: wf(1, 'maximum'),
	ground: wf(1, 'ground'),
	one: wf(1, 'one'),
	degrees: wf(1, 'degrees'),
	fifteen2: wf(2, 'fifteen'),
	above: wf(2, 'above'),
	steam2: wf(2, 'steam'),
	palmer: wf(3, 'palmer'),
	factory: wf(3, 'factory'),
	west: wf(3, 'west'),
	march: wf(4, 'march'),
	twentyFourth: wf(4, 'twentyfourth'),
	year: wf(4, 'twentythree'),
	twoYears: wf(5, 'two'),
	crew: wf(5, 'crew'),
	retired: wf(5, 'retired'),
	capped: wf(5, 'capped'),
	left: wf(5, 'left'),
	main: wf(5, 'main'),
	still: wf(5, 'still'),
	full: wf(5, 'full'),
	gas5: wf(5, 'gas'),
	standard: wf(6, 'standard'),
	crewmember: wf(7, 'crewmember'),
	told: wf(7, 'told'),
	steam7: wf(7, 'steam'),
	no: wf(8, 'no'),
	procedure: wf(8, 'procedure'),
	utility9: wf(9, 'utility'),
	knew: wf(9, 'knew'),
	federal9: wf(9, 'federal'),
	one9: wf(9, 'one'),
	state: wf(10, 'state'),
	alleges: wf(10, 'alleges'),
	another: wf(10, 'another'),
	read: wf(11, 'read'),
	investigation: wf(11, 'investigation'),
	n11: wf(11, 'n'),
	complaint11: wf(11, 'complaint'),
	warnings: wf(11, 'warnings'),
	describe: wf(12, 'describe'),
	fifteen12: wf(12, 'fifteen'),
	soil: wf(12, 'soil'),
	collapsed: wf(12, 'collapsed'),
	ball: wef(12, 'ball'),
	heat: wf(12, 'heat'),
	into: wf(12, 'into'),
};
const HOLD0 = hold(0);

// shot boundaries (absolute frames); every cut lands in a pause between words
const CUT = {
	tee: HOLD0.from + HOLD0.frames - 6, // after the hold on the crack and the toll
	page: F.specifications - 14,
	rise: sf(2) - 16,
	site: sf(3) - 14,
	retire: sf(5) - 16,
	fig5: F.standard - 10,
	pipes: sf(7) - 12,
	records: sf(9) - 14,
	desk: sf(11) - 14,
	section: sf(12) - 14,
	end: sf(13) - 10,
};
export const OPEN_FRAMES = CUT.end;

// ── Shared pieces ───────────────────────────────────────────────────────────────────────────────────────────────

/** A record photograph on the lit mount: fills the frame, always moving (a slow push toward `focus`, 0–1 coords). */
const Photo: React.FC<{src: string; iw: number; ih: number; from: number; to: number; focus: [number, number]; z0?: number; z1?: number; credit: string}> = ({src, iw, ih, from, to, focus, z0 = 1.0, z1 = 1.12, credit}) => {
	const f = useCurrentFrame();
	const k = vis(f, from, to, 10, 10);
	const t = tween(f, from, to, 0, 1, ease.camera);
	const cover = Math.max(W / iw, H / ih);
	const s = cover * (z0 + (z1 - z0) * t);
	const dx = (0.5 - focus[0]) * iw * s * t * 0.6;
	const dy = (0.5 - focus[1]) * ih * s * t * 0.6;
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void, overflow: 'hidden'}}>
			<Img src={src} style={{position: 'absolute', width: iw * s, height: ih * s, left: (W - iw * s) / 2 + dx, top: (H - ih * s) / 2 + dy}} />
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(6,9,13,0.5) 100%)'}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>{credit}</div>
		</AbsoluteFill>
	);
};

/** Screen position of a photo point under the same push as <Photo>. */
const photoPt = (f: number, iw: number, ih: number, from: number, to: number, focus: [number, number], px: number, py: number, z0 = 1.0, z1 = 1.12): [number, number] => {
	const t = tween(f, from, to, 0, 1, ease.camera);
	const cover = Math.max(W / iw, H / ih);
	const s = cover * (z0 + (z1 - z0) * t);
	const dx = (0.5 - focus[0]) * iw * s * t * 0.6;
	const dy = (0.5 - focus[1]) * ih * s * t * 0.6;
	return [(W - iw * s) / 2 + dx + px * s, (H - ih * s) / 2 + dy + py * s];
};

const Recon: React.FC = () => <Honesty text="RECONSTRUCTION" style={{left: 96, top: 64}} />;

/** A label pinned to a 3D point: a short leader and a chip. */
const Pin: React.FC<{cam: Cam; at: Vec3; text: string; o: number; dx?: number; dy?: number; tone?: string; size?: number}> = ({cam, at, text, o, dx = 40, dy = -60, tone = colors.amber, size = 30}) => {
	if (o <= 0) return null;
	const [x, y] = project(cam, at);
	return (
		<>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
				<line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={tone} strokeWidth={2} />
				<circle cx={x} cy={y} r={5} fill={tone} />
			</svg>
			<div style={{position: 'absolute', left: x + dx + (dx >= 0 ? 8 : -8), top: y + dy - size * 0.75, transform: dx >= 0 ? 'none' : 'translateX(-100%)', opacity: o}}>
				<Chip text={text} tone={tone} size={size} />
			</div>
		</>
	);
};

// ── Shots ───────────────────────────────────────────────────────────────────────────────────────────────────────

// Fig. 13: 1320 × 880; the crack runs down the tower at about x 644, y 200–580
const F13 = {w: 1320, h: 880, focus: [0.49, 0.42] as [number, number]};
const ShotCrack: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const [x0, y0] = photoPt(f, F13.w, F13.h, 0, CUT.tee, F13.focus, 605, 235, 1.0, 1.22);
	const [x1, y1] = photoPt(f, F13.w, F13.h, 0, CUT.tee, F13.focus, 690, 590, 1.0, 1.22);
	return (
		<AbsoluteFill>
			<Photo src={media('fig13_crack.png')} iw={F13.w} ih={F13.h} from={-30} to={CUT.tee} focus={F13.focus} z1={1.22} credit="NTSB PIR-25-01 · FIG. 13" />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<BracketLock f={f} fps={fps} word={F.crack} x={x0} y={y0} w={x1 - x0} h={y1 - y0} tone="red" arm={48} />
			</svg>
			<Pop f={f} at={F.seven} style={{left: 96, bottom: 150}}>
				<Chip text="7 KILLED · 24 MAR 2023" tone={colors.red} size={40} />
			</Pop>
		</AbsoluteFill>
	);
};

// The fitting becomes the 3D tee: close three-quarter, then (after the page) the rise to the steam pipe
const CAM_TEE: Cam = {pos: [-5.5, 5.2, -13], look: [0, 2.3, 0], fov: 32};
const CAM_TEE2: Cam = {pos: [-3.5, 4.4, -11], look: [0, 2.4, 0], fov: 30};
const CAM_RISE0: Cam = {pos: [-4, 6, -26], look: [-4, 4, 0], fov: 34};
const CAM_RISE1: Cam = {pos: [-11, 11, -58], look: [-11.5, 8.5, 0], fov: 34};

const ShotTee: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.tee, cam: CAM_TEE},
		{frame: CUT.page + 10, cam: CAM_TEE2},
	]);
	const k = vis(f, CUT.tee, CUT.page, 14, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} crack={0} newTee={0} context={0} soil={1} gas={0.5} />
			<Recon />
			<Pin cam={cam} at={[0, 3.2, -0.8]} text="ALDYL A SERVICE TEE · INSTALLED 1982" o={lead(f, F.nineteen, 14)} dx={70} dy={-150} />
			<Pin cam={cam} at={[2, 0, -0.6]} text="1.25 IN PLASTIC MAIN" o={lead(f, F.fitting + 20, 14)} dx={120} dy={110} tone={colors.cyan} size={28} />
		</AbsoluteFill>
	);
};

// The report's page 28: the spec line, highlighted as it is said
const PAGE28 = {w: 1700, h: 2200};
const SPEC = {x: 0.2245 * 1700 - 12, y: 0.4698 * 2200 - 8, w: (0.804 - 0.2245) * 1700 + 24, h: (0.4879 - 0.4698) * 2200 + 16};
const ShotPage: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.page, CUT.rise, 10, 10);
	const pc = lead(f, F.one, 12);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit
				page={PAGE28}
				start={CUT.page}
				push={{from: CUT.page + 4, to: F.ground, focus: {x: SPEC.x - 120, y: SPEC.y - 260, w: SPEC.w + 240, h: SPEC.h + 520}}}
				highlights={[{...SPEC, start: F.maximum - 15, draw: F.one + 6 - (F.maximum - 15)}]}
				label="PIR-25-01 · P. 28"
				source="NTSB PIR-25-01, SECTION 1.5.1"
				move="rostrum"
			>
				<Img src={media('pir_p28_spec.png')} style={{width: PAGE28.w, height: PAGE28.h}} />
			</Exhibit>
			<div style={{position: 'absolute', right: 120, bottom: 130, opacity: pc}}>
				<div style={{background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.amber}`, padding: '16px 26px 12px'}}>
					<div style={T(28, {color: colors.ink})}>MAX GROUND TEMPERATURE</div>
					<div style={T(104, {fontWeight: 700, color: colors.amber, letterSpacing: 1})}>100°F</div>
					<div style={T(30, {color: colors.ink})}>(38°C)</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// The rise: fifteen inches up to the steam pipe; the bracket grows on "fifteen", the pipe lights on "steam pipe"
const ShotRise: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.rise, cam: CAM_RISE0},
		{frame: F.steam2 + 10, cam: CAM_RISE1},
	]);
	const k = vis(f, CUT.rise, CUT.site, 12, 10);
	const grow = prog(f, F.fifteen2 - 6, F.above + 6);
	const lit = prog(f, F.steam2 - 10, F.steam2 + 14);
	// the dimension: from the tee's top up to the steam pipe's centre height, drawn beside the tee
	const base: Vec3 = [-3, P.teeTop - 2.3, -1];
	const top: Vec3 = [-3, P.steam[1], -1];
	const [bx, by] = project(cam, base);
	const [, ty] = project(cam, top);
	const yy = by + (ty - by) * grow;
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={0} context={0.25} soil={1} steamLit={lit} heat={0.35 * lit} gas={0.5} />
			<Recon />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{grow > 0 ? (
					<g stroke={colors.red} strokeWidth={3} fill="none">
						<line x1={bx} y1={by} x2={bx} y2={yy} />
						<line x1={bx - 16} y1={by} x2={bx + 16} y2={by} />
						<line x1={bx - 16} y1={yy} x2={bx + 16} y2={yy} />
					</g>
				) : null}
			</svg>
			<div style={{position: 'absolute', left: bx + 28, top: (by + yy) / 2 - 30, opacity: lead(f, F.fifteen2, 10)}}>
				<Chip text="15 IN (38 cm)" tone={colors.red} size={40} />
			</div>
			<Pin cam={cam} at={[P.steam[0], P.steam[1] + 2, -5]} text="STEAM PIPE · PALMER" o={lead(f, F.steam2, 12)} dx={-60} dy={-120} tone={colors.amber} size={30} />
		</AbsoluteFill>
	);
};

// The place: the NTSB's own excavation photograph at the site (Fig. 11), the date said and shown
const F11 = {w: 1434, h: 737, focus: [0.5, 0.5] as [number, number]};
const ShotSite: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<AbsoluteFill>
			<Photo src={media('fig11_dig.png')} iw={F11.w} ih={F11.h} from={CUT.site} to={CUT.retire} focus={F11.focus} z0={1.02} z1={1.14} credit="NTSB PIR-25-01 · FIG. 11 · EXCAVATION AT THE SITE" />
			<Pop f={f} at={F.west} style={{left: 96, bottom: 200}}>
				<Chip text="WEST READING, PENNSYLVANIA" tone={colors.ink} size={36} />
			</Pop>
			<DatePill f={f} fps={fps} day={24} month={3} year={2023} dayWord={F.twentyFourth} monthWord={F.march} yearWord={F.year} size={40} style={{position: 'absolute', left: 96, bottom: 120}} />
		</AbsoluteFill>
	);
};

// The retirement: 2021, the cap screws down, the line stays live (53 psig)
const CAM_RET0: Cam = {pos: [9, 9, -34], look: [8, 2.4, 0], fov: 34};
const CAM_RET1: Cam = {pos: [6, 7, -27], look: [7, 2.6, 0], fov: 34};
const ShotRetire: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.retire, cam: CAM_RET0},
		{frame: F.left, cam: CAM_RET1},
	]);
	const k = vis(f, CUT.retire, CUT.fig5, 12, 10);
	const cap = prog(f, F.capped - 40, F.capped + 2);
	const nt = prog(f, F.retired - 10, F.retired + 20);
	const gas = prog(f, F.still - 10, F.gas5);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={cap} newTee={nt} context={0} soil={1} gas={0.2 + 0.8 * gas} />
			<Recon />
			<Pop f={f} at={F.twoYears} style={{left: 96, top: 150}}>
				<Chip text="2021" tone={colors.ink} size={40} />
			</Pop>
			<Pin cam={cam} at={[0, 4, -0.9]} text="RETIRED · CAPPED" o={lead(f, F.capped, 10)} dx={-80} dy={-120} tone={colors.amber} size={32} />
			<Pin cam={cam} at={[P.newTee[0], 3.6, -0.9]} text="REPLACEMENT TEE · 2021" o={lead(f, F.retired + 10, 12)} dx={60} dy={-120} tone={colors.sub} size={28} />
			<div style={{position: 'absolute', right: 120, bottom: 120, opacity: lead(f, F.still, 12)}}>
				<div style={{background: 'rgba(10,13,18,0.9)', border: `2px solid ${colors.cyan}`, padding: '12px 22px 10px'}}>
					<div style={T(28, {color: colors.ink})}>MAIN PRESSURE</div>
					<Num f={f} keys={[{frame: F.still, value: 0}, {frame: F.gas5 + 2, value: 53}]} fmt={(v) => `${Math.round(v)} PSIG`} size={84} tone={colors.cyan} step />
				</div>
			</div>
		</AbsoluteFill>
	);
};

// "That was standard practice": the NTSB's own diagram of the two tees on the main (Fig. 5)
const F5 = {w: 1934, h: 1267};
const ShotFig5: React.FC = () => {
	return (
		<AbsoluteFill>
			<Photo src={media('fig05_tees.png')} iw={F5.w} ih={F5.h} from={CUT.fig5} to={CUT.pipes} focus={[0.3, 0.75]} z0={0.86} z1={0.98} credit="NTSB PIR-25-01 · FIG. 5" />
		</AbsoluteFill>
	);
};

// The crewmember's recollection: Palmer's pipes as the NTSB drew them (Fig. 3); the steam pipe picked out on its word.
// The board-meeting clip (the human from the record) replaces this shot when its span is cut (research/board_meeting_spans.md).
const F3 = {w: 842, h: 893};
const ShotPipes: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	// in Fig. 3's main drawing the steam pipe's corroded (grey) stretch sits at about x 470–600, y 430–600 in its pixels
	const [ax, ay] = photoPt(f, F3.w, F3.h, CUT.pipes, CUT.records, [0.62, 0.68], 470, 430, 0.95, 1.18);
	const [bx, by] = photoPt(f, F3.w, F3.h, CUT.pipes, CUT.records, [0.62, 0.68], 600, 600, 0.95, 1.18);
	return (
		<AbsoluteFill>
			<Photo src={media('fig03_pipes.png')} iw={F3.w} ih={F3.h} from={CUT.pipes} to={CUT.records} focus={[0.62, 0.68]} z0={0.95} z1={1.18} credit="NTSB PIR-25-01 · FIG. 3 · PALMER-OWNED PIPES" />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<BracketLock f={f} fps={fps} word={F.steam7} x={ax} y={ay} w={bx - ax} h={by - ay} tone="amber" arm={36} until={F.no + 30} />
				<BracketLock f={f} fps={fps} word={F.procedure} x={ax} y={ay} w={bx - ax} h={by - ay} tone="red" arm={36} />
			</svg>
		</AbsoluteFill>
	);
};

// Two records, two answers: the NTSB report and the state complaint (ALLEGATION), each lifting on its words
const COVER = {w: 1445, h: 1870};
const Doc: React.FC<{src: string; x: number; lift: number; dim: number; label: string; tone: string}> = ({src, x, lift, dim, label, tone}) => {
	const s = 0.42;
	return (
		<div style={{position: 'absolute', left: x, top: 150 - 24 * lift, width: COVER.w * s, perspective: 1000}}>
			<div style={{transform: `rotateX(${6 - 4 * lift}deg) rotateZ(${x < 900 ? -1.6 : 1.2}deg) scale(${1 + 0.05 * lift})`, transformOrigin: '50% 80%', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', filter: `brightness(${1 - 0.45 * dim})`}}>
				<Img src={src} style={{width: COVER.w * s, height: COVER.h * s, display: 'block', background: colors.paper}} />
			</div>
			<div style={{marginTop: 22, opacity: 0.4 + 0.6 * lift}}>
				<Chip text={label} tone={tone} size={28} />
			</div>
		</div>
	);
};
const ShotRecords: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.records, CUT.desk, 12, 10);
	const l1 = prog(f, F.federal9 - 10, F.federal9 + 14) * (1 - 0.6 * prog(f, F.state - 6, F.state + 12));
	const l2 = prog(f, F.state - 10, F.state + 14);
	const drift = tween(f, CUT.records, CUT.desk, 0, 30, ease.camera);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateX(${-drift}px)`}}>
				<Doc src={media('pir_cover.png')} x={300} lift={l1} dim={l2 * 0.6} label="NTSB PIR-25-01 · FINDINGS" tone={colors.cyan} />
				<Doc src={media('complaint_p1.png')} x={1040} lift={l2} dim={(1 - l2) * 0.5} label="PA PUC I&E COMPLAINT · C-2026-3061133" tone={colors.amber} />
			</div>
			<Honesty text="ALLEGATION · NOT YET DECIDED" o={lead(f, F.state, 12)} style={{left: 1010, top: 64}} />
		</AbsoluteFill>
	);
};

// The method, read on the records themselves: the report's cover, the complaint (ALLEGATION), and the report's page 50,
// where the 2002 warning is highlighted on "warnings"
const P50 = {w: 1700, h: 2200};
const K50 = 1700 / 612;
const BULLETIN = {x: 66 * K50, y: 220 * K50, w: 478 * K50, h: 70 * K50};
const ShotDesk: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.desk, CUT.section, 12, 10);
	const tC = F.complaint11 - 14;
	const tW = F.warnings - 22;
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			{f < tC + 12 ? (
				<AbsoluteFill style={{opacity: vis(f, CUT.desk, tC, 10, 10)}}>
					<Exhibit page={COVER} start={CUT.desk} push={{from: CUT.desk + 6, to: F.n11, focus: {x: 120, y: 280, w: 1200, h: 520}}} label="PIR-25-01" source="NTSB PIPELINE INVESTIGATION REPORT PIR-25-01" move="rostrum">
						<Img src={media('pir_cover.png')} style={{width: COVER.w, height: COVER.h}} />
					</Exhibit>
				</AbsoluteFill>
			) : null}
			{f >= tC && f < tW + 12 ? (
				<AbsoluteFill style={{opacity: vis(f, tC, tW, 10, 10)}}>
					<Exhibit page={COVER} start={tC} push={{from: tC + 4, to: F.complaint11 + 20, focus: {x: 100, y: 120, w: 1240, h: 640}}} label="C-2026-3061133" source="PA PUC BUREAU OF INVESTIGATION AND ENFORCEMENT" move="rostrum">
						<Img src={media('complaint_p1.png')} style={{width: COVER.w, height: COVER.h}} />
					</Exhibit>
					<Honesty text="ALLEGATION · NOT YET DECIDED" style={{right: 96, top: 64}} />
				</AbsoluteFill>
			) : null}
			{f >= tW ? (
				<AbsoluteFill style={{opacity: lead(f, tW + 10, 10)}}>
					<Exhibit page={P50} start={tW} push={{from: tW + 4, to: F.warnings + 6, focus: {x: BULLETIN.x - 60, y: BULLETIN.y - 200, w: BULLETIN.w + 120, h: BULLETIN.h + 420}}} highlights={[{...BULLETIN, start: F.warnings - 15, draw: 40}]} label="PIR-25-01 · P. 50" source="NTSB PIR-25-01, SECTION 1.7.1" move="rostrum">
						<Img src={media('pir_p50_bulletin.png')} style={{width: P50.w, height: P50.h}} />
					</Exhibit>
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};

// The section: fifteen inches of soil, the marker ball collapses on its word, the heat comes up on "heat"
const CAM_SEC0: Cam = {pos: [-30, 22, -92], look: [-14, 7, 6], fov: 32};
const CAM_SEC1: Cam = {pos: [-16, 14, -64], look: [-10, 6, 6], fov: 32};
const ShotSection: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.section, cam: CAM_SEC0},
		{frame: F.into + 20, cam: CAM_SEC1},
	]);
	const k = vis(f, CUT.section, CUT.end + 40, 12, 10);
	const ball = 1 - 0.7 * prog(f, F.collapsed - 6, F.collapsed + 16);
	const heat = prog(f, F.heat - 12, F.heat + 30);
	const grow = prog(f, F.fifteen12 - 6, F.fifteen12 + 18);
	const [bx, by] = project(cam, [-3, P.teeTop - 2.3, -1]);
	const [, ty] = project(cam, [-3, P.steam[1], -1]);
	const yy = by + (ty - by) * grow;
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={cam} cap={1} newTee={1} context={1} soil={1} ball={ball} heat={0.25 + 0.75 * heat} steamLit={heat} gas={0.4} />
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
				<Chip text="15 IN" tone={colors.red} size={36} />
			</div>
			<Pin cam={cam} at={P.ball} text="MARKER BALL" o={lead(f, F.collapsed, 12)} dx={90} dy={90} tone={colors.amber} size={28} />
		</AbsoluteFill>
	);
};

export const open: SceneDef[] = [
	{id: 'open-crack', from: 0, to: CUT.tee + 14, C: ShotCrack, cues: [{frame: F.crack, sfx: 'metal_snap_sub', gainDb: -14}, {frame: F.seven, sfx: 'stamp', gainDb: -12}]},
	{id: 'open-tee', from: CUT.tee, to: CUT.page + 10, C: ShotTee, cues: [{frame: CUT.tee, sfx: 'whoosh', gainDb: -20}, {frame: F.nineteen, sfx: 'relay_click', gainDb: -14}]},
	{id: 'open-page', from: CUT.page, to: CUT.rise + 12, C: ShotPage, cues: [{frame: CUT.page, sfx: 'paper_slide', gainDb: -12}, {frame: F.maximum - 15, sfx: 'highlighter', gainDb: -14}, {frame: F.one, sfx: 'quartz_tick', gainDb: -12}]},
	{id: 'open-rise', from: CUT.rise, to: CUT.site + 10, C: ShotRise, cues: [{frame: F.fifteen2 - 6, sfx: 'pen_scratch', gainDb: -14}, {frame: F.steam2, sfx: 'pressure_drop', gainDb: -18}]},
	{id: 'open-site', from: CUT.site, to: CUT.retire + 12, C: ShotSite, cues: [{frame: F.twentyFourth, sfx: 'quartz_tick', gainDb: -14}]},
	{id: 'open-retire', from: CUT.retire, to: CUT.fig5 + 10, C: ShotRetire, cues: [{frame: F.capped, sfx: 'relay_click', gainDb: -10}, {frame: F.gas5, sfx: 'quartz_tick', gainDb: -14}]},
	{id: 'open-fig5', from: CUT.fig5, to: CUT.pipes + 10, C: ShotFig5, cues: [{frame: CUT.fig5, sfx: 'paper_slide', gainDb: -14}]},
	{id: 'open-pipes', from: CUT.pipes, to: CUT.records + 12, C: ShotPipes, cues: [{frame: F.steam7, sfx: 'relay_click', gainDb: -14}, {frame: F.procedure, sfx: 'stamp', gainDb: -14}]},
	{id: 'open-records', from: CUT.records, to: CUT.desk + 12, C: ShotRecords, cues: [{frame: F.federal9, sfx: 'paper_slide', gainDb: -14}, {frame: F.state, sfx: 'paper_slide', gainDb: -14}, {frame: F.alleges, sfx: 'stamp', gainDb: -12}]},
	{id: 'open-desk', from: CUT.desk, to: CUT.section + 12, C: ShotDesk, cues: [{frame: F.investigation, sfx: 'paper_slide', gainDb: -14}, {frame: F.complaint11, sfx: 'paper_slide', gainDb: -14}]},
	{id: 'open-section', from: CUT.section, to: CUT.end + 40, C: ShotSection, cues: [{frame: F.collapsed, sfx: 'pressure_drop', gainDb: -16}, {frame: F.heat, sfx: 'transformer_hum', gainDb: -22}]},
];

export const Open: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: colors.void}}>
			{open
				.filter((s) => f >= s.from && f < s.to)
				.map((s) => (
					<AbsoluteFill key={s.id}>
						<s.C />
					</AbsoluteFill>
				))}
		</AbsoluteFill>
	);
};

