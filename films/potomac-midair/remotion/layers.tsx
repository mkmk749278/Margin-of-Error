import React from 'react';
import {interpolate} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {lead} from '../../../lib/remotion/Kinetic';
import {clamp, Honesty, mono, prog, T} from './kit';

// Act II's two made pictures for the mechanism (PLAYBOOK §11: made pictures carry the mechanism), both labelled.

export type Layer = {name: string; sub: string; at: number; tone?: string};

/**
 * THE FOUR LAYERS: four plates in 2.5D, stacked as the narration names them. Each plate has its own holes; on `gapsAt`
 * the holes glow red. `dim` (0..1 per plate) pushes a plate back (Act II's later "we will come to" beat).
 */
export const FourLayers: React.FC<{f: number; start: number; end: number; layers: Layer[]; gapsAt?: number; dim?: number[]; tilt?: [number, number]; platesAt?: number}> = ({f, start, end, layers, gapsAt, dim = [], tilt = [58, 50], platesAt}) => {
	const o = Math.min(lead(f, start, 14), 1 - interpolate(f, [end - 14, end], [0, 1], clamp));
	if (o <= 0) return null;
	const rx = interpolate(f, [start, end], tilt, clamp);
	const rz = interpolate(f, [start, end], [-14, -20], clamp);
	const g = gapsAt === undefined ? 0 : prog(f, gapsAt - 10, gapsAt + 12);
	// each plate's holes, in plate units (0..1): different on every layer, so a straight line can find a way through
	const HOLES: [number, number, number][][] = [
		[[0.22, 0.35, 0.09], [0.64, 0.62, 0.07]],
		[[0.42, 0.3, 0.08], [0.7, 0.55, 0.1], [0.2, 0.7, 0.06]],
		[[0.56, 0.45, 0.09], [0.3, 0.25, 0.06]],
		[[0.48, 0.6, 0.08], [0.78, 0.3, 0.07]],
	];
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1400, perspectiveOrigin: '50% 30%'}}>
				{layers.map((L, i) => {
					const k = lead(f, platesAt === undefined ? L.at : platesAt + i * 8, 16);
					const d = dim[i] ?? 0;
					const tone = L.tone ?? colors.cyan;
					const y = 60 + i * 140 + (1 - k) * 60;
					return (
						<div key={i} style={{position: 'absolute', left: 760, top: y, width: 900, height: 520, transform: `rotateX(${rx}deg) rotateZ(${rz}deg)`, transformOrigin: '50% 50%', opacity: k * (1 - d * 0.7)}}>
							<svg width={900} height={520} style={{position: 'absolute', inset: 0}}>
								<defs>
									<mask id={`m${i}`}>
										<rect width={900} height={520} fill="white" />
										{HOLES[i % 4].map(([hx, hy, hr], j) => (
											<circle key={j} cx={hx * 900} cy={hy * 520} r={hr * 900} fill="black" />
										))}
									</mask>
								</defs>
								<rect width={900} height={520} fill={tone} fillOpacity={0.16} stroke={tone} strokeWidth={3} mask={`url(#m${i})`} />
								{HOLES[i % 4].map(([hx, hy, hr], j) => (
									<circle key={j} cx={hx * 900} cy={hy * 520} r={hr * 900} fill="none" stroke={colors.red} strokeWidth={4 + 4 * g} opacity={g} />
								))}
							</svg>
						</div>
					);
				})}
			</div>
			{layers.map((L, i) => {
				const k = lead(f, L.at, 12);
				const d = dim[i] ?? 0;
				return (
					<div key={i} style={{position: 'absolute', left: 96, top: 300 + i * 150, opacity: k * (1 - d * 0.6), transform: `translateX(${((1 - k) * -30).toFixed(1)}px)`}}>
						<div style={T(40, {color: L.tone ?? colors.cyan, fontWeight: 700, letterSpacing: 3})}>
							{i + 1} · {L.name}
						</div>
						<div style={T(26, {color: colors.ink, marginTop: 4})}>{L.sub}</div>
					</div>
				);
			})}
			<Honesty text="ILLUSTRATION · THE FOUR LAYERS AS THE NTSB DESCRIBES THEM" style={{left: 96, bottom: 40}} />
		</div>
	);
};

/**
 * A barometric altimeter (ILLUSTRATION, not the accident instrument): one turn of the long needle is 1,000 ft. The
 * needle reads `read(f)`; `band` (0..1) draws the arc the instrument may legally be off by (±`bandFt`).
 */
export const Altimeter: React.FC<{f: number; start: number; end: number; read: (f: number) => number; band?: number; bandFt?: number; x?: number; y?: number; r?: number; label?: string}> = ({f, start, end, read, band = 0, bandFt = 100, x = 960, y = 500, r = 330, label = 'ILLUSTRATION · A BAROMETRIC ALTIMETER, NOT THE ACCIDENT INSTRUMENT'}) => {
	const o = Math.min(lead(f, start, 14), 1 - interpolate(f, [end - 14, end], [0, 1], clamp));
	if (o <= 0) return null;
	const ang = (ft: number): number => (ft / 1000) * 2 * Math.PI - Math.PI / 2;
	const pt = (ft: number, rr: number): [number, number] => [x + Math.cos(ang(ft)) * rr, y + Math.sin(ang(ft)) * rr];
	const v = read(f);
	const [nx, ny] = pt(v, r * 0.82);
	const arc = (a: number, b: number, rr: number): string => {
		const [x1, y1] = pt(a, rr);
		const [x2, y2] = pt(b, rr);
		return `M ${x1} ${y1} A ${rr} ${rr} 0 ${b - a > 500 ? 1 : 0} 1 ${x2} ${y2}`;
	};
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<circle cx={x} cy={y} r={r + 22} fill="#0d1119" stroke={colors.border} strokeWidth={3} />
				<circle cx={x} cy={y} r={r} fill="#05070b" stroke="#334155" strokeWidth={2} />
				{Array.from({length: 50}, (_, i) => {
					const ft = i * 20;
					const big = i % 5 === 0;
					const [a1, b1] = pt(ft, r * (big ? 0.84 : 0.9));
					const [a2, b2] = pt(ft, r * 0.97);
					return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={colors.ink} strokeWidth={big ? 6 : 2.5} />;
				})}
				{Array.from({length: 10}, (_, i) => {
					const [tx, ty] = pt(i * 100, r * 0.7);
					return (
						<text key={i} x={tx} y={ty + 22} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={62} fill={colors.ink}>
							{i}
						</text>
					);
				})}
				{band > 0 ? <path d={arc(v - bandFt, v + bandFt, r * 1.0)} fill="none" stroke={colors.amber} strokeWidth={22} strokeOpacity={0.55 * band} strokeLinecap="butt" /> : null}
				<line x1={x} y1={y} x2={nx} y2={ny} stroke={colors.ink} strokeWidth={12} strokeLinecap="round" />
				<circle cx={x} cy={y} r={26} fill="#1e293b" stroke={colors.ink} strokeWidth={3} />
				<text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={mono} fontSize={30} fill={colors.ink} letterSpacing={3}>
					ALT · 100 FT
				</text>
			</svg>
			<div style={{position: 'absolute', left: x + r + 80, top: y - 70, fontFamily: mono, fontWeight: 700, fontSize: 88, color: colors.ink, fontVariantNumeric: 'tabular-nums'}}>
				{Math.round(v)} FT
				<div style={T(36, {color: colors.ink, fontWeight: 400})}>({Math.round(v * 0.3048)} m) INDICATED</div>
			</div>
			<Honesty text={label} style={{left: 96, bottom: 40}} />
		</div>
	);
};
