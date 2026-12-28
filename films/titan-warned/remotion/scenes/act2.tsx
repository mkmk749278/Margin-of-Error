import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, clamp, comma, media, Num, Pop, T, vis} from '../kit';
import {Layers, Shapes} from '../layers';
import {Clip, Doc, Illustration, Photo} from '../shared';
import {FallingSub} from '../sub3d';
import {Cam, clamp01, mixCam, smooth} from '../three';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT II, THE HULL, 0:57-2:44. The seats, the depth, the tube, and the film's one word: delamination. The layered wall and the
// tube are ours (ILLUSTRATION); the section with the open layer is a real trimmed end piece of the first hull (NTSB Fig. 18).
// Claims: T01-T04, T13, T23, T45, T79, T84, T105, T106, T112, T113.

const W = 1920;
const H = 1080;
const ROI = 'U.S. COAST GUARD REPORT · ';
const slide = (frame: number): {frame: number; sfx: 'paper_slide'; gainDb: number}[] => [{frame, sfx: 'paper_slide', gainDb: -12}];
const mark = (frame: number): {frame: number; sfx: 'highlighter'; gainDb: number}[] => [{frame, sfx: 'highlighter', gainDb: -14}];
const hit = (frame: number, sfx: 'relay_click' | 'pressure_drop' | 'quartz_tick' | 'stamp' | 'metal_snap_sub', gainDb = -12) => [{frame, sfx, gainDb}];

const CUT = {
	port: sf(10) - 14,
	deep: wf(10, 'titanic') - 24,
	price: sf(11) - 14,
	seats: sf(12) - 14,
	five: sf(13) - 12,
	unfinished: wf(13, 'submersible') - 20,
	press: sf(14) - 14,
	sphere: sf(15) - 14,
	layers: wf(16, 'walls') - 14,
	word: sf(17) - 12,
	inspect: sf(19) - 14,
	list: sf(20) - 14,
	ends: sf(21) - 14,
	sign: sf(22) - 12,
	which: sf(23) - 14,
	hold: sf(24) - 12,
	squeeze: sf(25) - 14,
	ask: sf(28) - 14,
	scrap: sf(29) - 14,
	fired: sf(30) - 14,
	end: sf(32) - 20,
};

const ShotPort: React.FC = () => <Photo src={media('photos/everett_port.jpg')} iw={3000} ih={1691} from={CUT.port} to={CUT.deep} focus={[0.4, 0.5]} z1={1.12} credit="EVERETT, WASHINGTON · SCOTT CAMERON · CC BY" />;

const ShotDeep: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Clip src="footage/noaa_bow.mp4" from={CUT.deep} to={CUT.price} at={2} z1={1.1} credit="TITANIC'S BOW · NOAA" />
			<Pop f={f} at={wf(10, 'thousand')} style={{left: 96, bottom: 130}}>
				<Chip text="MORE THAN 12,000 ft · 3,658 m DOWN" size={48} tone={colors.cyan} />
			</Pop>
		</AbsoluteFill>
	);
};

