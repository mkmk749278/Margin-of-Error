import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Cam, CameraRig, StudioEnv, smooth} from './three';

// TWO HULLS, ONE SET OF ENDS (Act IV; claims T40, T84): the first cylinder keeps its crack, its titanium ends move to the
// second. ILLUSTRATION, always labelled: no size, no fibre angle, no detail the record does not give in words.

const R = 1.35;
const L = 3.6;
const GAPX = 4.4;

const Cylinder: React.FC<{x: number; crack?: boolean; o?: number}> = ({x, crack, o = 1}) => (
	<group position={[x, 0, 0]}>
		<mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
			<cylinderGeometry args={[R, R, L, 96, 1, true]} />
			<meshPhysicalMaterial color="#23282e" roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.4} side={THREE.DoubleSide} transparent opacity={o} />
		</mesh>
		<mesh rotation={[0, 0, Math.PI / 2]}>
			<cylinderGeometry args={[R - 0.17, R - 0.17, L, 96, 1, true]} />
			<meshStandardMaterial color="#3a4149" roughness={0.7} side={THREE.DoubleSide} transparent opacity={o} />
		</mesh>
		{[-L / 2, L / 2].map((e) => (
			<mesh key={e} position={[e, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
				<ringGeometry args={[R - 0.17, R, 96]} />
				<meshStandardMaterial color="#59626c" roughness={0.6} side={THREE.DoubleSide} transparent opacity={o} />
			</mesh>
		))}
		{crack
			? Array.from({length: 9}, (_, i) => (
					<mesh key={i} position={[-0.9 + i * 0.22, R * Math.sin(0.75 + 0.05 * Math.sin(i * 2.1)) + 0.03, R * Math.cos(0.75 + 0.05 * Math.sin(i * 2.1)) + 0.03]} rotation={[-0.8, 0, 0.28 * Math.sin(i * 1.9)]}>
						<boxGeometry args={[0.27, 0.05, 0.05]} />
						<meshBasicMaterial color="#ef4444" toneMapped={false} />
					</mesh>
				))
			: null}
	</group>
);

const End: React.FC<{x: number; y: number; dir: 1 | -1}> = ({x, y, dir}) => (
	<group position={[x, y, 0]}>
		<mesh rotation={[0, 0, Math.PI / 2]} castShadow>
			<cylinderGeometry args={[R + 0.07, R + 0.07, 0.3, 96]} />
			<meshStandardMaterial color="#b4bdc5" metalness={1} roughness={0.3} />
		</mesh>
		<mesh position={[dir * 0.14, 0, 0]} rotation={[0, 0, dir * -Math.PI / 2]} scale={[1, 0.85, 1]} castShadow>
			<sphereGeometry args={[R, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2]} />
			<meshStandardMaterial color="#c3cbd2" metalness={1} roughness={0.34} />
		</mesh>
	</group>
);

export const TwoHulls: React.FC<{width: number; height: number; cam: Cam; /** 0–1 the second cylinder appears */ second: number; /** 0–1 the ends cross over */ move: number; /** 0–1 the first cylinder goes dark */ away?: number}> = ({width, height, cam, second, move, away = 0}) => {
	const m = smooth(move);
	const lift = 2.6 * Math.sin(Math.PI * m);
	// off the first hull, over the top, onto the second
	const from = -GAPX;
	const to = GAPX;
	const x = from + (to - from) * m;
	const open = 0.25 + 0.7 * Math.sin(Math.PI * m) - 0.1 * m;
	return (
		<div style={{position: 'relative', width, height, background: '#0a0d12'}}>
			<ThreeCanvas width={width} height={height} shadows="soft" gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15}}>
				<color attach="background" args={['#0d141b']} />
				<fog attach="fog" args={['#0d141b', 22, 52]} />
				<CameraRig cam={cam} />
				<StudioEnv intensity={0.5} />
				<hemisphereLight args={['#cfe0ea', '#0b1014', 0.7]} />
				<directionalLight position={[-6, 10, 9]} intensity={2.4} color="#ffeed6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0006} />
				<directionalLight position={[9, 3, -8]} intensity={1.2} color="#6fc3c4" />
				<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -R - 0.2, 0]} receiveShadow>
					<planeGeometry args={[90, 60]} />
					<meshStandardMaterial color="#1a242e" roughness={0.9} />
				</mesh>
				<Cylinder x={from} crack o={1 - 0.75 * away} />
				{second > 0.01 ? <Cylinder x={to} o={second} /> : null}
				<End x={x + L / 2 + 0.16 + (open - 0.15 * m - 0.25) * 1.2} y={lift} dir={1} />
				<End x={x - L / 2 - 0.16 - (open - 0.15 * m - 0.25) * 1.2} y={lift} dir={-1} />
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(6,9,13,0.55) 100%)'}} />
		</div>
	);
};
