import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../../lib/remotion/brand';
import {lead} from '../../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../../lib/remotion/motion';
import {Cam, camOn, Tee3D} from '../tee3d';
import {Chip, Honesty, Pop, prog, T, vis} from '../kit';
import {around, box, Doc, PopChip, Recon} from '../shared';
import {sf, wf} from '../timing';
import {SceneDef} from './types';
import {Thermo} from './act4a';
import {FILM_FRAMES} from '../film_frames';

// ACT V, THE VERDICT, 11:14–end. Probable cause clauses highlighted alike (fairness T8); Palmer's CEO and the employees
// both on p. 73 (W60); Palmer's changes and P-25-18 (W61); Palmer's statement (W31); OSHA (W19, W30, W62); the PUC
// complaint labelled as allegations, pending (W29 context); 49 U.S.C. 1154(b) from the report's own back page (W29);
// the bulletin and what it is not (W17, W47, W55, W56); UGI's Table 3 (W16, W33); UGI's steam search (W57); the
// fitting's 100°F rating and no ground reading (W22). Channel name only in the outro.

const W = 1920;
const H = 1080;

const F = {
	degraded: wf(126, 'degraded'),
	steam126: wf(126, 'steam'),
	crack127: wf(127, 'crack'),
	lack127: wf(127, 'lack'),
	corrosion127: wf(127, 'corrosion'),
	ugis128: wf(128, 'lack'),
	incomplete: wf(128, 'incomplete'),
	severity: wf(129, 'severity'),
	palmers129: wf(129, "palmer's"),
	leave129: wf(129, 'leave'),
	chief130: wf(130, 'chief'),
	evacuate130: wf(130, 'evacuate'),
	some131: wf(131, 'some'),
	attendance: wf(131, 'attendance'),
	survivor: wf(131, 'survivor'),
	instructions: wf(131, 'instructions'),
	alarms132: wf(132, 'alarms'),
	heaters: wf(132, 'heaters'),
	spanish: wf(132, 'spanish'),
	asked133: wf(133, 'asked'),
	once133: wf(133, 'once'),
	said134: wf(134, 'said'),
	osha: wf(135, 'osha'),
	fortyfour: wf(135, 'fortyfour'),
	dollars135: wf(135, 'dollars'),
	unsupported: wf(136, 'unsupported'),
	contested: wf(136, 'contested'),
	settlement: wf(137, 'settlement'),
	required137: wf(137, 'required'),
	complaint138: wf(138, 'complaint'),
	two138: wf(138, 'two'),
	maximum138: wf(138, 'maximum'),
	allegation139: wf(139, 'allegation'),
	mediation139: wf(139, 'mediation'),
	safety140: wf(140, 'safety'),
	fault140: wf(140, 'fault'),
	law141: wf(141, 'law'),
	evidence141: wf(141, 'evidence'),
	damages141: wf(141, 'damages'),
	advisory142: wf(142, 'advisory'),
	onetime: wf(142, 'onetime'),
	hot142: wf(142, 'hot'),
	january143: wf(143, 'january'),
	accepted143: wf(143, 'accepted'),
	reminds144: wf(144, 'reminds'),
	heat144: wf(144, 'heat'),
	not145: wf(145, 'not'),
	obligations145: wf(145, 'obligations'),
	estimate146: wf(146, 'estimate'),
	six147: wf(147, 'six'),
	lines147: wf(147, 'lines'),
	seven147: wf(147, 'seven'),
	eightysix: wf(147, 'eightysix'),
	retired147: wf(147, 'retired'),
	total148: wf(148, 'total'),
	unknown148: wf(148, 'unknown'),
	counted: wf(149, 'counted'),
	near150: wf(150, 'near'),
	recording: wf(151, 'recording'),
	fixing: wf(151, 'fixing'),
	steam152: wf(152, 'steam'),
	thirtyfour: wf(153, 'thirtyfour'),
	fourteen: wf(153, 'fourteen'),
	five154: wf(154, 'five'),
	june155: wf(155, 'june'),
	four155: wf(155, 'four'),
	rated: wf(156, 'rated'),
	hundred156: wf(156, 'hundred'),
	measurement157: wf(157, 'measurement'),
	one158: wf(158, 'one'),
	customer158: wf(158, 'customer'),
	encourages: wf(159, 'encourages'),
	count159: wf(159, 'count'),
	require160: wf(160, 'require'),
	one160: wf(160, 'one'),
};

