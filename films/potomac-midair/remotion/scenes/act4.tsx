import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {Chip, clamp, Footage, Page, PageHL, Pop, R as Rect} from '../kit';
import {clipOf} from '../clips';
import {Tag3D, XShot} from '../hero';
import {KeyWave, SeatEvent, SeatRail} from '../seats';
import {at, Cam, EAST_BANK, pathAlt, X, Y} from '../xsection3d';
import {ef, sf, wf} from '../timing';
import {SceneDef} from './types';
import R from '../data/act4_rects.json';
import R2T from '../data/r2_tx_rects.json';

// ACT IV · THE CASCADE (S133–S165 and two released ATC calls). The last two minutes from three seats, in time order:
// the helicopter, the jet, the tower. One clock runs along the top (seats.tsx): each event lands on its seat's lane on
// its spoken word, at its record time. The 0.8 seconds is the released tower recording as a waveform with the
// helicopter's key laid over it. The act ends on the three lanes read together, then the NTSB's own altitude profile.
// Every cue is a literal wf(sentence, 'word'); every number on screen is a record value.

const r4 = (k: keyof typeof R): Rect[] => R[k].rects;
const hls = (k: keyof typeof R, ats: number[], tone?: string): PageHL[] => r4(k).map((r, i) => ({r, at: ats[Math.min(i, ats.length - 1)], tone}));
const RED_HL = 'rgba(239,68,68,0.3)';
const TOP = 250; // chips sit under the clock strip in this act

const PB = clipOf('atc_passbehind');
const RP = clipOf('atc_reply');
const rot = (f: number): number => f * 0.33;
const BANK = EAST_BANK;

// the docket transcript pages (Exhibit 23-A), landscape: 1870 × 1210 px renders (1224 × 792 pt × 1.5278)
const TX_H = 1210;
const TX = {source: 'NTSB DOCKET DCA25MA108 · EXHIBIT 23-A', ph: TX_H};

// ── The clock: every event of the three seats (record times in seconds before 20:47:59) ─────────────────────────────
const EVENTS: SeatEvent[] = [
	{lane: 2, t: -118, at: wf(135, 'circling'), label: '“CIRCLING”', tone: colors.cyan, side: -1},
	{lane: 0, t: -118, at: wf(137, 'for'), label: 'HEARD · “FOR”', tone: colors.amber, side: -1},
	{lane: 0, t: -48, at: wf(143, 'forty-eight'), label: 'TABLET ALERT POSSIBLE · NOT USUALLY WATCHED', tone: colors.amber, kind: 'hollow', side: 1},
	{lane: 2, t: -20, at: wf(145, 'called'), label: 'CALLS AGAIN', tone: colors.ink, side: -1},
	{lane: 0, t: -17.1, at: wf(146, 'eight'), label: '0.8 S MIC KEY', tone: colors.red, side: 1},
	{lane: 1, t: -59, at: wf(151, 'Fifty-nine'), label: 'ADS-B IN ALERT · NONE APPROVED', tone: colors.cyan, kind: 'hollow', side: -1},
	{lane: 1, t: -19.2, at: wf(152, 'Nineteen'), label: 'TCAS · TRAFFIC, TRAFFIC', tone: colors.amber, side: 1},
	{lane: 1, t: -1, at: wf(154, 'one'), label: 'SEEN', tone: colors.red, side: -1},
	{lane: 2, t: -90, at: wf(156, 'seven'), label: '7 AIRPLANES · 5 HELICOPTERS', tone: colors.ink, side: -1},
	{lane: 2, t: -26, at: wf(159, 'twenty-six'), label: 'CONFLICT ALERT', tone: colors.amber, side: 1},
	{lane: 2, t: -26, t2: 0, at: wf(163, 'safety'), label: 'NO SAFETY ALERT', tone: colors.red, side: 1, row: 2},
];
// after the act chip (Film.tsx: 330 frames from the act's first frame), before the first event lands
const RAIL_IN = sf(133) + 370;
const OPEN: [number, number] = [sf(162) - 16, sf(162) + 34];
const ZERO = wf(164, 'fifty-nine');
const RAIL_OUT = ef(164) + 16;

