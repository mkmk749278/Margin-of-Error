import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {Chip, clamp, comma, Footage, Num, Page, Pop, Readout, T, vis} from '../kit';
import {Bracket, MarginColumn, Tag3D, XShot} from '../hero';
import {Altimeter, FourLayers, Layer} from '../layers';
import {at, Cam, EAST_BANK, pathAlt, X, Y} from '../xsection3d';
import {ef, sf, wf} from '../timing';
import {SceneDef} from './types';
import R from '../data/act2_rects.json';
import R2 from '../data/r2_rects.json';

// ACT II · THE MECHANISM (S25–S71). The four layers, each named on its word; the ceiling in 3D, the eye on the NTSB's
// visibility study, the controller in the NTSB/FAA tower study, the jet's TCAS. Then the altimeter: the tolerance stack
// subtracted on the margin column, finding 31, 75 against 100, Fig. 71, finding 33, footnote 62, TCAS below 900 ft, and
// the column red. Every cue is a literal wf(sentence, 'word'); every number on screen is a record value or OUR SUM.

const rot = (f: number): number => f * 0.33;
const BANK = EAST_BANK;
const TOP = pathAlt(BANK);
const HF = BANK + 120; // the helicopter's spot on the section
const r2 = (k: keyof typeof R) => R[k].rects;
const hls = (k: keyof typeof R, ats: number[]) => r2(k).map((r, i) => ({r, at: ats[Math.min(i, ats.length - 1)]}));

const CAM_WIDE: Cam = {pos: [X(3900), Y(280), 90], look: [X(3900), Y(250), 0], fov: 32};
const CAM_WIDE2: Cam = {pos: [X(3700), Y(240), 72], look: [X(3650), Y(195), 0], fov: 32};
const CAM_CEIL: Cam = {pos: [X(BANK) - 18, Y(260), 56], look: [X(3500), Y(250), 0], fov: 32};
const CAM_HELI: Cam = {pos: [X(HF) - 7, Y(240), 30], look: [X(HF) + 3, Y(225), 0], fov: 32};
const CAM_HELI2: Cam = {pos: [X(HF) - 4, Y(250), 26], look: [X(HF) + 4, Y(235), 0], fov: 32};
const CAM_JET: Cam = {pos: [X(4500) - 12, Y(340), 34], look: [X(4850), Y(300), 0], fov: 32};
const CAM_SIDE: Cam = {pos: [X(BANK) - 2, Y(250), 46], look: [X(BANK) + 3, Y(245), 0], fov: 32};

const LAYERS = (a: number[]): Layer[] => [
	{name: 'THE CEILING', sub: 'ROUTE 4 · AT OR BELOW 200 FT (61 m)', at: a[0], tone: colors.amber},
	{name: 'THE EYE', sub: 'PILOT-APPLIED VISUAL SEPARATION', at: a[1]},
	{name: 'THE CONTROLLER', sub: 'A TOWER POSITION FOR HELICOPTERS', at: a[2]},
	{name: 'TCAS', sub: 'COLLISION AVOIDANCE, IN THE JET', at: a[3]},
];

// ── 0 · Four layers (S25), then the ceiling in 3D (S26–S27) ─────────────────────────────────────────────────────────
const Layers00: React.FC = () => {
	const f = useCurrentFrame();
	const four = wf(25, 'four');
	return (
		<>
			<FourLayers f={f} start={sf(25) - 30} end={sf(26) + 6} layers={LAYERS([four, four + 8, four + 16, four + 24])} platesAt={sf(25) - 24} />
			<XShot
				f={f}
				start={sf(26) - 8}
				end={ef(27) + 26}
				cams={[{frame: sf(26) - 8, cam: CAM_WIDE}, {frame: wf(27, 'two'), cam: CAM_CEIL}, {frame: ef(27) + 26, cam: {...CAM_CEIL, pos: [X(BANK) - 14, Y(255), 48]}}]}
				state={(fr) => ({jetFt: interpolate(fr, [sf(26), ef(27)], [5600, 4700], clamp), heliFt: HF, heliAlt: 190, rotor: rot(fr), ceiling: 0.5 + 0.5 * lead(fr, wf(26, 'ceiling'), 14)})}
				overlay={(cam) => (
					<>
						<Tag3D f={f} cam={cam} p={at(3200, 200)} at={wf(26, 'ceiling')} dx={30} dy={80} tone={colors.amber} size={36}>
							CEILING · 200 FT (61 m)
						</Tag3D>
						<Tag3D f={f} cam={cam} p={at(HF, 190)} at={wf(27, 'helicopters')} dx={60} dy={100} tone={colors.ink}>
							ROUTE 4 · AT OR BELOW
						</Tag3D>
						<Tag3D f={f} cam={cam} p={at(4500, pathAlt(4500))} at={wf(27, 'airliners')} dx={40} dy={-80} tone={colors.cyan}>
							THE AIRLINERS · RWY 33 APPROACH
						</Tag3D>
					</>
				)}
			/>
		</>
	);
};