const CUT = {
	pc: sf(126) - 12,
	p10: wf(127, 'lack') - 16,
	emp: sf(130) - 12,
	since: sf(132) - 12,
	rec: sf(133) - 12,
	osha: sf(135) - 12,
	settle: sf(137) - 12,
	puc: sf(138) - 12,
	law: sf(140) - 12,
	adb: sf(142) - 12,
	adbB: sf(144) - 12,
	adbC: sf(145) - 12,
	t3: sf(146) - 12,
	ugi: sf(151) - 12,
	end: sf(156) - 12,
	outro: wf(160, 'one') + 50,
};

// ── 126–129: the probable cause, every clause highlighted the same way (T8) ──────────────────────────────────────
const PC1 = box(72, 594, 537, 656);
const PC2 = box(72, 657, 527, 703);
const PC3 = box(72, 704, 537, 718);
const PCa = box(72, 87, 310, 101);
const PCb = box(72, 103, 535, 133);
const PCc = box(72, 134, 539, 195);
const ShotPC: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			{f < CUT.p10 + 10 ? (
				<Doc src="pir_p9.png" from={CUT.pc} to={CUT.p10 + 10} pushTo={F.degraded} focus={around(PC1, PC3)} hl={[{...PC1, start: F.degraded - 30, draw: 40, steps: [wf(126, 'probable'), wf(126, 'names'), wf(126, 'degraded'), wf(126, 'tee')]}, {...PC2, start: F.steam126 - 20, draw: 50, steps: [wf(126, 'steam'), wf(126, 'escaping'), wf(126, 'unmarked')]}, {...PC3, start: F.crack127 - 20, draw: 30, steps: [wf(127, 'soil')]}]} label="PIR-25-01 · P. VIII" source="NTSB PIR-25-01 · PROBABLE CAUSE">
					<PopChip at={F.degraded - 30} text="NTSB PROBABLE CAUSE" top={180} />
				</Doc>
			) : null}
			{f >= CUT.p10 ? (
				<Doc src="pir_p10.png" from={CUT.p10} to={CUT.emp + 12} pushTo={F.ugis128} focus={around(PCa, PCc)} hl={[{...PCa, start: CUT.p10 + 4, draw: 30}, {...PCb, start: F.ugis128 - 20, draw: 50, steps: [wf(128, 'awareness'), wf(128, 'integrity')]}, {...PCc, start: F.palmers129 - 20, draw: 60, steps: [wf(129, 'insufficient'), wf(129, 'training'), wf(129, 'understand'), wf(129, 'leave')]}]} label="PIR-25-01 · P. IX" source="NTSB PIR-25-01 · PROBABLE CAUSE" inF={10}>
					<PopChip at={F.ugis128} text="CONTRIBUTING · THE LEAK" top={180} />
					<PopChip at={F.severity} text="CONTRIBUTING · THE SEVERITY" top={246} />
				</Doc>
			) : null}
		</AbsoluteFill>
	);
};

// ── 130–131: the CEO and the employees, both on p. 73 ─────────────────────────────────────────────────────────
const L73CEO = box(72, 640, 534, 654);
const L73EMP = box(72, 656, 539, 717);
const ShotEmp: React.FC = () => (
	<Doc src="pir_p73.png" from={CUT.emp} to={CUT.since + 12} pushTo={F.chief130} focus={around(L73CEO, L73EMP)} hl={[{...L73CEO, start: F.chief130 - 20, draw: F.evacuate130 - F.chief130 + 20}, {...L73EMP, start: F.some131 - 10, draw: F.instructions - F.some131, steps: [wf(131, 'employees'), wf(131, 'attendance'), wf(131, 'survivor'), wf(131, "supervisor's")]}]} label="PIR-25-01 · P. 62" source="NTSB PIR-25-01, SECTION 2.2.2 · INTERVIEWS">
		<PopChip at={F.chief130} text="PALMER'S CEO · TO THE NTSB" top={180} />
		<PopChip at={F.some131} text="BUILDING 1 EMPLOYEES · TO THE NTSB" top={246} />
	</Doc>
);

