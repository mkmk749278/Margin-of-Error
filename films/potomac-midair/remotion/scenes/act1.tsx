import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {Chip, clamp, comma, Footage, Num, Page, Pop, Readout, T, vis} from '../kit';
import {clipOf} from '../clips';
import {Bracket, MarginColumn, Tag3D, XShot} from '../hero';
import {at, Cam, EAST_BANK, pathAlt, X, Y} from '../xsection3d';
import {ef, sf, wf} from '../timing';
import {SceneDef} from './types';
import R from '../data/act1_rects.json';
import R2 from '../data/act2_rects.json';

// ACT I · THE INCIDENT (S0–S24 and the released advisory). Cold open "the drawing" (treatment, chosen): frame 0 is the
// cross-section in 3D over the night river; the real Fig. 72 on "drawing", legible; lifted back into 3D; the bracket
// closes on "seventy-five". Then the night on the NTSB's own animation and surveillance camera (cut before the flash,
// owner 03 DEC 2026), the open loop (finding 31), the heat map, the margin column, the routes, the runway change,
// visual separation, 278 ft, the question. Every cue is a literal wf(sentence, 'word').

const rot = (f: number): number => f * 0.33;
const BANK = EAST_BANK;
const TOP = pathAlt(BANK); // ~275 ft: the path over the east bank (Fig. 72)

const CAM_LOW: Cam = {pos: [X(BANK) + 3, Y(150), 44], look: [X(3800), Y(235), 0], fov: 34};
const CAM_LOW2: Cam = {pos: [X(BANK) + 5, Y(165), 38], look: [X(3700), Y(238), 0], fov: 33};
const CAM_FIG: Cam = {pos: [0, Y(175), 112], look: [0, Y(175), 0], fov: 30};
const CAM_3Q: Cam = {pos: [X(BANK) - 16, Y(255), 54], look: [X(3500), Y(215), 0], fov: 30};
const CAM_3Q_IN: Cam = {pos: [X(BANK) - 11, Y(250), 40], look: [X(3700), Y(225), 0], fov: 30};
const CAM_RIVER: Cam = {pos: [X(2400), Y(90), 52], look: [X(2600), Y(40), -30], fov: 38};
const CAM_RIVER2: Cam = {pos: [X(2500), Y(80), 44], look: [X(2700), Y(40), -32], fov: 37};
const CAM_ABOVE: Cam = {pos: [X(BANK) + 4, Y(430), 30], look: [X(BANK) + 7, Y(215), 0], fov: 32};
const CAM_ABOVE2: Cam = {pos: [X(BANK) + 1, Y(400), 24], look: [X(BANK) + 6, Y(215), 0], fov: 32};

const r1 = (k: keyof typeof R) => R[k].rects;