// ── 1 · The eye (S28–S30): the NTSB visibility study through goggles; the finding on p. xxiii ───────────────────────
const Eye01: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Footage f={f} start={ef(27) + 4} end={sf(30) + 10} clip="vis" from={62} focus={[0.5, 0.45]} push={[1.0, 1.1]}>
				<Pop f={f} at={wf(28, 'eye')} style={{left: 96, top: 96}}>
					<Chip text="LAYER 2 · THE EYE" tone={colors.cyan} size={36} />
				</Pop>
				<Pop f={f} at={wf(29, 'sight')} style={{left: 96, top: 160}}>
					<Chip text="VISUAL SEPARATION · ROUTINE AT DCA (NTSB)" tone={colors.ink} size={30} />
				</Pop>
			</Footage>
			<Page f={f} page={23} start={sf(30) - 6} end={ef(30) + 28} wide={{x: 100, y: 1100, w: 1700, h: 900}} focus={{x: 180, y: 1480, w: 1500, h: 230}} pushAt={wf(30, 'gradually')} hl={hls('c62', [wf(30, 'gradually'), wf(30, 'main'), wf(30, 'traffic')])} tag="EXECUTIVE SUMMARY · VISUAL SEPARATION" />
		</>
	);
};

// ── 2 · The controller (S31–S32): the NTSB/FAA tower visibility study, the cab ──────────────────────────────────────
const Tower02: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={ef(30) + 8} end={ef(32) + 22} clip="tower" from={6} focus={[0.5, 0.55]} push={[1.0, 1.08]}>
			<Pop f={f} at={wf(31, 'controller')} style={{left: 96, top: 96}}>
				<Chip text="LAYER 3 · THE CONTROLLER" tone={colors.cyan} size={36} />
			</Pop>
			<Pop f={f} at={wf(32, 'helicopter')} style={{left: 96, top: 160}}>
				<Chip text="HELICOPTER CONTROL (HC) POSITION · DCA TOWER" tone={colors.ink} size={30} />
			</Pop>
		</Footage>
	);
};

// ── 3 · TCAS in the jet (S33); the four layers with their gaps (S34–S35) ────────────────────────────────────────────
const Tcas03: React.FC = () => {
	const f = useCurrentFrame();
	const L = LAYERS([sf(34) - 30, sf(34) - 24, sf(34) - 18, sf(34) - 12]);
	return (
		<>
			<XShot
				f={f}
				start={ef(32) + 8}
				end={sf(34) + 4}
				cams={[{frame: ef(32) + 8, cam: CAM_JET}, {frame: sf(34) + 4, cam: {...CAM_JET, pos: [X(4500) - 9, Y(335), 28]}}]}
				state={(fr) => ({jetFt: interpolate(fr, [ef(32), sf(34)], [5100, 4700], clamp), heliFt: HF, heliAlt: 190, rotor: rot(fr)})}
				overlay={(cam) => (
					<>
						<Tag3D f={f} cam={cam} p={at(interpolate(f, [ef(32), sf(34)], [5100, 4700], clamp), pathAlt(interpolate(f, [ef(32), sf(34)], [5100, 4700], clamp)))} at={wf(33, 'jet')} dx={60} dy={-90} tone={colors.cyan} size={36}>
							LAYER 4 · TCAS II
						</Tag3D>
						<Pop f={f} at={wf(33, 'climb')} style={{left: 96, top: 860}}>
							<Chip text="CLIMB" tone={colors.cyan} size={36} />
						</Pop>
						<Pop f={f} at={wf(33, 'descend')} style={{left: 250, top: 860}}>
							<Chip text="DESCEND" tone={colors.cyan} size={36} />
						</Pop>
					</>
				)}
			/>
			<FourLayers f={f} start={sf(34) - 6} end={ef(35) + 26} layers={L} gapsAt={wf(35, 'gaps')} tilt={[52, 58]} />
		</>
	);
};