/** The clock strip over the whole act: rendered above the scenes, outside the desk camera (Film.tsx). */
export const Act4Rail: React.FC = () => {
	const f = useCurrentFrame();
	if (f < RAIL_IN - 20 || f > RAIL_OUT + 20) return null;
	// the strip steps aside while the 0.8 s board and the transcript fill the frame, and returns for the next seat
	const away = Math.max(lead(f, sf(146) - 4, 12) * (1 - lead(f, sf(150) - 6, 12)), 0);
	return (
		<SeatRail
			f={f}
			start={RAIL_IN}
			end={RAIL_OUT}
			events={EVENTS}
			o={1 - away}
			focus={[
				{from: 0, lane: undefined},
				{from: wf(134, 'helicopter'), lane: 0},
				{from: wf(150, 'jet'), lane: 1},
				{from: wf(155, 'tower'), lane: 2},
				{from: OPEN[0], lane: undefined},
			]}
			open={OPEN}
			zero={ZERO}
			sweep={OPEN[1]}
			pulses={[
				{at: wf(162, 'called'), idx: [0, 3]},
				{at: wf(162, 'twice'), idx: [0, 3]},
				{at: wf(162, 'pass'), idx: [4]},
				{at: wf(163, 'Neither'), idx: [1, 6]},
			]}
		/>
	);
};

// ── 0 · Three seats (S133–S134): the cross-section wide, each seat named on its word; in on the helicopter ─────────
const CAM_WIDE: Cam = {pos: [X(2300), Y(330), 74], look: [X(2300), Y(190), 0], fov: 34};
const CAM_WIDE2: Cam = {pos: [X(2500), Y(320), 68], look: [X(2450), Y(190), 0], fov: 34};
const CAM_HELI: Cam = {pos: [X(BANK + 300) - 4, Y(260), 30], look: [X(BANK + 300), Y(215), 0], fov: 32};
const Seats00: React.FC = () => {
	const f = useCurrentFrame();
	const jetFt = (fr: number): number => interpolate(fr, [sf(133) - 24, sf(135) + 12], [5000, 4920], clamp);
	return (
		<XShot
			f={f}
			start={sf(133) - 24}
			end={sf(135) + 12}
			cams={[{frame: sf(133) - 24, cam: CAM_WIDE}, {frame: wf(134, 'helicopter') - 10, cam: CAM_WIDE2}, {frame: sf(135) + 12, cam: CAM_HELI}]}
			state={(fr) => ({jetFt: jetFt(fr), heliFt: BANK + 300, heliAlt: 200, rotor: rot(fr), grid: 0.5})}
			label="RECONSTRUCTION · AFTER NTSB FIG. 72"
			overlay={(cam) => (
				<>
					<Tag3D f={f} cam={cam} p={at(BANK + 300, 200)} at={wf(133, 'three')} dx={-60} dy={-120} tone={colors.ink} size={36}>
						HELICOPTER
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(jetFt(f), pathAlt(jetFt(f)))} at={wf(133, 'three') + 8} until={wf(134, 'helicopter') - 6} dx={50} dy={-90} tone={colors.ink} size={36}>
						JET
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(-600, 150)} at={wf(133, 'seats')} until={wf(134, 'helicopter') - 6} dx={-40} dy={-120} tone={colors.ink} size={36}>
						TOWER · DCA
					</Tag3D>
				</>
			)}
		/>
	);
};

// ── 1 · The helicopter: "circling" and "for" (S135–S137), the transcript's two columns; finding 26 (S138) ───────────
const Heli01: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={30} img="t030" {...TX} pageLabel="PG 30 OF 34" start={sf(135) - 8} end={ef(136) + 10} wide={{x: 0, y: 0, w: 1870, h: TX_H}} focus={{x: 650, y: 360, w: 600, h: 120}} pushAt={wf(135, 'described')} hl={[{r: {x: 980, y: 427, w: 188, h: 24}, at: wf(135, 'circling')}]} tag="DCA TOWER RECORDING · 20:46:01.5">
				{() => (
					<Pop f={f} at={wf(136, 'degraded')} style={{right: 96, top: TOP}}>
						<Chip text="RECEPTION DEGRADED · NTSB FINDING 26" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={30} img="t030" {...TX} pageLabel="PG 30 OF 34" start={ef(136) - 4} end={ef(137) + 20} wide={{x: 650, y: 360, w: 600, h: 120}} focus={{x: 100, y: 360, w: 600, h: 120}} pushAt={wf(137, 'logged')} hl={[{r: {x: 398, y: 427, w: 158, h: 24}, at: wf(137, 'for'), tone: RED_HL}]} tag="PAT-25 (HELICOPTER) CVR · 20:46:01.6" />
			<Page f={f} page={323} start={ef(137) + 4} end={ef(138) + 22} wide={{x: 150, y: 1800, w: 1600, h: 800}} focus={{x: 330, y: 1960, w: 1360, h: 300}} pushAt={wf(138, 'found')} hl={hls('f26', [wf(138, 'receive'), wf(138, 'circling')])} tag="FINDING 26" />
		</>
	);
};

