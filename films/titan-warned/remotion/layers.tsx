import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Cam, CameraRig, StudioEnv, smooth} from './three';

// THE WORD (signature of this film): a wall made of thin layers, held together by resin, seen at its cut end. `split` opens
// the bond between the layers, `squeeze` is the sea pressing on the whole wall. ILLUSTRATION, always labelled by the scene:
// the number of layers, the gaps and the squeeze are drawn far larger than life so the word can be seen, and carry no number.

const N = 11;
const T = 0.082;
const BASE = 2.05;
const HALF = 1.02; // half angle of the piece, radians
const LEN = 5.2;
/** how much of the opening sits between layer i-1 and i: uneven, as in a real section */
const GAPS = [0, 0, 0.35, 0, 1, 0.12, 0, 0.75, 0, 0.3, 0];

/** The second hull (NTSB MIR-25-36, p. 51): five layers of one inch, open between the first and second and between the third and fourth. */
const FIVE = {n: 5, t: 0.18, gaps: [0, 1, 0, 1, 0], open: 0.075};
const DRAWN = {n: N, t: T, gaps: GAPS, open: 0.26};
type Wall = typeof FIVE;

const layerGeo = (i: number, split: number, wall: Wall): THREE.ExtrudeGeometry => {
	const steps = 72;
	const open = (a: number): number => {
		let g = 0;
		for (let k = 1; k <= i; k++) g += wall.gaps[k] * Math.exp(-(((a - 0.12 * Math.sin(k * 2.3)) / (0.34 + 0.1 * Math.sin(k * 1.7))) ** 2));
		return g * wall.open * split;
	};
	const s = new THREE.Shape();
	const pt = (r: number, a: number): [number, number] => [r * Math.sin(a), r * Math.cos(a) - BASE];
	const inner = (a: number): number => BASE + i * wall.t + open(a);
	for (let j = 0; j <= steps; j++) {
		const a = -HALF + (2 * HALF * j) / steps;
		const [x, y] = pt(inner(a), a);
		if (j === 0) s.moveTo(x, y);
		else s.lineTo(x, y);
	}
	for (let j = steps; j >= 0; j--) {
		const a = -HALF + (2 * HALF * j) / steps;
		s.lineTo(...pt(inner(a) + wall.t * (wall.n === N ? 0.86 : 0.97), a));
	}
	return new THREE.ExtrudeGeometry(s, {depth: LEN, bevelEnabled: false, curveSegments: 1});
};

const Arrow: React.FC<{a: number; z: number; k: number}> = ({a, z, k}) => {
	const r = BASE + N * T + 0.42 + 0.7 * (1 - k);
	return (
		<group position={[r * Math.sin(a), r * Math.cos(a) - BASE, z]} rotation={[0, 0, -a]}>
			<mesh position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
				<coneGeometry args={[0.13, 0.3, 28]} />
				<meshBasicMaterial color="#f59e0b" transparent opacity={k} toneMapped={false} />
			</mesh>
			<mesh position={[0, 0.42, 0]}>
				<cylinderGeometry args={[0.045, 0.045, 0.56, 16]} />
				<meshBasicMaterial color="#f59e0b" transparent opacity={k} toneMapped={false} />
			</mesh>
		</group>
	);
};

export const Layers: React.FC<{width: number; height: number; cam: Cam; /** 0–1 */ split: number; /** 0–1 */ squeeze?: number; /** 0–1: how many layers are laid */ laid?: number; /** 0–1: the light goes down */ dim?: number; /** the second hull's five layers and two gaps */ five?: boolean}> = ({width, height, cam, split, squeeze = 0, laid = 1, dim = 0, five}) => {
	const wall = five ? FIVE : DRAWN;
	const q = Math.round(smooth(split) * 200) / 200;
	const geos = useMemo(() => Array.from({length: wall.n}, (_, i) => layerGeo(i, q, wall)), [q, wall]);
	const sq = 1 - 0.055 * squeeze;
	return (
		<div style={{position: 'relative', width, height, background: '#0a0d12'}}>
			<ThreeCanvas width={width} height={height} shadows="soft" gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 * (1 - 0.8 * dim)}}>
				<color attach="background" args={['#0d141b']} />
				<fog attach="fog" args={['#0d141b', 14, 34]} />
				<CameraRig cam={cam} />
				<StudioEnv intensity={0.5} />
				<hemisphereLight args={['#cfe0ea', '#0b1014', 0.6]} />
				<directionalLight position={[-4, 8, 8]} intensity={2.8} color="#ffeed6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-bias={-0.0005} />
				<directionalLight position={[6, 2, 6]} intensity={1.1} color="#6fc3c4" />
				{/* light from behind the cut end, so an open bond shows as a bright slit */}
				<pointLight position={[0, 0.9, -LEN * 0.6]} intensity={16 * smooth(split)} color="#ff7a59" distance={9} />
				<group scale={[sq, sq, 1]}>
					{geos.map((g, i) => {
						const k = Math.min(1, Math.max(0, laid * wall.n - i));
						return k <= 0 ? null : (
							<mesh key={i} geometry={g} position={[0, (1 - smooth(k)) * 1.6, -LEN]} castShadow receiveShadow>
								<meshPhysicalMaterial color={i % 2 ? '#3b444e' : '#23292f'} roughness={0.5} clearcoat={0.35} clearcoatRoughness={0.45} transparent={k < 1} opacity={k} />
							</mesh>
						);
					})}
				</group>
				{squeeze > 0.01 ? [-0.8, -0.4, 0, 0.4, 0.8].flatMap((a) => [-0.5, -2.1].map((z) => <Arrow key={`${a}${z}`} a={a} z={z} k={squeeze} />)) : null}
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(6,9,13,0.55) 100%)'}} />
		</div>
	);
};