// ── 132–134: what Palmer changed; what the NTSB asked; Palmer's statement ─────────────────────────────────────
const L74SINCE = box(72, 441, 539, 518);
const L74REC = box(72, 657, 539, 703);
const ShotSince: React.FC = () => (
	<Doc src="pir_p74.png" from={CUT.since} to={CUT.rec + 12} pushTo={F.alarms132} focus={around(L74SINCE, L74SINCE)} hl={[{...L74SINCE, start: F.alarms132 - 30, draw: F.spanish - F.alarms132 + 40, steps: [wf(132, 'alarms'), wf(132, 'buildings'), wf(132, 'replaced'), wf(132, 'heaters'), wf(132, 'spanish')]}]} label="PIR-25-01 · P. 63" source="NTSB PIR-25-01, SECTION 2.2.2" inF={10}>
		<PopChip at={F.alarms132} text="PALMER · SINCE THE EXPLOSION" top={180} />
	</Doc>
);
const ShotRec: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc src="pir_p74.png" from={CUT.rec} to={CUT.osha + 12} pushTo={F.asked133} focus={around(L74REC, L74REC)} hl={[{...L74REC, start: F.asked133 - 20, draw: F.once133 - F.asked133 + 30, steps: [wf(133, 'asked'), wf(133, 'everyone'), wf(133, 'once')]}]} label="PIR-25-01 · P. 63" source="NTSB PIR-25-01 · RECOMMENDATION P-25-18" inF={10}>
			<PopChip at={F.asked133} text="NTSB RECOMMENDATION P-25-18 · TO PALMER" top={180} />
			<Pop f={f} at={F.said134} style={{left: 96, bottom: 150}}>
				<Chip text="R.M. PALMER · PUBLIC STATEMENT AFTER THE REPORT" tone={colors.ink} size={30} style={{background: 'rgba(10,13,18,0.92)'}} />
			</Pop>
		</Doc>
	);
};

// ── 135–137: OSHA, p. 60 ───────────────────────────────────────────────────────────────────────────────────
const L60OSHA = box(108, 419, 516, 465);
const L60CONT = box(72, 599, 428, 611);
const L60SET = box(72, 660, 535, 708);
const ShotOsha: React.FC = () => {
	const f = useCurrentFrame();
	const pen = Math.round(tween(f, F.fortyfour - 10, F.dollars135 + 6, 0, 44483, ease.camera));
	return (
		<Doc src="pir_p60.png" from={CUT.osha} to={CUT.settle + 12} pushTo={F.osha} focus={around(L60OSHA, L60CONT)} hl={[{...L60OSHA, start: F.osha - 20, draw: 50, steps: [wf(135, 'osha'), wf(135, 'federal'), wf(135, 'penalties')]}, {...L60CONT, start: F.contested - 20, draw: 30}]} label="PIR-25-01 · P. 49" source="NTSB PIR-25-01, SECTION 1.9.1">
			<PopChip at={F.osha} text="OSHA · THE US FEDERAL WORKPLACE SAFETY AGENCY" top={180} />
			<div style={{position: 'absolute', right: 110, bottom: 150, opacity: lead(f, F.fortyfour - 10, 10), background: 'rgba(10,13,18,0.92)', border: `2px solid ${colors.amber}`, padding: '10px 20px 8px'}}>
				<div style={T(26, {color: colors.ink})}>OSHA PROPOSED PENALTIES · OCT 2023</div>
				<div style={T(64, {fontWeight: 700, color: colors.amber, fontVariantNumeric: 'tabular-nums'})}>{`$${pen.toLocaleString('en-US')}`}</div>
				<div style={T(26, {color: colors.ink, opacity: lead(f, F.contested, 10)})}>PALMER CONTESTED</div>
			</div>
		</Doc>
	);
};
const ShotSettle: React.FC = () => (
	<Doc src="pir_p60.png" from={CUT.settle} to={CUT.puc + 12} pushTo={F.settlement} focus={around(L60SET, L60SET)} hl={[{...L60SET, start: F.settlement - 20, draw: F.required137 - F.settlement + 40, steps: [wf(137, 'settlement'), wf(137, 'gasleak'), wf(137, 'training'), wf(137, 'required')]}]} label="PIR-25-01 · P. 49" source="NTSB PIR-25-01, SECTION 1.9.1 · FOOTNOTE 83" inF={10}>
		<PopChip at={F.settlement} text="OSHA SETTLEMENT" top={180} />
	</Doc>
);

