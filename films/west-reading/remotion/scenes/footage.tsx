import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {BracketLock, lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, Tee3D} from '../tee3d';
import {Chip, Pop, T, media, vis} from '../kit';
import {Clip, Photo, photoPt, Recon} from '../shared';
import {sf, wf} from '../timing';
import {SceneDef} from './types';
import {SfxName} from '../../../../lib/remotion/sfx';
import {ValveBar} from './act4b';

// Real footage from the NTSB board meeting of 10 DEC 2024 (public domain; media_manifest.csv), and lit 3D beats, laid
// over the document runs so no run of pages passes 20 s (slide_audit, PLAYBOOK §6.8). Each overlay covers whole
// sentences; the board's footage is shown as the board at work, never as if anyone on it speaks our words. The staff
// slides are shown only for their photographs (the steam pipe close-up; the 2021 tee; the collapsed and exemplar balls).

const W = 1920;
const H = 1080;
const BOARD = 'NTSB BOARD MEETING · 10 DEC 2024';

const Over: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: vis(f, from, to, 10, 10), background: colors.void}}>{children}</AbsoluteFill>;
};

const PopAt: React.FC<{at: number; text: string; tone?: string; top?: number; size?: number}> = ({at, text, tone = colors.amber, top = 120, size = 32}) => {
	const f = useCurrentFrame();
	return (
		<Pop f={f} at={at} style={{left: 96, top}}>
			<Chip text={text} tone={tone} size={size} style={{background: 'rgba(10,13,18,0.9)'}} />
		</Pop>
	);
};

