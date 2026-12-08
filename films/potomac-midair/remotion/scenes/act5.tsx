import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, Footage, Honesty, Num, Page, PageHL, Pop, R as Rect, Readout, sans, T, vis} from '../kit';
import {GateBoard, GateTimes} from '../gates';
import {FourLayers, Layer} from '../layers';
import {XShot} from '../hero';
import {Cam, EAST_BANK, X, Y} from '../xsection3d';
import {ef, FILM_FRAMES, sf, wf} from '../timing';
import {SEG} from './act3';
import {SceneDef} from './types';
import R from '../data/act5_rects.json';
import R2 from '../data/r2_rects.json';

// ACT V · THE VERDICT (S166–S192) and the outro. The board meeting (the Chair, framed above the placard: role only);
// the probable cause and contributing factors whole and in the NTSB's order on p. 330 (fairness locks C16, C17, C89);
// 74 and 50; the Army's own investigation as AP reported it; what changed (p. 239, Table 11), what is still open
// (the gates again: Reuters, Congress, pending); civil aircraft too (p. 273); the sign-off on the NTSB's route map:
// 2013, then 44 days after the collision, the segment off the chart. Then the channel name, once.

const r5 = (k: keyof typeof R): Rect[] => R[k].rects;
const hls = (k: keyof typeof R, ats: number[], tone?: string): PageHL[] => r5(k).map((r, i) => ({r, at: ats[Math.min(i, ats.length - 1)], tone}));

// ── 0 · The board met (S166): the NTSB board meeting, 27 JAN 2026 (clip05), the Chair framed above the placard ─────
const Board00: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={sf(166) - 20} end={ef(166) + 20} clip="board" from={6} focus={[0.62, 0.22]} push={[1.42, 1.5]} grade="contrast(1.04) saturate(0.95) brightness(0.92)">
			<div style={{position: 'absolute', left: 96, top: 140, opacity: lead(f, wf(166, 'board'), 10)}}>
				<div style={{...T(36, {color: colors.ink, fontWeight: 700}), background: 'rgba(10,13,18,0.85)', borderLeft: `4px solid ${colors.cyan}`, padding: '8px 16px 6px', whiteSpace: 'nowrap'}}>NTSB CHAIR</div>
			</div>
			<Pop f={f} at={wf(166, 'twenty-seventh')} style={{left: 96, top: 214}}>
				<Chip text="BOARD MEETING · 27 JAN 2026" tone={colors.ink} size={36} />
			</Pop>
			<Pop f={f} at={wf(166, 'probable')} style={{left: 96, top: 280}}>
				<Chip text="THE VOTE: PROBABLE CAUSE" tone={colors.amber} size={36} />
			</Pop>
		</Footage>
	);
};

// ── 1 · Probable cause, in the NTSB's order (S167–S173), PDF p. 330 ─────────────────────────────────────────────────
const Cause01: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={330} start={ef(166) + 4} end={ef(170) + 18} wide={{x: 150, y: 200, w: 1600, h: 1000}} focus={{x: 190, y: 370, w: 1500, h: 280}} pushAt={wf(167, 'begins')} hl={[...hls('pc1', [wf(167, 'placement'), wf(167, 'approach')]), ...hls('pc2', [wf(168, 'regularly'), wf(168, 'data')]), ...hls('pc3', [wf(169, 'act'), wf(169, 'collision')]), ...hls('pc4', [wf(170, 'overreliance')])]} tag="3.2 · PROBABLE CAUSE">
				{() => (
					<Pop f={f} at={wf(167, 'F')} style={{right: 96, top: 110}}>
						<Chip text="1 · THE FAA" tone={colors.amber} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={330} start={ef(170) + 4} end={ef(173) + 18} wide={{x: 190, y: 370, w: 1500, h: 280}} focus={{x: 190, y: 640, w: 1500, h: 430}} pushAt={wf(171, 'causal')} hl={[...hls('pc5', [wf(171, 'helicopter'), wf(171, 'separation')]), ...hls('pc6', [wf(172, 'tower'), wf(172, 'workload'), wf(172, 'combined')]), ...hls('pc7', [wf(173, "Army's"), wf(173, 'tolerances'), wf(173, 'altimeters')])]} tag="3.2 · PROBABLE CAUSE">
				{() => (
					<>
						<Pop f={f} at={wf(171, 'helicopter')} until={sf(172) - 4} style={{right: 96, top: 110}}>
							<Chip text="2 · THE HELICOPTER CREW" tone={colors.amber} size={36} />
						</Pop>
						<Pop f={f} at={wf(172, 'tower')} until={sf(173) - 4} style={{right: 96, top: 110}}>
							<Chip text="3 · THE TOWER TEAM" tone={colors.amber} size={36} />
						</Pop>
						<Pop f={f} at={wf(173, "Army's")} style={{right: 96, top: 110}}>
							<Chip text="4 · THE ARMY" tone={colors.amber} size={36} />
						</Pop>
					</>
				)}
			</Page>
		</>
	);
};

