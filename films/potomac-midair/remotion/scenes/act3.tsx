import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, comma, Footage, Honesty, Num, Page, Pop, R as Rect, Readout, T, vis} from '../kit';
import {clipOf} from '../clips';
import {GateBoard, GateTimes, Hearing} from '../gates';
import {ef, sf, wf} from '../timing';
import {SceneDef} from './types';
import R from '../data/act3_rects.json';

// ACT III · THE BOARDROOM (S72–S132 and three sworn hearing lines). The margin column, red at −25 FT since Act II,
// changes mode: six gates, each a moment the record shows the margin could have been put back. Each opens on its
// spoken number and locks shut on its record line; between, the record itself: the NTSB's animation map, report pages
// and figures, the hearing video. Every cue is a literal wf(sentence, 'word'); every number on screen is a record value.

const r2 = (k: keyof typeof R) => R[k].rects;
const hls = (k: keyof typeof R, ats: number[], tone?: string) => r2(k).map((r, i) => ({r, at: ats[Math.min(i, ats.length - 1)], tone}));

const MCI = clipOf('hearing_mcintosh');
const MUR = clipOf('hearing_murphy');
const ADS = clipOf('hearing_adsb');

const GATES: GateTimes = [
	{open: wf(75, 'first'), shut: wf(82, 'stayed')},
	{open: wf(83, 'second'), shut: ef(93) + 20},
	{open: wf(94, 'third'), shut: MUR.gapEndFrame + 16},
	{open: wf(100, 'fourth'), shut: wf(107, 'thirty-six')},
	{open: wf(108, 'fifth'), shut: wf(116, 'reason')},
	{open: wf(117, 'sixth'), shut: wf(131, 'collision')},
];
const SIX = wf(74, 'six');

// ── 0 · Did anyone see the risk? (S72); finding 66 (S73); six moments (S74–S75): the gates appear, gate 1 opens ──────
const Risk00: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<GateBoard f={f} start={sf(72) - 24} end={sf(73) + 10} gates={GATES} gatesAt={SIX} />
			<Page f={f} page={328} start={sf(73) - 8} end={ef(73) + 24} wide={{x: 150, y: 1100, w: 1600, h: 800}} focus={{x: 330, y: 1440, w: 1360, h: 150}} pushAt={wf(73, 'aware')} hl={hls('f66', [wf(73, 'aware'), wf(73, 'opportunities')])} tag="FINDING 66" />
			<GateBoard f={f} start={ef(73) + 4} end={sf(76) + 10} gates={GATES} gatesAt={SIX} focus={[{from: sf(75), i: 0}]} />
		</>
	);
};

// ── 1 · Gate 1 (S76–S81): the NTSB's own route map; the working group; the 2013 proposal; p. 48 (PDF 79) ──────────
// Map coordinates from the animation's static top-down view at 53–58 s (Route 4, Hains Point to the Wilson Bridge, lit).
export const SEG: [number, number][] = [[1140, 612], [1118, 700], [1096, 790], [1082, 890]];
const PROP: [number, number][] = SEG.map(([x, y]) => [x + 120, y]);
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(' ');
const MapOver: React.FC<{f: number; ring?: number; arrow?: number; prop?: [number, number]}> = ({f, ring, arrow, prop}) => {
	const kr = ring === undefined ? 0 : lead(f, ring, 12);
	const ka = arrow === undefined ? 0 : lead(f, arrow, 12);
	const kp = prop === undefined ? 0 : interpolate(f, [prop[0] - 8, prop[1]], [0, 1], clamp);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			{kr > 0 ? <circle cx={1104} cy={752} r={70 + 40 * (1 - kr)} fill="none" stroke={colors.amber} strokeWidth={5} opacity={kr} /> : null}
			{ka > 0
				? [0, 1, 2].map((i) => {
						const [x, y] = SEG[i];
						const y2 = y + 40;
						return (
							<g key={i} opacity={ka}>
								<line x1={x + 18} y1={y2} x2={x + 18 + 82 * ka} y2={y2} stroke={colors.amber} strokeWidth={5} />
								<polyline points={`${x + 86 * ka},${y2 - 12} ${x + 100 * ka},${y2} ${x + 86 * ka},${y2 + 12}`} fill="none" stroke={colors.amber} strokeWidth={5} />
							</g>
						);
					})
				: null}
			{kp > 0 ? <polyline points={pts(PROP)} fill="none" stroke={colors.amber} strokeWidth={8} strokeDasharray="22 14" pathLength={1} style={{strokeDasharray: `${kp} 1`}} /> : null}
		</svg>
	);
};