const Press: React.FC<{dir: [number, number, number]; r: number; k: number}> = ({dir, r, k}) => {
	const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(-dir[0], -dir[1], -dir[2]).normalize()), [dir]);
	const d = r + 0.3 + 0.7 * (1 - k);
	return (
		<group position={[dir[0] * d, dir[1] * d, dir[2] * d]} quaternion={q}>
			<mesh rotation={[Math.PI, 0, 0]}>
				<coneGeometry args={[0.13, 0.32, 24]} />
				<meshBasicMaterial color="#f59e0b" transparent opacity={k} toneMapped={false} />
			</mesh>
			<mesh position={[0, 0.42, 0]}>
				<cylinderGeometry args={[0.045, 0.045, 0.55, 14]} />
				<meshBasicMaterial color="#f59e0b" transparent opacity={k} toneMapped={false} />
			</mesh>
		</group>
	);
};
const SPHERE_DIRS: [number, number, number][] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0.7, 0.7, 0], [-0.7, 0.7, 0], [0, 0.7, 0.7], [0.7, 0, 0.7], [-0.7, 0, 0.7]];
const TUBE_DIRS: [number, number, number][] = [[0, 1, 0], [0, 0.7, 0.7], [0, 0, 1], [0, 0.7, -0.7]];

/** The usual answer and Titan's answer to the same sea: a sphere, a tube. `cut` slices the two rough ends off the tube and drops them. */
export const Shapes: React.FC<{width: number; height: number; cam: Cam; sphere: number; tube: number; press?: number; cut?: number; drop?: number}> = ({width, height, cam, sphere, tube, press = 0, cut = 0, drop = 0}) => {
	const L = 4.2;
	const E = 0.62;
	const R = 1.3;
	const c = smooth(cut);
	const d = smooth(drop);
	const piece = (x: number, len: number, y: number, tilt: number, key: string): React.ReactNode => (
		<group key={key} position={[x, y, 0]} rotation={[0, 0, tilt]}>
			<mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
				<cylinderGeometry args={[R, R, len, 96, 1, true]} />
				<meshPhysicalMaterial color="#23282e" roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.4} side={THREE.DoubleSide} />
			</mesh>
			<mesh rotation={[0, 0, Math.PI / 2]}>
				<cylinderGeometry args={[R - 0.2, R - 0.2, len, 96, 1, true]} />
				<meshStandardMaterial color="#3a4149" roughness={0.7} side={THREE.DoubleSide} />
			</mesh>
			{[-len / 2, len / 2].flatMap((e) => [0, 1, 2, 3].map((n) => (
				<mesh key={`${e}${n}`} position={[e, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
					<ringGeometry args={[R - 0.2 + n * 0.05, R - 0.155 + n * 0.05, 96]} />
					<meshStandardMaterial color={n % 2 ? '#8a949e' : '#59626c'} roughness={0.6} side={THREE.DoubleSide} />
				</mesh>
			)))}
		</group>
	);
	return (
		<div style={{position: 'relative', width, height, background: '#0a0d12'}}>
			<ThreeCanvas width={width} height={height} shadows="soft" gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2}}>
				<color attach="background" args={['#0d141b']} />
				<fog attach="fog" args={['#0d141b', 20, 48]} />
				<CameraRig cam={cam} />
				<StudioEnv intensity={0.5} />
				<hemisphereLight args={['#cfe0ea', '#0b1014', 0.7]} />
				<directionalLight position={[-6, 10, 9]} intensity={2.4} color="#ffeed6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0006} />
				<directionalLight position={[9, 3, -8]} intensity={1.2} color="#6fc3c4" />
				<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.1, 0]} receiveShadow>
					<planeGeometry args={[90, 60]} />
					<meshStandardMaterial color="#1a242e" roughness={0.9} />
				</mesh>
				{sphere > 0.01 ? (
					<group position={[-4, -0.5 - 1.2 * (1 - smooth(sphere)), 0]} scale={0.6 + 0.4 * smooth(sphere)}>
						<mesh castShadow receiveShadow>
							<sphereGeometry args={[1.55, 96, 64]} />
							<meshStandardMaterial color="#aeb7bf" metalness={1} roughness={0.34} transparent opacity={smooth(sphere)} />
						</mesh>
						{press > 0.01 ? SPHERE_DIRS.map((v, i) => <Press key={i} dir={v} r={1.55} k={press} />) : null}
					</group>
				) : null}
				{tube > 0.01 ? (
					<group position={[2.6, -0.7 - 1.2 * (1 - smooth(tube)), 0]} scale={0.6 + 0.4 * smooth(tube)}>
						{piece(0, L, 0, 0, 'mid')}
						{[-1, 1].map((s) => piece(s * (L / 2 + E / 2 + 0.02 + 0.75 * c + 0.3 * d), E, -0.12 * d, s * -0.16 * d, `end${s}`))}
						{press > 0.01 ? [-1.5, 0, 1.5].flatMap((x) => TUBE_DIRS.map((v, i) => <group key={`${x}${i}`} position={[x, 0, 0]}><Press dir={v} r={R} k={press} /></group>)) : null}
					</group>
				) : null}
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(6,9,13,0.55) 100%)'}} />
		</div>
	);
};