// ── 2 · Contributing factors (S174–S176), the same page; 74 findings, 50 recommendations (S177–S178), p. 343 ────────
const Factors02: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={330} start={ef(173) + 4} end={ef(176) + 18} wide={{x: 190, y: 640, w: 1500, h: 430}} focus={{x: 300, y: 1270, w: 1420, h: 440}} pushAt={wf(174, 'contributing')} hl={[...hls('cf2', [wf(174, 'unsustainable'), wf(174, 'scheduling')]), ...hls('cf4', [wf(175, 'failure'), wf(175, 'recommendations')]), ...hls('cf3', [wf(176, 'fully')])]} tag="3.2 · CONTRIBUTING FACTORS" />
			<Page f={f} page={343} start={ef(176) + 4} end={ef(178) + 24} wide={{x: 150, y: 950, w: 1600, h: 500}} focus={{x: 190, y: 1100, w: 1500, h: 200}} pushAt={wf(177, 'findings')} hl={hls('f74', [wf(177, 'Seventy-four'), wf(178, 'Fifty')])} tag="BOARD MEMBER STATEMENT">
				{() => (
					<div style={{position: 'absolute', left: 120, top: 110, display: 'flex', gap: 24}}>
						<div style={{opacity: lead(f, wf(177, 'Seventy-four') - 8, 8)}}>
							<Readout tone={colors.amber} sub="FINDINGS">
								<Num f={f} keys={[{frame: wf(177, 'Seventy-four') - 8, value: 0}, {frame: wf(177, 'findings'), value: 74}]} fmt={(v) => String(Math.round(v))} size={96} tone={colors.amber} step />
							</Readout>
						</div>
						<div style={{opacity: lead(f, wf(178, 'Fifty') - 8, 8)}}>
							<Readout tone={colors.amber} sub="RECOMMENDATIONS">
								<Num f={f} keys={[{frame: wf(178, 'Fifty') - 8, value: 0}, {frame: wf(178, 'recommendations'), value: 50}]} fmt={(v) => String(Math.round(v))} size={96} tone={colors.amber} step />
							</Readout>
						</div>
					</div>
				)}
			</Page>
		</>
	);
};

// ── 3 · The Army's own investigation (S179–S180): Act II's four layers, every gap lit; attributed to AP ─────────────
const LAYERS = (a: number): Layer[] => [
	{name: 'THE CEILING', sub: 'ROUTE 4 · AT OR BELOW 200 FT (61 m)', at: a, tone: colors.red},
	{name: 'THE EYE', sub: 'PILOT-APPLIED VISUAL SEPARATION', at: a + 8, tone: colors.red},
	{name: 'THE CONTROLLER', sub: 'A TOWER POSITION FOR HELICOPTERS', at: a + 16, tone: colors.red},
	{name: 'TCAS', sub: 'COLLISION AVOIDANCE, IN THE JET', at: a + 24, tone: colors.red},
];
const Army03: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<FourLayers f={f} start={ef(178) + 4} end={ef(180) + 22} layers={LAYERS(sf(179))} gapsAt={wf(180, 'breakdowns')} tilt={[56, 50]} />
			<div style={{position: 'absolute', inset: 0, opacity: vis(f, ef(178) + 10, ef(180) + 8)}}>
				<Pop f={f} at={wf(179, 'Army')} style={{left: 96, top: 110}}>
					<Chip text="US ARMY INVESTIGATION · RELEASED 08 OCT 2026" tone={colors.ink} size={36} />
				</Pop>
				<Pop f={f} at={wf(180, 'Associated')} style={{left: 96, top: 176}}>
					<Chip text="AS REPORTED BY THE ASSOCIATED PRESS" tone={colors.ink} size={30} />
				</Pop>
			</div>
		</>
	);
};