// ── 2 · 6.5 nm apart (S139) on the NTSB animation's map; one of five airplanes (S140) on its traffic map ──────────────
const Heli02: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(138) + 4} end={ef(139) + 16} clip="profile" from={97.6} focus={[0.78, 0.55]} push={[1.12, 1.2]}>
				<Pop f={f} at={wf(139, 'six')} style={{left: 96, top: TOP + 40}}>
					<Chip text="ABOUT 6.5 NM (12 km) APART · NTSB P. 251" tone={colors.ink} size={36} />
				</Pop>
			</Footage>
			<Footage f={f} start={ef(139) + 4} end={ef(140) + 20} clip="traffic" from={8} focus={[0.72, 0.6]} push={[1.15, 1.24]}>
				<Pop f={f} at={wf(140, 'five')} style={{left: 96, top: TOP + 40}}>
					<Chip text="ONE OF FIVE AIRPLANES FROM THE SOUTH · NTSB P. 251" tone={colors.ink} size={36} />
				</Pop>
			</Footage>
		</>
	);
};

// ── 3 · A line of lights (S141) from PAT25's right seat (NTSB visibility study); finding 28 (S142) ─────────────────
const Heli03: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(140) + 4} end={sf(142) + 16} clip="vis" from={186} focus={[0.5, 0.5]} push={[1.0, 1.08]}>
				<Pop f={f} at={wf(141, 'lights')} style={{left: 96, top: TOP + 40}}>
					<Chip text="20:46:27 · NTSB VISIBILITY STUDY · PAT25" tone={colors.ink} size={30} />
				</Pop>
			</Footage>
			<Page f={f} page={324} start={sf(142) - 4} end={ef(142) + 22} wide={{x: 150, y: 250, w: 1600, h: 700}} focus={{x: 330, y: 440, w: 1360, h: 200}} pushAt={wf(142, 'nothing')} hl={[...hls('f28', [wf(142, 'nothing'), wf(142, 'position')]), ...hls('f28b', [wf(142, 'wrong')])]} tag="FINDING 28" />
		</>
	);
};

// ── 4 · The tablets (S143–S144), PDF p. 24 ──────────────────────────────────────────────────────────────────────────
const Heli04: React.FC = () => {
	const f = useCurrentFrame();
	return <Page f={f} page={24} start={ef(142) + 4} end={ef(144) + 22} wide={{x: 150, y: 1450, w: 1600, h: 700}} focus={{x: 190, y: 1670, w: 1500, h: 200}} pushAt={wf(143, 'tablets')} hl={[...hls('tab48', [wf(143, 'flashed'), wf(143, 'forty-eight')]), ...hls('tabmon', [wf(144, 'usually'), wf(144, 'routes')]), ...hls('tabhelm', [wf(144, 'helmets'), wf(144, 'sound')])]} tag="EXECUTIVE SUMMARY · THE HELICOPTER'S TABLETS" />;
};

// ── 5 · The 0.8 seconds (S145, the released call, S146–S148): the animation's own ATC panel, then the waveform ────
const Key05: React.FC = () => {
	const f = useCurrentFrame();
	const lead0 = (PB.startFrame - (ef(144) + 4)) / 60;
	return (
		<>
			<Footage f={f} start={ef(144) + 4} end={sf(146) + 30} clip="profile" from={195.5 - lead0} focus={[0.25, 0.25]} push={[1.0, 1.05]}>
				<Pop f={f} at={wf(145, 'Twenty')} until={PB.endFrame - 10} style={{right: 96, top: 600}}>
					<Chip text="20:47:39 · 20:47:41.9 · RELEASED ATC AUDIO" tone={colors.cyan} size={30} />
				</Pop>
			</Footage>
			<KeyWave
				f={f}
				start={PB.startFrame - 6}
				end={ef(148) + 24}
				clip0={PB.startFrame}
				grow={[PB.endFrame - 4, sf(146) + 12]}
				keyAt={wf(146, 'eight')}
				blockedAt={[wf(147, 'two'), wf(147, 'five', 1), wf(147, 'pass'), wf(147, 'behind'), wf(147, 'that')]}
				firstAt={wf(148, 'first')}
				lastAt={wf(148, 'last')}
				cvrAt={wf(148, 'recorder')}
				backdrop={interpolate(f, [PB.endFrame - 4, sf(146) + 12], [0.1, 0.94], clamp)}
			/>
		</>
	);
};