// ── 4 · The altimeter (S36–S38): 200 indicated; the arc it may be off by ────────────────────────────────────────────
const Alt04: React.FC = () => {
	const f = useCurrentFrame();
	const read = (fr: number): number => interpolate(fr, [sf(36), wf(37, 'feet')], [140, 200], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)}) + (fr > wf(38, 'wrong') ? 22 * Math.sin((fr - wf(38, 'wrong')) / 14) * lead(fr, wf(38, 'limits'), 20) : 0);
	return (
		<Altimeter f={f} start={ef(35) + 6} end={ef(38) + 26} read={read} band={lead(f, wf(38, 'limits'), 16)} bandFt={45} x={720} y={500} />
	);
};

// ── 5 · The tolerance stack (S39–S40): report p. 121 (PDF 152) ──────────────────────────────────────────────────────
const Stack05: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={152} start={ef(38) + 6} end={ef(40) + 24} wide={{x: 100, y: 150, w: 1700, h: 900}} focus={{x: 180, y: 270, w: 1500, h: 260}} pushAt={wf(39, 'Army')} hl={hls('stack', [wf(40, 'tolerance'), wf(40, 'stack')])} tag="§1.11.3 · THE ARMY'S TOLERANCE STACK">
			{() => (
				<Pop f={f} at={wf(39, 'up')} style={{right: 96, top: 110}}>
					<Chip text="ADDED UP · ALL WITHIN LIMITS" tone={colors.ink} size={36} />
				</Pop>
			)}
		</Page>
	);
};

// ── 6 · Subtract (S41–S44): the column beside the helicopter; downwash; the tanks ───────────────────────────────────
const Sub06: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<XShot
			f={f}
			start={ef(40) + 6}
			end={ef(44) + 26}
			cams={[{frame: ef(40) + 6, cam: CAM_HELI}, {frame: ef(44) + 26, cam: CAM_HELI2}]}
			state={(fr) => ({jetFt: 5600, jet: 0, heliFt: HF, heliAlt: 200, rotor: rot(fr) * 2.2, grid: 0.5})}
			overlay={(cam) => (
				<>
					<MarginColumn
						f={f}
						x={900}
						y={800}
						start={ef(40) + 6}
						end={ef(44) + 26}
						takes={[
							{ft: 20, label: 'INSTRUMENT · 20–45 FT', at: wf(41, 'twenty')},
							{ft: 50, label: 'POSITION ERROR · ESSS · 50 FT', at: wf(44, 'fifty'), tone: colors.red},
						]}
					/>
					<Tag3D f={f} cam={cam} p={at(HF, 200)} at={wf(41, 'instrument')} until={sf(42)} dx={-120} dy={-120} tone={colors.ink}>
						BAROMETRIC ALTIMETER
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(HF, 186)} at={wf(43, 'Downwash')} until={sf(44)} dx={-130} dy={110} tone={colors.amber}>
						ROTOR DOWNWASH → READS LOW
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(HF + 20, 196)} at={wf(44, 'fifty') - 12} dx={-140} dy={120} tone={colors.amber}>
						EXTERNAL TANKS (ESSS)
					</Tag3D>
					<Pop f={f} at={wf(41, 'forty-five')} until={wf(44, 'fifty') - 10} style={{left: 96, top: 96}}>
						<Chip text="RANGE · 20 TO 45 FT · NTSB P. 121" tone={colors.ink} size={30} />
					</Pop>
					<Pop f={f} at={wf(44, 'fifty') + 24} style={{left: 96, top: 96}}>
						<Chip text="AT 45 FT INSTRUMENT ERROR: −20 FT · OUR SUM" tone={colors.red} size={30} />
					</Pop>
				</>
			)}
		/>
	);
};

