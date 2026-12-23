import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ease} from '../../../lib/remotion/motion';

// HERO (treatment "Hero builds"; PLAYBOOK §6.8 rule 4): the ground under Cherry Street at the retired tee, our own
// model built from the record's numbers, always on screen with the RECONSTRUCTION label.
// World units are INCHES (the record's unit). X runs along the gas main (east +), Y up, Z across the street.
// The record's numbers used: the 1.25-inch Aldyl A main (W71); the 4-inch steel steam pipe (W74) about 15.5 inches
// above and 23 inches west of the retired tee (W73); the tee's parts as in NTSB Fig. 7. Sizes the record does not give
// (the 1911 steel main, the condensate pipe, the chocolate conduits, the marker ball, the spacing of the two tees) are
// generic proportions and never carry a number on screen.
// Every value is a pure function of the props: no clock, no randomness (texture noise is a fixed hash).

export type Vec3 = [number, number, number];
export type Cam = {pos: Vec3; look: Vec3; fov: number};

/** Where the parts sit (inches). */
export const P = {
	mainY: 0, // plastic main centreline
	mainR: 0.625, // 1.25-inch main (W71)
	tee: [0, 0, 0] as Vec3, // the retired tee, on the main
	teeTop: 4.3, // top of its cap
	newTee: [16, 0, 0] as Vec3, // the 2021 replacement (spacing generic: never labelled)
	steam: [-23, 15.5, 14] as Vec3, // steam pipe centre: 23 in west, 15.5 in above (W73)
	steamR: 2, // 4-inch pipe (W74)
	cond: [-29, 15.5, 14] as Vec3,
	conduits: [[-37, 13.5, 14], [-45, 13.5, 14]] as Vec3[],
	ball: [5, 1.8, 3.2] as Vec3,
	asphalt: 27,
};

const hash = (x: number, y: number): number => {
	let h = (Math.imul(Math.round(x * 1000) | 0, 374761393) + Math.imul(Math.round(y * 1000) | 0, 668265263)) | 0;
	h = Math.imul(h ^ (h >>> 13), 1274126177);
	h ^= h >>> 16;
	return (h >>> 0) / 4294967296;
};

/** Screen position (1920×1080) of a world point under `cam`: HTML labels ride on the 3D scene. */
export const project = (cam: Cam, p: Vec3, w = 1920, h = 1080): [number, number] => {
	const c = new THREE.PerspectiveCamera(cam.fov, w / h, 0.1, 2000);
	c.position.set(...cam.pos);
	c.lookAt(...cam.look);
	c.updateMatrixWorld();
	c.updateProjectionMatrix();
	const v = new THREE.Vector3(...p).project(c);
	return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h];
};

/** Eased mix between camera keys on frames (held outside them). */
export const camOn = (f: number, keys: {frame: number; cam: Cam}[]): Cam => {
	if (f <= keys[0].frame) return keys[0].cam;
	for (let i = 0; i + 1 < keys.length; i++) {
		const a = keys[i];
		const b = keys[i + 1];
		if (f < b.frame) {
			const t0 = (f - a.frame) / Math.max(1, b.frame - a.frame);
			const t = t0 < 0.5 ? 4 * t0 * t0 * t0 : 1 - Math.pow(-2 * t0 + 2, 3) / 2;
			const m = (u: Vec3, v: Vec3): Vec3 => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t];
			return {pos: m(a.cam.pos, b.cam.pos), look: m(a.cam.look, b.cam.look), fov: a.cam.fov + (b.cam.fov - a.cam.fov) * t};
		}
	}
	return keys[keys.length - 1].cam;
};

const CameraRig: React.FC<{cam: Cam}> = ({cam}) => {
	const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
	useLayoutEffect(() => {
		camera.position.set(...cam.pos);
		camera.fov = cam.fov;
		camera.near = 0.2;
		camera.far = 2000;
		camera.lookAt(...cam.look);
		camera.updateProjectionMatrix();
	}, [camera, cam]);
	return null;
};

