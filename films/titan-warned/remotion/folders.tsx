import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Cam, CameraRig, StudioEnv, clamp01, hash, smooth} from './three';

// THE PILE (Act III; claims T14, T15, T17): one amber folder, his, at the bottom, and the older cases that land on top of it.
// The count is the safety agency's own (eleven). ILLUSTRATION, always labelled; the folders carry no writing.

export const THICK = 0.17;
const FW = 4.2;
const FD = 3;

const Folder: React.FC<{y: number; x: number; z: number; turn: number; color: string; open?: number; tab: number}> = ({y, x, z, turn, color, open = 0, tab}) => (
	<group position={[x, y, z]} rotation={[0, turn, 0]}>
		<mesh castShadow receiveShadow position={[0, 0.012, 0]}>
			<boxGeometry args={[FW, 0.024, FD]} />
			<meshStandardMaterial color={color} roughness={0.85} />
		</mesh>
		<mesh castShadow receiveShadow position={[tab, 0.012, -FD / 2 - 0.13]}>
			<boxGeometry args={[1.1, 0.024, 0.28]} />
			<meshStandardMaterial color={color} roughness={0.85} />
		</mesh>
		{[0, 1, 2].map((i) => (
			<mesh key={i} castShadow receiveShadow position={[0.03 * (i - 1), 0.045 + i * 0.033, 0.02 * (1 - i)]}>
				<boxGeometry args={[FW - 0.24, 0.028, FD - 0.2]} />
				<meshStandardMaterial color="#f1eee6" roughness={0.9} />
			</mesh>
		))}
		{/* the cover turns on its long front edge */}
		<group position={[0, 0.142, FD / 2]} rotation={[open * 2.5, 0, 0]}>
			<mesh castShadow receiveShadow position={[0, 0, -FD / 2]}>
				<boxGeometry args={[FW, 0.024, FD]} />
				<meshStandardMaterial color={color} roughness={0.85} />
			</mesh>
		</group>
	</group>
);

export const Pile: React.FC<{
	width: number;
	height: number;
	cam: Cam;
	/** per older case, 0–1: it falls onto the pile */
	land: number[];
	/** 0–1: his folder is pulled out from under the pile */
	out?: number;
	/** 0–1: how far his folder's cover stands open */
	open?: number;
	/** 0–1: the lamp goes down */
	dim?: number;
}> = ({width, height, cam, land, out = 0, open = 0, dim = 0}) => {
	const lamp = 1 - 0.8 * smooth(dim);
	const wood = useMemo(() => {
		const w = 512;
		const d = new Uint8Array(w * w * 4);
		for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
			const v = y + 9 * Math.sin(x / 90) + 4 * Math.sin(x / 31 + 2);
			const k = 0.7 + 0.18 * Math.sin(v * 0.23 + 2 * hash(Math.floor(v / 14), 2)) + 0.12 * hash(Math.floor(x / 40) + y * 61, 6);
			const i = (y * w + x) * 4;
			d[i] = 96 * k;
			d[i + 1] = 66 * k;
			d[i + 2] = 44 * k;
			d[i + 3] = 255;
		}
		const t = new THREE.DataTexture(d, w, w);
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(3, 3);
		t.colorSpace = THREE.SRGBColorSpace;
		t.magFilter = THREE.LinearFilter;
		t.minFilter = THREE.LinearMipmapLinearFilter;
		t.generateMipmaps = true;
		t.anisotropy = 8;
		t.needsUpdate = true;
		return t;
	}, []);
	const o = smooth(out);
	return (
		<div style={{position: 'relative', width, height, background: '#0a0d12'}}>
			<ThreeCanvas width={width} height={height} shadows="soft" gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1}}>
				<color attach="background" args={['#0a0d12']} />
				<fog attach="fog" args={['#0a0d12', 14, 34]} />
				<CameraRig cam={cam} />
				<StudioEnv intensity={0.2 * lamp} />
				<hemisphereLight args={['#cfe0dd', '#2a1c10', 0.5 * lamp]} />
				<directionalLight position={[-5, 9, 6]} intensity={2.4 * lamp} color="#ffe3bd" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0006} />
				<directionalLight position={[8, 3, 5]} intensity={0.4 * lamp} color="#7fd0c4" />
				<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
					<planeGeometry args={[60, 60]} />
					<meshStandardMaterial map={wood} roughness={0.7} />
				</mesh>
				<Folder y={0} x={5.6 * o} z={1.2 * o} turn={0.05 - 0.25 * o} color="#f0a326" open={open} tab={-1.3} />
				{land.map((v, i) => {
					const t = clamp01(v);
					if (t <= 0.001) return null;
					const fall = 1 - (1 - t) * (1 - t);
					// when his is pulled out, the pile settles by one folder
					const y = THICK * (i + 1 - smooth((out - 0.6) / 0.4)) + 7 * (1 - fall);
					return <Folder key={i} y={y} x={(hash(i, 3) - 0.5) * 0.35} z={(hash(i, 4) - 0.5) * 0.25} turn={(hash(i, 5) - 0.5) * 0.22 + 0.5 * (1 - fall)} color={['#c9b48a', '#bfae8c', '#d0bd95'][i % 3]} tab={-1.4 + (i % 3) * 1.35} />;
				})}
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(6,9,13,0.55) 100%)'}} />
		</div>
	);
};