// ── 6 · Then the crew answered (S149, the released reply): the tower's column of the transcript ─────────────────────
const Reply06: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={33} img="t033" {...TX} pageLabel="PG 33 OF 34" start={ef(148) + 4} end={RP.gapEndFrame + 12} wide={{x: 650, y: 560, w: 640, h: 340}} focus={{x: 660, y: 620, w: 620, h: 240}} pushAt={RP.startFrame} hl={[{r: {x: 766, y: 660, w: 254, h: 24}, at: sf(149) + 4}, {r: {x: 766, y: 752, w: 428, h: 24}, at: RP.startFrame + 20}, {r: {x: 766, y: 828, w: 102, h: 24}, at: RP.startFrame + 202}]} tag="DCA TOWER RECORDING · 20:47:41.9 – 20:47:47.3" />
	);
};

// ── 7 · The jet (S150–S151): its right seat (NTSB visibility study); 59 s, no system approved ──────────────────────
const Jet07: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={RP.gapEndFrame - 2} end={ef(151) + 20} clip="vis" from={455} focus={[0.55, 0.55]} push={[1.0, 1.07]}>
			<Pop f={f} at={wf(151, 'simulation')} style={{left: 96, top: TOP + 40}}>
				<Chip text="59 S · NTSB SIMULATION · NTSB P. 300" tone={colors.cyan} size={36} />
			</Pop>
			<Pop f={f} at={wf(151, 'approved')} style={{left: 96, top: TOP + 110}}>
				<Chip text="NO ADS-B IN SYSTEM APPROVED FOR THE CRJ700 · NTSB P. 175" tone={colors.ink} size={30} />
			</Pop>
		</Footage>
	);
};

// ── 8 · TCAS (S152–S153): the jet's own recorder in the transcript; TA only below 900 ft ───────────────────────────
const Tcas08: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={33} img="t033" {...TX} pageLabel="PG 33 OF 34" start={ef(151) + 4} end={ef(153) + 20} wide={{x: 1200, y: 400, w: 670, h: 420}} focus={{x: 1210, y: 560, w: 650, h: 130}} pushAt={wf(152, 'Tee-cas')} hl={[{r: {x: 1319, y: 607, w: 216, h: 24}, at: wf(152, 'traffic')}]} tag="JIA5342 (FLIGHT 5342) CVR · TCAS">
			{() => (
				<>
					<Pop f={f} at={wf(152, 'Nineteen')} style={{left: 120, top: TOP + 620}}>
						<Chip text="TRAFFIC ADVISORY · 19.2 S · NTSB P. 277" tone={colors.amber} size={36} />
					</Pop>
					<Pop f={f} at={wf(153, 'nine')} style={{left: 120, top: TOP + 690}}>
						<Chip text="BELOW 900 FT AGL (274 m): TA ONLY · NTSB P. 62" tone={colors.red} size={36} />
					</Pop>
				</>
			)}
		</Page>
	);
};

// ── 9 · About one second (S154): the jet's right seat to 20:47:49; the finding's words on p. 277 ───────────────────
const Seen09: React.FC = () => {
	const f = useCurrentFrame();
	const len = (wf(154, 'one') - (ef(153) + 4)) / 60;
	return (
		<>
			<Footage f={f} start={ef(153) + 4} end={wf(154, 'one') + 4} clip="vis" from={507 - len} focus={[0.62, 0.5]} push={[1.0, 1.14]}>
				<Pop f={f} at={wf(154, 'hard')} style={{left: 96, top: TOP + 40}}>
					<Chip text="LOW CONSPICUITY · NO APPARENT MOTION · NTSB FINDING 38" tone={colors.ink} size={30} />
				</Pop>
			</Footage>
			<Page f={f} page={277} start={wf(154, 'one') - 6} end={ef(154) + 22} wide={{x: 150, y: 500, w: 1600, h: 400}} focus={{x: 190, y: 600, w: 1500, h: 150}} pushAt={wf(154, 'second') + 6} hl={hls('sec1', [wf(154, 'one'), wf(154, 'impact')], RED_HL)} tag="§2.2.3 · FLIGHT 5342 OPERATIONS" />
		</>
	);
};