// a lit 3D beat: the street cut seen wide, drifting
const Street: React.FC<{from: number; to: number; steam?: number; cam0: Cam; cam1: Cam; intact?: boolean}> = ({from, to, steam = 0, cam0, cam1, intact = false}) => {
	const f = useCurrentFrame();
	const t = tween(f, from, to, 0, 1, ease.camera);
	const mix = (a: number[], b: number[]): [number, number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
	const cam: Cam = {pos: mix(cam0.pos, cam1.pos), look: mix(cam0.look, cam1.look), fov: cam0.fov};
	return (
		<>
			<Tee3D width={W} height={H} cam={cam} cap={intact ? 1 : 0} crack={intact ? 0 : 1} newTee={1} ball={intact ? 1 : 0} soil={1} asphalt={0} steamLit={steam} heat={0.2 + 0.5 * steam} exposure={1.4} />
			<Recon />
		</>
	);
};

// one angle each, so the street never returns as the same shot (picture gate r1, item 10)
const LOW_A: Cam = {pos: [-52, 7, -34], look: [-8, 6, 6], fov: 36};
const LOW_B: Cam = {pos: [-42, 6, -28], look: [-6, 6, 6], fov: 36};
const TOP_A: Cam = {pos: [-16, 58, -34], look: [-14, 2, 6], fov: 38};
const TOP_B: Cam = {pos: [-12, 46, -30], look: [-12, 2, 6], fov: 38};
const EAST_A: Cam = {pos: [30, 16, -48], look: [-8, 7, 6], fov: 36};
const EAST_B: Cam = {pos: [20, 13, -40], look: [-8, 7, 6], fov: 36};
const TEE_A: Cam = {pos: [-9, 9, -24], look: [0, 3, 0], fov: 34};
const TEE_B: Cam = {pos: [-4, 6, -15], look: [0, 3, 0], fov: 34};
const R = (s: number, e: number): {from: number; to: number} => ({from: sf(s) - 12, to: e});

// ── open, sentence 7: the steam pipe, the NTSB's own close-up ─────────────────────────────────────────────────────
const O7 = R(7, sf(8) - 12);
const FtPipe: React.FC = () => (
	<Over {...O7}>
		<Clip src="board_slides.mp4" from={O7.from} to={O7.to} at={52} crop={[150, 100, 980, 551]} z0={1.0} z1={1.08} credit={`${BOARD} · NTSB PHOTO, PALMER'S STEAM PIPE`} />
		<PopAt at={wf(7, 'steam')} text="PALMER'S STEAM PIPE · AFTER THE EXPLOSION" />
	</Over>
);

// ── 104–105: the 2021 tee and the crack in the main under it ────────────────────────────────────────────────────
const O104 = R(104, sf(106) - 12);
const FtMain: React.FC = () => (
	<Over {...O104}>
		<Clip src="board_slides.mp4" from={O104.from} to={O104.to} at={3} crop={[18, 212, 480, 270]} z0={1.0} z1={1.03} credit={`${BOARD} · NTSB PHOTO, THE 2021 TEE`} />
		<PopAt at={wf(105, 'new')} text="THE 2021 TEE ON THE MAIN" />
		<PopAt at={wf(105, 'half')} text="1 · CRACK IN THE MAIN · 0.39 IN (1 cm)" top={186} />
	</Over>
);

// ── 112: the collapsed ball beside an exemplar ────────────────────────────────────────────────────────────────
const O112 = R(112, sf(113) - 12);
const FtBall: React.FC = () => (
	<Over {...O112}>
		<Clip src="board_slides.mp4" from={O112.from} to={O112.to} at={8} crop={[560, 180, 680, 383]} z0={1.0} z1={1.07} credit={`${BOARD} · NTSB PHOTO`} />
		<PopAt at={wf(112, 'seam')} text="3 · THE MARKER BALL" />
		<PopAt at={wf(112, 'collapsed')} text="COLLAPSED (LEFT) · EXEMPLAR (RIGHT)" top={186} />
	</Over>
);

// ── 117–118: the gas path held; ignition not determined; the fire department hears it ─────────────────────────────
const O117 = R(117, sf(118) - 12);
const G_B: Cam = {pos: [-26, 18, -52], look: [-28, 9, 8], fov: 36};
const G_C: Cam = {pos: [-30, 26, -70], look: [-26, 8, 8], fov: 38};
const FtIgn: React.FC = () => (
	<Over {...O117}>
		<Street from={O117.from} to={O117.to} cam0={G_B} cam1={G_C} />
		<PopAt at={wf(117, 'unknown')} text="IGNITION SOURCE · NOT DETERMINED · NTSB" tone={colors.ink} />
	</Over>
);

// ── 120 (to "closed") and 123: the valve clock on the dark, the street below ──────────────────────────────────
const O120 = R(120, wf(120, 'closed') - 12);
const O123 = R(123, sf(124) - 12);
const Clock: React.FC<{from: number; to: number}> = ({from, to}) => {
	const f = useCurrentFrame();
	return (
		<Over from={from} to={to}>
			<Aerial creditTop from={from} to={to} z0={from === O120.from ? 2.2 : 4.6} z1={from === O120.from ? 3.4 : 3.5} />
			<ValveBar f={f} o={1} />
		</Over>
	);
};
const FtClockA: React.FC = () => <Clock {...O120} />;
const FtClockB: React.FC = () => <Clock {...O123} />;

// ── 124–125a: the board ────────────────────────────────────────────────────────────────────────────────────
const O124 = R(124, wf(125, 'effectively') - 30);
const FtDais: React.FC = () => (
	<Over {...O124}>
		<Clip src="board_dais.mp4" from={O124.from} to={O124.to} at={10} crop={[80, 60, 1120, 630]} z0={1.0} z1={1.06} credit={BOARD} />
		<PopAt at={wf(125, 'found')} text="NTSB FINDING 21" tone={colors.ink} />
	</Over>
);

// ── 126: the chair; the probable cause names its parts ──────────────────────────────────────────────────────
const O126 = R(126, wf(127, 'movement') + 6);
const FtChair: React.FC = () => (
	<Over {...O126}>
		<Clip src="board_chair.mp4" from={O126.from} to={O126.to} at={20} crop={[300, 40, 760, 428]} z0={1.0} z1={1.07} credit={`${BOARD} · THE CHAIR`} />
		<PopAt at={wf(126, 'probable')} text="NTSB PROBABLE CAUSE · ADOPTED 10 DEC 2024" tone={colors.ink} />
		<PopAt at={wf(126, 'degraded')} text="THE RETIRED 1982 TEE" top={186} />
		<PopAt at={wf(126, 'steam')} text="PALMER'S STEAM PIPE" top={240} />
	</Over>
);

// ── 130: investigators at the staff table ─────────────────────────────────────────────────────────────────────
const O130 = R(130, wf(131, 'some') - 12);
const FtStaff: React.FC = () => (
	<Over {...O130}>
		<Aerial from={O130.from} to={O130.to} z0={3.7} z1={4.5} sites={[{label: 'BUILDING 2', at: wf(130, 'employees'), box: B2BOX, tone: 'amber'}, {label: 'BUILDING 1', at: wf(130, 'employees'), box: B1BOX, tone: 'cyan'}]} />
		<PopAt at={wf(130, 'chief')} text="PALMER'S CEO · TO THE NTSB" tone={colors.ink} />
	</Over>
);
// the survivor was in the other building, the one that exploded (p. 62): the picture says which
const O131 = {from: wf(131, 'survivor') - 24, to: sf(132) - 12};
const FtSurvivor: React.FC = () => (
	<Over {...O131}>
		<Aerial from={O131.from} to={O131.to} z0={4.4} z1={5.4} aim1={BLDG2} sites={[{label: 'BUILDING 2', at: O131.from + 14, box: B2BOX, tone: 'amber'}]} />
		<PopAt at={wf(131, 'survivor')} text="A BUILDING 2 SURVIVOR · TO THE NTSB" tone={colors.ink} />
	</Over>
);

// ── 94–95: Palmer's pipe, on the NTSB's photograph of the excavation of 26 APR 2023 (Fig. 11, p. 27) ─────────────────────
const O94 = R(94, wf(95, 'boiler') + 40);
const FtPalmers: React.FC = () => (
	<Over {...O94}>
		<Photo src={media('fig11_dig.png')} iw={1434} ih={737} from={O94.from - 14} to={O94.to + 10} focus={[0.5, 0.5]} z0={0.915} z1={0.97} credit="NTSB PIR-25-01 · FIG. 11 · EXCAVATED 26 APR 2023" creditStyle={{right: undefined, left: 96}} />
		<PopAt at={wf(94, "palmer's")} text="PALMER'S STEAM PIPE" top={60} />
	</Over>
);

// ── 133: the board's recommendation to Palmer ───────────────────────────────────────────────────────────────
const O133 = R(133, sf(134) - 12);
const FtRec: React.FC = () => (
	<Over {...O133}>
		<Clip src="board_dais.mp4" from={O133.from} to={O133.to} at={40} crop={[200, 70, 900, 506]} z0={1.0} z1={1.06} credit={BOARD} />
		<PopAt at={wf(133, 'asked')} text="NTSB RECOMMENDATION P-25-18 · TO PALMER" />
	</Over>
);

// ── 134: Palmer's statement, over the street ───────────────────────────────────────────────────────────────
const O134 = R(134, sf(135) - 12);
const FtStatement: React.FC = () => (
	<Over {...O134}>
		<Aerial from={O134.from} to={O134.to} z0={3.5} z1={3.05} />
		<PopAt at={wf(134, 'said')} text="R.M. PALMER · PUBLIC STATEMENT AFTER THE REPORT" tone={colors.ink} size={36} />
	</Over>
);

// ── 135–136: OSHA's proposed penalties ──────────────────────────────────────────────────────────────────────
const O135 = R(135, sf(137) - 12);
const FtOsha: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Over {...O135}>
			<Street from={O135.from} to={O135.to} cam0={TOP_A} cam1={TOP_B} />
			<div style={{position: 'absolute', inset: 0, background: 'rgba(10,13,18,0.55)'}} />
			<Recon />
			<PopAt at={wf(135, 'osha')} text="OSHA · THE US FEDERAL WORKPLACE SAFETY AGENCY" tone={colors.ink} />
			<div style={{position: 'absolute', left: 96, top: 300, opacity: lead(f, wf(135, 'fortyfour') - 10, 10)}}>
				<div style={T(30, {color: colors.ink})}>OSHA PROPOSED PENALTIES · OCT 2023</div>
				<div style={T(150, {fontWeight: 700, color: colors.amber, fontVariantNumeric: 'tabular-nums'})}>$44,483</div>
				<div style={{marginTop: 12, opacity: lead(f, wf(136, 'contested'), 10)}}>
					<Chip text="PALMER CONTESTED THE CITATIONS" tone={colors.amber} size={36} />
				</div>
			</div>
		</Over>
	);
};

