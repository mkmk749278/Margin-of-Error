import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {Exhibit} from '../../../../lib/remotion/Exhibit';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Chip, media, Pop, T, vis} from '../kit';
import {Photo, PopChip} from '../shared';
import {sf, wf} from '../timing';
import {SceneDef} from './types';

// ACT II part B, THE WARNINGS AND THE MODEL, 4:00–5:00 (treatment beats 3:05–3:45, "what did the model see?").
// The NTSB's own pages, read as the voice reads them: p. 75 (the 1998 special investigation; four advisory bulletins;
// 2002 named pre-1973 Aldyl A; 2007 added Delrin-insert tees: W09), p. 76 (UGI's risk models scored early Aldyl A
// "the same as other polyethylene fittings ... counter to PHSMA guidance" [sic]: W08), p. 78 (the caps' history, and
// "not the only material failure risk"). No threat scores are drawn (fairness T5): the record's words only.

const W = 1920;
const H = 1080;
const PAGE = {w: 1700, h: 2200};
const K = 1700 / 612;
/** a line box from the PDF (points) to page pixels */
const box = (x0: number, y0: number, x1: number, y1: number): {x: number; y: number; w: number; h: number} => ({x: x0 * K - 6, y: y0 * K - 4, w: (x1 - x0) * K + 12, h: (y1 - y0) * K + 8});

const F = {
	warnings: wf(47, 'warnings'),
	old: wf(47, 'old'),
	nineteen48: wf(48, 'nineteen'),
	ninetyeight: wf(48, 'ninetyeight'),
	rated: wf(48, 'rated'),
	concluded: wf(49, 'concluded'),
	overstated: wf(49, 'overstated'),
	sixties: wf(49, 'sixties'),
	eighties: wf(49, 'eighties'),
	four50: wf(50, 'four'),
	bulletins: wf(50, 'bulletins'),
	two51: wf(51, 'two'),
	named: wf(51, 'named'),
	dupont: wf(51, 'dupont'),
	same51: wf(51, 'same'),
	seven52: wf(52, 'seven'),
	delrin52: wf(52, 'delrin'),
	operators: wf(53, 'operators'),
	rank: wf(53, 'rank'),
	threats: wf(53, 'threats'),
	risk54: wf(54, 'risk'),
	same54: wf(54, 'same'),
	counter: wf(54, 'counter'),
	study: wf(55, 'study'),
	leaking: wf(55, 'leaking'),
	serious: wf(55, 'serious'),
	small: wf(56, 'small'),
	agreed: wf(56, 'agreed'),
	caps57: wf(57, 'caps'),
	not57: wf(57, 'not'),
	weighed: wf(57, 'weighed'),
};

const CUT = {
	tee: sf(47) - 12,
	p75: sf(48) - 12,
	p76: sf(53) - 12,
	p78: sf(55) - 12,
	end: sf(58) - 12,
};
export const ACT2B_FROM = CUT.tee;
export const ACT2B_TO = CUT.end;

// p. 75 line boxes (points, from the PDF text layer)
const L1998 = box(72, 164, 531, 194);
const LOVER = box(72, 196, 538, 257);
const LFOUR = box(72, 290, 493, 304);
const L2002 = box(72, 381, 530, 426);
const L2007 = box(72, 428, 510, 473);
// p. 76
const LRANK = box(72, 266, 534, 296);
const LSAME = box(72, 297, 521, 343);
// p. 78
const LCAPS = box(72, 240, 537, 302);
const LNOT = box(72, 303, 534, 333);