// ── 138–139: the PUC complaint, p. 35; allegations, pending ───────────────────────────────────────────────────
const L37PEN = box(72, 589, 536, 688);
const ShotPuc: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc head={156} src="complaint_p37.png" from={CUT.puc} to={CUT.law + 12} pushTo={F.two138} focus={around(L37PEN, L37PEN)} hl={[{...box(72, 589, 536, 605), start: wf(138, 'seeks') - 14, draw: 22}, {...box(72, 616, 536, 632), start: wf(138, 'two') - 14, draw: 22}, {...box(72, 644, 471, 660), start: wf(138, 'million') - 14, draw: 22}, {...box(72, 672, 527, 688), start: wf(138, 'maximum') - 14, draw: 22}]} label="PA PUC DOCKET C-2026-3061133 · P. 35" source="PA PUC BUREAU OF INVESTIGATION & ENFORCEMENT · FORMAL COMPLAINT">
			<Honesty text="ALLEGATIONS · PENDING · UGI HAS ANSWERED" style={{left: 96, top: 92, fontSize: 32}} />
			<Pop f={f} at={F.mediation139} style={{right: 110, top: 92}}>
				<Chip text="IN MEDIATION · AS OF DEC 2026" tone={colors.amber} size={36} />
			</Pop>
		</Doc>
	);
};

// ── 140–141: the report's own back page: no fault; 49 U.S.C. 1154(b) ──────────────────────────────────────────
const L110F = box(108, 212, 535, 263);
const L110L = box(72, 278, 532, 329);
const ShotLaw: React.FC = () => (
	<Doc src="pir_p110.png" from={CUT.law} to={CUT.adb + 12} pushTo={F.fault140} focus={around(L110F, L110L)} hl={[{...L110F, start: F.safety140 - 20, draw: F.fault140 - F.safety140 + 30, steps: [wf(140, 'safety'), wf(140, 'investigation'), wf(140, 'causes'), wf(140, 'fault')]}, {...L110L, start: F.law141 - 20, draw: F.damages141 - F.law141 + 30, steps: [wf(141, 'law'), wf(141, 'report'), wf(141, 'evidence'), wf(141, 'damages')]}]} label="PIR-25-01 · BACK PAGE" source="NTSB PIR-25-01 · 49 U.S.C. 1154(b)">
		<PopChip at={F.law141} text="49 U.S.C. 1154(b)" top={180} />
	</Doc>
);

// ── 142–145: the bulletin, Federal Register, 23 JAN 2026 ────────────────────────────────────────────────────
const FRQ = box(222, 196, 392, 239);
const FRN = box(399, 138, 563, 216);
const FRR = box(222, 565, 392, 615);
const ShotAdb: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			{f < CUT.adbB + 10 ? (
				<Doc src="fr_adb_p1.png" from={CUT.adb} to={CUT.adbB + 10} pushTo={F.advisory142} focus={around(FRQ, FRQ)} hl={[{...FRQ, start: F.onetime - 30, draw: F.hot142 - F.onetime + 30, pitch: 10, steps: [wf(142, 'onetime'), wf(142, 'inventory'), wf(142, 'plastic'), wf(142, 'hot')]}]} label="FEDERAL REGISTER · 23 JAN 2026 · P. 2995" source="PHMSA · ADVISORY BULLETIN ADB-2026-01">
					<PopChip at={F.advisory142} text="PHMSA · THE US PIPELINE SAFETY REGULATOR" top={180} />
					<Pop f={f} at={F.accepted143} style={{right: 110, bottom: 150}}>
						<Chip text="NTSB · CLOSED, ACCEPTABLE ACTION · 22 APR 2026" tone={colors.cyan} size={30} style={{background: 'rgba(10,13,18,0.92)'}} />
					</Pop>
				</Doc>
			) : null}
			{f >= CUT.adbB && f < CUT.adbC + 10 ? (
				<Doc src="fr_adb_p1.png" from={CUT.adbB} to={CUT.adbC + 10} pushTo={F.reminds144} focus={around(FRR, FRR)} hl={[{...FRR, start: F.reminds144 - 20, draw: F.heat144 - F.reminds144 + 30, pitch: 10, steps: [wf(144, 'reminds'), wf(144, 'operators'), wf(144, 'integrity'), wf(144, 'require'), wf(144, 'heat')]}]} label="FEDERAL REGISTER · 23 JAN 2026 · P. 2995" source="PHMSA · ADVISORY BULLETIN ADB-2026-01" inF={10} />
			) : null}
			{f >= CUT.adbC ? (
				<Doc src="fr_adb_p1.png" from={CUT.adbC} to={CUT.t3 + 12} pushTo={F.not145} focus={around(FRN, FRN)} hl={[{...FRN, start: F.not145 - 30, draw: F.obligations145 - F.not145 + 40, pitch: 10, steps: [wf(145, 'advisory'), wf(145, 'bulletins'), wf(145, 'not'), wf(145, 'rules'), wf(145, 'impose'), wf(145, 'new'), wf(145, 'obligations')]}]} label="FEDERAL REGISTER · 23 JAN 2026 · P. 2995" source="PHMSA · ADVISORY BULLETIN ADB-2026-01" inF={10}>
					<PopChip at={F.obligations145} text="NOT A RULE · NO NEW OBLIGATIONS" top={180} />
				</Doc>
			) : null}
		</AbsoluteFill>
	);
};