/** Packed soil: layered fill with stones, by a fixed hash. */
const vnoise = (x: number, y: number, s: number): number => {
	const gx = x / s;
	const gy = y / s;
	const x0 = Math.floor(gx);
	const y0 = Math.floor(gy);
	const tx = gx - x0;
	const ty = gy - y0;
	const sx = tx * tx * (3 - 2 * tx);
	const sy = ty * ty * (3 - 2 * ty);
	const a = hash(x0, y0) + (hash(x0 + 1, y0) - hash(x0, y0)) * sx;
	const b = hash(x0, y0 + 1) + (hash(x0 + 1, y0 + 1) - hash(x0, y0 + 1)) * sx;
	return a + (b - a) * sy;
};
const useSoil = (): THREE.DataTexture =>
	useMemo(() => {
		const W = 512;
		const H = 512;
		const d = new Uint8Array(W * H * 4);
		for (let y = 0; y < H; y++) {
			for (let x = 0; x < W; x++) {
				const n = 0.2 * hash(x, y) + 0.45 * vnoise(x, y, 6) + 0.35 * vnoise(x, y, 23);
				const band = 0.08 * Math.sin(y * 0.09 + 3 * hash(Math.floor(x / 60), 1));
				const stone = vnoise(x, y, 9) > 0.82 ? 0.16 : 0;
				const k = 0.5 + 0.28 * n + band + stone;
				const i = (y * W + x) * 4;
				d[i] = Math.min(255, 150 * k);
				d[i + 1] = Math.min(255, 108 * k);
				d[i + 2] = Math.min(255, 70 * k);
				d[i + 3] = 255;
			}
		}
		const t = new THREE.DataTexture(d, W, H);
		t.wrapS = THREE.RepeatWrapping;
		t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(3, 2);
		t.magFilter = THREE.LinearFilter;
		t.minFilter = THREE.LinearMipmapLinearFilter;
		t.generateMipmaps = true;
		t.anisotropy = 8;
		t.needsUpdate = true;
		return t;
	}, []);

/** A pipe along an axis: centre, radius, length. */
const Pipe: React.FC<{at: Vec3; r: number; len: number; axis: 'x' | 'z' | 'y'; color: string; metal?: number; rough?: number; opacity?: number; emissive?: string; glow?: number; open?: boolean}> = ({
	at,
	r,
	len,
	axis,
	color,
	metal = 0.1,
	rough = 0.6,
	opacity = 1,
	emissive = '#000000',
	glow = 0,
	open = false,
}) => {
	const rot: Vec3 = axis === 'x' ? [0, 0, Math.PI / 2] : axis === 'z' ? [Math.PI / 2, 0, 0] : [0, 0, 0];
	return (
		<mesh position={at} rotation={rot} castShadow receiveShadow>
			<cylinderGeometry args={[r, r, len, 48, 1, open]} />
			<meshStandardMaterial color={color} metalness={metal} roughness={rough} transparent={opacity < 1} opacity={opacity} emissive={emissive} emissiveIntensity={glow} side={open ? THREE.DoubleSide : THREE.FrontSide} depthWrite={opacity >= 1} />
		</mesh>
	);
};