// ── 0 · The drawing (S0): 3D in motion from frame 0; the real Fig. 72 on "drawing"; back into 3D; the bracket ─────
const DOC_IN = wf(0, 'drawing') - 8;
const DOC_OUT = wf(0, 'a') - 6; // "a helicopter": lifted back into 3D
const Open00: React.FC = () => {
	const f = useCurrentFrame();
	const jet = (fr: number): number => interpolate(fr, [0, wf(0, 'seventy-five'), ef(0) + 30], [5250, BANK, 3950], clamp);
	return (
		<>
			<XShot
				f={f}
				start={0}
				end={DOC_IN + 24}
				hard
				cams={[{frame: 0, cam: CAM_LOW}, {frame: DOC_IN + 24, cam: CAM_LOW2}]}
				state={(fr) => ({jetFt: jet(fr), heliFt: BANK + 120, heliAlt: 200, rotor: rot(fr), grid: 0.6})}
				label=""
			/>
			<Page f={f} page={238} start={DOC_IN} end={DOC_OUT + 16} wide={{x: 150, y: 740, w: 1580, h: 1140}} focus={{x: 220, y: 780, w: 1400, h: 1010}} pushAt={DOC_OUT} hl={[{r: {x: 466, y: 1030, w: 100, h: 52}, at: wf(0, 'Potomac')}]} tag="FIG. 72 · CROSS SECTION · ROUTE 4 AND THE RWY 33 APPROACH" />
			<XShot
				f={f}
				start={DOC_OUT}
				end={ef(0) + 26}
				inF={18}
				cams={[{frame: DOC_OUT, cam: CAM_FIG}, {frame: wf(0, 'airliner'), cam: CAM_3Q}, {frame: ef(0) + 26, cam: CAM_3Q_IN}]}
				state={(fr) => ({jetFt: jet(fr), heliFt: BANK + 120, heliAlt: 200, rotor: rot(fr), corridor: 1 - lead(fr, wf(0, 'airliner'), 40)})}
				overlay={(cam) => (
					<>
						<Tag3D f={f} cam={cam} p={at(BANK + 120, 200)} at={wf(0, 'helicopter')} until={wf(0, 'about') - 10} dx={-90} dy={-110} tone={colors.ink}>
							UH-60L · ARMY
						</Tag3D>
						<Tag3D f={f} cam={cam} p={at(3000, 200)} at={wf(0, 'route')} dx={40} dy={70} tone={colors.amber}>
							ROUTE 4 CEILING · 200 FT (61 m)
						</Tag3D>
						<Tag3D f={f} cam={cam} p={at(jet(f), pathAlt(jet(f)))} at={wf(0, 'airliner')} until={wf(0, 'about') - 10} dx={60} dy={-80} tone={colors.ink}>
							CRJ700 · FLIGHT 5342
						</Tag3D>
						<Tag3D f={f} cam={cam} p={at(3300, pathAlt(3300))} at={wf(0, 'approach')} dx={50} dy={-70} tone={colors.cyan}>
							3° PAPI APPROACH · RWY 33
						</Tag3D>
						<Bracket f={f} cam={cam} lo={at(BANK, 200)} hi={at(BANK, TOP)} from={wf(0, 'about')} at={wf(0, 'seventy-five')}>
							<div style={{background: 'rgba(10,13,18,0.86)', border: `2px solid ${colors.amber}`, padding: '8px 18px 6px', opacity: lead(f, wf(0, 'seventy-five'), 8)}}>
								<div style={T(64, {color: colors.amber, fontWeight: 700})}>ABOUT 75 FT</div>
								<div style={T(36, {color: colors.ink})}>(23 m) · NTSB</div>
							</div>
						</Bracket>
					</>
				)}
			/>
		</>
	);
};

// ── 1 · The night (S1–S3) on the NTSB's own animation ──────────────────────────────────────────────────────────────
const ADV = clipOf('atc_advisory');
const Night01: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(0) + 8} end={sf(2) - 6} clip="intro" from={7.5} focus={[0.5, 0.2]}>
				<Pop f={f} at={wf(1, 'January')} style={{left: 96, top: 860}}>
					<Chip text="29 JAN 2025 · ABOUT 8:48 PM EST (NTSB)" tone={colors.ink} size={36} />
				</Pop>
			</Footage>
			<Footage f={f} start={sf(2) - 18} end={sf(3) - 6} clip="intro" from={28} focus={[0.7, 0.45]}>
				<Pop f={f} at={wf(2, 'flight')} style={{left: 96, top: 110}}>
					<Chip text="AMERICAN AIRLINES 5342 · PSA AIRLINES · CRJ700" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={wf(2, 'Wichita')} style={{left: 96, top: 172}}>
					<Chip text="FROM WICHITA, KANSAS" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={wf(2, 'circling')} style={{left: 760, top: 848}}>
					<Chip text="CIRCLING TO RWY 33" tone={colors.cyan} size={30} />
				</Pop>
				<Pop f={f} at={wf(2, 'Reagan')} style={{left: 96, top: 234}}>
					<Chip text="DCA · RONALD REAGAN WASHINGTON NATIONAL AIRPORT" tone={colors.ink} size={30} />
				</Pop>
			</Footage>
			<Footage f={f} start={sf(3) - 18} end={ADV.gapStartFrame + 10} clip="intro" from={46} focus={[0.3, 0.6]}>
				<Pop f={f} at={wf(3, 'tower')} style={{left: 96, top: 848}}>
					<Chip text="DCA TOWER" tone={colors.cyan} size={30} />
				</Pop>
				<Pop f={f} at={wf(3, 'Black')} style={{left: 96, top: 910}}>
					<Chip text="US ARMY UH-60L BLACK HAWK · CALL SIGN PAT25" tone={colors.ink} size={30} />
				</Pop>
			</Footage>
		</>
	);
};