// ── 4 · What changed (S181–S184): p. 239, the restrictions; Table 11, 30 an hour (PDF p. 105) ───────────────────────
const Changed04: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Page f={f} page={239} start={ef(180) + 4} end={ef(182) + 18} wide={{x: 150, y: 1350, w: 1600, h: 700}} focus={{x: 190, y: 1560, w: 1500, h: 160}} pushAt={wf(182, 'collision')} hl={hls('restrict', [wf(182, 'restricted'), wf(182, 'National')])} tag="WHAT THE FAA DID">
				{() => (
					<Pop f={f} at={wf(181, 'changed')} style={{right: 96, top: 110}}>
						<Chip text="AFTER 29 JAN 2025" tone={colors.ink} size={36} />
					</Pop>
				)}
			</Page>
			<Page f={f} page={105} start={ef(182) + 4} end={ef(184) + 22} wide={{x: 150, y: 1200, w: 1600, h: 600}} focus={{x: 200, y: 1320, w: 1200, h: 360}} pushAt={wf(183, 'lowered')} hl={[...hls('t11', [wf(183, 'Twenty-three')]), {r: {x: 300, y: 1606, w: 990, h: 44}, at: wf(183, 'thirty')}]} tag="TABLE 11 · DCA ARRIVAL RATES AS OF 21 FEB 2025">
				{() => (
					<>
						<Pop f={f} at={wf(183, 'temporary')} style={{right: 96, top: 110}}>
							<Chip text="21 FEB 2025 · TEMPORARY" tone={colors.ink} size={36} />
						</Pop>
						<div style={{position: 'absolute', left: 120, top: 640, opacity: vis(f, wf(183, 'thirty') - 8, ef(184) + 22)}}>
							<Readout tone={colors.amber} sub="RUNWAY 1 · ARRIVALS AN HOUR">
								<Num f={f} keys={[{frame: wf(183, 'thirty') - 8, value: 36}, {frame: wf(183, 'hour'), value: 30}]} fmt={(v) => String(Math.round(v))} size={96} tone={colors.amber} step />
							</Readout>
						</div>
						<Pop f={f} at={wf(184, 'thirty-two')} style={{left: 120, top: 860}}>
							<Chip text="ASKED FOR IN MAY 2023: 32 · TABLE 10" tone={colors.ink} size={30} />
						</Pop>
					</>
				)}
			</Page>
		</>
	);
};

// ── 5 · What is still open (S185–S188): the six gates again, all shut; 11 of 33; ten cities; Congress, pending ─────
const SHUT: GateTimes = Array.from({length: 6}, () => ({open: 0, shut: 1}));
const Open05: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<GateBoard f={f} start={ef(184) + 4} end={ef(188) + 22} gates={SHUT} focus={[{from: 0, i: undefined}, {from: wf(185, 'position'), i: 5}, {from: wf(186, 'helicopter'), i: 0}, {from: wf(187, 'agreement'), i: 5}]} pulse={wf(185, 'unacceptable')}>
			<div style={{position: 'absolute', right: 96, top: 96, opacity: vis(f, wf(185, 'eleven') - 8, ef(186) + 10)}}>
				<Readout tone={colors.red} sub="FAA RESPONSES CLASSIFIED UNACCEPTABLE">
					<Num f={f} keys={[{frame: wf(185, 'eleven') - 8, value: 0}, {frame: wf(185, 'eleven') + 10, value: 11}]} fmt={(v) => `${Math.round(v)} OF 33`} size={84} tone={colors.red} step />
				</Readout>
			</div>
			<Pop f={f} at={wf(185, 'Reuters')} until={ef(186) + 4} style={{right: 96, top: 300}}>
				<Chip text="NTSB · SEP 2026 · AS REPORTED BY REUTERS" tone={colors.ink} size={30} />
			</Pop>
			<Pop f={f} at={wf(187, 'seventeenth')} style={{right: 96, top: 96}}>
				<Chip text="17 NOV 2026 · ADS-B IN · AGREEMENT IN PRINCIPLE" tone={colors.amber} size={36} />
			</Pop>
			<Pop f={f} at={wf(187, 'Congress')} style={{right: 96, top: 162}}>
				<Chip text="SENATE COMMERCE COMMITTEE RELEASE" tone={colors.ink} size={30} />
			</Pop>
			<Pop f={f} at={wf(188, 'law')} style={{right: 96, top: 222}}>
				<Chip text="STATUS · PENDING" tone={colors.red} size={36} />
			</Pop>
		</GateBoard>
	);
};