// ── 10 · The tower (S155–S156): the NTSB/FAA tower study; seven airplanes and five helicopters (p. 259) ────────────
const Tower10: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(154) + 4} end={sf(156) + 14} clip="tower" from={100} focus={[0.5, 0.5]} push={[1.04, 1.1]} />
			<Page f={f} page={259} start={sf(156) - 6} end={ef(156) + 22} wide={{x: 150, y: 380, w: 1600, h: 500}} focus={{x: 190, y: 500, w: 1500, h: 170}} pushAt={wf(156, 'ninety')} hl={hls('seven', [wf(156, 'ninety'), wf(156, 'seven'), wf(156, 'five')])} tag="§2.3 · THE COMBINED POSITION">
				{() => (
					<Pop f={f} at={wf(156, 'combined')} style={{right: 96, top: TOP}}>
						<Chip text="LOCAL + HELICOPTER CONTROL, ONE CONTROLLER" tone={colors.ink} size={30} />
					</Pop>
				)}
			</Page>
		</>
	);
};

// ── 11 · Conflict alerts (S157–S159): p. 117, "pretty common", 18 transmissions, Fig. 24 (the CTRD photo) ─────────
const Alert11: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={117} start={ef(156) + 4} end={ef(158) + 16} wide={{x: 150, y: 1400, w: 1600, h: 900}} focus={{x: 190, y: 1950, w: 1500, h: 140}} pushAt={wf(157, 'common')} hl={[...hls('common', [wf(157, 'common')]), ...hls('ca18', [wf(158, 'eighteen')])]} tag="§1.10 · CONFLICT ALERTS AT DCA">
				{() => (
					<Pop f={f} at={wf(158, 'several')} style={{right: 96, top: TOP}}>
						<Chip text="18 TONES · NOT 18 SEPARATE ALERTS · NTSB P. 117" tone={colors.ink} size={30} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={117} start={ef(158) + 4} end={ef(159) + 18} wide={{x: 150, y: 1400, w: 1600, h: 900}} focus={{x: 190, y: 880, w: 1500, h: 680}} pushAt={wf(159, 'off')} hl={hls('ca33', [wf(159, 'twenty-six')], 'rgba(245,158,11,0.32)')} tag="FIG. 24 · THE CONFLICT ALERT ON THE TOWER DISPLAY" />
		</>
	);
};

// ── 12 · Six seconds (S160, p. 289); a standard safety alert (S161, finding 23) ─────────────────────────────────────
const Safety12: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={289} start={ef(159) + 4} end={ef(160) + 18} wide={{x: 150, y: 900, w: 1600, h: 500}} focus={{x: 190, y: 1040, w: 1500, h: 170}} pushAt={wf(160, 'responded')} hl={hls('resp6', [wf(160, 'six')])} tag="§2.3.4 · THE CONFLICT ALERT" />
			<Page f={f} page={323} start={ef(160) + 4} end={ef(161) + 18} wide={{x: 150, y: 1400, w: 1600, h: 500}} focus={{x: 330, y: 1480, w: 1360, h: 280}} pushAt={wf(161, 'found')} hl={[...hls('f23', [wf(161, 'standard'), wf(161, 'safety')]), ...hls('f23pos', [wf(161, 'position'), wf(161, 'instruction')]), ...hls('f23b', [wf(161, 'either'), wf(161, 'avoid')])]} tag="FINDING 23" />
		</>
	);
};