// ── 140: the investigation side ─────────────────────────────────────────────────────────────────────────────
const O140 = R(140, sf(141) - 12);
const FtInvest: React.FC = () => (
	<Over {...O140}>
		<Clip src="board_room.mp4" from={O140.from} to={O140.to} at={40} crop={[0, 40, 1280, 720]} z0={1.08} z1={1.0} credit={`${BOARD} · NTSB STAFF`} />
		<PopAt at={wf(140, 'causes')} text="CAUSES, NOT FAULT" tone={colors.ink} />
	</Over>
);

// ── 143: the board accepts the bulletin ───────────────────────────────────────────────────────────────────────
const O143 = R(143, sf(144) - 12);
const FtAccept: React.FC = () => (
	<Over {...O143}>
		<Clip src="board_dais.mp4" from={O143.from} to={O143.to} at={60} crop={[0, 40, 1280, 720]} z0={1.0} z1={1.08} credit={BOARD} />
		<PopAt at={wf(143, 'january')} text="PHMSA ADB-2026-01 · 23 JAN 2026" tone={colors.ink} />
		<PopAt at={wf(143, 'accepted')} text="NTSB · CLOSED, ACCEPTABLE ACTION · 22 APR 2026" tone={colors.cyan} top={186} size={28} />
	</Over>
);

