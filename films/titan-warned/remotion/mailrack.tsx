import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {T} from './kit';
import {Cam, CameraRig, StudioEnv, Vec3, clamp01, hash, project, smooth} from './three';

// THE MAIL LOG (signatures 1 and 3; ROI 4.20.10; claims T10, T11, T23): a post rack instead of a screen of rows, so the
// missing message is a thing the viewer can see: an empty slot. Top row: the person the safety agency wrote to. Bottom
// row: the person now doing the job. ILLUSTRATION, always labelled: the number of envelopes is not a count from the
// report, and no envelope carries a date, a name or a subject. Only the empty slot is dated (26 FEB 2018).

export const SLOTS = 7;
export const GAP = 3; // the middle slot stays empty
const W = 1.9;
const H = 1.5;
const D = 1.7;
const TOP = 1.55;
const BOT = -1.35;
export const slotX = (i: number): number => (i - (SLOTS - 1) / 2) * W;
export const slotPos = (i: number, row: 'top' | 'bottom'): Vec3 => [slotX(i), row === 'top' ? TOP : BOT, 0];

export type RackProps = {
	width: number;
	height: number;
	cam: Cam;
	/** per slot, 0–1: the envelope flies in to the top row */
	arrive: number[];
	/** per slot, 0–1: a copy is passed on to the row below (the original stays, as an email does) */
	forward: number[];
	/** 0–1: the lamp narrows to the empty slot */
	focus?: number;
	/** 0–1: an envelope that goes straight to the bottom row's middle slot (28 AUG 2019) */
	late?: number;
};

const useWood = (): THREE.DataTexture =>
	useMemo(() => {
		const w = 512;
		const h = 128;
		const d = new Uint8Array(w * h * 4);
		for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
			const warp = 5 * Math.sin(x / 71) + 3 * Math.sin(x / 29 + 1.7);
			const ring = 0.5 + 0.5 * Math.sin((y + warp) * 0.42 + 2 * hash(Math.floor((y + warp) / 9), 4));
			const fibre = hash(Math.floor(x / 23) + Math.floor(y) * 57, 9);
			const k = 0.66 + 0.2 * ring + 0.14 * fibre;
			const i = (y * w + x) * 4;
			d[i] = 146 * k;
			d[i + 1] = 101 * k;
			d[i + 2] = 63 * k;
			d[i + 3] = 255;
		}
		const t = new THREE.DataTexture(d, w, h);
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.colorSpace = THREE.SRGBColorSpace;
		t.magFilter = THREE.LinearFilter;
		t.minFilter = THREE.LinearMipmapLinearFilter;
		t.generateMipmaps = true;
		t.anisotropy = 8;
		t.needsUpdate = true;
		return t;
	}, []);

const Board: React.FC<{at: Vec3; size: Vec3; wood: THREE.Texture; dark?: boolean}> = ({at, size, wood, dark}) => (
	<mesh position={at} castShadow receiveShadow>
		<boxGeometry args={size} />
		<meshStandardMaterial map={wood} color={dark ? '#6d6258' : '#ffffff'} roughness={0.62} metalness={0} />
	</mesh>
);

/** One envelope, standing in a slot, its flap and a sea-green band to the front. No writing: nothing is invented. */
const Envelope: React.FC<{at: Vec3; tilt: number; turn: number; late?: boolean}> = ({at, tilt, turn, late}) => {
	const flap = useMemo(() => {
		const s = new THREE.Shape();
		s.moveTo(-0.72, 0.47);
		s.lineTo(0, -0.06);
		s.lineTo(0.72, 0.47);
		s.closePath();
		return new THREE.ShapeGeometry(s);
	}, []);
	return (
		<group position={at} rotation={[-0.1, turn, tilt]}>
			<mesh castShadow receiveShadow>
				<boxGeometry args={[1.48, 0.98, 0.05]} />
				<meshStandardMaterial color="#efe6d2" roughness={0.85} />
			</mesh>
			<mesh geometry={flap} position={[0, 0, 0.032]} castShadow>
				<meshStandardMaterial color="#e2d6bb" roughness={0.85} />
			</mesh>
			<mesh position={[0, -0.36, 0.03]}>
				<boxGeometry args={[1.48, 0.07, 0.01]} />
				<meshStandardMaterial color={late ? '#f59e0b' : '#2f8f83'} roughness={0.7} />
			</mesh>
		</group>
	);
};

const bez = (a: Vec3, b: Vec3, c: Vec3, t: number): Vec3 => [0, 1, 2].map((i) => (1 - t) * (1 - t) * a[i] + 2 * t * (1 - t) * b[i] + t * t * c[i]) as Vec3;