// ── 2 · The released advisory (20:46:01) on the animation's own text plate ──────────────────────────────────────────
const Advisory02: React.FC = () => {
	const f = useCurrentFrame();
	const c = ADV;
	const mid = c.startFrame + Math.round((c.endFrame - c.startFrame) * 0.72);
	return (
		<Footage f={f} start={c.gapStartFrame - 6} end={c.gapEndFrame + 4} clip="profile" from={98.2 - (c.startFrame - c.gapStartFrame + 6) / 60} focus={[0.25, 0.25]} push={[1.0, 1.04]}>
			<Pop f={f} at={c.startFrame} style={{left: 96, top: 640, width: 1728}}>
				<div style={{background: 'rgba(10,13,18,0.9)', border: `1px solid ${colors.border}`, padding: '18px 26px 14px'}}>
					<div style={T(26, {color: colors.cyan, marginBottom: 8})}>RELEASED ATC AUDIO · DCA TOWER · 20:46:01 · NTSB DCA25MA108</div>
					<div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 40, lineHeight: 1.3, color: colors.ink}}>
						“PAT two five, traffic just south of the Wilson Bridge is a C-R-J at one thousand two hundred feet, {/* floor-ok: verbatim, Exhibit 23-A spells C-R-J */}<span style={{color: f >= mid ? colors.amber : colors.ink}}>circling</span> runway three three.”
					</div>
					<div style={T(26, {color: colors.ink, marginTop: 8})}>TRANSCRIPT · NTSB DOCKET EXHIBIT 23-A</div>
				</div>
			</Pop>
		</Footage>
	);
};

// ── 3 · Two minutes later (S4): the shore camera, cut on the crossing before the flash; black; the still river ─────
const CUT = wf(4, 'collided') + 38;
const Shore03: React.FC = () => {
	const f = useCurrentFrame();
	const len = (CUT - (ADV.gapEndFrame - 30)) / 60;
	return (
		<>
			<Footage f={f} start={ADV.gapEndFrame - 30} end={CUT} clip="shore" from={71.55 - len} hard focus={[0.6, 0.25]} push={[1.0, 1.08]}>
				<Pop f={f} at={wf(4, 'minutes')} until={CUT} style={{left: 96, top: 96}}>
					<Chip text="20:46:01 → 20:47:59 · NTSB" tone={colors.ink} size={36} />
				</Pop>
			</Footage>
		</>
	);
};

/** Black and silence after the cut (owner, 03 DEC 2026): the void, nothing on it. */
const Black: React.FC = () => <div style={{position: 'absolute', inset: 0, background: colors.void}} />;

// ── 4 · Sixty-seven people (S5): out of black, the river empty in 3D; the hold ─────────────────────────────────────
const River04: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<XShot
			f={f}
			start={CUT + 50}
			end={sf(6) + 20}
			inF={40}
			cams={[{frame: CUT + 50, cam: CAM_RIVER}, {frame: sf(6) + 20, cam: CAM_RIVER2}]}
			state={() => ({jetFt: 4500, heliFt: BANK, heliAlt: 200, rotor: 0, jet: 0, heli: 0, grid: 0.25, path: 0.35, ceiling: 0.35})}
			label="RECONSTRUCTION"
			overlay={() => (
				<Pop f={f} at={wf(5, 'people')} style={{left: 96, top: 96}}>
					<Chip text="64 ON THE AIRPLANE · 3 ON THE HELICOPTER · NTSB" tone={colors.ink} size={30} />
				</Pop>
			)}
		/>
	);
};