// ── 146 and 149–150: the buried plastic, and heat ─────────────────────────────────────────────────────────────
const O146 = R(146, sf(147) - 12);
const FtEstimate: React.FC = () => (
	<Over {...O146}>
		<Street from={O146.from} to={O146.to} cam0={TOP_B} cam1={TOP_A} />
		<PopAt at={wf(146, 'estimate')} text="UGI'S OWN ESTIMATE · NTSB TABLE 3" />
	</Over>
);
const O149 = R(149, sf(151) - 12);
const FtHeat: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Over {...O149}>
			<Street from={O149.from} to={O149.to} cam0={LOW_B} cam1={LOW_A} steam={lead(f, wf(150, 'heat'), 16)} />
			<PopAt at={wf(149, 'counted')} text="COUNTED BY MATERIAL AND DATE" tone={colors.ink} />
			<PopAt at={wf(150, 'near')} text="NEAR HEAT · NOT IN THE TABLE" tone={colors.red} top={186} />
		</Over>
	);
};


// ── 16: into the basement (Act I) ──────────────────────────────────────────────────────────────────────────
const O16 = R(16, sf(17) - 12);
const B_A: Cam = {pos: [-30, 22, -40], look: [-38, 13, 6], fov: 34};
const B_B: Cam = {pos: [-36, 18, -30], look: [-42, 12, 10], fov: 34};
const FtBasement: React.FC = () => (
	<Over {...O16}>
		<Street from={O16.from} to={O16.to} intact cam0={B_A} cam1={B_B} />
		<PopAt at={wf(16, 'four')} text="4:54 P.M." tone={colors.amber} size={36} />
		<PopAt at={wf(16, 'basement')} text="TOWARD THE BUILDING 2 BASEMENT" tone={colors.ink} top={186} />
	</Over>
);

// ── 50 and 53 (Act II): the buried plastic itself ────────────────────────────────────────────────────────────
const P_A: Cam = {pos: [-6, 9, -26], look: [-2, 4, 2], fov: 34};
const P_B: Cam = {pos: [2, 8, -22], look: [2, 4, 2], fov: 34};
const O50 = R(50, sf(51) - 12);
const FtBulletins: React.FC = () => (
	<Over {...O50}>
		<Street from={O50.from} to={O50.to} intact cam0={P_A} cam1={P_B} />
		<PopAt at={wf(50, 'four')} text="4 FEDERAL ADVISORY BULLETINS" tone={colors.amber} />
	</Over>
);
const O53 = R(53, sf(54) - 12);
const FtRank: React.FC = () => (
	<Over {...O53}>
		<Street from={O53.from} to={O53.to} intact cam0={LOW_A} cam1={LOW_B} />
		<PopAt at={wf(53, 'threats')} text="EACH OPERATOR RANKS ITS OWN THREATS" tone={colors.ink} />
	</Over>
);

// ── 56–57 (Act II): the safety board weighs UGI's study ──────────────────────────────────────────────────────
const O56 = R(56, sf(58) - 12);
const FtWeigh: React.FC = () => (
	<Over {...O56}>
		<Clip src="board_dais.mp4" from={O56.from} to={O56.to} at={22} crop={[200, 70, 900, 506]} z0={1.06} z1={1.0} credit={BOARD} />
		<PopAt at={wf(57, 'caps')} text="NTSB · NOT THE ONLY RISK" tone={colors.ink} />
	</Over>
);

// ── 62 (Act III): the private line ──────────────────────────────────────────────────────────────────────────
const O62 = R(62, sf(63) - 12);
const S_A: Cam = {pos: [-36, 22, -26], look: [-23, 15.5, 6], fov: 34};
const S_B: Cam = {pos: [-30, 18, -18], look: [-22, 15, 4], fov: 34};
const FtPrivate: React.FC = () => (
	<Over {...O62}>
		<Street from={O62.from} to={O62.to} intact cam0={S_A} cam1={S_B} steam={0.5} />
		<PopAt at={wf(62, 'state')} text="PALMER'S PRIVATE STEAM LINE" tone={colors.amber} />
	</Over>
);