// ── 7 · Within specification (S45); finding 31 (S46); three more helicopters (S47) ──────────────────────────────────
const Spec07: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={152} start={ef(44) + 6} end={ef(45) + 22} wide={{x: 100, y: 300, w: 1700, h: 600}} focus={{x: 160, y: 380, w: 1560, h: 420}} pushAt={wf(45, 'errors')} hl={[...hls('instr', [wf(45, 'one')]), ...hls('pos', [wf(45, 'errors')]), ...hls('spec', [wf(45, 'specification')])]} tag="§1.11.3 · WITHIN SPECIFICATIONS" />
			<Page f={f} page={324} start={ef(45) + 4} end={ef(46) + 22} wide={{x: 150, y: 1100, w: 1600, h: 700}} focus={{x: 300, y: 1200, w: 1380, h: 280}} pushAt={wf(46, 'altimeter')} hl={hls('f31a', [wf(46, 'altimeter'), wf(46, 'hundred')])} tag="FINDING 31" />
			<Page f={f} page={273} start={ef(46) + 4} end={ef(47) + 26} wide={{x: 100, y: 1000, w: 1700, h: 700}} focus={{x: 180, y: 1240, w: 1500, h: 200}} pushAt={wf(47, 'three')} hl={hls('three', [wf(47, 'three'), wf(47, 'battalion')])} tag="§2.2.2.3 · HELICOPTER ALTIMETRY">
				{() => (
					<Pop f={f} at={wf(47, 'battalion')} style={{right: 96, top: 110}}>
						<Chip text="3 OTHER UH-60Ls · SAME 100 FT (NTSB)" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
		</>
	);
};

// ── 8 · Reading 200, flying 300 (S48–S49): the band; the helicopter at 278 ft ──────────────────────────────────────
const Read08: React.FC = () => {
	const f = useCurrentFrame();
	const alt = (fr: number): number => interpolate(fr, [wf(48, 'reading') - 10, wf(48, 'three'), wf(49, 'seventy-eight') - 30, wf(49, 'seventy-eight')], [200, 300, 300, 278], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 2)});
	return (
		<XShot
			f={f}
			start={ef(47) + 6}
			end={ef(49) + 24}
			cams={[{frame: ef(47) + 6, cam: CAM_SIDE}, {frame: ef(49) + 24, cam: {...CAM_SIDE, pos: [X(BANK) + 1, Y(258), 40]}}]}
			state={(fr) => ({jetFt: interpolate(fr, [sf(48), ef(49)], [5500, 4900], clamp), heliFt: HF, heliAlt: alt(fr), rotor: rot(fr), band: lead(fr, wf(48, 'reading'), 16), ceilingRed: lead(fr, wf(49, 'under'), 16)})}
			overlay={(cam) => (
				<>
					<Tag3D f={f} cam={cam} p={at(HF, 200)} at={wf(48, 'reading')} until={sf(49)} dx={110} dy={90} tone={colors.cyan}>
						READS 200 FT
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(HF, alt(f))} at={wf(48, 'three')} until={sf(49)} dx={120} dy={-60} tone={colors.amber}>
						TRUE: NEAR 300 FT (91 m)
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(HF, alt(f))} at={wf(49, 'seventy-eight')} dx={120} dy={-60} tone={colors.red} size={36}>
						ABOUT 278 FT (85 m) · TRUE
					</Tag3D>
					<Tag3D f={f} cam={cam} p={at(HF, 200)} at={wf(49, 'under')} dx={110} dy={90} tone={colors.cyan} size={36}>
						GAUGE: LIKELY UNDER 200
					</Tag3D>
				</>
			)}
		/>
	);
};