// ── 5 · The best case, then the open loop (S6–S7): finding 31, the true height, the bracket turns red ──────────────
const UP = wf(7, 'hundred');
const Loop05: React.FC = () => {
	const f = useCurrentFrame();
	const heliAlt = (fr: number): number => interpolate(fr, [UP - 10, wf(7, 'low') + 10], [200, 300], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
	return (
		<XShot
			f={f}
			start={sf(6) - 10}
			end={sf(8) + 34}
			cams={[{frame: sf(6) - 10, cam: CAM_3Q}, {frame: sf(7), cam: CAM_3Q_IN}, {frame: wf(7, 'low') + 20, cam: {pos: [X(BANK) - 4, Y(275), 40], look: [X(BANK) + 4, Y(265), 0], fov: 32}}]}
			state={(fr) => ({jetFt: interpolate(fr, [sf(6), wf(6, 'charts')], [4700, BANK], clamp), jet: 1 - lead(fr, sf(7) + 40, 30), heliFt: BANK + 120, heliAlt: heliAlt(fr), rotor: rot(fr), band: lead(fr, UP, 20) * (1 - lead(fr, ef(7) + 20, 10))})}
			overlay={(cam) => (
				<>
					<Bracket f={f} cam={cam} lo={at(BANK, 200)} hi={at(BANK, TOP)} from={sf(6) - 10} at={wf(6, 'Seventy-five')} until={UP - 12}>
						<div style={T(48, {color: colors.amber, fontWeight: 700, background: 'rgba(10,13,18,0.86)', border: `2px solid ${colors.amber}`, padding: '6px 16px 4px'})}>75 FT (23 m)</div>
					</Bracket>
					<Pop f={f} at={wf(6, 'best')} until={sf(7)} style={{left: 96, top: 96}}>
						<Chip text="BEST CASE · BOTH ON THE CHARTED LINES" tone={colors.amber} size={36} />
					</Pop>
					<Pop f={f} at={UP - 8} style={{left: 96, top: 96}}>
						<Chip text="NTSB FINDING 31 · AIR-26-02 · PDF P. 324" tone={colors.ink} size={36} />
					</Pop>
					<Tag3D f={f} cam={cam} p={at(BANK + 120, 200)} at={UP - 8} until={UP + 30} dx={70} dy={70} tone={colors.cyan}>
						IF IT READS 200 FT
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(BANK + 120, heliAlt(f))} at={wf(7, 'feet')} dx={-90} dy={-70} tone={colors.amber}>
						TRUE: ABOUT 300 FT (91 m)
					</Tag3D>
					<Bracket f={f} cam={cam} lo={at(BANK, TOP)} hi={at(BANK, heliAlt(f))} from={wf(7, 'low') - 4} at={wf(7, 'low') + 14} tone={colors.red} side={1}>
						<div style={{background: 'rgba(10,13,18,0.86)', border: `2px solid ${colors.red}`, padding: '6px 16px 4px'}}>
							<div style={T(48, {color: colors.red, fontWeight: 700})}>LESS THAN ZERO</div>
							<div style={T(26, {color: colors.ink})}>OUR SUM · NTSB FIGURES</div>
						</div>
					</Bracket>
				</>
			)}
		/>
	);
};

// ── 5b · Finding 31 on the desk (S7, picture gate r1 #2): the record while the narrator cites it, then back to 3D ──
const Find05b: React.FC = () => {
	const f = useCurrentFrame();
	const hl = R2.f31a.rects.map((r, i) => ({r, at: [wf(7, "helicopter's"), wf(7, 'altimeter')][Math.min(i, 1)]}));
	return <Page f={f} page={324} start={sf(7) - 6} end={UP - 2} wide={{x: 150, y: 1100, w: 1600, h: 700}} focus={{x: 300, y: 1200, w: 1380, h: 280}} pushAt={wf(7, 'found')} hl={hl} tag="NTSB FINDING 31 · AIR-26-02" />;
};

// the payoff (TRUE 300 FT, LESS THAN ZERO) holds into S8's first words before the page (r3 cut audit: it left in ~1 s)
// ── 6 · The pattern (S8): Fig. 70, the heat map, 4,067 within 1,000 ft ────────────────────────────────────────────
const Heat06: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={231} start={sf(8) + 20} end={ef(8) + 40} wide={{x: 0, y: 200, w: 1870, h: 1900}} focus={{x: 320, y: 850, w: 1230, h: 900}} pushAt={wf(8, 'routes')} tag="FIG. 70 · ENCOUNTERS, ROUTES 1 AND 4 · PDARS (FAA DATA)">
			{() => (
				<div style={{position: 'absolute', left: 120, top: 560, opacity: vis(f, wf(8, 'seven'), ef(8) + 40)}}>
					<Readout tone={colors.amber} sub={<span style={{opacity: lead(f, wf(8, 'thousand', 1), 10)}}>WITHIN 1,000 FT (305 m)</span>}>
						<div style={T(26, {color: colors.ink})}>JAN 2018 – FEB 2025</div>
						<Num f={f} keys={[{frame: wf(8, 'four') - 30, value: 0}, {frame: wf(8, 'sixty-seven') + 10, value: 4067}]} fmt={comma} size={110} tone={colors.amber} step />
						<div style={T(30, {color: colors.ink, opacity: lead(f, wf(8, 'encounters'), 10)})}>ENCOUNTERS</div>
					</Readout>
				</div>
			)}
		</Page>
	);
};