// ── 75 (Act III): "a member of the public" ──────────────────────────────────────────────────────────────────
const O75 = R(75, sf(76) - 12);
const FtPublic: React.FC = () => (
	<Over {...O75}>
		<Clip src="board_dais.mp4" from={O75.from} to={O75.to} at={50} crop={[0, 40, 1280, 720]} z0={1.0} z1={1.07} credit={BOARD} />
	</Over>
);

// ── 72, 74, 77 (Act III): UGI's statement; the investigation; the regulator otherwise responsive ───────────────────
const O72 = R(72, sf(73) - 12);
const FtUgi: React.FC = () => (
	<Over {...O72}>
		<Street from={O72.from} to={O72.to} cam0={EAST_A} cam1={EAST_B} intact />
		<PopAt at={wf(72, 'said')} text="UGI · STATEMENT AFTER THE NTSB REPORT" tone={colors.ink} />
	</Over>
);
const O74 = R(74, sf(75) - 12);
const FtWithheld: React.FC = () => (
	<Over {...O74}>
		<Clip src="board_room.mp4" from={O74.from} to={O74.to} at={31.2} crop={[0, 40, 1280, 720]} z0={1.0} z1={1.08} credit={`${BOARD} · NTSB STAFF`} />
		<PopAt at={wf(74, 'declined')} text="PA PUC · INSPECTION REPORTS WITHHELD" tone={colors.amber} />
	</Over>
);
const O77 = R(77, sf(78) - 12);
const FtResponsive: React.FC = () => (
	<Over {...O77}>
		<Clip src="board_dais.mp4" from={O77.from} to={O77.to} at={66} crop={[470, 90, 520, 292]} z0={1.0} z1={1.08} credit={BOARD} />
	</Over>
);