const ShotPrice: React.FC = () => {
	const f = useCurrentFrame();
	const hundred = wf(11, 'hundred');
	const each = wf(11, 'dollars');
	return (
		<Doc src="pages/roi_p068.jpg" from={CUT.price} to={CUT.seats} pushTo={wf(11, 'seat')} focus={{x: 330, y: 1400, w: 1270, h: 330}} hl={[
			{x: 500, y: 1483, w: 571, h: 46, start: hundred - 14, draw: each - hundred},
		]} label="4.6.2" source={`${ROI}P. 60`} foot={210}>
			<div style={{position: 'absolute', left: 96, bottom: 40, opacity: lead(f, hundred, 14)}}>
				<Num f={f} keys={[{frame: hundred - 20, value: 0}, {frame: wf(11, 'five'), value: 105000}, {frame: each, value: 105129}]} fmt={(v) => `$${comma(v)}`} size={120} tone={colors.amber} />
			</div>
		</Doc>
	);
};
/** Fifty-four seats fill one by one: the report's number, over the water they were sold on. */
const ShotSeats: React.FC = () => {
	const f = useCurrentFrame();
	const a = wf(12, 'fiftyfour');
	const b = wf(12, 'filled');
	const n = interpolate(f, [a, wf(12, 'places') + 10, b], [0, 36, 54], clamp);
	return (
		<AbsoluteFill>
			<Clip src="footage/atl_passage.mp4" from={CUT.seats} to={CUT.five} at={5} z1={1.1} credit="NORTH ATLANTIC · REAL NAVIGATION · CC BY" />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.35)'}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 54}, (_, i) => {
					const on = clamp01(n - i);
					const x = 226 + (i % 18) * 84;
					const y = 330 + Math.floor(i / 18) * 130;
					return (
						<g key={i} transform={`translate(${x} ${y})`} opacity={lead(f, a - 6, 16)}>
							<path d="M -24 -40 h 48 v 46 h -48 z M -32 12 h 64 v 20 h -64 z" fill={colors.amber} fillOpacity={on} stroke={on > 0.5 ? colors.amber : colors.ink} strokeWidth={3} />
						</g>
					);
				})}
			</svg>
			<div style={{position: 'absolute', left: 190, top: 720, opacity: lead(f, a, 12), background: 'rgba(10,13,18,0.86)', padding: '8px 24px'}}>
				<Num f={f} keys={[{frame: 0, value: Math.floor(n + 0.001)}]} fmt={(v) => `${v} / 54`} size={104} tone={colors.amber} />
				<div style={T(32, {color: colors.ink})}>PLACES FOR 2018, AS THE CEO ANNOUNCED THEM</div>
			</div>
		</AbsoluteFill>
	);
};
const ShotFive: React.FC = () => <Doc src="pages/roi_p068.jpg" from={CUT.five} to={CUT.unfinished} pushTo={wf(13, 'five') + 20} focus={{x: 330, y: 1560, w: 1270, h: 230}} hl={[{x: 1224, y: 1617, w: 320, h: 46, start: wf(13, 'more') - 8, draw: 24}, {x: 335, y: 1662, w: 520, h: 46, start: wf(13, 'million') - 8, draw: 30}]} label="4.6.2" source={`${ROI}P. 60`} />;
const ShotUnfinished: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.unfinished) / (CUT.press - CUT.unfinished));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.unfinished, CUT.press, 12, 12)}}>
			<FallingSub width={W} height={H} cam={mixCam({pos: [-6, 5, 13], look: [0, 0, 0], fov: 34}, {pos: [2, 6.5, 12.5], look: [0, -0.2, 0], fov: 34}, k)} fall={f * 0.01} deep={0.1} lamps={0} pitch={0} o={1 - 0.8 * lead(f, wf(13, 'yet') + 4, 26)} />
			<Illustration />
		</AbsoluteFill>
	);
};