// ── 5a · Thirty-three to the FAA (S185, picture gate r1 #9): the report's recommendations page, then the board ────
const Recs05a: React.FC = () => {
	const f = useCurrentFrame();
	return <Page f={f} page={331} start={ef(184) + 4} end={wf(185, 'reported') + 4} wide={{x: 100, y: 200, w: 1700, h: 900}} focus={{x: 180, y: 520, w: 1500, h: 200}} pushAt={wf(185, 'recommendations')} hl={R2.p331faa.rects.map((r) => ({r, at: wf(185, 'went')}))} tag="§4.1 · NEW RECOMMENDATIONS · TO THE FAA" />;
};

// ── 5b · Ten cities (S186, picture gate r1 #9): the NTSB animation's route map under the Reuters-reported review ────
const Routes05b: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Footage f={f} start={wf(186, 'reporting') - 6} end={ef(186) + 8} clip="routes" from={20} focus={[0.55, 0.55]} push={[1.0, 1.08]}>
			<Pop f={f} at={wf(186, 'reporting')} style={{left: 96, top: 860}}>
				<Chip text="FAA ROUTE REVIEW · AS REPORTED BY REUTERS" tone={colors.ink} size={30} />
			</Pop>
			<Pop f={f} at={wf(186, 'ten')} style={{left: 96, top: 920}}>
				<Chip text="HELICOPTER ROUTES · 10 CITIES" tone={colors.amber} size={36} />
			</Pop>
		</Footage>
	);
};

// ── 6 · Civil aircraft too (S189–S190), PDF p. 273 ──────────────────────────────────────────────────────────────────
const Civil06: React.FC = () => {
	const f = useCurrentFrame();
	return <Page f={f} page={273} start={ef(188) + 4} end={ef(190) + 20} wide={{x: 150, y: 1450, w: 1600, h: 500}} focus={{x: 190, y: 1660, w: 1500, h: 150}} pushAt={wf(189, 'tolerances')} hl={hls('civil', [wf(189, 'unique'), wf(190, 'civil')])} tag="§2.1 · THE ALTIMETER TOLERANCES" />;
};