// ── 7 · The method (S9–S10): the margin column appears beside the section ─────────────────────────────────────────
const Method07: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<XShot
			f={f}
			start={ef(8) + 20}
			end={sf(11) + 10}
			cams={[{frame: ef(8) + 20, cam: {pos: [-6, Y(170), 100], look: [-6, Y(170), 0], fov: 30}}, {frame: sf(11) + 10, cam: {pos: [-3, Y(175), 92], look: [-4, Y(175), 0], fov: 30}}]}
			state={(fr) => ({jetFt: interpolate(fr, [ef(8), sf(11)], [5200, 4400], clamp), heliFt: BANK + 120, heliAlt: 200, rotor: rot(fr)})}
			overlay={() => (
				<>
					<MarginColumn f={f} x={1560} y={760} start={wf(9, 'margin') - 10} end={sf(11) + 10} />
					<Pop f={f} at={wf(10, 'subtract')} style={{left: 1470, top: 640}}>
						<span style={T(96, {color: colors.amber, fontWeight: 700})}>−</span>
					</Pop>
					<Pop f={f} at={wf(9, 'engineer')} until={wf(9, 'margin')} style={{left: 96, top: 96}}>
						<Chip text="A TOLERANCE STACK-UP" tone={colors.cyan} size={36} />
					</Pop>
				</>
			)}
		/>
	);
};

// ── 8 · Who was flying (S11–S12): the NTSB's route animation ───────────────────────────────────────────────────────
const Routes08: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={sf(11) - 10} end={sf(12) - 6} clip="routes" from={0}>
				<Pop f={f} at={wf(11, 'Pat')} style={{left: 96, top: 860}}>
					<Chip text="PAT25 · US ARMY 12TH AVIATION BATTALION" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={wf(11, 'check')} style={{left: 96, top: 800}}>
					<Chip text="ANNUAL STANDARDIZATION EVALUATION" tone={colors.cyan} size={30} />
				</Pop>
				<Pop f={f} at={wf(11, 'goggles')} style={{left: 96, top: 740}}>
					<Chip text="NIGHT VISION GOGGLES" tone={colors.cyan} size={30} />
				</Pop>
			</Footage>
			<Footage f={f} start={sf(12) - 18} end={ef(12) + 30} clip="routes" from={64} focus={[0.6, 0.6]}>
				<Pop f={f} at={wf(12, 'one')} style={{left: 96, top: 800}}>
					<Chip text="ROUTE 1 · DOWN THE RIVER" tone={colors.cyan} size={30} />
				</Pop>
				<Pop f={f} at={wf(12, 'four')} style={{left: 96, top: 860}}>
					<Chip text="ROUTE 4 · ALONG THE EAST SHORE" tone={colors.amber} size={30} />
				</Pop>
			</Footage>
		</>
	);
};

// ── 9 · The jet and the runway change (S13–S14) ───────────────────────────────────────────────────────────────────
const Runway09: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(12) + 6} end={sf(14) - 6} clip="vis" from={300} focus={[0.6, 0.5]}>
				<Pop f={f} at={wf(13, 'P')} style={{left: 96, top: 800}}>
					<Chip text="PSA AIRLINES · AMERICAN AIRLINES 5342" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={wf(13, 'one')} style={{left: 96, top: 860}}>
					<Chip text="VISUAL APPROACH · RWY 1" tone={colors.cyan} size={30} />
				</Pop>
			</Footage>
			<Footage f={f} start={sf(14) - 18} end={ef(14) + 30} clip="approach" from={66} focus={[0.3, 0.3]}>
				<Pop f={f} at={wf(14, 'three')} style={{left: 96, top: 800}}>
					<Chip text="RWY 33 INSTEAD? · 20:43:09" tone={colors.amber} size={30} />
				</Pop>
				<Pop f={f} at={wf(14, 'circling')} style={{left: 96, top: 860}}>
					<Chip text="A CIRCLING TURN TO LINE UP" tone={colors.cyan} size={30} />
				</Pop>
			</Footage>
		</>
	);
};