// ── 1:22 the depth, the sphere, the tube, the layers ────────────────────────────────────────────────────────────
const ShotPress: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.press) / (CUT.sphere - CUT.press));
	const e = wf(14, 'eighty');
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.press, CUT.sphere, 14, 12)}}>
			<Shapes width={W} height={H} cam={mixCam({pos: [6.4, 2.6, 12], look: [2.2, -0.2, 0], fov: 34}, {pos: [1.4, 2.0, 9.4], look: [1.6, -0.4, 0], fov: 34}, k)} sphere={0} tube={1} press={lead(f, wf(14, 'presses'), 26) * (0.86 + 0.14 * Math.sin(f / 9))} />
			<Illustration />
			<div style={{position: 'absolute', left: 96, bottom: 130, opacity: lead(f, e - 16, 12), background: 'rgba(10,13,18,0.86)', border: `1px solid ${colors.amber}`, padding: '10px 26px'}}>
				<Num f={f} keys={[{frame: wf(14, 'three') - 10, value: 1}, {frame: e, value: 380}]} fmt={(v) => `× ${v}`} step size={120} tone={colors.amber} />
				<div style={T(32, {color: colors.ink})}>THE PRESSURE AT THE SURFACE</div>
			</div>
		</AbsoluteFill>
	);
};
/** The usual answer takes the push evenly; the tube is what Titan was. */
const ShotSphere: React.FC = () => {
	const f = useCurrentFrame();
	const k = tween(f, sf(16) - 20, wf(16, 'tube') + 6, 0, 1, ease.camera);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.sphere, CUT.layers, 12, 14)}}>
			<Shapes width={W} height={H} cam={mixCam({pos: [-6.2, 1.6, 9.6], look: [-3.4, -0.4, 0], fov: 34}, {pos: [2.2, 2.4, 14.5], look: [-0.4, -0.4, 0], fov: 34}, k)} sphere={lead(f, wf(15, 'sphere'), 30)} tube={lead(f, wf(16, 'tube'), 30)} press={0.9 * lead(f, wf(15, 'sphere') + 6, 24)} />
			<Illustration />
		</AbsoluteFill>
	);
};
const LAYER_A: Cam = {pos: [2.7, 1.3, 5.0], look: [0, 0.15, -0.4], fov: 34};
const LAYER_B: Cam = {pos: [-1.7, 0.95, 3.7], look: [0, 0.42, 0], fov: 34};
const ShotLayers: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.layers) / (CUT.word - CUT.layers));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.layers, CUT.word, 14, 12)}}>
			<Layers width={W} height={H} cam={mixCam({pos: [3.6, 2.6, 6.6], look: [0, 0.3, -1], fov: 34}, LAYER_A, k)} split={0} laid={interpolate(f, [wf(16, 'thin') - 14, wf(16, 'another')], [0.12, 1], clamp)} />
			<Illustration />
			<Pop f={f} at={wf(16, 'layers')} style={{left: 96, bottom: 150}}><Chip text="CARBON FIBER, IN LAYERS" size={48} tone={colors.cyan} /></Pop>
		</AbsoluteFill>
	);
};
/** Signature: the bond opens on "apart", and the word is said over the open gap. */
const ShotWord: React.FC = () => {
	const f = useCurrentFrame();
	const open = tween(f, wf(18, 'come') - 8, wf(18, 'apart') + 10, 0, 1, ease.camera);
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.word, CUT.inspect, 12, 12)}}>
			<Layers width={W} height={H} cam={mixCam(LAYER_A, LAYER_B, smooth((f - CUT.word) / (CUT.inspect - CUT.word)))} split={open} />
			<Illustration />
			<Pop f={f} at={wf(18, 'delamination')} style={{left: 96, bottom: 150}}><Chip text="DELAMINATION" size={84} tone={colors.red} /></Pop>
		</AbsoluteFill>
	);
};

// ── 1:46 what he saw ────────────────────────────────────────────────────────────────────────────────────────────
const ShotInspect: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_2019.jpg')} iw={1800} ih={2400} from={CUT.inspect} to={CUT.list} focus={[0.55, 0.52]} z0={1.0} z1={1.2} credit="THE FIRST HULL, PHOTOGRAPHED LATER, IN STORAGE · USCG / DVIDS" />
			<Pop f={f} at={wf(19, 'january')} style={{left: 96, bottom: 150}}><Chip text="JAN 2018" size={52} /></Pop>
		</AbsoluteFill>
	);
};

const ShotList: React.FC = () => {
	const f = useCurrentFrame();
	const n = wf(20, 'twentysix');
	return (
		<Doc src="pages/roi_p146.jpg" from={CUT.list} to={CUT.ends} pushTo={n + 6} focus={{x: 320, y: 940, w: 1260, h: 260}} hl={[{x: 946, y: 1010, w: 610, h: 46, start: n - 14, draw: 20}, {x: 335, y: 1056, w: 560, h: 46, start: n + 10, draw: 24}]} label="4.20.3" source={`${ROI}P. 138`}>
			<div style={{position: 'absolute', right: 110, bottom: 96, opacity: lead(f, n - 22, 10), background: 'rgba(10,13,18,0.88)', border: `1px solid ${colors.amber}`, padding: '10px 26px'}}>
				<Num f={f} keys={[{frame: n - 26, value: 0}, {frame: n + 2, value: 26}]} fmt={(v) => String(v)} step size={120} tone={colors.amber} />
			</div>
		</Doc>
	);
};