export const envelopePath = (i: number, arrive: number, forward: number): Vec3 => {
	const top: Vec3 = [slotX(i), TOP - 0.1, 0.2];
	const bot: Vec3 = [slotX(i), BOT - 0.1, 0.2];
	if (forward > 0) {
		const t = smooth(forward);
		return bez(top, [slotX(i), (TOP + BOT) / 2, 5.2], bot, t);
	}
	const t = smooth(arrive);
	// out in front of its slot first, then straight in: it never cuts through a divider
	const front: Vec3 = [slotX(i), TOP + 0.1, 3];
	return t < 0.65 ? bez([slotX(i) - 7, 5.5, 9], [slotX(i) - 1, 3.6, 6], front, t / 0.65) : bez(front, [slotX(i), TOP - 0.02, 1.6], top, (t - 0.65) / 0.35);
};

export const MailRack: React.FC<RackProps> = ({width, height, cam, arrive, forward, focus = 0, late = 0}) => {
	const wood = useWood();
	const f = smooth(focus);
	const full = SLOTS * W + 0.2;
	const lateT = smooth(late);
	const latePos = lateT < 0.65 ? bez([-6, 1, 9], [-1, 0, 7], [0, BOT + 0.1, 3], lateT / 0.65) : bez([0, BOT + 0.1, 3], [0, BOT, 1.6], [0, BOT - 0.1, 0.2], (lateT - 0.65) / 0.35);
	const spot = useMemo(() => new THREE.Object3D(), []);
	spot.position.set(0, TOP, 0);
	return (
		<div style={{position: 'relative', width, height, background: '#0a0d12'}}>
			<ThreeCanvas width={width} height={height} shadows="soft" gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1}}>
				<color attach="background" args={['#0a0d12']} />
				<CameraRig cam={cam} />
				<StudioEnv intensity={0.22 - 0.15 * f} />
				<hemisphereLight args={['#cfe0dd', '#2a1c10', 0.55 - 0.4 * f]} />
				<directionalLight position={[-5, 9, 11]} intensity={2.3 - 1.75 * f} color="#ffe3bd" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0006} />
				<directionalLight position={[8, 2, 8]} intensity={0.35 - 0.2 * f} color="#7fd0c4" />
				<primitive object={spot} />
				<spotLight position={[0, 4.2, 9]} target={spot} angle={0.13} penumbra={0.75} intensity={230 * f} distance={30} decay={1.6} color="#ffe9c9" />

				{/* wall and shelf top behind the rack */}
				<mesh position={[0, 0, -D / 2 - 0.12]} receiveShadow>
					<planeGeometry args={[60, 30]} />
					<meshStandardMaterial color="#26373a" roughness={0.95} />
				</mesh>
				<Board at={[0, 0.1, -D / 2]} size={[full, 6.0, 0.12]} wood={wood} dark />
				{[TOP + H / 2 + 0.08, TOP - H / 2 - 0.08, BOT + H / 2 + 0.08, BOT - H / 2 - 0.08].map((y) => (
					<Board key={y} at={[0, y, 0]} size={[full, 0.12, D]} wood={wood} />
				))}
				{Array.from({length: SLOTS + 1}, (_, i) => [TOP, BOT].map((y) => <Board key={`${i}${y}`} at={[(i - SLOTS / 2) * W, y, 0]} size={[0.1, H + 0.04, D]} wood={wood} />))}

				{Array.from({length: SLOTS}, (_, i) => {
					const a = clamp01(arrive[i] ?? 0);
					if (i === GAP || a <= 0.001) return null;
					const fw = clamp01(forward[i] ?? 0);
					const tilt = (hash(i, 7) - 0.5) * 0.09;
					const turn = (hash(i, 8) - 0.5) * 0.16;
					return (
						<React.Fragment key={i}>
							<Envelope at={envelopePath(i, a, 0)} tilt={tilt + 0.5 * (1 - smooth(a))} turn={turn - 0.5 * (1 - smooth(a))} />
							{fw > 0.001 ? <Envelope at={envelopePath(i, 1, fw)} tilt={-tilt} turn={turn} /> : null}
						</React.Fragment>
					);
				})}
				{late > 0.001 ? <Envelope at={latePos} tilt={0.03 + 0.4 * (1 - lateT)} turn={0.05} late /> : null}
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(6,9,13,0.55) 100%)'}} />
		</div>
	);
};

/** Who a row of the rack belongs to, riding on the picture. */
export const RowTag: React.FC<{cam: Cam; row: 'top' | 'bottom'; text: string; o: number; tone?: string}> = ({cam, row, text, o, tone = colors.ink}) => {
	const [, y] = project(cam, [0, row === 'top' ? 2.55 : -2.3, 0.85]);
	return <div style={{position: 'absolute', left: 0, right: 0, top: y - (row === 'top' ? 86 : -14), textAlign: 'center', opacity: o}}><span style={T(38, {fontWeight: 700, color: tone, background: 'rgba(10,13,18,0.86)', padding: '6px 18px'})}>{text}</span></div>;
};