// ── 146–150: UGI's own estimate, Table 3, p. 58 ─────────────────────────────────────────────────────────────
const T3TOT = box(383, 531, 423, 546);
const T3POT = box(386, 487, 420, 501);
const T3RET = box(481, 487, 510, 501);
const T3UNK = box(473, 531, 518, 546);
const ShotT3: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Doc foot={290} src="pir_p58.png" from={CUT.t3} to={CUT.ugi + 12} pushTo={F.estimate146} focus={around(box(72, 338, 532, 560), box(72, 338, 532, 560))} hl={[{...T3TOT, start: F.six147 - 16, draw: 20}, {...T3POT, start: F.eightysix - 16, draw: 20}, {...T3RET, start: F.retired147 - 16, draw: 20}, {...T3UNK, start: F.unknown148 - 16, draw: 20}]} label="PIR-25-01 · P. 47 · TABLE 3" source="NTSB PIR-25-01 · UGI ESTIMATE AFTER THE ACCIDENT">
			<PopChip at={F.estimate146} text="UGI'S OWN ESTIMATE" top={180} />
			{([
				[F.six147, '617,069', 'ACTIVE SERVICE LINES', colors.ink],
				[F.eightysix, '86,891', 'MAY BE ALDYL A · 1 IN 7', colors.amber],
				[F.retired147, '6,482', 'RETIRED · MAY BE ALDYL A', colors.amber],
				[F.unknown148, 'UNKNOWN', 'ALL RETIRED LINES', colors.red],
			] as [number, string, string, string][]).map(([at, v, l, tone], i) => (
				<div key={v} style={{position: 'absolute', left: 96 + i * 436, top: 838, width: 420, opacity: lead(f, at - 8, 10)}}>
					<div style={T(84, {fontWeight: 700, color: tone, fontVariantNumeric: 'tabular-nums'})}>{v}</div>
					<div style={T(26, {color: colors.ink})}>{l}</div>
				</div>
			))}
		</Doc>
	);
};