/** The two rough ends come off the finished tube. */
const ShotEnds: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.ends) / (CUT.sign - CUT.ends));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.ends, CUT.sign, 12, 12)}}>
			<Shapes width={W} height={H} cam={mixCam({pos: [3.4, 2.6, 12.5], look: [2.5, -0.5, 0], fov: 34}, {pos: [8.4, 1.6, 7.6], look: [3.6, -0.6, 0], fov: 34}, k)} sphere={0} tube={1} cut={tween(f, wf(21, 'cut') - 12, wf(21, 'off') + 10, 0, 1, ease.camera)} />
			<Illustration />
		</AbsoluteFill>
	);
};
/** The real thing: a trimmed end piece of the first hull, sectioned and photographed by the investigators. */
const SECTION = {iw: 1950, ih: 627, src: 'photos/delam_hull1.jpg', credit: 'TRIMMED END OF THE FIRST HULL · NTSB MIR-25-36, FIG. 18'};
const ShotSign: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Photo src={media(SECTION.src)} iw={SECTION.iw} ih={SECTION.ih} from={CUT.sign} to={CUT.which} frame={[[8, 80, 934], [8, 100, 760]]} credit={SECTION.credit} />
			<Pop f={f} at={wf(22, 'signs')} style={{left: 96, bottom: 140}}><Chip text="LOCHRIDGE: “VERY VISIBLE SIGNS OF DELAMINATION”" size={44} /></Pop>
		</AbsoluteFill>
	);
};
/** The board's own chart of the two Titan hulls (Figure 272): the first boxed, then the one that failed. */
const ShotWhich: React.FC = () => {
	const f = useCurrentFrame();
	const a = tween(f, wf(23, 'not') - 20, wf(23, 'failed'), 0, 1, ease.camera);
	const s = 1.5 + 0.0002 * (f - CUT.which);
	const cx = 1040 + 110 * a;
	const cy = 460;
	const ring = (x: number, w: number, at: number, tone: string): React.ReactNode => <div style={{position: 'absolute', left: x, top: 246, width: w, height: 442, border: `7px solid ${tone}`, opacity: lead(f, at, 14), transform: `scale(${(1.12 - 0.12 * lead(f, at, 14)).toFixed(3)})`}} />;
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.which, CUT.hold, 12, 12), background: colors.void, overflow: 'hidden', perspective: 1000}}>
			<div style={{position: 'absolute', left: W / 2 - cx * s, top: H / 2 - cy * s, width: 1870, height: 2420, transform: `scale(${s})`, transformOrigin: '0 0'}}>
				<Img src={media('pages/roi_p300.jpg')} style={{width: 1870, height: 2420}} />
				{ring(908, 345, wf(23, 'first'), '#0b7fb3')}
				{ring(1205, 350, wf(23, 'failed'), colors.red)}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 124, background: colors.void}} />
			<div style={{position: 'absolute', right: 96, bottom: 64, ...T(26, {color: colors.ink})}}>{`${ROI}P. 292 · FIG. 272`}</div>
		</AbsoluteFill>
	);
};
const ShotHold: React.FC = () => <Photo src={media(SECTION.src)} iw={SECTION.iw} ih={SECTION.ih} from={CUT.hold} to={CUT.squeeze} frame={[[8, 100, 760], [8, 130, 560]]} credit={SECTION.credit} />;
/** Down and up, down and up: the sea squeezes, lets go, and the bond opens a little more each time. */
const ShotSqueeze: React.FC = () => {
	const f = useCurrentFrame();
	const p = (a: number, b: number): number => lead(f, a, 18) * (1 - lead(f, b, 22));
	const q = p(wf(26, 'squeezes'), wf(26, 'lets')) + p(wf(27, 'again') - 6, wf(27, 'again') + 24) + p(wf(27, 'again', 1) + 4, wf(27, 'wrote')) + p(wf(27, 'bond') - 10, wf(27, 'between') + 12);
	const wear = 0.16 * lead(f, wf(27, 'again', 1) + 20, 30) + 0.5 * tween(f, wf(27, 'layers') - 10, wf(27, 'out') + 10, 0, 1, ease.camera);
	const k = smooth((f - CUT.squeeze) / (CUT.ask - CUT.squeeze));
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.squeeze, CUT.ask, 14, 12)}}>
			<Layers width={W} height={H} cam={mixCam({pos: [3.4, 2.2, 7.4], look: [0, 0.4, -0.8], fov: 34}, {pos: [-1.9, 1.3, 4.6], look: [0, 0.4, 0], fov: 34}, k)} split={wear} squeeze={clamp01(q)} />
			<Illustration />
			<Pop f={f} at={wf(26, 'dive')} until={wf(27, 'do')} style={{left: 96, bottom: 150}}><Chip text="DOWN: SQUEEZED" size={48} /></Pop>
			<Pop f={f} at={wf(26, 'return')} until={wf(27, 'do')} style={{left: 700, bottom: 150}}><Chip text="UP: LET GO" size={48} tone={colors.cyan} /></Pop>
			<Pop f={f} at={wf(27, 'bond')} style={{left: 96, bottom: 150}}><Chip text="HIS WARNING, 18 JAN 2018" size={44} /></Pop>
		</AbsoluteFill>
	);
};
/** The inspection he asked for: a line of light passes along the hull. */
const ShotAsk: React.FC = () => {
	const f = useCurrentFrame();
	const x = interpolate(f, [wf(28, 'asked') - 6, CUT.scrap], [8, 92], clamp);
	return (
		<AbsoluteFill>
			<Photo src={media('photos/hull1_crack.jpg')} iw={808} ih={342} from={CUT.ask} to={CUT.scrap} focus={[0.4, 0.5]} z0={1.14} z1={1.0} credit="THE FIRST HULL, PHOTOGRAPHED LATER · U.S. COAST GUARD REPORT" />
			<AbsoluteFill style={{background: `linear-gradient(90deg, rgba(56,189,248,0) ${(x - 9).toFixed(1)}%, rgba(56,189,248,0.45) ${x.toFixed(1)}%, rgba(56,189,248,0) ${(x + 1).toFixed(1)}%)`}} />
			<Pop f={f} at={wf(28, 'inspection')} style={{left: 96, top: 80}}><Chip text="ASKED FOR: A FULL INSPECTION" size={44} tone={colors.cyan} /></Pop>
		</AbsoluteFill>
	);
};
const ShotScrap: React.FC = () => {
	const f = useCurrentFrame();
	const k = smooth((f - CUT.scrap) / (CUT.fired - CUT.scrap));
	const s = wf(29, 'scrap');
	return (
		<AbsoluteFill style={{opacity: vis(f, CUT.scrap, CUT.fired, 12, 12)}}>
			<Shapes width={W} height={H} cam={mixCam({pos: [9.6, 1.4, 8.6], look: [3.4, -0.6, 0], fov: 34}, {pos: [4.6, 2.6, 12.4], look: [2.6, -0.8, 0], fov: 34}, k)} sphere={0} tube={1} cut={1} drop={tween(f, s - 10, s + 16, 0, 1, ease.camera)} />
			<Illustration />
			<Pop f={f} at={s} style={{left: 96, bottom: 150}}><Chip text="THE CEO'S ANSWER: “SCRAP”" size={48} tone={colors.ink} /></Pop>
		</AbsoluteFill>
	);
};