/** A service tee (NTSB Fig. 7): saddle on the main, a tower with its threaded insert, a knurled cap, an outlet. */
const Tee: React.FC<{at: Vec3; shell: string; cap?: number; crack?: number; ghost?: number; outletLen?: number; hot?: number}> = ({at, shell, cap = 1, crack = 0, ghost = 0, outletLen = 3.2, hot = 0}) => {
	const shellCol = new THREE.Color(shell).lerp(new THREE.Color('#f59e0b'), hot * 0.55);
	const op = ghost > 0 ? 1 - ghost * 0.75 : 1;
	const tr = ghost > 0;
	return (
		<group position={at}>
			{/* saddle hugging the main */}
			<mesh position={[0, P.mainR + 0.2, 0]} castShadow>
				<boxGeometry args={[2.6, 0.55, 1.9]} />
				<meshStandardMaterial color={shellCol} roughness={0.75} transparent={tr} opacity={op} />
			</mesh>
			{/* tower */}
			<mesh position={[0, 2.15, 0]} castShadow>
				<cylinderGeometry args={[0.8, 0.86, 2.9, 40]} />
				<meshStandardMaterial color={shellCol} roughness={0.72} transparent={tr} opacity={op} emissive="#f59e0b" emissiveIntensity={hot * 0.25} />
			</mesh>
			{/* outlet toward the building (+Z), then the service stub */}
			<mesh position={[0, 1.55, 0.8 + outletLen / 2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
				<cylinderGeometry args={[0.52, 0.52, outletLen, 32]} />
				<meshStandardMaterial color={shellCol} roughness={0.72} transparent={tr} opacity={op} />
			</mesh>
			{/* the cap screws down onto the tower: cap 0 = off and above, 1 = seated */}
			<group position={[0, 3.6 + 2.4 * (1 - cap), 0]} rotation={[0, (1 - cap) * Math.PI * 3, 0]}>
				<mesh castShadow>
					<cylinderGeometry args={[0.95, 0.95, 0.7, 48]} />
					<meshStandardMaterial color="#5c6672" metalness={0.15} roughness={0.55} transparent opacity={op} />
				</mesh>
				{Array.from({length: 24}, (_, i) => (
					<mesh key={i} position={[Math.cos((i / 24) * Math.PI * 2) * 0.96, 0, Math.sin((i / 24) * Math.PI * 2) * 0.96]}>
						<boxGeometry args={[0.07, 0.62, 0.07]} />
						<meshStandardMaterial color="#48515c" transparent opacity={op} />
					</mesh>
				))}
			</group>
			{/* the 1.9-inch longitudinal fracture down the tower (NTSB Fig. 13), drawn on the face toward -Z (the camera side) */}
			{crack > 0 ? (
				<mesh position={[0, 3.45 - (1.9 * crack) / 2, -0.83]}>
					<boxGeometry args={[0.06, 1.9 * crack, 0.04]} />
					<meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.6} toneMapped={false} />
				</mesh>
			) : null}
		</group>
	);
};

export type TeeProps = {
	width: number;
	height: number;
	cam: Cam;
	/** the retired tee's cap: 0 off, 1 seated */
	cap?: number;
	/** crack length share of 1.9 in */
	crack?: number;
	/** steam pipe heat 0–1: the amber field around it, and the tee warming */
	heat?: number;
	/** the steam pipe lit (picked out) 0–1 */
	steamLit?: number;
	/** the other Palmer pipes and the old steel main, 0 hidden – 1 shown */
	context?: number;
	/** the replacement tee, 0 hidden – 1 shown */
	newTee?: number;
	/** the marker ball: 1 round, 0 collapsed; undefined hides it */
	ball?: number;
	/** the cut soil block, 0 hidden – 1 shown */
	soil?: number;
	/** the asphalt slab, 0 hidden – 1 shown (defaults to `soil`) */
	asphalt?: number;
	/** gas pressure in the main lit (cyan glow inside the tee) 0–1 */
	gas?: number;
	/** the layers, for the street built one at a time (each defaults to `context`, `plastic` and `tees` to 1):
	 *  the 1911 steel main (solid alone, a ghost once the plastic is inside), the 1982 plastic main sliding in from
	 *  the west, the retired tee, Palmer's pipes */
	steel?: number;
	/** tone-mapping exposure (default 1.15) */
	exposure?: number;
	plastic?: number;
	tees?: number;
	privates?: number;
};

const Scene: React.FC<Omit<TeeProps, 'width' | 'height'>> = ({cam, cap = 1, crack = 0, heat = 0, steamLit = 0, context = 1, newTee = 1, ball, soil = 1, gas = 0, asphalt, steel, plastic = 1, tees = 1, privates}) => {
	const st = steel ?? context;
	const pv = privates ?? context;
	const stOp = st * (0.95 - 0.63 * Math.min(1, plastic * 1.4));
	const slide = -120 * (1 - ease.camera(Math.min(1, Math.max(0, plastic))));
	const soilTex = useSoil();
	const steamCol = new THREE.Color('#8a949f').lerp(new THREE.Color('#b45309'), steamLit * 0.35);
	return (
		<>
			<CameraRig cam={cam} />
			<color attach="background" args={['#0a0d12']} />
			<fog attach="fog" args={['#0a0d12', 90, 260]} />
			<hemisphereLight args={['#b8c7d6', '#3a2c20', 1.1]} />
			<pointLight position={[-14, 20, 8]} intensity={520} distance={110} color="#ffe2b8" decay={1.6} />
			<directionalLight position={[30, 60, -40]} intensity={1.25} color="#e8eef5" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={50} shadow-camera-bottom={-30} />
			<directionalLight position={[-40, 10, -30]} intensity={0.35} color="#38bdf8" />
			<pointLight position={[P.steam[0], P.steam[1], -6]} intensity={heat * 900} distance={70} color="#f59e0b" decay={2} />

			{/* the cut: back wall and floor of soil, the asphalt slab on top */}
			<group visible={soil > 0.01}>
				<mesh position={[-14, 10, 34]} receiveShadow>
					<planeGeometry args={[110, 44]} />
					<meshStandardMaterial map={soilTex} roughness={1} transparent opacity={soil} side={THREE.DoubleSide} />
				</mesh>
				<mesh position={[-14, -8, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
					<planeGeometry args={[110, 44]} />
					<meshStandardMaterial map={soilTex} roughness={1} transparent opacity={soil} />
				</mesh>
				<mesh position={[-14, P.asphalt + 1.5, 14]} castShadow receiveShadow>
					<boxGeometry args={[110, 3, 40]} />
					<meshStandardMaterial color="#26282b" roughness={0.95} transparent opacity={asphalt ?? soil} />
				</mesh>
			</group>

			{/* the 1982 plastic main (W71) along X; the 1911 steel main it was slid into, cut back at the tees */}
			{plastic > 0.01 ? <Pipe at={[-14 + slide, P.mainY, 0]} r={P.mainR} len={110} axis="x" color="#b9733f" rough={0.78} metal={0.02} emissive="#38bdf8" glow={gas * 0.08} /> : null}
			{st > 0.01 ? (
				<>
					<Pipe at={[plastic > 0.5 ? -40 : -14, P.mainY, 0]} r={2.2} len={plastic > 0.5 ? 58 : 110} axis="x" color="#7a4a2c" metal={0.5} rough={0.85} opacity={stOp} open />
					{plastic > 0.5 ? <Pipe at={[33, P.mainY, 0]} r={2.2} len={14} axis="x" color="#7a4a2c" metal={0.5} rough={0.85} opacity={stOp} open /> : null}
				</>
			) : null}

			{tees > 0.01 ? (
				<group position={[0, -6 * (1 - ease.camera(Math.min(1, tees))), 0]}>
					<Tee at={P.tee} shell="#c9874f" cap={cap} crack={crack} hot={heat * 0.6} />
				</group>
			) : null}
			{newTee > 0.01 ? <Tee at={P.newTee} shell="#8f969e" ghost={1 - newTee} outletLen={5} /> : null}

			{/* gas held in the capped tower: a cyan core while the line is live */}
			{gas > 0.01 && tees > 0.99 ? (
				<mesh position={[0, 2.1, 0]}>
					<cylinderGeometry args={[0.42, 0.42, 2.6, 24]} />
					<meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2 * gas} transparent opacity={0.55 * gas} toneMapped={false} />
				</mesh>
			) : null}

			{/* Palmer's pipes crossing the street (along Z): the steam pipe (W74), the condensate pipe, two conduits */}
			{pv > 0.01 ? <Pipe at={P.steam} r={P.steamR} len={40 * Math.min(1, pv * 1.2)} axis="z" color={`#${steamCol.getHexString()}`} metal={0.55} rough={0.5} emissive="#f59e0b" glow={steamLit * 0.18} /> : null}
			{heat > 0.01
				? [0, 1, 2, 3, 4, 5].map((k) => <Pipe key={k} at={P.steam} r={P.steamR + 1.2 + k * (1.2 + 1.6 * heat)} len={39 - k * 0.3} axis="z" color="#f59e0b" opacity={(0.075 * heat * (6 - k)) / 6} emissive="#f59e0b" glow={0.5 * heat} />)
				: null}
			<group visible={pv > 0.01}>
				<Pipe at={P.cond} r={1.1} len={40} axis="z" color="#5b6470" metal={0.6} rough={0.5} opacity={pv} />
				{P.conduits.map((c, i) => (
					<Pipe key={i} at={c} r={3} len={40} axis="z" color="#6b5531" rough={0.8} opacity={pv} />
				))}
			</group>

			{/* the plastic marker ball buried by the 2021 crew; collapsing flattens it */}
			{ball !== undefined ? (
				<mesh position={[P.ball[0], P.ball[1] - (1 - ball) * 0.5, P.ball[2]]} scale={[1 + (1 - ball) * 0.25, 0.45 + 0.55 * ball, 1 + (1 - ball) * 0.25]} castShadow>
					<sphereGeometry args={[1.6, 40, 24]} />
					<meshStandardMaterial color="#e2c044" roughness={0.45} />
				</mesh>
			) : null}
		</>
	);
};

export const Tee3D: React.FC<TeeProps> = ({width, height, exposure = 1.15, ...rest}) => (
	<div style={{position: 'relative', width, height}}>
		<ThreeCanvas width={width} height={height} gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: exposure}} shadows="soft">
			<Scene {...rest} />
		</ThreeCanvas>
		<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 55%, rgba(6,9,13,0.45) 100%)'}} />
	</div>
);