// ── 9 · They believed (S50); the radar altimeter (S51); held on the barometric (S52) ────────────────────────────────
const Belief09: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={324} start={ef(49) + 4} end={ef(50) + 22} wide={{x: 150, y: 1100, w: 1600, h: 700}} focus={{x: 300, y: 1290, w: 1380, h: 260}} pushAt={wf(50, 'believed')} hl={hls('f31b', [wf(50, 'believed'), wf(50, 'limit')])} tag="FINDING 31" />
			<XShot
				f={f}
				start={ef(50) + 4}
				end={sf(52) + 10}
				cams={[{frame: ef(50) + 4, cam: {pos: [X(HF) - 10, Y(160), 92], look: [X(HF) + 2, Y(150), 0], fov: 32}}, {frame: sf(52) + 10, cam: {pos: [X(HF) - 8, Y(160), 84], look: [X(HF) + 2, Y(150), 0], fov: 32}}]}
				state={(fr) => ({jetFt: 5600, jet: 0, heliFt: HF, heliAlt: 278, rotor: rot(fr)})}
				overlay={(cam) => {
					const [hx, hy] = [at(HF, 278), at(HF, 0)];
					return (
						<>
							<Tag3D f={f} cam={cam} p={hx} at={wf(51, 'radar')} dx={70} dy={-60} tone={colors.cyan} size={36}>
								RADAR ALTIMETER
							</Tag3D>
							<Tag3D f={f} cam={cam} p={hy} at={wf(51, 'altimeter')} dx={60} dy={-60} tone={colors.cyan}>
								IT MEASURES HEIGHT ABOVE THE WATER
							</Tag3D>
						</>
					);
				}}
			/>
			<Page f={f} page={83} start={sf(52) - 4} end={ef(52) + 22} wide={{x: 100, y: 1500, w: 1700, h: 700}} focus={{x: 180, y: 1790, w: 1500, h: 200}} pushAt={wf(52, 'barometric')} hl={hls('baro', [wf(52, 'barometric'), wf(52, 'held')])} tag="§1.6.3 · ARMY PILOTS ON ROUTE 4">
				{() => (
					<Pop f={f} at={wf(52, 'told')} style={{right: 96, top: 110}}>
						<Chip text="12 BATTALION PILOTS INTERVIEWED" tone={colors.ink} size={36} />
					</Pop>
				)}
			</Page>
		</>
	);
};

// ── 10 · ±100 ft (S53–S54): report p. 243 (PDF 274) ─────────────────────────────────────────────────────────────────
const Std10: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Page f={f} page={274} start={ef(52) + 4} end={ef(54) + 24} wide={{x: 100, y: 1200, w: 1700, h: 800}} focus={{x: 180, y: 1410, w: 1500, h: 230}} pushAt={wf(53, 'standards')} hl={[...hls('std', [wf(53, 'standards'), wf(53, 'hundred')]), ...hls('acct', [wf(54, 'account')])]} tag="§2.2.2.3 · ROUTE ALTITUDES AND ±100 FT">
			{() => (
				<Pop f={f} at={wf(53, 'either')} style={{right: 96, top: 110}}>
					<Chip text="±100 FT (±30 m)" tone={colors.amber} size={48} />
				</Pop>
			)}
		</Page>
	);
};

// ── 11 · 75 against 100 (S55): the bracket and the band on the section; the column turns red ───────────────────────
const Against11: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<XShot
			f={f}
			start={ef(54) + 4}
			end={ef(55) + 24}
			cams={[{frame: ef(54) + 4, cam: {pos: [X(BANK) - 8, Y(240), 46], look: [X(BANK) + 2, Y(235), 0], fov: 32}}, {frame: ef(55) + 24, cam: {pos: [X(BANK) - 5, Y(238), 40], look: [X(BANK) + 2, Y(235), 0], fov: 32}}]}
			state={(fr) => ({jetFt: 4900, heliFt: HF, heliAlt: 200, rotor: rot(fr), band: lead(fr, wf(55, 'hundred'), 14), ceilingRed: lead(fr, wf(55, 'hide'), 14)})}
			overlay={(cam) => (
				<>
					<Bracket f={f} cam={cam} lo={at(BANK, 200)} hi={at(BANK, TOP)} from={sf(55) - 6} at={wf(55, 'Seventy-five')}>
						<div style={T(48, {color: colors.amber, fontWeight: 700, background: 'rgba(10,13,18,0.86)', border: `2px solid ${colors.amber}`, padding: '6px 16px 4px'})}>75 FT MARGIN</div>
					</Bracket>
					<Bracket f={f} cam={cam} lo={at(HF, 100)} hi={at(HF, 300)} from={wf(55, 'against') - 6} at={wf(55, 'hundred')} tone={colors.red} side={1}>
						<div style={{background: 'rgba(10,13,18,0.86)', border: `2px solid ${colors.red}`, padding: '6px 16px 4px'}}>
							<div style={T(48, {color: colors.red, fontWeight: 700})}>±100 FT ALLOWED</div>
							<div style={T(26, {color: colors.ink})}>ARMY AND FAA STANDARDS · NTSB</div>
						</div>
					</Bracket>
				</>
			)}
		/>
	);
};