// ── 10 · Routine (S15–S18): report p. 77 (PDF p. 108), §1.7.6.5 ───────────────────────────────────────────────────
const Routine10: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page
			f={f}
			page={108}
			start={ef(14) + 8}
			end={ef(18) + 30}
			wide={{x: 100, y: 500, w: 1700, h: 1300}}
			focus={{x: 180, y: 840, w: 1520, h: 600}}
			pushAt={wf(15, 'declined')}
			hl={[...r1('c73a').map((r) => ({r, at: wf(15, 'declined')})), ...r1('c73b').map((r, i) => ({r, at: wf(18, i === 0 ? 'controllers' : 'arrivals')}))]}
			tag="§1.7.6.5 · OFFLOADING ARRIVALS TO RWY 33"
		>
			{() => (
				<>
					<Pop f={f} at={wf(16, 'accepted')} until={sf(17)} style={{left: 1300, top: 140}}>
						<Chip text="FLIGHT 5342: ACCEPTED" tone={colors.ink} size={36} />
					</Pop>
					<Pop f={f} at={wf(18, 'departures')} style={{left: 1180, top: 140}}>
						<Chip text="RWY 1 → RWY 33 · FOR DEPARTURES" tone={colors.amber} size={36} />
					</Pop>
				</>
			)}
		</Page>
	);
};

// ── 11 · Beneath (S19): Route 4 under the final approach, from above the bank ─────────────────────────────────────
const Beneath11: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<XShot
			f={f}
			start={ef(18) + 10}
			end={sf(20) + 10}
			cams={[{frame: ef(18) + 10, cam: CAM_ABOVE}, {frame: sf(20) + 10, cam: CAM_ABOVE2}]}
			state={(fr) => ({jetFt: interpolate(fr, [ef(18), sf(20)], [5300, 4500], clamp), heliFt: BANK + 120, heliAlt: 200, rotor: rot(fr), corridor: lead(fr, wf(19, 'beneath'), 18)})}
			overlay={(cam) => (
				<>
					<Tag3D f={f} cam={cam} p={at(3880, 150)} at={wf(19, 'beneath')} dx={120} dy={110} tone={colors.ink}>
						ROUTE 4 CORRIDOR (APPROX.)
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(3300, pathAlt(3300))} at={wf(19, 'final')} dx={90} dy={-80} tone={colors.cyan}>
						FINAL APPROACH · RWY 33
					</Tag3D>
				</>
			)}
		/>
	);
};

// ── 12 · Visual separation (S20–S21): the animation's text plate, 20:46:08 and 20:46:10 ───────────────────────────
const Visual12: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(20) - 14} end={ef(21) + 30} clip="profile" from={106} focus={[0.2, 0.25]} push={[1.02, 1.1]}>
			<Pop f={f} at={wf(20, 'sight')} style={{left: 96, top: 700}}>
				<Chip text="PAT25: TRAFFIC IN SIGHT · 20:46:08" tone={colors.ink} size={36} />
			</Pop>
			<Pop f={f} at={wf(20, 'visual')} style={{left: 96, top: 770}}>
				<Chip text="REQUEST VISUAL SEPARATION" tone={colors.amber} size={36} />
			</Pop>
			<Pop f={f} at={wf(21, 'approved')} style={{left: 96, top: 840}}>
				<Chip text="DCA TOWER: APPROVED · 20:46:10 · DOCKET EX. 23-A" tone={colors.cyan} size={36} />
			</Pop>
		</Footage>
	);
};

// ── 13 · 200 and 278 (S22–S23): the two forms converge at 278 ft and are gone before they touch ───────────────────
const Meet13: React.FC = () => {
	const f = useCurrentFrame();
	const RISE0 = wf(23, 'two') - 30;
	const MEET = wf(23, 'seventy-eight');
	const heliAlt = (fr: number): number => interpolate(fr, [RISE0, MEET], [200, 278], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 2)});
	const jetFt = (fr: number): number => interpolate(fr, [sf(22), MEET], [5500, BANK + 520], clamp);
	const gone = (fr: number): number => 1 - lead(fr, MEET - 40, 18);
	return (
		<XShot
			f={f}
			start={ef(21) + 10}
			end={ef(23) + 50}
			cams={[{frame: ef(21) + 10, cam: CAM_3Q}, {frame: ef(23) + 50, cam: {pos: [X(BANK) - 9, Y(262), 36], look: [X(3900), Y(250), 0], fov: 30}}]}
			state={(fr) => ({jetFt: jetFt(fr), heliFt: BANK + 120, heliAlt: heliAlt(fr), rotor: rot(fr), jet: gone(fr), heli: gone(fr), ceilingRed: lead(fr, wf(23, 'collided'), 20)})}
			overlay={(cam) => (
				<>
					<Tag3D f={f} cam={cam} p={at(4900, 200)} at={wf(22, 'two')} dx={0} dy={60} tone={colors.amber}>
						CEILING · 200 FT (61 m)
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(BANK + 140, 278)} at={MEET} dx={110} dy={-90} tone={colors.red} size={40}>
						ABOUT 278 FT (85 m) · NTSB
					</Tag3D>
				</>
			)}
		/>
	);
};