/** The route map with our overlays riding the same push as the footage (the map is still in the animation at 53–58 s). */
const MapShot: React.FC<{f: number; start: number; end: number; from: number; push: [number, number]; over: React.ReactNode; children?: React.ReactNode}> = ({f, start, end, from, push, over, children}) => {
	const k = tween(f, start, end, push[0], push[1], ease.camera);
	return (
		<Footage f={f} start={start} end={end} clip="routes" from={from} rate={0.3} focus={[0.58, 0.68]} push={push}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${k.toFixed(4)})`, transformOrigin: `${0.58 * 100}% ${0.68 * 100}%`}}>{over}</div>
			{children}
		</Footage>
	);
};

const Gate1: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<MapShot f={f} start={sf(76) - 8} end={ef(76) + 20} from={53} push={[1.25, 1.33]} over={<MapOver f={f} ring={wf(76, 'here')} />}>
				<Pop f={f} at={wf(76, 'here')} style={{left: 1210, top: 720}}>
					<Chip text="ROUTE 4 × RWY 33 APPROACH" tone={colors.amber} size={36} />
				</Pop>
				<Pop f={f} at={wf(76, 'near')} style={{left: 96, top: 96}}>
					<Chip text="2013 · NMAC · NTSB P. 48" tone={colors.ink} size={30} />
				</Pop>
				<Honesty text="ILLUSTRATION · AREA AFTER NTSB P. 49" o={lead(f, wf(76, 'here'), 10)} style={{left: 96, top: 160, fontSize: 30, borderWidth: 1}} />
			</MapShot>
			<Page f={f} page={79} start={ef(76) + 4} end={ef(77) + 22} wide={{x: 150, y: 400, w: 1600, h: 900}} focus={{x: 300, y: 560, w: 1340, h: 180}} pushAt={wf(77, 'working')} hl={hls('hwg', [wf(77, 'working')])} tag="§1.6.3.1 · DCA TOWER HELICOPTER WORKING GROUP" />
			<MapShot f={f} start={ef(77) + 4} end={ef(78) + 20} from={54.5} push={[1.3, 1.36]} over={<MapOver f={f} arrow={wf(78, 'east')} prop={[wf(78, 'over'), wf(78, 'interstate') + 12]} />}>
				<Pop f={f} at={wf(78, 'part')} style={{left: 96, top: 860}}>
					<Chip text="ROUTE 4 · HAINS POINT – WILSON BRIDGE" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={wf(78, 'interstate')} style={{left: 1380, top: 690}}>
					<Chip text="PROPOSED · EAST OVER I-295" tone={colors.amber} size={26} />
				</Pop>
				<Honesty text="ILLUSTRATION · AFTER NTSB P. 48" o={lead(f, wf(78, 'east'), 10)} style={{left: 96, top: 96, fontSize: 30, borderWidth: 1}} />
			</MapShot>
			<Page f={f} page={79} start={ef(78) + 4} end={ef(81) + 22} wide={{x: 150, y: 950, w: 1600, h: 900}} focus={{x: 190, y: 1080, w: 1480, h: 710}} pushAt={wf(79, 'members')} hl={[...hls('three', [wf(79, 'former'), wf(79, 'hearing')]), ...hls('cog', [wf(80, 'continuity'), wf(80, 'security')]), ...hls('nodoc', [wf(81, 'unable'), wf(81, 'reply')])]} tag="§1.6.3.1 · DCA TOWER HELICOPTER WORKING GROUP">
				{() => (
					<Pop f={f} at={wf(80, 'recalled')} until={ef(80) + 10} style={{right: 96, bottom: 120}}>
						<Chip text="ONE PARTICIPANT'S RECOLLECTION" tone={colors.ink} size={36} />
					</Pop>
				)}
			</Page>
		</>
	);
};

// ── 2 · Gate 1 shuts (S82); gate 2 opens (S83) ──────────────────────────────────────────────────────────────────────
const Board2: React.FC = () => {
	const f = useCurrentFrame();
	return <GateBoard f={f} start={ef(81) + 4} end={sf(84) + 10} gates={GATES} focus={[{from: 0, i: 0}, {from: sf(83), i: 1}]} />;
};

// ── 3 · The data (S84–S86): Fig. 70, the heat map (PDF 231); 4,067 and 348 (PDF 230) ────────────────────────────────
const Data3: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={231} start={sf(84) - 8} end={ef(85) + 22} wide={{x: 100, y: 150, w: 1700, h: 1700}} focus={{x: 330, y: 860, w: 1210, h: 960}} pushAt={wf(84, 'radar')} tag="FIG. 70 · PDARS HEAT MAP · ROUTES 1 AND 4 (FAA DATA)">
				{() => (
					<>
						<Pop f={f} at={wf(84, 'January')} style={{right: 96, top: 110}}>
							<Chip text="JAN 2018 – FEB 2025" tone={colors.ink} size={36} />
						</Pop>
						<div style={{position: 'absolute', left: 120, top: 120, opacity: vis(f, wf(85, 'four') - 10, ef(85) + 22)}}>
							<Readout tone={colors.amber} sub="ENCOUNTERS ≤ 1,000 FT (305 m)">
								<Num f={f} keys={[{frame: wf(85, 'four') - 10, value: 0}, {frame: wf(85, 'sixty-seven') + 6, value: 4067}]} fmt={comma} size={100} tone={colors.amber} step />
							</Readout>
						</div>
					</>
				)}
			</Page>
			<Page f={f} page={230} start={ef(85) + 4} end={ef(86) + 22} wide={{x: 100, y: 1300, w: 1700, h: 800}} focus={{x: 190, y: 1700, w: 1500, h: 200}} pushAt={wf(86, 'Three')} hl={[...hls('pdars', [ef(85) + 10]), ...hls('p500', [wf(86, 'forty-eight'), wf(86, 'five')], 'rgba(239,68,68,0.3)')]} tag="PDARS ANALYSIS · JAN 2018 – FEB 2025">
				{() => (
					// top right, over the table the narration doesn't point to (r3 cut audit: bottom right sits under the player's controls)
					<div style={{position: 'absolute', right: 120, top: 96}}>
						<Readout tone={colors.red} sub="WITHIN 500 FT (152 m) · OF 4,067">
							<Num f={f} keys={[{frame: wf(86, 'Three') - 6, value: 0}, {frame: wf(86, 'forty-eight') + 6, value: 348}]} fmt={comma} size={100} tone={colors.red} step />
						</Readout>
					</div>
				)}
			</Page>
		</>
	);
};

// ── 4 · ARIA (S87–S90): 874 flags, none an NMAC (PDF 306); the acknowledgement (S91); the hearing line ──────────────
const Aria4: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={306} start={ef(86) + 4} end={ef(90) + 22} wide={{x: 100, y: 1300, w: 1700, h: 800}} focus={{x: 190, y: 1680, w: 1500, h: 200}} pushAt={wf(87, 'automated')} hl={[...hls('aria', [wf(88, 'flagged'), wf(88, 'Reagan')]), ...hls('none', [wf(89, 'none')], 'rgba(239,68,68,0.3)'), ...hls('calls', [wf(90, 'reports'), wf(90, 'calls')])]} tag="SAFETY ASSURANCE · ARIA">
				{() => (
					<>
						<Pop f={f} at={wf(87, 'automated')} until={sf(89)} style={{right: 96, top: 110}}>
							<Chip text="ARIA · AVIATION RISK IDENTIFICATION AND ASSESSMENT" tone={colors.ink} size={30} />
						</Pop>
						<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 330, background: 'linear-gradient(to bottom, rgba(10,13,18,0.94) 0%, rgba(10,13,18,0.9) 75%, rgba(10,13,18,0))', opacity: vis(f, wf(88, 'eight') - 10, ef(90) + 22)}} />
						<div style={{position: 'absolute', left: 120, top: 120, opacity: vis(f, wf(88, 'eight') - 10, ef(90) + 22)}}>
							<Readout tone={colors.amber} sub="FLAGS · JUN 2022 – MAY 2025">
								<Num f={f} keys={[{frame: wf(88, 'eight') - 10, value: 0}, {frame: wf(88, 'seventy-four') + 6, value: 874}]} fmt={comma} size={100} tone={colors.amber} step />
							</Readout>
						</div>
						<Pop f={f} at={wf(89, 'none')} style={{left: 680, top: 120}}>
							<Readout tone={colors.red} sub="CLASSIFIED AS A NEAR MIDAIR COLLISION">
								<span style={T(100, {color: colors.red, fontWeight: 700})}>0</span>
							</Readout>
						</Pop>
					</>
				)}
			</Page>
			<Page f={f} page={306} start={ef(90) + 4} end={MCI.gapStartFrame + 12} wide={{x: 100, y: 1000, w: 1700, h: 800}} focus={{x: 190, y: 1330, w: 1500, h: 160}} pushAt={wf(91, 'acknowledged')} hl={hls('ack', [wf(91, 'acknowledged'), wf(91, 'missed')])} tag="SAFETY ASSURANCE · THE HEARING" />
			<Hearing f={f} c={MCI} clip="h08_coo" roles={['ACTING CHIEF OPERATING OFFICER, AIR TRAFFIC ORGANIZATION · FAA']} />
		</>
	);
};

// ── 5 · The Army's data (S92–S93): finding 71 (PDF 329) ────────────────────────────────────────────────────────────
const Army5: React.FC = () => {
	const f = useCurrentFrame();
	return <Page f={f} page={329} start={sf(92) - 10} end={ef(93) + 20} wide={{x: 150, y: 500, w: 1600, h: 900}} focus={{x: 340, y: 830, w: 1300, h: 160}} pushAt={wf(92, 'program')} hl={hls('f71', [wf(92, 'program'), wf(93, 'unaware')])} tag="FINDING 71" />;
};

// ── 6 · Gate 2 shuts, gate 3 opens (S94); Fig. 16, the hotspots circled (S95–S96) ────────────────────────────────────
const Chart6: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<GateBoard f={f} start={ef(93) + 4} end={sf(95) + 10} gates={GATES} focus={[{from: 0, i: 1}, {from: sf(94), i: 2}]} />
			<Page f={f} page={81} start={sf(95) - 8} end={wf(96, 'Route') + 4} wide={{x: 150, y: 150, w: 1600, h: 1500}} focus={{x: 280, y: 250, w: 1310, h: 1300}} pushAt={wf(95, 'hotspots')} tag="FIG. 16 · HELICOPTER ROUTE CHART · PROPOSED HOTSPOTS CIRCLED">
				{() => (
					<Pop f={f} at={wf(95, 'three')} style={{right: 96, top: 110}}>
						<Chip text="3 PROPOSED HOTSPOTS · 2022" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={81} start={wf(96, 'Route') - 10} end={ef(96) + 22} wide={{x: 300, y: 700, w: 1200, h: 800}} focus={{x: 430, y: 990, w: 1000, h: 560}} pushAt={wf(96, 'crosses')} tag="FIG. 16 · HOTSPOT 3">
				{({sx, sy, s}) => {
					const k = lead(f, wf(96, 'crosses'), 12);
					return (
						<>
							{k > 0 ? (
								<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
									<circle cx={sx(899)} cy={sy(1297)} r={(220 + 60 * (1 - k)) * s} fill="none" stroke={colors.red} strokeWidth={6} opacity={k} />
								</svg>
							) : null}
							<Pop f={f} at={wf(96, 'crosses')} style={{left: 96, top: 110}}>
								<Chip text="HOTSPOT 3 · ROUTE 4 × RWY 33" tone={colors.red} size={36} />
							</Pop>
						</>
					);
				}}
			</Page>
		</>
	);
};

// ── 7 · The chart office (S97–S98, PDF 80); the manager's own words (hearing, Day 1) ─────────────────────────────────
const Office7: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={80} start={ef(96) + 4} end={MUR.gapStartFrame + 12} wide={{x: 150, y: 350, w: 1600, h: 900}} focus={{x: 190, y: 840, w: 1500, h: 200}} pushAt={wf(97, 'received')} hl={[...hls('rcv', [wf(97, 'received'), wf(97, 'twenty-three')]), ...hls('zones', [wf(98, 'zone')])]} tag="§1.6.3.1 · THE HOTSPOTS" />
			<Hearing f={f} c={MUR} clip="h06_charting" roles={['MANAGER, VISUAL CHARTING · FAA']} />
		</>
	);
};

// ── 8 · Gate 3 shuts, gate 4 opens (S100); the memo (S101, PDF 104); Table 10 (S102, PDF 105) ───────────────────────
const T10_ROW: Rect = {x: 220, y: 828, w: 1430, h: 44};
const Flow8: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<GateBoard f={f} start={MUR.gapEndFrame - 4} end={sf(101) + 10} gates={GATES} focus={[{from: 0, i: 2}, {from: sf(100), i: 3}]} />
			<Page f={f} page={104} start={sf(101) - 8} end={ef(101) + 22} wide={{x: 100, y: 1000, w: 1700, h: 700}} focus={{x: 190, y: 1190, w: 1500, h: 230}} pushAt={wf(101, 'memo')} hl={hls('memo', [wf(101, 'memo'), wf(101, 'request')])} tag="AIRPORT ARRIVAL RATE (AAR)">
				{() => (
					<Pop f={f} at={wf(101, 'regional')} style={{right: 96, top: 110}}>
						<Chip text="POTOMAC TRACON · THE REGIONAL RADAR APPROACH CONTROL" tone={colors.ink} size={30} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={105} start={ef(101) + 4} end={ef(102) + 20} wide={{x: 100, y: 350, w: 1700, h: 800}} focus={{x: 200, y: 620, w: 1470, h: 330}} pushAt={wf(102, 'runway')} hl={[{r: T10_ROW, at: wf(102, 'runway')}, {r: {x: 880, y: 826, w: 60, h: 46}, at: wf(102, 'thirty-six'), tone: 'rgba(56,189,248,0.4)'}, {r: {x: 1369, y: 826, w: 60, h: 46}, at: wf(102, 'thirty-two'), tone: 'rgba(245,158,11,0.45)'}]} tag="TABLE 10 · EXISTING AND REQUESTED ARRIVAL RATES">
				{() => (
					<div style={{position: 'absolute', right: 120, top: 24}}>
						<Readout tone={colors.amber} sub="ARRIVALS AN HOUR · RWY 1 · VMC">
							<Num f={f} keys={[{frame: wf(102, 'thirty-six'), value: 36}, {frame: wf(102, 'thirty-two') + 4, value: 32}]} fmt={(v) => String(Math.round(v))} size={100} tone={colors.amber} step />
						</Readout>
					</div>
				)}
			</Page>
		</>
	);
};

// ── 9 · "Too political" (S103, PDF 105), as the tower OM recounted; the TRACON manager (S104–S106, PDF 279–280) ─────
const Political9: React.FC = () => {
	const f = useCurrentFrame();
	const v = wf(106, 'violated');
	return (
		<>
			<Page f={f} page={105} start={ef(102) + 4} end={ef(103) + 22} wide={{x: 100, y: 700, w: 1700, h: 700}} focus={{x: 200, y: 990, w: 1460, h: 180}} pushAt={wf(103, 'operations')} hl={[...hls('omwho', [wf(103, 'operations')]), ...hls('om', [wf(103, 'political'), wf(103, 'memo')])]} tag="THE AAR REQUEST · AN ACCOUNT IN INTERVIEW">
				{() => (
					<Pop f={f} at={wf(103, 'According')} style={{right: 96, bottom: 120}}>
						<Chip text="ACCOUNT OF THE TOWER'S OPERATIONS MANAGER · POSTACCIDENT INTERVIEW" tone={colors.ink} size={30} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={279} start={ef(103) + 4} end={v + 10} wide={{x: 100, y: 1500, w: 1700, h: 800}} focus={{x: 190, y: 1980, w: 1500, h: 180}} pushAt={wf(104, 'approach')} hl={[...hls('atm', [wf(104, 'higher'), wf(104, 'political')]), ...hls('viol', [wf(106, 'denying')])]} tag="THE AAR REQUEST · NOT FORWARDED">
				{() => (
					<Pop f={f} at={wf(104, 'manager')} style={{right: 96, bottom: 120}}>
						<Chip text="POTOMAC TRACON MANAGER · POSTACCIDENT INTERVIEW" tone={colors.ink} size={30} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={280} start={v - 14} end={ef(106) + 22} wide={{x: 100, y: 100, w: 1700, h: 800}} focus={{x: 190, y: 250, w: 1500, h: 180}} pushAt={v + 6} hl={hls('viol2', [v + 8], 'rgba(239,68,68,0.3)')} tag="THE NTSB'S ANALYSIS" />
		</>
	);
};

// ── 10 · Gate 4 shuts on the night's rate (S107); gate 5 opens (S108) ───────────────────────────────────────────────
const Board10: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<GateBoard f={f} start={ef(106) + 4} end={sf(109) + 10} gates={GATES} focus={[{from: 0, i: 3}, {from: sf(108), i: 4}]}>
			<Pop f={f} at={wf(107, 'thirty-six')} until={sf(108)} style={{right: 96, top: 120}}>
				<Readout tone={colors.red} sub="ARRIVALS AN HOUR · 29 JAN 2025">
					<span style={T(100, {color: colors.red, fontWeight: 700})}>36</span>
				</Readout>
			</Pop>
		</GateBoard>
	);
};

// ── 11 · The SOP (S109–S110, PDF 101); one controller (S111); finding 11 (S112–S113); 1540 (S114); p. 228 (S115) ────
const Combine11: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={101} start={sf(109) - 8} end={ef(110) + 22} wide={{x: 100, y: 700, w: 1700, h: 800}} focus={{x: 190, y: 1000, w: 1500, h: 320}} pushAt={wf(109, 'procedures')} hl={[...hls('sop23', [wf(109, 'June'), wf(109, 'log'), wf(109, 'combined')]), ...hls('sop24', [wf(110, 'June')]), ...hls('sop24b', [wf(110, 'reason')])]} tag="COMBINED CONTROL POSITIONS · THE TOWER'S SOP">
				{() => (
					<>
						<Pop f={f} at={wf(109, 'June')} style={{right: 96, top: 110}}>
							<Chip text="JUN 2023 · NO LOG ENTRY" tone={colors.amber} size={36} />
						</Pop>
						<Pop f={f} at={wf(110, 'June')} style={{right: 96, top: 176}}>
							<Chip text="JUN 2024 · NO REASON" tone={colors.amber} size={36} />
						</Pop>
					</>
				)}
			</Page>
			<Footage f={f} start={ef(110) + 4} end={ef(111) + 20} clip="tower" from={60} focus={[0.5, 0.75]} push={[1.12, 1.2]}>
				<Pop f={f} at={wf(111, 'one')} style={{left: 96, top: 96}}>
					<Chip text="LOCAL CONTROL + HELICOPTER CONTROL · COMBINED" tone={colors.amber} size={36} />
				</Pop>
			</Footage>
			<Page f={f} page={322} start={ef(111) + 4} end={ef(113) + 22} wide={{x: 150, y: 500, w: 1600, h: 900}} focus={{x: 340, y: 880, w: 1300, h: 190}} pushAt={wf(112, 'staff')} hl={hls('f11', [wf(112, 'lack'), wf(113, 'available'), wf(113, 'split')])} tag="FINDING 11" />
			<Page f={f} page={100} start={ef(113) + 4} end={ef(114) + 20} wide={{x: 100, y: 1100, w: 1700, h: 800}} focus={{x: 190, y: 1460, w: 1500, h: 150}} pushAt={wf(114, 'combined')} hl={hls('since', [wf(114, 'combined'), wf(114, 'four')])} tag="COMBINED CONTROL POSITIONS">
				{() => (
					<Pop f={f} at={wf(114, 'four')} style={{right: 96, top: 110}}>
						<Chip text="SINCE 1540 · 29 JAN 2025" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={259} start={ef(114) + 4} end={ef(115) + 26} wide={{x: 100, y: 1500, w: 1700, h: 800}} focus={{x: 190, y: 1980, w: 1500, h: 180}} pushAt={wf(115, 'Why')} hl={hls('why', [wf(115, 'Why'), wf(115, 'determined')])} tag="THE COMBINED POSITION · NOT DETERMINED" />
		</>
	);
};

// ── 12 · Gate 5 shuts (S116); gate 6 opens (S117) ───────────────────────────────────────────────────────────────────
const Board12: React.FC = () => {
	const f = useCurrentFrame();
	return <GateBoard f={f} start={ef(115) + 4} end={sf(118) + 10} gates={GATES} focus={[{from: 0, i: 4}, {from: sf(117), i: 5}]} />;
};

// ── 13 · ADS-B In (S118–S124): 2007, 2008, 2012 (PDF 246); 2018 (PDF 247); no regulation (PDF 58); the hearing ───────
const Adsb13: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={246} start={sf(118) - 8} end={ef(120) + 22} wide={{x: 100, y: 1100, w: 1700, h: 800}} focus={{x: 190, y: 1290, w: 1500, h: 360}} pushAt={wf(118, 'seven')} hl={[...hls('nprm', [wf(118, 'proposing'), wf(118, 'require')]), ...hls('notreq', [wf(119, 'identified')]), ...hls('ntsb08', [wf(120, 'February')]), ...hls('subst', [wf(120, 'immediate'), wf(120, 'safety')])]} tag="ADS-B IN · THE HISTORY">
				{() => (
					<>
						<Pop f={f} at={wf(118, 'seven')} style={{right: 96, top: 110}}>
							<Chip text="OCT 2007 · FAA PROPOSED RULE" tone={colors.ink} size={36} />
						</Pop>
						<Pop f={f} at={wf(118, 'Out')} until={sf(120)} style={{right: 96, top: 176}}>
							<Chip text="OUT = BROADCAST · IN = RECEIVE" tone={colors.cyan} size={36} />
						</Pop>
						<Pop f={f} at={wf(120, 'February')} style={{right: 96, top: 176}}>
							<Chip text="14 FEB 2008 · NTSB LETTER" tone={colors.amber} size={36} />
						</Pop>
					</>
				)}
			</Page>
			<Page f={f} page={246} start={ef(120) + 4} end={ef(121) + 20} wide={{x: 100, y: 1500, w: 1700, h: 800}} focus={{x: 190, y: 1900, w: 1500, h: 190}} pushAt={wf(121, 'Congress')} hl={[...hls('cong12', [wf(121, 'begin'), wf(121, 'congested')]), ...hls('by2020', [wf(121, 'twenty', 2)])]} tag="ADS-B IN · THE HISTORY">
				{() => (
					<Pop f={f} at={wf(121, 'twelve')} style={{right: 96, top: 110}}>
						<Chip text="2012 · CONGRESS" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={247} start={ef(121) + 4} end={ef(123) + 22} wide={{x: 100, y: 250, w: 1700, h: 700}} focus={{x: 190, y: 450, w: 1500, h: 150}} pushAt={wf(122, 'repealed')} hl={hls('repeal', [wf(122, 'Congress'), wf(122, 'repealed')], 'rgba(239,68,68,0.3)')} tag="ADS-B IN · THE HISTORY">
				{() => (
					<Pop f={f} at={wf(122, 'eighteen')} style={{right: 96, top: 110}}>
						<Chip text="FAA REAUTHORIZATION ACT OF 2018" tone={colors.red} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={58} start={ef(123) + 4} end={ADS.gapStartFrame + 12} wide={{x: 100, y: 300, w: 1700, h: 800}} focus={{x: 190, y: 590, w: 1500, h: 140}} pushAt={wf(124, 'regulation')} hl={hls('noreg', [wf(124, 'night'), wf(124, 'regulation')])} tag="ADS-B IN · NO REQUIREMENT" />
			<Hearing f={f} c={ADS} clip="h08_adsb" roles={['NTSB CHAIR', 'ANSWER · ACTING CHIEF OPERATING OFFICER · FAA (OFF CAMERA)']} />
		</>
	);
};

// ── 14 · 59 seconds (S126, PDF 300); the CRJ700 (S127, PDF 175); the transponder (S128, PDF 133); finding 55 ────────
const Sim14: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={300} start={ADS.gapEndFrame - 4} end={ef(126) + 22} wide={{x: 100, y: 1300, w: 1700, h: 800}} focus={{x: 190, y: 1710, w: 1500, h: 150}} pushAt={wf(126, 'simulation')} hl={hls('sim59', [wf(126, 'fifty-nine')])} tag="ADS-B IN · THE NTSB'S SIMULATION">
				{() => (
					<>
						<Pop f={f} at={wf(126, 'recorded')} until={wf(126, 'fifty-nine') - 10} style={{right: 96, top: 110}}>
							<Chip text="FROM RECORDED ADS-B AND TIS-B DATA" tone={colors.ink} size={36} />
						</Pop>
						<div style={{position: 'absolute', left: 120, top: 120, opacity: vis(f, wf(126, 'sounded') - 10, ef(126) + 22)}}>
							<Readout tone={colors.cyan} sub="FIRST ALERT · BEFORE THE COLLISION">
								<Num f={f} keys={[{frame: wf(126, 'sounded') - 10, value: 0}, {frame: wf(126, 'fifty-nine') + 6, value: 59}]} fmt={(v) => `${Math.round(v)} S`} size={100} tone={colors.cyan} step />
							</Readout>
						</div>
					</>
				)}
			</Page>
			<Page f={f} page={175} start={ef(126) + 4} end={ef(127) + 22} wide={{x: 100, y: 1200, w: 1700, h: 800}} focus={{x: 190, y: 1515, w: 1500, h: 160}} pushAt={wf(127, 'approved')} hl={[...hls('crj', [wf(127, 'approved')]), ...hls('notreq2', [wf(127, 'required')])]} tag="ADS-B IN · THE CRJ700" />
			<Page f={f} page={133} start={ef(127) + 4} end={ef(128) + 20} wide={{x: 100, y: 1700, w: 1700, h: 700}} focus={{x: 150, y: 1960, w: 1580, h: 240}} pushAt={wf(128, 'transponder')} hl={hls('sqtr', [wf(128, 'setting')])} tag="PAT25 · TRANSPONDER SETTINGS">
				{() => (
					<Pop f={f} at={wf(128, 'off')} style={{right: 96, top: 110}}>
						<Chip text="ADS SQTR · OFF" tone={colors.amber} size={48} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={327} start={ef(128) + 4} end={ef(130) + 22} wide={{x: 150, y: 500, w: 1600, h: 900}} focus={{x: 340, y: 790, w: 1320, h: 150}} pushAt={wf(129, 'contribute')} hl={hls('f55', [wf(129, 'contribute'), wf(130, 'Radar')])} tag="FINDING 55" />
		</>
	);
};

// ── 15 · Six moments (S131–S132): gate 6 shuts, the 2007 → 2025 rail, all six red; the act turn ─────────────────────
const Six15: React.FC = () => {
	const f = useCurrentFrame();
	return <GateBoard f={f} start={ef(130) + 4} end={sf(133) - 8} gates={GATES} focus={[{from: 0, i: 5}]} span={[wf(131, 'two'), wf(131, 'collision')]} pulse={wf(132, 'none')} />;
};

export const act3: SceneDef[] = [
	{id: 'risk00', from: sf(72) - 24, to: sf(76) + 12, C: Risk00},
	{id: 'gate1', from: sf(76) - 8, to: ef(81) + 24, C: Gate1},
	{id: 'board2', from: ef(81) + 4, to: sf(84) + 12, C: Board2},
	{id: 'data3', from: sf(84) - 8, to: ef(86) + 24, C: Data3},
	{id: 'aria4', from: ef(86) + 4, to: MCI.gapEndFrame + 14, C: Aria4},
	{id: 'army5', from: sf(92) - 10, to: ef(93) + 22, C: Army5},
	{id: 'chart6', from: ef(93) + 4, to: ef(96) + 24, C: Chart6},
	{id: 'office7', from: ef(96) + 4, to: MUR.gapEndFrame + 14, C: Office7},
	{id: 'flow8', from: MUR.gapEndFrame - 4, to: ef(102) + 22, C: Flow8},
	{id: 'political9', from: ef(102) + 4, to: ef(106) + 24, C: Political9},
	{id: 'board10', from: ef(106) + 4, to: sf(109) + 12, C: Board10},
	{id: 'combine11', from: sf(109) - 8, to: ef(115) + 28, C: Combine11},
	{id: 'board12', from: ef(115) + 4, to: sf(118) + 12, C: Board12},
	{id: 'adsb13', from: sf(118) - 8, to: ADS.gapEndFrame + 14, C: Adsb13},
	{id: 'sim14', from: ADS.gapEndFrame - 4, to: ef(130) + 24, C: Sim14},
	{id: 'six15', from: ef(130) + 4, to: sf(133) - 6, C: Six15},
];