// ── 12 · Was this one crew? (S56–S59): Fig. 71, Route 4 north; 523 flights; 260 above ───────────────────────────────
const Crew12: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={232} start={ef(55) + 4} end={ef(57) + 22} wide={{x: 280, y: 230, w: 1300, h: 740}} focus={{x: 840, y: 650, w: 720, h: 290}} pushAt={wf(57, 'five')} hl={[{r: {x: 862, y: 815, w: 680, h: 24}, at: wf(57, 'five')}]} tag="FIG. 71 · PDARS ANALYSIS BY ROUTE SEGMENT (FAA DATA)">
				{() => (
					<div style={{position: 'absolute', left: 120, top: 640, opacity: vis(f, wf(57, 'five'), ef(57) + 22)}}>
						<Readout tone={colors.cyan} sub="ROUTE 4 NORTH · 13 MONTHS">
							<Num f={f} keys={[{frame: wf(57, 'five') - 20, value: 0}, {frame: wf(57, 'twenty-three') + 6, value: 523}]} fmt={comma} size={100} tone={colors.cyan} step />
							<div style={T(30, {color: colors.ink})}>FLIGHTS</div>
						</Readout>
					</div>
				)}
			</Page>
			<Page f={f} page={274} start={ef(57) + 4} end={ef(59) + 26} wide={{x: 100, y: 1500, w: 1700, h: 700}} focus={{x: 180, y: 1640, w: 1500, h: 180}} pushAt={wf(58, 'Two')} hl={hls('f71t', [wf(58, 'sixty'), wf(58, 'limit')])} tag="§2.2.2.3 · 1 JAN 2024 – 30 JAN 2025">
				{() => (
					<>
					<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 330, background: 'linear-gradient(to bottom, rgba(10,13,18,0.94) 0%, rgba(10,13,18,0.9) 75%, rgba(10,13,18,0))', opacity: lead(f, wf(58, 'Two') - 10, 10)}} />
					<div style={{position: 'absolute', left: 120, top: 120}}>
						<Readout tone={colors.amber} sub={<span style={{opacity: lead(f, wf(59, 'half'), 10)}}>49% · ALMOST HALF</span>}>
							<Num f={f} keys={[{frame: wf(58, 'Two') - 10, value: 0}, {frame: wf(58, 'sixty') + 6, value: 260}]} fmt={comma} size={100} tone={colors.amber} step />
							<div style={T(30, {color: colors.ink})}>OF 523 WENT ABOVE THE LIMIT</div>
						</Readout>
					</div>
					</>
				)}
			</Page>
		</>
	);
};

// ── 13 · Finding 33 (S60); what the pilots believed (S61); footnote 62 (S62–S63) ─────────────────────────────────────
const Find13: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={324} start={ef(59) + 4} end={ef(60) + 22} wide={{x: 150, y: 1400, w: 1600, h: 600}} focus={{x: 300, y: 1590, w: 1380, h: 260}} pushAt={wf(60, 'Army')} hl={hls('f33', [wf(60, 'identify'), wf(60, 'incompatibility'), wf(60, 'altimeters')])} tag="FINDING 33" />
			<Page f={f} page={84} start={ef(60) + 4} end={ef(61) + 22} wide={{x: 100, y: 600, w: 1700, h: 700}} focus={{x: 180, y: 830, w: 1500, h: 200}} pushAt={wf(61, 'believed')} hl={hls('belief', [wf(61, 'believed'), wf(61, 'route')])} tag="§1.6.3 · WHAT THE PILOTS BELIEVED" />
			<Page f={f} page={83} start={ef(61) + 4} end={ef(63) + 24} wide={{x: 100, y: 1700, w: 1700, h: 600}} focus={{x: 300, y: 2060, w: 1300, h: 150}} pushAt={wf(62, 'not')} hl={hls('fn62', [wf(63, 'inherently')])} tag="FOOTNOTE 62">
				{() => (
					<Pop f={f} at={wf(62, 'not')} style={{right: 96, top: 110}}>
						<Chip text="IT DID NOT" tone={colors.red} size={48} />
					</Pop>
				)}
			</Page>
		</>
	);
};