/** S23–S24 (picture gate r1 #3): the NTSB animation's own profile view for the question, between the 3D meeting and the column. */
const Track13b: React.FC = () => {
	const f = useCurrentFrame();
	return (
		// clip04 588.5 s ≈ 20:47:53; plays about 4 s, stops before 594.2 s (20:47:59): the meeting is never shown here.
		// Cropped to the map's two tracks: the animation's cockpit-text panel (top left) stays out of frame
		<Footage f={f} start={wf(23, 'seventy-eight') + 30} end={wf(24, 'feet') + 10} clip="profile" from={210.5} focus={[1.0, 0.5]} push={[1.95, 2.0]} />
	);
};

// ── 14 · The question (S24) and the act turn: the column alone ────────────────────────────────────────────────────
const Question14: React.FC = () => {
	const f = useCurrentFrame();
	const end = sf(25) + 10;
	return (
		<XShot
			f={f}
			start={ef(23) + 30}
			end={end}
			cams={[{frame: ef(23) + 30, cam: {pos: [X(2600), Y(60), 70], look: [X(2600), Y(150), 0], fov: 34}}, {frame: end, cam: {pos: [X(2600), Y(70), 60], look: [X(2600), Y(155), 0], fov: 34}}]}
			state={() => ({jetFt: 4500, heliFt: BANK, heliAlt: 200, rotor: 0, jet: 0, heli: 0, grid: 0.3, path: 0.4, ceiling: 0.4})}
			label="RECONSTRUCTION"
			overlay={() => <MarginColumn f={f} x={885} y={720} start={sf(24) - 20} end={end} />}
		/>
	);
};

export const act1: SceneDef[] = [
	{id: 'open00', from: 0, to: ef(0) + 30, C: Open00},
	{id: 'night01', from: ef(0) + 8, to: ADV.gapStartFrame + 12, C: Night01},
	{id: 'adv02', from: ADV.gapStartFrame - 6, to: ADV.gapEndFrame + 6, C: Advisory02},
	{id: 'shore03', from: ADV.gapEndFrame - 30, to: CUT, C: Shore03},
	{id: 'black', from: CUT, to: CUT + 52, C: Black},
	{id: 'river04', from: CUT + 50, to: sf(6) + 22, C: River04},
	{id: 'loop05', from: sf(6) - 10, to: sf(8) + 36, C: Loop05},
	{id: 'find05b', from: sf(7) - 6, to: UP, C: Find05b},
	{id: 'heat06', from: sf(8) + 20, to: ef(8) + 42, C: Heat06},
	{id: 'method07', from: ef(8) + 20, to: sf(11) + 12, C: Method07},
	{id: 'routes08', from: sf(11) - 10, to: ef(12) + 32, C: Routes08},
	{id: 'runway09', from: ef(12) + 6, to: ef(14) + 32, C: Runway09},
	{id: 'routine10', from: ef(14) + 8, to: ef(18) + 32, C: Routine10},
	{id: 'beneath11', from: ef(18) + 10, to: sf(20) + 12, C: Beneath11},
	{id: 'visual12', from: sf(20) - 14, to: ef(21) + 32, C: Visual12},
	{id: 'meet13', from: ef(21) + 10, to: ef(23) + 52, C: Meet13},
	{id: 'question14', from: wf(24, 'feet') - 4, to: sf(25) + 12, C: Question14},
	{id: 'track13b', from: wf(23, 'seventy-eight') + 30, to: wf(24, 'feet') + 12, C: Track13b},
];
