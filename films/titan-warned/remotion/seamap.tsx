import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {lead} from '../../../lib/remotion/Kinetic';
import {ease, tween} from '../../../lib/remotion/motion';
import {Chip, Honesty, T, vis} from './kit';
import atlantic from './atlantic.json';

// The sea between the harbour and the wreck, drawn from real coordinates: coastline from Natural Earth (public domain),
// the wreck at the position the U.S. Coast Guard report gives (41°43'55"N, 49°56'49"W). The straight line is a distance,
// not a ship's track, so the picture carries ILLUSTRATION. No sea boundary is drawn: the record gives none.

const W = 1920;
const H = 1080;
const PORT = {lat: 47.56, lon: -52.71};
const WRECK = {lat: 41.732, lon: -49.947};
const RAD = Math.PI / 180;
const merc = (lat: number): number => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2)) / RAD;

/** Centre of the frame and px per degree of longitude. */
export type View = {lat: number; lon: number; k: number};

export const SeaMap: React.FC<{from: number; to: number; view: [View, View]; port: number; wreck: number; route: [number, number]; ring?: number; home?: number}> = ({from, to, view, port, home, wreck, route, ring}) => {
	const f = useCurrentFrame();
	const t = tween(f, from, to, 0, 1, ease.camera);
	const mix = (a: number, b: number): number => a + (b - a) * t;
	const k = mix(view[0].k, view[1].k);
	const cx = mix(view[0].lon, view[1].lon);
	const cy = mix(merc(view[0].lat), merc(view[1].lat));
	const pt = (lat: number, lon: number): [number, number] => [W / 2 + (lon - cx) * k, H / 2 - (merc(lat) - cy) * k];
	const [px, py] = pt(PORT.lat, PORT.lon);
	const [wx, wy] = pt(WRECK.lat, WRECK.lon);
	const go = tween(f, route[0], route[1], 0, 1, ease.draw);
	const seen = lead(f, wreck, 14);
	const red = ring === undefined ? 0 : lead(f, ring, 18);
	const tone = red > 0.5 ? colors.red : colors.amber;
	return (
		<AbsoluteFill style={{opacity: vis(f, from, to, 12, 12), background: 'radial-gradient(ellipse at 45% 40%, #2f6f80 0%, #17414f 85%)'}}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 41}, (_, i) => -72 + i).map((lon) => {
					const [x] = pt(45, lon);
					return <line key={lon} x1={x} x2={x} y1={0} y2={H} stroke="#fff" strokeWidth={1} opacity={0.07} />;
				})}
				{Array.from({length: 22}, (_, i) => 34 + i).map((lat) => {
					const [, y] = pt(lat, cx);
					return <line key={lat} x1={0} x2={W} y1={y} y2={y} stroke="#fff" strokeWidth={1} opacity={0.07} />;
				})}
				{atlantic.rings.map((r, i) => (
					<path key={i} d={`M ${r.map(([lon, lat]) => pt(lat, lon).map((v) => v.toFixed(1)).join(' ')).join(' L ')} Z`} fill="#c9c3ae" stroke="#efe9d6" strokeWidth={2} />
				))}
				<line x1={px} y1={py} x2={px + (wx - px) * go} y2={py + (wy - py) * go} stroke={colors.ink} strokeWidth={6} strokeDasharray="18 12" />
				<circle cx={px} cy={py} r={13 * lead(f, port, 12)} fill={colors.ink} stroke={colors.void} strokeWidth={4} />
				{home === undefined ? null : <circle cx={px} cy={py} r={60 - 26 * lead(f, home, 14)} fill="none" stroke={colors.amber} strokeWidth={6} opacity={lead(f, home, 14)} />}
				<circle cx={wx} cy={wy} r={13 * seen} fill={tone} stroke={colors.void} strokeWidth={4} />
				<circle cx={wx} cy={wy} r={34 + 26 * (1 - seen) + 34 * red} fill="none" stroke={tone} strokeWidth={6} opacity={seen} />
			</svg>
			<div style={{position: 'absolute', left: px + 50, top: py - 30, opacity: lead(f, port, 12)}}><Chip text="ST. JOHN'S" size={44} tone={colors.ink} /></div>
			<div style={{position: 'absolute', left: wx + 110, top: wy - 30, opacity: seen}}><Chip text="THE TITANIC" size={44} tone={tone} /></div>
			<Honesty text="ILLUSTRATION" style={{left: 96, top: 64}} />
			<div style={{position: 'absolute', left: 96, bottom: 64, ...T(26, {color: colors.ink, background: 'rgba(10,13,18,0.78)', padding: '4px 12px'})}}>MAP DATA: NATURAL EARTH</div>
		</AbsoluteFill>
	);
};