// ── 151–155: UGI's search for steam lines (its response to P-25-17, as the NTSB records it) ────────────────────
const Count: React.FC<{f: number; at: number; to: number; label: string; tone: string; x: number}> = ({f, at, to, label, tone, x}) => {
	const v = Math.round(tween(f, at - 8, at + 14, 0, to, ease.camera));
	const o = lead(f, at - 8, 10);
	return (
		<div style={{position: 'absolute', left: x, top: 215, width: 350, minHeight: 250, textAlign: 'center', opacity: o, background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '8px 6px 14px'}}>
			<div style={T(150, {fontWeight: 700, color: tone, fontVariantNumeric: 'tabular-nums'})}>{v}</div>
			<div style={T(30, {color: colors.ink})}>{label}</div>
		</div>
	);
};
const ShotUgi: React.FC = () => {
	const f = useCurrentFrame();
	const k = vis(f, CUT.ugi, CUT.end + 12, 12, 10);
	const fixed = prog(f, F.four155 - 8, F.four155 + 14);
	return (
		<AbsoluteFill style={{opacity: k}}>
			<Tee3D width={W} height={H} cam={{pos: [-30 + 16 * tween(f, CUT.ugi, CUT.end, 0, 1, ease.camera), 30 - 10 * tween(f, CUT.ugi, CUT.end, 0, 1, ease.camera), -70], look: [-14, 6, 8], fov: 38}} cap={0} crack={1} newTee={1} ball={0} soil={1} asphalt={0} steamLit={lead(f, F.steam152, 14)} exposure={2.4} />
			<div style={{position: 'absolute', inset: 0, background: 'rgba(10,13,18,0.16)'}} />
			<Recon />
			<div style={{position: 'absolute', left: 96, top: 120, opacity: lead(f, F.recording, 10)}}>
				<Chip text="UGI · SINCE THE EXPLOSION · RETIRED TEES NOW RECORDED AND FIXED WHEN UNCOVERED" tone={colors.cyan} size={30} />
			</div>
			<Count f={f} at={F.thirtyfour} to={34} label="CUSTOMERS CONTACTED" tone={colors.ink} x={100} />
			<Count f={f} at={F.fourteen} to={14} label="LOCATIONS TO INVESTIGATE" tone={colors.amber} x={480} />
			<Count f={f} at={F.five154} to={5} label="WITH OLDER PLASTIC" tone={colors.red} x={860} />
			<div style={{position: 'absolute', left: 1240, top: 215, width: 480, minHeight: 250, textAlign: 'center', background: 'rgba(10,13,18,0.82)', border: `1px solid ${colors.border}`, padding: '8px 6px 14px', opacity: lead(f, F.four155 - 8, 10)}}>
				<div style={T(150, {fontWeight: 700, color: colors.cyan, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'})}>{`${Math.round(4 * fixed)}/5`}</div>
				<div style={T(30, {color: colors.ink})}>FIXED BY 30 JUN 2025</div>
			</div>
			<div style={{position: 'absolute', left: 96, bottom: 120, background: 'rgba(10,13,18,0.82)', padding: '4px 12px', ...T(26, {color: colors.ink})}}>UGI RESPONSE TO NTSB RECOMMENDATION P-25-17 · AS REPORTED TO THE NTSB</div>
		</AbsoluteFill>
	);
};

// ── 156–160: the fitting, the rating, no reading; one utility counted, the rest encouraged ──────────────────────
const E_A: Cam = {pos: [-5, 7, -15], look: [0, 3, 0], fov: 32};
const E_B: Cam = {pos: [-26, 40, -88], look: [-10, 6, 8], fov: 38};
const E_C: Cam = {pos: [-34, 52, -112], look: [-10, 6, 8], fov: 38};
const ShotEnd: React.FC = () => {
	const f = useCurrentFrame();
	const cam = camOn(f, [
		{frame: CUT.end, cam: E_A},
		{frame: F.one158 - 20, cam: E_A},
		{frame: F.require160, cam: E_B},
		{frame: FILM_FRAMES, cam: E_C},
	]);
	const k = vis(f, CUT.end, FILM_FRAMES, 12, 1);
	const fade = prog(f, CUT.outro - 30, CUT.outro);
	return (
		<AbsoluteFill style={{opacity: k, background: colors.void}}>
			<div style={{position: 'absolute', inset: 0, opacity: 1 - 0.78 * fade}}>
				<Tee3D width={W} height={H} cam={cam} cap={0} crack={1} newTee={1} ball={0} soil={1} asphalt={0} heat={0.25} exposure={1.5} />
				<Thermo f={f} o={1 - prog(f, F.one158 - 30, F.one158)} noteAt={F.measurement157} />
				<div style={{opacity: 1 - fade}}>
				<Pop f={f} at={F.hundred156} style={{left: 96, top: 120}}>
					<Chip text="RATED FOR 100°F (38°C)" tone={colors.amber} size={36} />
				</Pop>
				<Pop f={f} at={F.one158} style={{left: 96, top: 186}}>
					<Chip text="ONE UTILITY · COUNTED, CUSTOMER BY CUSTOMER" tone={colors.cyan} size={30} />
				</Pop>
				<Pop f={f} at={F.encourages} style={{left: 96, top: 240}}>
					<Chip text="EVERY OTHER OPERATOR · ENCOURAGED" tone={colors.ink} size={30} />
				</Pop>
				<Pop f={f} at={F.require160} style={{left: 96, top: 294}}>
					<Chip text="NOT REQUIRED" tone={colors.red} size={36} />
				</Pop>
				</div>
			</div>
			<Recon />
			<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 170, opacity: fade}}>
				<div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, letterSpacing: '0.22em', color: colors.ink, transform: `scale(${1 + 0.05 * tween(f, CUT.outro - 30, FILM_FRAMES, 0, 1, (t) => t)})`}}>MARGIN OF ERROR</div>
			</div>
		</AbsoluteFill>
	);
};