/** The years on the record bar at the foot of p. 75: 1998, 2002, 2007, each ticked on its word. */
const YearBar: React.FC<{f: number; o: number}> = ({f, o}) => {
	const x0 = 300;
	const x1 = 1620;
	const xOf = (y: number): number => x0 + ((y - 1996) / 12) * (x1 - x0);
	const ticks = [
		{y: 1998, at: F.ninetyeight, label: '1998 · NTSB STUDY'},
		{y: 2002, at: F.two51, label: '2002 · BULLETIN'},
		{y: 2007, at: F.seven52, label: '2007 · UPDATE'},
	];
	const head = tween(f, F.ninetyeight - 10, F.seven52 + 10, 1998, 2007, ease.camera);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<rect x={x0 - 40} y={930} width={x1 - x0 + 80} height={110} fill="rgba(10,13,18,0.9)" />
				<line x1={x0} y1={962} x2={x1} y2={962} stroke={colors.border} strokeWidth={4} />
				<line x1={xOf(1998)} y1={962} x2={xOf(head)} y2={962} stroke={colors.amber} strokeWidth={4} />
				{ticks.map((t) => {
					const k = lead(f, t.at, 10);
					return k > 0 ? <line key={t.y} x1={xOf(t.y)} y1={944} x2={xOf(t.y)} y2={980} stroke={colors.amber} strokeWidth={3} opacity={k} /> : null;
				})}
			</svg>
			{ticks.map((t) => {
				const k = lead(f, t.at, 10);
				return k > 0 ? (
					<div key={t.y} style={{position: 'absolute', left: xOf(t.y) - 160, width: 320, top: 990, textAlign: 'center', opacity: k, ...T(28, {color: colors.ink})}}>
						{t.label}
					</div>
				) : null;
			})}
		</div>
	);
};

// 47: Fig. 7, the NTSB's photograph of an Aldyl A service tee
const ShotTee: React.FC<{iw: number; ih: number}> = ({iw, ih}) => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.tee, CUT.p75 + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Photo src={media('fig07_tee.png')} iw={iw} ih={ih} from={CUT.tee} to={CUT.p75 + 12} focus={[0.5, 0.5]} z0={1.0} z1={1.1} credit="NTSB PIR-25-01 · FIG. 7" />
		</AbsoluteFill>
	);
};

const P75B = F.four50 - 16;
const ShotP75: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.p75, CUT.p76 + 12, 12, 10);
	const kA = vis(f, CUT.p75 - 30, P75B + 10, 1, 10);
	const kB = vis(f, P75B, CUT.p76 + 12, 10, 1);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			{f < P75B + 10 ? (
				<AbsoluteFill style={{opacity: kA}}>
					<Exhibit
						bezel={{top: 92, bottom: 165}}
						page={PAGE}
						start={CUT.p75}
						push={{from: CUT.p75 + 4, to: F.rated, focus: {x: L1998.x - 30, y: L1998.y - 40, w: L1998.w + 60, h: LOVER.y + LOVER.h - L1998.y + 80}}}
						highlights={[
							{...L1998, start: F.nineteen48 - 15, draw: 30},
							{...LOVER, start: F.overstated - 30, draw: F.eighties - F.overstated + 20},
						]}
						label="PIR-25-01 · P. 64"
						source="NTSB PIR-25-01, SECTION 2.3"
						move="rostrum"
					>
						<Img src={media('pir_p75.png')} style={{width: PAGE.w, height: PAGE.h}} />
					</Exhibit>
				</AbsoluteFill>
			) : null}
			{f >= P75B ? (
				<AbsoluteFill style={{opacity: kB}}>
					<Exhibit
						bezel={{top: 152, bottom: 165}}
						page={PAGE}
						start={P75B}
						push={{from: P75B + 2, to: F.two51, focus: {x: LFOUR.x - 30, y: LFOUR.y - 40, w: L2002.w + 60, h: L2007.y + L2007.h - LFOUR.y + 80}}}
						highlights={[
							{...LFOUR, start: F.four50 - 10, draw: 26},
							{...L2002, start: F.named - 20, draw: F.same51 - F.named + 20},
							{...L2007, start: F.seven52 - 15, draw: F.delrin52 - F.seven52 + 20},
						]}
						label="PIR-25-01 · P. 64"
						source="NTSB PIR-25-01, SECTION 2.3"
						move="rostrum"
					>
						<Img src={media('pir_p75.png')} style={{width: PAGE.w, height: PAGE.h}} />
					</Exhibit>
					<PopChip at={F.same51} text={'NTSB: "THE SAME MATERIAL AS THE RETIRED BUILDING 2 SERVICE TEE"'} top={92} />
				</AbsoluteFill>
			) : null}
			<YearBar f={f} o={lead(f, F.nineteen48 - 8, 10)} />
		</AbsoluteFill>
	);
};

