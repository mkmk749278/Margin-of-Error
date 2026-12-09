import React from 'react';
import {interpolate, OffthreadVideo, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, CLIPS, ClipId, Footage, FootStrip, media, mono, Pop} from '../kit';
import {ef, sf, wf} from '../timing';
import {SceneDef} from './types';

// RELIEF (r3, 09 DEC 2026): cutaways that break the report-page runs. The r2 cut was 54% full-frame report pages, with
// runs up to 59 s and minute 4 at 80% (review/gemini_cut-audit_r2_check.md B1); the owner stopped watching there.
// Each cutaway sits on a sentence whose page beat is not the exhibit line itself, and carries over any attribution chip
// or number it covers, so nothing the record says is lost. The sources are the NTSB's own overview animation (clip01)
// and the board meeting of 27 JAN 2026 (clip05): its staff, framed above the desk placards (role only, no names), and
// its presentation graphics, cropped to the graphic and shown on a mount (never retyped). Rendered above the acts.

type Src = {x: number; y: number; w: number; h: number}; // a region of the 1280x720 source frame

/** A board-meeting graphic on a lit mount: the source region fitted into a box on the desk, a slow push, its strip. */
const Mount: React.FC<{f: number; start: number; end: number; clip: ClipId; r: Src; from?: number; cx?: number; cy?: number; maxH?: number; children?: React.ReactNode}> = ({f, start, end, clip, r, from = 0, cx = 960, cy = 500, maxH = 780, children}) => {
	const {fps} = useVideoConfig();
	const o = Math.min(lead(f, start, 10), 1 - interpolate(f, [end - 12, end], [0, 1], clamp));
	if (o <= 0) return null;
	const k = 1.5; // the excerpts are 1920x1080 from 1280x720
	const maxW = 1380;
	const fit = Math.min(maxW / (r.w * k), maxH / (r.h * k));
	const bw = r.w * k * fit;
	const bh = r.h * k * fit;
	// at least ~4.5% scale per 4 s, so the camera reads as motion (PLAYBOOK §6.4; r3 stillness audit: TCAS mount 3 s)
	const push = tween(f, start, end, 1.0, 1 + Math.max(0.05, (0.045 * (end - start)) / 240), ease.camera);
	const lift = interpolate(f, [start, start + 18], [24, 0], {...clamp, easing: ease.camera});
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, background: colors.void}}>
			<div style={{position: 'absolute', left: cx - bw / 2, top: cy - bh / 2 + lift, width: bw, height: bh, overflow: 'hidden', border: `1px solid ${colors.border}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 10px #121824', transform: `scale(${push.toFixed(4)})`}}>
				<Sequence from={start} durationInFrames={end - start + 2} layout="none">
					<OffthreadVideo src={media(`footage/${CLIPS[clip].file}.mp4`)} muted trimBefore={Math.round(from * fps)} style={{position: 'absolute', left: -r.x * k * fit, top: -r.y * k * fit, width: 1920 * fit, height: 1080 * fit, filter: 'contrast(1.04) brightness(0.95)'}} />
				</Sequence>
			</div>
			{children}
			<FootStrip clip={clip} />
		</div>
	);
};

const TCAS: Src = {x: 655, y: 24, w: 607, h: 619};
const ALERTS: Src = {x: 718, y: 36, w: 522, h: 604};
const TABLET: Src = {x: 520, y: 230, w: 707, h: 342};
const HELMET: Src = {x: 775, y: 180, w: 416, h: 360};
const RUNWAY: Src = {x: 648, y: 145, w: 614, h: 500};

// staff wide: the placards sit below 65% of the frame, so the crop holds the top 60% (role only, no names)
const STAFF = {focus: [0.5, 0.0] as [number, number], push: [1.62, 1.68] as [number, number]};

const chipAt = {left: 96, top: 120};
// Act IV: the three-seat clock rides along the top, so chips sit under it (act4.tsx TOP)
const chipAt4 = {left: 96, top: 250};

// ── II · "within specification" (S45): the NTSB's investigators at the board meeting ──────────────────────────────
const R45: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(45) - 6} end={sf(46) + 12} clip="b_staff" from={2} focus={STAFF.focus} push={STAFF.push} />;
};

// ── II · "flown on the barometric one" (S52): the route altitudes in the NTSB animation ────────────────────────────
const R52: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(52) - 6} end={wf(52, 'told') - 4} clip="c01_alt" from={4} focus={[0.5, 0.45]} push={[1.05, 1.12]} />;
};

// ── II · "believed ... kept them clear" (S61): the route altitudes again, nearer ──────────────────────────────────────
const R61: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(61) - 6} end={wf(62, 'not') - 6} clip="c01_alt" from={16} focus={[0.55, 0.5]} push={[1.15, 1.24]} />;
};

// ── II · TCAS below 900 ft (S67): the NTSB's own simplified TA display ─────────────────────────────────────────────
const R67: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Mount f={f} start={sf(67) - 6} end={ef(67) + 6} clip="b_tcas" r={TCAS} from={2} cx={1260}>
			<Pop f={f} at={wf(67, 'nine')} style={chipAt}>
				<Chip text="BELOW 900 FT (274 m) · NO CLIMB · NO DESCEND" tone={colors.red} size={36} />
			</Pop>
		</Mount>
	);
};

// ── III · "the route could not be removed" (S80): Route 4 in the NTSB animation; the attribution rides along ─────────
const R80: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={wf(80, 'route') - 4} end={ef(80) + 6} clip="c01_r4" from={20} focus={[0.6, 0.6]} push={[1.05, 1.12]}>
			<div style={{position: 'absolute', ...chipAt}}>
				<Chip text="ONE PARTICIPANT'S RECOLLECTION" tone={colors.amber} size={36} />
			</div>
		</Footage>
	);
};

// ── III · the FAA's automated system (S87) and the reports of close calls (S90): that night's traffic ────────────────
const R87: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(87) - 6} end={ef(87) + 6} clip="c01_tfc2" from={0} focus={[0.6, 0.5]} push={[1.0, 1.05]}>
			<Pop f={f} at={wf(87, 'automated')} style={chipAt}>
				<Chip text="ARIA · AVIATION RISK IDENTIFICATION AND ASSESSMENT" tone={colors.amber} size={36} />
			</Pop>
		</Footage>
	);
};
const R90: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(90) - 6} end={ef(90) + 6} clip="c01_tfc2" from={30} focus={[0.6, 0.5]} push={[1.0, 1.05]} />;
};

// ── III · "thirty-six an hour to thirty-two" (S102): the NTSB's busiest-runway chart; the request's numbers on it ────
const R102: React.FC = () => {
	const f = useCurrentFrame();
	const n = Math.round(interpolate(f, [wf(102, 'thirty-six'), wf(102, 'thirty-two') + 6], [36, 32], clamp));
	return (
		<Mount f={f} start={sf(102) - 6} end={ef(102) + 6} clip="b_runway" r={RUNWAY} from={4} cx={1260}>
			<div style={{position: 'absolute', left: 96, top: 120, opacity: lead(f, wf(102, 'thirty-six') - 6, 8), background: 'rgba(10,13,18,0.9)', border: `1px solid ${colors.amber}`, padding: '10px 20px 6px'}}>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 84, color: colors.amber, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{`36 → ${n}`}</div>
				<div style={{fontFamily: mono, fontSize: 30, color: colors.ink, letterSpacing: 1.5, marginTop: 6}}>RUNWAY 1 · GOOD WEATHER · PER HOUR</div>
				<div style={{fontFamily: mono, fontSize: 26, color: colors.ink, letterSpacing: 1.5, marginTop: 4}}>MAY 2023 REQUEST · TABLE 10</div>
			</div>
		</Mount>
	);
};

// ── III · "no account from district management" (S105): the traffic the arrival rate governs ─────────────────────────
const R105: React.FC = () => {
	const f = useCurrentFrame();
	// the map alone: the animation's transcript panel (left) carried an unrelated takeoff clearance here (Gemini r4 cut audit)
	return <Footage f={f} start={sf(105) - 6} end={wf(106, 'denying') - 10} clip="c01_tfc2" from={50} focus={[1, 0.66]} push={[1.86, 1.92]} />;
};

// ── III · "built from the traffic data recorded that night" (S126): the NTSB animation of that night's traffic ──────
const R126: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(126) - 6} end={wf(126, 'fifty-nine') - 12} clip="c01_tfc3" from={0} focus={[0.6, 0.5]} push={[1.0, 1.05]}>
			<Pop f={f} at={wf(126, 'recorded')} style={chipAt}>
				<Chip text="FROM RECORDED ADS-B AND TIS-B DATA" tone={colors.cyan} size={36} />
			</Pop>
		</Footage>
	);
};

// ── III · "Radar still tracked it" (S130): the NTSB animation's tracks of that minute ──────────────────────────────────────────
const R130: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(130) - 6} end={ef(130) + 10} clip="c01_tfc3" from={20} focus={[0.6, 0.5]} push={[1.0, 1.05]} />;
};

// ── IV · "circling runway three three" (S135): the animation's own released ATC text ─────────────────────────────────
const R135: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(135) - 6} end={ef(135) + 6} clip="c01_circ" from={4} focus={[0.0, 0.2]} push={[1.0, 1.05]} />;
};

// ── IV · the tablets and the helmets (S143–S144): the NTSB's own slides of the alert, the tablet and the helmet ──────
const R143: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Mount f={f} start={sf(143) - 6} end={ef(143) + 4} clip="b_cas" r={ALERTS} from={3} cx={1460} cy={600} maxH={680}>
				<Pop f={f} at={wf(143, 'forty-eight')} style={chipAt4}>
					<Chip text="ABOUT 48 S OUT · NTSB AIR-26-02 · PDF P. 24" tone={colors.amber} size={36} />
				</Pop>
			</Mount>
			<Mount f={f} start={ef(143)} end={wf(144, 'helmets') - 4} clip="b_tablet" r={TABLET} from={3} cy={600} maxH={680} />
			<Mount f={f} start={wf(144, 'helmets') - 8} end={ef(144) + 8} clip="b_helmet" r={HELMET} from={3} cy={600} maxH={680} />
		</>
	);
};

// ── IV · "seven airplanes and five helicopters" (S156): that minute's traffic in the NTSB animation ───────────────────
const R156: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(156) - 6} end={ef(156) + 6} clip="c01_tfc3" from={4} focus={[0.6, 0.5]} push={[1.0, 1.05]}>
			<Pop f={f} at={wf(156, 'combined')} style={chipAt4}>
				<Chip text="LOCAL + HELICOPTER CONTROL, ONE CONTROLLER" tone={colors.amber} size={36} />
			</Pop>
			<Pop f={f} at={wf(156, 'seven')} style={{left: 96, top: 320}}>
				<Chip text="7 AIRPLANES" tone={colors.cyan} size={36} />
			</Pop>
			<Pop f={f} at={wf(156, 'five')} style={{left: 96, top: 390}}>
				<Chip text="5 HELICOPTERS" tone={colors.cyan} size={36} />
			</Pop>
		</Footage>
	);
};

// ── V · probable cause, part 2 (S171): the visibility study from the helicopter's seat; the part's chip rides along ──
const R171: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(171) - 6} end={ef(171) + 4} clip="vis" from={250} focus={[0.5, 0.5]} push={[1.0, 1.06]}>
			<div style={{position: 'absolute', ...chipAt, opacity: lead(f, wf(171, 'helicopter') - 6, 8)}}>
				<Chip text="2 · THE HELICOPTER CREW" tone={colors.red} size={36} />
			</div>
		</Footage>
	);
};

// ── V · "strained the tower's workforce" (S174, its tail): the tower visibility study ────────────────────────────────
const R174: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={wf(174, 'scheduling') + 24} end={ef(174) + 6} clip="tower" from={110} focus={[0.0, 0.0]} push={[1.0, 1.06]} />;
};

// ── V · "restricted the airspace" (S182): Route 4 in the NTSB animation ─────────────────────────────────────────────
const R182: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(182) - 6} end={ef(182) + 6} clip="c01_r4" from={30} focus={[0.55, 0.55]} push={[1.05, 1.12]}>
			<Pop f={f} at={wf(182, 'collision')} style={chipAt}>
				<Chip text="AFTER 29 JAN 2025" tone={colors.ink} size={36} />
			</Pop>
		</Footage>
	);
};

// ── r3 batch 2 (09 DEC 2026): the runs the first batch left over 20 s (minute 4, the ADS-B history) ─────────────────
// II · "both require a pilot to hold altitude" (S53): an Army pilot at the controls (NTSB slide, UH-60L simulator)
const R53: React.FC = () => {
	const f = useCurrentFrame();
	// the route altitudes go on (Gemini r4 cut audit: the tablet shot here hinted at distraction before the record raises
	// the tablets at S144; the tablet is first seen there)
	return <Footage f={f} start={wf(53, 'commercial') - 6} end={wf(53, 'hundred') - 14} clip="c01_alt" from={10} focus={[0.5, 0.45]} push={[1.04, 1.1]} />;
};
// II · "Was this one crew?" (S56): Route 4 in the NTSB animation, before Fig. 71 counts its flights
const R56: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(56) - 6} end={wf(57, 'five') - 12} clip="c01_r4" from={5} focus={[0.6, 0.6]} push={[1.04, 1.1]} />;
};
// III · "make aircraft broadcast their position" (S118): that night's broadcast traffic; the chip rides along
const R118: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={wf(118, 'broadcast') - 4} end={wf(118, 'require') - 12} clip="c01_tfc2" from={10} focus={[0.6, 0.5]} push={[1.0, 1.05]}>
			<Pop f={f} at={wf(118, 'Out')} style={chipAt}>
				<Chip text="OUT = BROADCAST · IN = RECEIVE" tone={colors.cyan} size={36} />
			</Pop>
		</Footage>
	);
};
// III · "the NTSB replied that ADS-B In would provide" (S120): what an ADS-B In alert looks like (NTSB slide)
const R120: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Mount f={f} start={wf(120, 'two') + 20} end={wf(120, 'immediate') - 14} clip="b_cas" r={ALERTS} from={8} cx={1460}>
			<div style={{position: 'absolute', ...chipAt}}>
				<Chip text="14 FEB 2008 · NTSB LETTER" tone={colors.amber} size={36} />
			</div>
		</Mount>
	);
};
// III · "The FAA had not yet issued a rule" (S123): the traffic that flew without it
const R123: React.FC = () => {
	const f = useCurrentFrame();
	return <Footage f={f} start={sf(123) - 6} end={wf(124, 'night') - 12} clip="c01_tfc3" from={30} focus={[0.6, 0.5]} push={[1.0, 1.05]} />;
};

// ── r3 batch 3 (09 DEC 2026): minute 15 measured 65% pages; probable cause parts 3 and 4 ──────────────────────────
// V · "The tower team's workload on the combined positions" (S172): inside the tower (NTSB / FAA tower study)
const R172: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(172) - 6} end={ef(172) + 6} clip="tower" from={125} focus={[0.0, 0.0]} push={[1.0, 1.06]}>
			<div style={{position: 'absolute', right: 96, top: 110}}>
				<Chip text="3 · THE TOWER TEAM" tone={colors.amber} size={36} />
			</div>
		</Footage>
	);
};
// V · "the Army's failure to make sure its pilots knew" (S173, to "error"): the route altitudes the pilots flew
const R173: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(173) - 6} end={wf(173, 'error') - 10} clip="c01_alt" from={8} focus={[0.5, 0.45]} push={[1.05, 1.12]}>
			<Pop f={f} at={wf(173, "Army's")} style={{right: 96, top: 110}}>
				<Chip text="4 · THE ARMY" tone={colors.amber} size={36} />
			</Pop>
		</Footage>
	);
};

export const relief: SceneDef[] = [
	{id: 'rl45', from: sf(45) - 6, to: sf(46) + 14, C: R45},
	{id: 'rl52', from: sf(52) - 6, to: wf(52, 'told') - 2, C: R52},
	{id: 'rl61', from: sf(61) - 6, to: wf(62, 'not') - 4, C: R61},
	{id: 'rl67', from: sf(67) - 6, to: ef(67) + 8, C: R67},
	{id: 'rl80', from: wf(80, 'route') - 4, to: ef(80) + 8, C: R80},
	{id: 'rl87', from: sf(87) - 6, to: ef(87) + 8, C: R87},
	{id: 'rl90', from: sf(90) - 6, to: ef(90) + 8, C: R90},
	{id: 'rl102', from: sf(102) - 6, to: ef(102) + 8, C: R102},
	{id: 'rl105', from: sf(105) - 6, to: wf(106, 'denying') - 8, C: R105},
	{id: 'rl126', from: sf(126) - 6, to: wf(126, 'fifty-nine') - 10, C: R126},
	{id: 'rl130', from: sf(130) - 6, to: ef(130) + 12, C: R130},
	{id: 'rl135', from: sf(135) - 6, to: ef(135) + 8, C: R135},
	{id: 'rl143', from: sf(143) - 6, to: ef(144) + 10, C: R143},
	{id: 'rl156', from: sf(156) - 6, to: ef(156) + 8, C: R156},
	{id: 'rl171', from: sf(171) - 6, to: ef(171) + 6, C: R171},
	{id: 'rl174', from: wf(174, 'scheduling') + 24, to: ef(174) + 8, C: R174},
	{id: 'rl53', from: wf(53, 'commercial') - 6, to: wf(53, 'hundred') - 12, C: R53},
	{id: 'rl56', from: sf(56) - 6, to: wf(57, 'five') - 10, C: R56},
	{id: 'rl118', from: wf(118, 'broadcast') - 4, to: wf(118, 'require') - 10, C: R118},
	{id: 'rl120', from: wf(120, 'two') + 20, to: wf(120, 'immediate') - 12, C: R120},
	{id: 'rl123', from: sf(123) - 6, to: wf(124, 'night') - 10, C: R123},
	{id: 'rl172', from: sf(172) - 6, to: ef(172) + 8, C: R172},
	{id: 'rl173', from: sf(173) - 6, to: wf(173, 'error') - 8, C: R173},
	{id: 'rl182', from: sf(182) - 6, to: ef(182) + 8, C: R182},
];