// ── 3 and 21: the place itself, from the air, ten months before (USGS / USDA NAIP, 17 MAY 2022, public domain) ───────────
const AERIAL = 'AERIAL PHOTOGRAPH · 17 MAY 2022, BEFORE THE EXPLOSION · USGS / USDA NAIP';
const RATIO = 1500 / 420; // the two exports share a centre: 1,500 and 420 map metres wide
// Points in usgs_site.jpg (2560 x 1440). Building 2 is the southern roof on South 2nd Avenue, just north of Cherry Street; the
// roofs north of it are the neighbouring apartment building (NTSB Figs. 1, 2 and 6, compared with this photograph)
const PLANT: [number, number] = [1500, 470];
const BLDG2: [number, number] = [1470, 300];
type Site = {label: string; at: number; box: [number, number, number, number]; tone: 'amber' | 'cyan' | 'red'};
const B2BOX: Site['box'] = [1376, 184, 1566, 410];
const B1BOX: Site['box'] = [1276, 428, 1736, 856];
const Aerial: React.FC<{from: number; to: number; z0: number; z1: number; creditTop?: boolean; aim0?: [number, number]; aim1?: [number, number]; sites?: Site[]}> = ({from, to, z0, z1, creditTop = false, aim0 = PLANT, aim1 = PLANT, sites = []}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = tween(f, from, to, 0, 1, ease.camera);
	const z = z0 * (z1 / z0) ** t;
	const px = (0.75 * z) / RATIO; // screen px per site-image px
	const lim = (v: number, half: number): number => Math.max(-half * (z - 1), Math.min(half * (z - 1), v));
	const ox = lim((aim0[0] + (aim1[0] - aim0[0]) * t - 1280) * px, W / 2);
	const oy = lim((aim0[1] + (aim1[1] - aim0[1]) * t - 720) * px, H / 2);
	const at = (x: number, y: number): [number, number] => [W / 2 + (x - 1280) * px - ox, H / 2 + (y - 720) * px - oy];
	const pic = (src: string, k: number, o: number): React.ReactNode => <Img src={media(src)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${(-ox).toFixed(2)}px, ${(-oy).toFixed(2)}px) scale(${(z * k).toFixed(5)})`, opacity: o}} />;
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{pic('usgs_town.jpg', 1, 1)}
			{pic('usgs_site.jpg', 1 / RATIO, Math.min(1, Math.max(0, (z - 1.5) / 0.7)))}
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(6,9,13,0.6) 100%)'}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{sites.map((b) => {
					const [x0, y0] = at(b.box[0], b.box[1]);
					const [x1, y1] = at(b.box[2], b.box[3]);
					return <BracketLock key={b.label} f={f} fps={fps} word={b.at} x={x0} y={y0} w={x1 - x0} h={y1 - y0} tone={b.tone} arm={44} />;
				})}
			</svg>
			{sites.map((b) => {
				const [x1, y0] = at(b.box[2], b.box[1]);
				return (
					<div key={b.label} style={{position: 'absolute', left: x1 + 26, top: y0 + 6, opacity: lead(f, b.at, 10)}}>
						<Chip text={b.label} tone={colors[b.tone]} size={36} style={{background: 'rgba(10,13,18,0.92)'}} />
					</div>
				);
			})}
			<div style={{position: 'absolute', right: 96, ...(creditTop ? {top: 64} : {bottom: 64}), ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.82)', padding: '4px 12px'})}}>{AERIAL}</div>
		</AbsoluteFill>
	);
};
const O3 = {from: sf(3) - 26, to: sf(5) - 6}; // the place, then the date, on the place itself: the excavation photograph is from April
const FtPlace: React.FC = () => (
	<Over {...O3}>
		<Aerial from={O3.from} to={O3.to} z0={1.05} z1={4.4} />
		<PopAt at={wf(3, 'chocolate')} text="R.M. PALMER CHOCOLATE FACTORY" tone={colors.ink} size={40} />
		<PopAt at={wf(3, 'west')} text="WEST READING, PENNSYLVANIA" tone={colors.ink} top={204} size={36} />
		<PopAt at={wf(4, 'march')} text="24 MAR 2023" top={284} size={64} />
	</Over>
);
const O21 = R(21, wf(21, 'exploded') + 70);
const FtBlast: React.FC = () => (
	<Over {...O21}>
		<Aerial from={O21.from} to={O21.to} z0={3.6} z1={5.6} aim1={BLDG2} sites={[{label: 'BUILDING 2', at: wf(21, 'building'), box: B2BOX, tone: 'red'}]} />
		<PopAt at={wf(21, 'four')} text="24 MAR 2023 · 4:55 P.M." tone={colors.red} size={48} />
		<PopAt at={wf(21, 'exploded')} text="SHOWN HERE TEN MONTHS BEFORE" tone={colors.ink} top={216} size={36} />
	</Over>
);

// ── 49, 55, 64, 128, 144: real pictures and the hero between the pages (picture gate r1, item 5) ─────────────────────
const O49 = R(49, sf(50) - 12);
const FtStrength: React.FC = () => (
	<Over {...O49}>
		<Photo src={media('fig14_tower.png')} iw={1950} ih={1301} from={O49.from - 14} to={O49.to + 10} focus={[0.45, 0.5]} z0={1.0} z1={1.2} credit="NTSB PIR-25-01 · FIG. 14 · THE RETIRED TEE, 1982" />
		<PopAt at={wf(49, 'overstated')} text="1998 · STRENGTH MAY HAVE BEEN OVERSTATED · NTSB" />
		<PopAt at={wf(49, 'sixties')} text="MUCH OF THE PIPE, 1960s TO EARLY 1980s" tone={colors.ink} top={186} />
	</Over>
);
const O55 = R(55, sf(56) - 12);
const FtCaps: React.FC = () => (
	<Over {...O55}>
		<Street from={O55.from} to={O55.to} intact cam0={TEE_A} cam1={TEE_B} />
		<PopAt at={wf(55, 'study')} text="UGI STUDY" tone={colors.ink} />
		<PopAt at={wf(55, 'leaking')} text="LEAKING CAPS" top={186} />
		<PopAt at={wf(55, 'serious')} text="HAD NOT CAUSED SERIOUS CONSEQUENCES" tone={colors.ink} top={252} />
	</Over>
);
const O64 = R(64, sf(65) - 12);
const FtThreat: React.FC = () => (
	<Over {...O64}>
		<Street from={O64.from} to={O64.to} intact steam={0.8} cam0={EAST_B} cam1={TEE_A} />
		<PopAt at={wf(64, 'procedures')} text="WITH PROCEDURES IN PLACE" tone={colors.ink} />
		<PopAt at={wf(64, 'identified')} text="THREAT COULD HAVE BEEN IDENTIFIED · NTSB" top={186} />
	</Over>
);
const O128 = R(128, sf(129) - 12);
const FtUnaware: React.FC = () => (
	<Over {...O128}>
		<Street from={O128.from} to={O128.to} steam={0.7} cam0={S_A} cam1={LOW_B} />
		<PopAt at={wf(128, 'leak')} text="CONTRIBUTING TO THE LEAK · NTSB" />
		<PopAt at={wf(128, 'awareness')} text="UGI&apos;S &quot;LACK OF AWARENESS OF THE NEARBY STEAM PIPE&quot;" tone={colors.ink} top={186} />
	</Over>
);
const O144 = R(144, sf(145) - 12);
const FtRules: React.FC = () => (
	<Over {...O144}>
		<Street from={O144.from} to={O144.to} steam={0.9} cam0={TEE_B} cam1={LOW_B} />
		<PopAt at={wf(144, 'integrity')} text="INTEGRITY RULES ALREADY APPLY" tone={colors.ink} />
		<PopAt at={wf(144, 'heat')} text="THREATS LIKE HEAT" top={186} />
	</Over>
);

// ── round 4 (Gemini cut audit): a real picture inside each long page run, and the response seen above ground ───────────────
const O52 = R(52, sf(53) - 12);
const FtDelrin: React.FC = () => (
	<Over {...O52}>
		<Photo src={media('fig16_delrin.png')} iw={1425} ih={1340} from={O52.from - 14} to={O52.to + 10} focus={[0.5, 0.45]} z0={1.0} z1={1.14} credit="NTSB PIR-25-01 · FIG. 16 · THE RETIRED TEE'S DELRIN INSERT" />
		<PopAt at={wf(52, 'seven')} text="2007 · BULLETIN UPDATED" />
		<PopAt at={wf(52, 'delrin')} text="TEES WITH DELRIN INSERTS" tone={colors.ink} top={186} />
	</Over>
);
const O68 = {from: wf(68, 'and') - 14, to: sf(69) - 12};
const FtKnew: React.FC = () => (
	<Over {...O68}>
		<Street from={O68.from} to={O68.to} intact cam0={EAST_A} cam1={EAST_B} />
		<PopAt at={O68.from} text="ALLEGATION · PENDING" size={36} />
		<PopAt at={wf(68, 'eightytwo')} text="COMPLAINT ¶ 29 · AWARE OF THE FACTORY'S LINES IN 1982" tone={colors.ink} top={200} />
	</Over>
);
const O88 = {from: wf(88, 'rising') - 14, to: sf(89) - 8};
const FtSteam: React.FC = () => {
	const f = useCurrentFrame();
	const t = tween(f, O88.from, O88.to, 0, 1, ease.camera);
	return (
		<Over {...O88}>
			<Aerial from={O88.from} to={O88.to} z0={3.6} z1={4.6} sites={[{label: 'BUILDING 2', at: O88.from + 14, box: B2BOX, tone: 'amber'}, {label: 'BUILDING 1', at: O88.from + 14, box: B1BOX, tone: 'cyan'}]} />
			<div style={{position: 'absolute', inset: 0, background: `rgba(6,9,13,${0.1 + 0.1 * t})`}} />
			<PopAt at={O88.from} text="CHERRY STREET CROSSES BETWEEN THE FACTORY'S BUILDINGS" tone={colors.ink} />
		</Over>
	);
};
const O118 = R(118, sf(119) - 12);
const FtBrigade: React.FC = () => (
	<Over {...O118}>
		<Aerial from={O118.from} to={O118.to} z0={4.2} z1={1.08} />
		<PopAt at={wf(118, 'reading')} text="CITY OF READING FIRE DEPARTMENT" tone={colors.ink} size={36} />
		<PopAt at={wf(118, 'half')} text="1/2 MILE (0.8 km) AWAY · HEARD THE BLAST" tone={colors.ink} top={200} />
	</Over>
);
const O121 = R(121, sf(122) - 12);
const FtValves: React.FC = () => {
	const f = useCurrentFrame();
	// the grey dot: the valve not closed during the response (S. 2nd and Penn), at 950, 389 in the figure
	const [vx, vy] = photoPt(f, 1428, 880, O121.from - 14, O121.to + 10, [0.7, 0.42], 950, 389, 1.0, 1.7);
	const on = lead(f, wf(121, 'paved'), 10);
	return (
	<Over {...O121}>
		<Photo src={media('fig06_valves.png')} iw={1428} ih={880} from={O121.from - 14} to={O121.to + 10} focus={[0.7, 0.42]} z0={1.0} z1={1.7} credit="NTSB PIR-25-01 · FIG. 6 · VALVES IN THE RESPONSE" />
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: on}}>
			<circle cx={vx} cy={vy} r={34 + 30 * (1 - on)} fill="none" stroke={colors.red} strokeWidth={6} />
			<line x1={vx + 24} y1={vy - 24} x2={vx + 90} y2={vy - 104} stroke={colors.red} strokeWidth={4} />
		</svg>
		<div style={{position: 'absolute', left: vx + 60, top: vy - 164, opacity: on}}>
			<Chip text="GAS VALVE · PAVED OVER" tone={colors.red} size={36} style={{background: 'rgba(10,13,18,0.94)'}} />
		</div>
	</Over>
	);
};

const s = (id: string, o: {from: number; to: number}, C: React.FC, cue: number, sfx: SfxName = 'paper_slide'): SceneDef => ({id, from: o.from, to: o.to + 10, C, cues: [{frame: cue, sfx, gainDb: -14}]});
export const footage: SceneDef[] = [
	s('ft-palmers', O94, FtPalmers, wf(94, "palmer's"), 'relay_click'),
	s('ft-survivor', O131, FtSurvivor, wf(131, 'survivor'), 'relay_click'),
	s('ft-delrin', O52, FtDelrin, wf(52, 'delrin'), 'relay_click'),
	s('ft-knew', O68, FtKnew, wf(68, 'eightytwo'), 'stamp'),
	s('ft-steam', O88, FtSteam, wf(88, 'patch'), 'whoosh'),
	s('ft-brigade', O118, FtBrigade, wf(118, 'half'), 'whoosh'),
	s('ft-valves', O121, FtValves, wf(121, 'paved'), 'stamp'),
	s('ft-place', O3, FtPlace, wf(3, 'west'), 'whoosh'),
	s('ft-blast', O21, FtBlast, wf(21, 'four'), 'stamp'),
	s('ft-strength', O49, FtStrength, wf(49, 'overstated'), 'stamp'),
	s('ft-caps', O55, FtCaps, wf(55, 'leaking'), 'relay_click'),
	s('ft-threat', O64, FtThreat, wf(64, 'identified'), 'relay_click'),
	s('ft-unaware', O128, FtUnaware, wf(128, 'awareness'), 'relay_click'),
	s('ft-rules', O144, FtRules, wf(144, 'heat'), 'relay_click'),
	s('ft-basement', O16, FtBasement, wf(16, 'basement'), 'relay_click'),
	s('ft-bulletins', O50, FtBulletins, wf(50, 'four'), 'stamp'),
	s('ft-rank', O53, FtRank, wf(53, 'threats'), 'relay_click'),
	s('ft-weigh', O56, FtWeigh, wf(57, 'caps'), 'whoosh'),
	s('ft-private', O62, FtPrivate, wf(62, 'state'), 'relay_click'),
	s('ft-public', O75, FtPublic, wf(75, 'public'), 'whoosh'),
	s('ft-ugi', O72, FtUgi, wf(72, 'said'), 'relay_click'),
	s('ft-withheld', O74, FtWithheld, wf(74, 'declined'), 'stamp'),
	s('ft-responsive', O77, FtResponsive, wf(77, 'responsive'), 'whoosh'),
	s('ft-pipe', O7, FtPipe, wf(7, 'steam'), 'relay_click'),
	s('ft-main', O104, FtMain, wf(105, 'half'), 'stamp'),
	s('ft-ball', O112, FtBall, wf(112, 'collapsed'), 'stamp'),
	s('ft-ign', O117, FtIgn, wf(117, 'unknown'), 'transformer_hum'),
	s('ft-clock-a', O120, FtClockA, wf(120, 'nineteen'), 'quartz_tick'),
	s('ft-clock-b', O123, FtClockB, wf(123, 'fifteen'), 'quartz_tick'),
	s('ft-dais', O124, FtDais, wf(125, 'found'), 'whoosh'),
	s('ft-chair', O126, FtChair, wf(126, 'probable'), 'whoosh'),
	s('ft-staff', O130, FtStaff, wf(130, 'chief'), 'whoosh'),
	s('ft-rec', O133, FtRec, wf(133, 'asked'), 'whoosh'),
	s('ft-statement', O134, FtStatement, wf(134, 'said'), 'transformer_hum'),
	s('ft-osha', O135, FtOsha, wf(135, 'dollars'), 'stamp'),
	s('ft-invest', O140, FtInvest, wf(140, 'causes'), 'whoosh'),
	s('ft-accept', O143, FtAccept, wf(143, 'accepted'), 'stamp'),
	s('ft-estimate', O146, FtEstimate, wf(146, 'estimate'), 'relay_click'),
	s('ft-heat', O149, FtHeat, wf(150, 'near'), 'stamp'),
];