// ── 14 · The eye and the controller, later (S64): the layers again, two of them set aside ───────────────────────────
const Later14: React.FC = () => {
	const f = useCurrentFrame();
	const L = LAYERS([sf(64) - 30, sf(64) - 26, sf(64) - 22, sf(64) - 18]);
	const d = lead(f, wf(64, 'eye'), 14);
	const d2 = lead(f, wf(64, 'controller'), 14);
	return (
		<>
			<FourLayers f={f} start={ef(63) + 4} end={sf(66) + 4} layers={L} dim={[0, d, d2, 1 - lead(f, wf(65, 'jet'), 14)]} gapsAt={sf(64) - 20} tilt={[56, 50]} />
			<Pop f={f} at={wf(64, 'last')} style={{right: 96, top: 96}}>
				<Chip text="LAYERS 2 AND 3 · IN ACT IV" tone={colors.ink} size={36} />
			</Pop>
		</>
	);
};

// ── 15 · TCAS (S65–S69): Fig. 63, TA ONLY; p. 31 (PDF 62), below 900 ft; p. 269 (PDF 300) ───────────────────────────
const Ta15: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={175} start={sf(66) - 8} end={sf(67) + 8} wide={{x: 250, y: 400, w: 1400, h: 820}} focus={{x: 280, y: 440, w: 640, h: 740}} pushAt={wf(66, 'designed')} hl={[{r: {x: 740, y: 520, w: 150, h: 46}, at: wf(66, 'designed'), tone: 'rgba(56,189,248,0.35)'}]} tag="FIG. 63 · SIMULATED TCAS DISPLAY · 20:47:00">
				{() => (
					<Pop f={f} at={wf(66, 'worked')} style={{right: 96, top: 110}}>
						<Chip text="TA ONLY" tone={colors.cyan} size={48} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={62} start={sf(67) - 6} end={ef(68) + 24} wide={{x: 100, y: 600, w: 1700, h: 600}} focus={{x: 300, y: 830, w: 1400, h: 200}} pushAt={wf(67, 'nine')} hl={[...hls('tcas900', [wf(67, 'nine')]), ...hls('nuis', [wf(67, 'nuisance'), wf(67, 'alerts')])]} tag="§1.4.2.1 · TCAS INHIBITS">
				{() => (
					<>
						<Pop f={f} at={wf(67, 'nine')} style={{right: 96, top: 110}}>
							<Chip text="BELOW 900 FT (274 m) · NO CLIMB · NO DESCEND" tone={colors.amber} size={36} />
						</Pop>
						<Pop f={f} at={wf(68, 'traffic')} style={{right: 96, top: 176}}>
							<Chip text="ONLY: “TRAFFIC, TRAFFIC”" tone={colors.cyan} size={48} />
						</Pop>
					</>
				)}
			</Page>
			<Page f={f} page={300} start={ef(68) + 4} end={ef(69) + 26} wide={{x: 100, y: 300, w: 1700, h: 600}} focus={{x: 180, y: 530, w: 1500, h: 160}} pushAt={wf(69, 'finding')} hl={hls('tcasF', [wf(69, 'designed'), wf(69, 'ineffective')])} tag="§2.5 · THE NTSB CONCLUDES" />
		</>
	);
};