const ShotP76: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.p76, CUT.p78 + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit
				bezel={{top: 152, bottom: 0}}
				page={PAGE}
				start={CUT.p76}
				push={{from: CUT.p76 + 4, to: F.risk54, focus: {x: LRANK.x - 30, y: LRANK.y - 40, w: LRANK.w + 60, h: LSAME.y + LSAME.h - LRANK.y + 80}}}
				highlights={[
					{...LRANK, start: F.rank - 20, draw: 34},
					{...LSAME, start: F.same54 - 30, draw: F.counter - F.same54 + 40},
				]}
				label="PIR-25-01 · P. 65"
				source="NTSB PIR-25-01, SECTION 2.3"
				move="rostrum"
			>
				<Img src={media('pir_p76.png')} style={{width: PAGE.w, height: PAGE.h}} />
			</Exhibit>
			<Pop f={f} at={F.counter} style={{right: 110, top: 88}}>
				<Chip text="NTSB FINDING · RISK MODEL" tone={colors.amber} size={36} />
			</Pop>
		</AbsoluteFill>
	);
};

const ShotP78: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.p78, CUT.end + 12, 12, 10);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<Exhibit
				bezel={{top: 152, bottom: 0}}
				page={PAGE}
				start={CUT.p78}
				push={{from: CUT.p78 + 4, to: F.leaking, focus: {x: LCAPS.x - 30, y: LCAPS.y - 40, w: LCAPS.w + 60, h: LNOT.y + LNOT.h - LCAPS.y + 80}}}
				highlights={[
					{...LCAPS, start: F.leaking - 30, draw: F.serious - F.leaking + 50},
					{...LNOT, start: F.not57 - 20, draw: F.weighed - F.not57 + 20},
				]}
				label="PIR-25-01 · P. 67"
				source="NTSB PIR-25-01, SECTION 2.3"
				move="rostrum"
			>
				<Img src={media('pir_p78.png')} style={{width: PAGE.w, height: PAGE.h}} />
			</Exhibit>
		</AbsoluteFill>
	);
};

const FIG7: [number, number] = [1343, 1303];
const Tee: React.FC = () => <ShotTee iw={FIG7[0]} ih={FIG7[1]} />;
export const act2b: SceneDef[] = [
	{id: 'a2b-tee', from: CUT.tee, to: CUT.p75 + 12, C: Tee, cues: [{frame: CUT.tee, sfx: 'paper_slide', gainDb: -16}]},
	{id: 'a2b-p75', from: CUT.p75, to: CUT.p76 + 12, C: ShotP75, cues: [{frame: CUT.p75, sfx: 'paper_slide', gainDb: -14}, {frame: F.ninetyeight, sfx: 'stamp', gainDb: -14}, {frame: F.overstated - 30, sfx: 'highlighter', gainDb: -14}, {frame: F.two51, sfx: 'stamp', gainDb: -14}, {frame: F.seven52, sfx: 'stamp', gainDb: -14}]},
	{id: 'a2b-p76', from: CUT.p76, to: CUT.p78 + 12, C: ShotP76, cues: [{frame: CUT.p76, sfx: 'paper_slide', gainDb: -14}, {frame: F.same54 - 30, sfx: 'highlighter', gainDb: -14}, {frame: F.counter, sfx: 'stamp', gainDb: -12}]},
	{id: 'a2b-p78', from: CUT.p78, to: CUT.end + 12, C: ShotP78, cues: [{frame: CUT.p78, sfx: 'paper_slide', gainDb: -14}, {frame: F.leaking - 30, sfx: 'highlighter', gainDb: -14}, {frame: F.not57 - 20, sfx: 'highlighter', gainDb: -12}]},
	];