const ShotFired: React.FC = () => {
	const fired = wf(30, 'fired');
	const imp = wf(31, 'impasse');
	return <Doc src="pages/roi_p149.jpg" from={CUT.fired} to={CUT.end} pushTo={fired} focus={{x: 330, y: 1210, w: 1340, h: 270}} hl={[{x: 453, y: 1238, w: 1103, h: 46, start: fired - 26, draw: 28}, {x: 810, y: 1329, w: 844, h: 46, start: imp - 30, draw: 40}, {x: 335, y: 1374, w: 118, h: 46, start: wf(31, 'hull') - 12, draw: 14}]} label="4.20.6" source={`${ROI}P. 141`} />;
};
export const act2: SceneDef[] = [
	{id: 'port', from: CUT.port, to: CUT.deep + 12, C: ShotPort},
	{id: 'deep', from: CUT.deep, to: CUT.price + 12, C: ShotDeep},
	{id: 'price', from: CUT.price, to: CUT.seats + 12, C: ShotPrice, cues: [...slide(CUT.price), ...hit(wf(11, 'dollars'), 'quartz_tick', -10)]},
	{id: 'seats', from: CUT.seats, to: CUT.five + 12, C: ShotSeats, cues: [...hit(wf(12, 'filled'), 'relay_click')]},
	{id: 'five', from: CUT.five, to: CUT.unfinished + 12, C: ShotFive, cues: [...slide(CUT.five)]},
	{id: 'unfinished', from: CUT.unfinished, to: CUT.press + 14, C: ShotUnfinished},
	{id: 'press', from: CUT.press, to: CUT.sphere + 12, C: ShotPress, cues: [...hit(wf(14, 'presses'), 'pressure_drop', -14), ...hit(wf(14, 'eighty'), 'quartz_tick')]},
	{id: 'sphere', from: CUT.sphere, to: CUT.layers + 14, C: ShotSphere},
	{id: 'layers', from: CUT.layers, to: CUT.word + 12, C: ShotLayers, cues: [...slide(wf(16, 'thin')), ...slide(wf(16, 'another'))]},
	{id: 'word', from: CUT.word, to: CUT.inspect + 12, C: ShotWord, cues: [...hit(wf(18, 'apart'), 'metal_snap_sub', -18)]},
	{id: 'inspect', from: CUT.inspect, to: CUT.list + 12, C: ShotInspect},
	{id: 'list2', from: CUT.list, to: CUT.ends + 12, C: ShotList, cues: [...slide(CUT.list), ...hit(wf(20, 'twentysix'), 'quartz_tick')]},
	{id: 'ends', from: CUT.ends, to: CUT.sign + 12, C: ShotEnds, cues: [...hit(wf(21, 'off'), 'relay_click')]},
	{id: 'sign2', from: CUT.sign, to: CUT.which + 12, C: ShotSign, cues: [...hit(wf(22, 'signs'), 'relay_click', -14)]},
	{id: 'which', from: CUT.which, to: CUT.hold + 12, C: ShotWhich, cues: [...hit(wf(23, 'first'), 'relay_click', -14), ...hit(wf(23, 'failed'), 'relay_click', -14)]},
	{id: 'hold', from: CUT.hold, to: CUT.squeeze + 14, C: ShotHold},
	{id: 'squeeze', from: CUT.squeeze, to: CUT.ask + 12, C: ShotSqueeze, cues: [...hit(wf(26, 'squeezes'), 'pressure_drop', -16), ...hit(wf(27, 'wear'), 'metal_snap_sub', -20)]},
	{id: 'ask', from: CUT.ask, to: CUT.scrap + 12, C: ShotAsk},
	{id: 'scrap', from: CUT.scrap, to: CUT.fired + 12, C: ShotScrap, cues: [...hit(wf(29, 'scrap') + 14, 'relay_click', -10)]},
	{id: 'fired2', from: CUT.fired, to: CUT.end + 30, C: ShotFired, cues: [...slide(CUT.fired), ...mark(wf(31, 'impasse') - 20)]},
];