// ── 16 · Side by side (S70–S71): the column takes the hundred feet and goes red; the act turn ───────────────────────
const Gone16: React.FC = () => {
	const f = useCurrentFrame();
	const end = sf(72) - 10;
	return (
		<XShot
			f={f}
			start={ef(69) + 6}
			end={end}
			cams={[{frame: ef(69) + 6, cam: CAM_WIDE2}, {frame: end, cam: {...CAM_WIDE2, pos: [X(3700), Y(232), 62]}}]}
			state={(fr) => ({jetFt: interpolate(fr, [ef(69), end], [5600, 4600], clamp), heliFt: HF, heliAlt: 200, rotor: rot(fr), ceilingRed: lead(fr, wf(70, 'gone'), 16), band: lead(fr, wf(70, 'gone'), 16)})}
			overlay={() => (
				<>
					<MarginColumn f={f} x={900} y={700} start={ef(69) + 6} end={end} takes={[{ft: 100, label: 'ALTIMETER ERROR ≈100 FT', at: wf(70, 'gone'), tone: colors.red}]} scale={2.6} />
					<Pop f={f} at={wf(70, 'radio')} style={{left: 96, top: 96}}>
						<Chip text="BEFORE ANYONE KEYED A RADIO" tone={colors.red} size={36} />
					</Pop>
				</>
			)}
		/>
	);
};

// ── 6b · The Army's own figure (S44, picture gate r1 #4): p. 152's tolerance stack on the desk, then the column takes 50 ──
const Esss06b: React.FC = () => {
	const f = useCurrentFrame();
	const hl = R2.p152esss.rects.map((r, i) => ({r, at: [wf(44, 'external'), wf(44, 'tanks')][Math.min(i, 1)]}));
	return <Page f={f} page={152} start={sf(44) - 6} end={wf(44, 'fifty') - 10} wide={{x: 100, y: 150, w: 1700, h: 900}} focus={{x: 180, y: 380, w: 1500, h: 200}} pushAt={wf(44, 'Army')} hl={hl} tag="§1.11.3 · THE ARMY'S TOLERANCE STACK" />;
};

// ── 16b · The eye and the radio (S71, picture gate r1 #5): the NTSB visibility study from the helicopter's seat ────
const Eye16b: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(71) - 6} end={sf(72) - 10} clip="vis" from={240} focus={[0.5, 0.5]} push={[1.0, 1.08]}>
			<Pop f={f} at={wf(71, 'eye')} style={{left: 96, top: 200}}>
				<Chip text="LEFT: THE EYE · THE RADIO" tone={colors.cyan} size={36} />
			</Pop>
		</Footage>
	);
};

export const act2: SceneDef[] = [
	{id: 'layers00', from: sf(25) - 30, to: ef(27) + 28, C: Layers00},
	{id: 'eye01', from: ef(27) + 4, to: ef(30) + 30, C: Eye01},
	{id: 'tower02', from: ef(30) + 8, to: ef(32) + 24, C: Tower02},
	{id: 'tcas03', from: ef(32) + 8, to: ef(35) + 28, C: Tcas03},
	{id: 'alt04', from: ef(35) + 6, to: ef(38) + 28, C: Alt04},
	{id: 'stack05', from: ef(38) + 6, to: ef(40) + 26, C: Stack05},
	{id: 'sub06', from: ef(40) + 6, to: ef(44) + 28, C: Sub06},
	{id: 'esss06b', from: sf(44) - 6, to: wf(44, 'fifty') - 8, C: Esss06b},
	{id: 'spec07', from: ef(44) + 6, to: ef(47) + 28, C: Spec07},
	{id: 'read08', from: ef(47) + 6, to: ef(49) + 26, C: Read08},
	{id: 'belief09', from: ef(49) + 4, to: ef(52) + 24, C: Belief09},
	{id: 'std10', from: ef(52) + 4, to: ef(54) + 26, C: Std10},
	{id: 'against11', from: ef(54) + 4, to: ef(55) + 26, C: Against11},
	{id: 'crew12', from: ef(55) + 4, to: ef(59) + 28, C: Crew12},
	{id: 'find13', from: ef(59) + 4, to: ef(63) + 26, C: Find13},
	{id: 'later14', from: ef(63) + 4, to: sf(66) + 6, C: Later14},
	{id: 'ta15', from: sf(66) - 8, to: ef(69) + 28, C: Ta15},
	{id: 'gone16', from: ef(69) + 6, to: sf(72) - 8, C: Gone16},
	{id: 'eye16b', from: sf(71) - 6, to: sf(72) - 8, C: Eye16b},
];