// ── 7 · The sign-off (S191–S192): the NTSB's route map; 2013's proposal east; 44 days after, the segment off ────────
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(' ');
const PROP: [number, number][] = SEG.map(([x, y]) => [x + 120, y]);
const OFF = wf(192, 'off');
const SignOff07: React.FC = () => {
	const f = useCurrentFrame();
	const start = ef(190) + 4;
	const end = wf(192, 'chart') + 50;
	const k = tween(f, start, end, 1.25, 1.34, ease.camera);
	const kp = interpolate(f, [wf(191, 'proposed') - 8, wf(191, 'moving') + 12], [0, 1], clamp);
	const lit = lead(f, wf(191, 'part'), 12);
	const gone = interpolate(f, [OFF - 10, OFF + 24], [0, 1], clamp);
	return (
		<Footage f={f} start={start} end={end} clip="routes" from={53} rate={0.3} focus={[0.58, 0.68]} push={[1.25, 1.34]}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${k.toFixed(4)})`, transformOrigin: '58% 68%'}}>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{lit > 0 ? <polyline points={pts(SEG)} fill="none" stroke={gone > 0.5 ? colors.red : colors.amber} strokeWidth={10} opacity={lit * (1 - gone)} /> : null}
					{gone > 0 && gone < 1 ? <line x1={SEG[0][0] - 40} y1={SEG[0][1]} x2={SEG[3][0] + 40} y2={SEG[3][1]} stroke={colors.red} strokeWidth={6} opacity={1 - gone * 0.6} /> : null}
					{kp > 0 ? <polyline points={pts(PROP)} fill="none" stroke={colors.amber} strokeWidth={6} strokeDasharray="22 14" opacity={0.85 * (1 - gone * 0.4)} pathLength={1} style={{strokeDasharray: `${kp} 1`}} /> : null}
				</svg>
			</div>
			<Pop f={f} at={wf(191, 'thirteen')} style={{left: 96, top: 330}}>
				<Chip text="2013 · PROPOSED · NTSB P. 48" tone={colors.amber} size={36} />
			</Pop>
			<Pop f={f} at={wf(192, 'Forty-four')} style={{left: 96, top: 396}}>
				<Chip text="14 MAR 2025 · REMOVED FROM THE CHARTS · NTSB P. 239" tone={colors.red} size={36} />
			</Pop>
			<Honesty text="ILLUSTRATION · AFTER NTSB PP. 48, 239" o={lead(f, wf(191, 'part'), 10)} style={{left: 96, bottom: 110, fontSize: 30, borderWidth: 1}} />
		</Footage>
	);
};

// ── 8 · The last frame: the cross-section, the Route 4 ceiling gone; the channel name, once ─────────────────────────
const CAM_END: Cam = {pos: [X(3500), Y(300), 84], look: [X(3500), Y(200), 0], fov: 32};
const Outro08: React.FC = () => {
	const f = useCurrentFrame();
	const a = wf(192, 'chart');
	const nameAt = ef(192) + 24;
	const k = lead(f, nameAt, 24);
	return (
		<>
			<XShot f={f} start={a - 10} end={FILM_FRAMES + 30} inF={30} cams={[{frame: a - 10, cam: CAM_END}, {frame: FILM_FRAMES, cam: {...CAM_END, pos: [X(3500), Y(310), 96]}}]} state={(fr) => ({jetFt: 5600, jet: 0, heliFt: EAST_BANK, heli: 0, heliAlt: 200, rotor: 0, ceiling: 1 - lead(fr, a + 20, 40), corridor: 1 - lead(fr, a + 20, 40), grid: 0.4})} label="" />
			{k > 0 ? (
				<div style={{position: 'absolute', inset: 0, background: `rgba(10,13,18,${(0.55 * k).toFixed(3)})`}}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', opacity: k, fontFamily: sans, fontWeight: 700, fontSize: 64, letterSpacing: 14, color: colors.ink, transform: `translateY(${((1 - k) * 12).toFixed(1)}px)`}}>MARGIN OF ERROR</div>
				</div>
			) : null}
		</>
	);
};

export const act5: SceneDef[] = [
	{id: 'board00', from: sf(166) - 20, to: ef(166) + 22, C: Board00},
	{id: 'cause01', from: ef(166) + 4, to: ef(173) + 20, C: Cause01},
	{id: 'factors02', from: ef(173) + 4, to: ef(178) + 26, C: Factors02},
	{id: 'army03', from: ef(178) + 4, to: ef(180) + 24, C: Army03},
	{id: 'changed04', from: ef(180) + 4, to: ef(184) + 24, C: Changed04},
	{id: 'open05', from: ef(184) + 4, to: ef(188) + 24, C: Open05},
	{id: 'recs05a', from: ef(184) + 4, to: wf(185, 'reported') + 6, C: Recs05a},
	{id: 'routes05b', from: wf(186, 'reporting') - 6, to: ef(186) + 10, C: Routes05b},
	{id: 'civil06', from: ef(188) + 4, to: ef(190) + 22, C: Civil06},
	{id: 'signoff07', from: ef(190) + 4, to: wf(192, 'chart') + 52, C: SignOff07},
	{id: 'outro08', from: wf(192, 'chart') - 10, to: FILM_FRAMES, C: Outro08},
];