export const act5: SceneDef[] = [
	{id: 'a5-pc', from: CUT.pc, to: CUT.emp + 12, C: ShotPC, cues: [{frame: CUT.pc, sfx: 'paper_slide', gainDb: -14}, {frame: F.degraded - 30, sfx: 'highlighter', gainDb: -12}, {frame: F.steam126 - 20, sfx: 'highlighter', gainDb: -14}, {frame: F.ugis128 - 20, sfx: 'highlighter', gainDb: -14}, {frame: F.palmers129 - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-emp', from: CUT.emp, to: CUT.since + 12, C: ShotEmp, cues: [{frame: CUT.emp, sfx: 'paper_slide', gainDb: -14}, {frame: F.some131 - 10, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-since', from: CUT.since, to: CUT.rec + 12, C: ShotSince, cues: [{frame: F.alarms132 - 30, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-rec', from: CUT.rec, to: CUT.osha + 12, C: ShotRec, cues: [{frame: F.asked133 - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-osha', from: CUT.osha, to: CUT.settle + 12, C: ShotOsha, cues: [{frame: CUT.osha, sfx: 'paper_slide', gainDb: -14}, {frame: F.dollars135, sfx: 'stamp', gainDb: -12}]},
	{id: 'a5-settle', from: CUT.settle, to: CUT.puc + 12, C: ShotSettle, cues: [{frame: F.settlement - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-puc', from: CUT.puc, to: CUT.law + 12, C: ShotPuc, cues: [{frame: CUT.puc, sfx: 'paper_slide', gainDb: -14}, {frame: F.two138 - 30, sfx: 'highlighter', gainDb: -12}]},
	{id: 'a5-law', from: CUT.law, to: CUT.adb + 12, C: ShotLaw, cues: [{frame: CUT.law, sfx: 'paper_slide', gainDb: -14}, {frame: F.law141 - 20, sfx: 'highlighter', gainDb: -14}]},
	{id: 'a5-adb', from: CUT.adb, to: CUT.t3 + 12, C: ShotAdb, cues: [{frame: CUT.adb, sfx: 'paper_slide', gainDb: -14}, {frame: F.accepted143, sfx: 'stamp', gainDb: -12}, {frame: F.not145 - 30, sfx: 'highlighter', gainDb: -12}]},
	{id: 'a5-t3', from: CUT.t3, to: CUT.ugi + 12, C: ShotT3, cues: [{frame: CUT.t3, sfx: 'paper_slide', gainDb: -14}, {frame: F.eightysix - 16, sfx: 'highlighter', gainDb: -12}, {frame: F.unknown148 - 16, sfx: 'highlighter', gainDb: -12}]},
	{id: 'a5-ugi', from: CUT.ugi, to: CUT.end + 12, C: ShotUgi, cues: [{frame: F.thirtyfour, sfx: 'relay_click', gainDb: -14}, {frame: F.fourteen, sfx: 'relay_click', gainDb: -14}, {frame: F.five154, sfx: 'relay_click', gainDb: -14}, {frame: F.four155, sfx: 'stamp', gainDb: -12}]},
	{id: 'a5-end', from: CUT.end, to: FILM_FRAMES, C: ShotEnd, cues: [{frame: F.hundred156, sfx: 'relay_click', gainDb: -14}, {frame: F.measurement157, sfx: 'stamp', gainDb: -12}, {frame: F.require160, sfx: 'transformer_hum', gainDb: -16}]},
];