// ── 13 · The three seats together (S162–S164): the clock opens over the cross-section; 20:47:59 ────────────────────
const CAM_BACK: Cam = {pos: [X(3600), Y(260), 60], look: [X(3600), Y(210), 0], fov: 32};
const Together13: React.FC = () => {
	const f = useCurrentFrame();
	// picture gate r1 #1: the two aircraft close on each other under the open board as the playhead runs to 20:47:59;
	// they stop short of the meeting point (the collision is never drawn)
	const k = (fr: number): number => interpolate(fr, [ef(161) + 4, ZERO], [0, 1], {...clamp, easing: (t) => t * (2 - t)});
	return <XShot f={f} start={ef(161) + 4} end={ef(164) + 22} cams={[{frame: ef(161) + 4, cam: CAM_BACK}, {frame: ef(164) + 22, cam: {...CAM_BACK, pos: [X(3700), Y(255), 54]}}]} state={(fr) => ({jetFt: interpolate(k(fr), [0, 1], [5400, BANK + 900]), heliFt: interpolate(k(fr), [0, 1], [BANK - 300, BANK + 80]), heliAlt: interpolate(k(fr), [0, 1], [200, 250]), rotor: rot(fr), jet: 0.6, heli: 0.6, grid: 0.4})} label="RECONSTRUCTION" />;
};

// ── 14 · About 278 ft (S165): the NTSB animation's own altitude profile, cropped to the profile panel ────────────────
const Profile14: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={ef(164) + 4} end={ef(165) + 60} clip="profile" from={215.9} rate={0.1} focus={[0.0, 0.95]} push={[2.25, 2.3]}>
			<Pop f={f} at={wf(165, 'seventy-eight')} style={{left: 96, top: 140}}>
				<Chip text="ABOUT 278 FT (85 m) · NTSB P. 23" tone={colors.red} size={48} />
			</Pop>
		</Footage>
	);
};

// ── 0a · "Now the last two minutes" (S133, picture gate r1 #6): the NTSB animation at 20:46:00 under the act chip ──
const Last00a: React.FC = () => {
	const f = useCurrentFrame();
	// c04_profile from 96 s = clip04 474 s ≈ 20:46:00 (clip04 476.2 s = 20:46:01, the advisory)
	return <Footage f={f} start={sf(133) - 24} end={wf(133, 'three') - 4} clip="profile" from={96} focus={[0.6, 0.5]} push={[1.0, 1.06]} />;
};

// ── 5b · The helicopter's own recorder (S148, picture gate r1 #7): Exhibit 23-A's PAT-25 column at 20:47:41.9 ─────
const Cvr05b: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={33} img="t033" {...TX} pageLabel="PG 33 OF 34" start={sf(148) - 6} end={ef(148) + 10} wide={{x: 100, y: 560, w: 640, h: 340}} focus={{x: 110, y: 600, w: 620, h: 200}} pushAt={wf(148, 'recorder')} hl={R2T.cvrkey.rects.map((r) => ({r, at: wf(148, 'recorder'), tone: RED_HL}))} tag="PAT-25 (HELICOPTER) CVR · 20:47:41.9" />
	);
};

export const act4: SceneDef[] = [
	{id: 'seats00', from: sf(133) - 24, to: sf(135) + 14, C: Seats00},
	{id: 'last00a', from: sf(133) - 24, to: wf(133, 'three') - 2, C: Last00a},
	{id: 'heli01', from: sf(135) - 8, to: ef(138) + 24, C: Heli01},
	{id: 'heli02', from: ef(138) + 4, to: ef(140) + 22, C: Heli02},
	{id: 'heli03', from: ef(140) + 4, to: ef(142) + 24, C: Heli03},
	{id: 'heli04', from: ef(142) + 4, to: ef(144) + 24, C: Heli04},
	{id: 'key05', from: ef(144) + 4, to: ef(148) + 26, C: Key05},
	{id: 'cvr05b', from: sf(148) - 6, to: ef(148) + 12, C: Cvr05b},
	{id: 'reply06', from: ef(148) + 4, to: RP.gapEndFrame + 14, C: Reply06},
	{id: 'jet07', from: RP.gapEndFrame - 2, to: ef(151) + 22, C: Jet07},
	{id: 'tcas08', from: ef(151) + 4, to: ef(153) + 22, C: Tcas08},
	{id: 'seen09', from: ef(153) + 4, to: ef(154) + 24, C: Seen09},
	{id: 'tower10', from: ef(154) + 4, to: ef(156) + 24, C: Tower10},
	{id: 'alert11', from: ef(156) + 4, to: ef(159) + 20, C: Alert11},
	{id: 'safety12', from: ef(159) + 4, to: ef(161) + 20, C: Safety12},
	{id: 'together13', from: ef(161) + 4, to: ef(164) + 24, C: Together13},
	{id: 'profile14', from: ef(164) + 4, to: ef(165) + 62, C: Profile14},
];
