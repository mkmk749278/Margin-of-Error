import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

// THE HERO (PLAYBOOK §6.8 rule 4): the NTSB's own cross-section, AIR-26-02 Fig. 72 (PDF p. 238), rebuilt in 3D to its
// geometry. RECONSTRUCTION · AFTER NTSB FIG. 72; vertical scale exaggerated ten times (labelled on screen).
// Read off Fig. 72: distance from the runway 33 threshold 5,000 ft (left) to −1,000 ft (right); the river from the
// threshold side (~240 ft) to the east bank (~4,220 ft); the PAPI-guided 3° path (tan 3° = 0.0524 ft per ft) reaches
// ~275 ft over the east bank, 75 ft above the 200 ft Route 4 ceiling there (C03, C43); the Route 4 corridor shaded
// ~3,540–4,220 ft, 100–200 ft. Collision altitude about 278 ft (C02).
// World: X = (2000 − ft) / 100 (east bank on the LEFT, the runway on the RIGHT, as the figure draws it), Y = alt / 10,
// Z = depth (the section plane is z = 0). Every value is a pure function of the props.

export type Vec3 = [number, number, number];
export type Cam = {pos: Vec3; look: Vec3; fov: number};

export const TAN3 = Math.tan((3 * Math.PI) / 180);
export const TCH = 54; // ft: the path's height over the threshold, so it stands ~275 ft over the east bank (Fig. 72)
export const EAST_BANK = 4220; // ft from the threshold
export const WEST_EDGE = 240;
export const CORRIDOR: [number, number] = [3540, 4220];
export const X = (ft: number): number => (2000 - ft) / 100;
export const Y = (alt: number): number => alt / 10;
/** The PAPI path's altitude at a distance from the threshold (ft). */
export const pathAlt = (ft: number): number => TCH + TAN3 * ft;
export const at = (ft: number, alt: number, z = 0): Vec3 => [X(ft), Y(alt), z];

/** A deterministic 0–1 hash: texture and city-light placement only, never motion. */
const hash = (x: number, y: number): number => {
	let h = (Math.imul(Math.round(x * 1000) | 0, 374761393) + Math.imul(Math.round(y * 1000) | 0, 668265263)) | 0;
	h = Math.imul(h ^ (h >>> 13), 1274126177);
	h ^= h >>> 16;
	return (h >>> 0) / 4294967296;
};

/** Screen position (1920×1080) of a world point under `cam`: HTML labels ride on the 3D scene. */
export const project = (cam: Cam, p: Vec3, w = 1920, h = 1080): [number, number] => {
	const c = new THREE.PerspectiveCamera(cam.fov, w / h, 0.1, 600);
	c.position.set(...cam.pos);
	c.lookAt(...cam.look);
	c.updateMatrixWorld();
	c.updateProjectionMatrix();
	const v = new THREE.Vector3(...p).project(c);
	return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h];
};

/** Eased mix between camera keys on frames (one way between keys; held outside them). */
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

export type XProps = {
	width: number;
	height: number;
	cam: Cam;
	/** the jet: distance from the threshold (ft) along the path, and how far below the path it flies (ft) */
	jetFt: number;
	jetBelow?: number;
	/** the helicopter: distance (ft) and altitude (ft) */
	heliFt: number;
	heliAlt: number;
	/** rotor angle, radians */
	rotor: number;
	/** 0..1 visibilities */
	grid?: number;
	path?: number;
	/** how much of the path is drawn, 0..1 from the left */
	pathDraw?: number;
	ceiling?: number;
	corridor?: number;
	jet?: number;
	heli?: number;
	/** 0..1 the ceiling line turns from amber to red */
	ceilingRed?: number;
	/** the ±100 ft altimeter band around the helicopter, 0..1 */
	band?: number;
};

const C = {cyan: new THREE.Color('#38bdf8'), amber: new THREE.Color('#f59e0b'), red: new THREE.Color('#ef4444')};

const CameraRig: React.FC<{cam: Cam}> = ({cam}) => {
	const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
	useLayoutEffect(() => {
		camera.position.set(...cam.pos);
		camera.fov = cam.fov;
		camera.near = 0.1;
		camera.far = 600;
		camera.lookAt(...cam.look);
		camera.updateProjectionMatrix();
	}, [camera, cam]);
	return null;
};

/** The river surface: near-black water with a faint moving sheen from the city (texture only). */
const useWaterTexture = (): THREE.DataTexture =>
	useMemo(() => {
		const W = 256;
		const H = 256;
		const d = new Uint8Array(W * H * 4);
		for (let y = 0; y < H; y++)
			for (let x = 0; x < W; x++) {
				const ripple = 10 * hash(Math.floor(x / 3), Math.floor(y / 1.5));
				const i = (y * W + x) * 4;
				d[i] = 10 + ripple * 0.4;
				d[i + 1] = 18 + ripple * 0.6;
				d[i + 2] = 30 + ripple;
				d[i + 3] = 255;
			}
		const t = new THREE.DataTexture(d, W, H);
		t.wrapS = THREE.RepeatWrapping;
		t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(6, 4);
		t.colorSpace = THREE.SRGBColorSpace;
		t.needsUpdate = true;
		return t;
	}, []);

/** City lights along both shores and the far skyline: fixed points (never random at render time). */
const CityLights: React.FC = () => {
	const geo = useMemo(() => {
		const pts: number[] = [];
		const cols: number[] = [];
		const warm = new THREE.Color('#f8d9a0');
		const cool = new THREE.Color('#cfe3ff');
		for (let i = 0; i < 1500; i++) {
			const a = hash(i, 1.1);
			const b = hash(i, 2.3);
			const c = hash(i, 3.7);
			let x: number;
			let z: number;
			if (i >= 1100) {
				// the shore lights at the water's edge, both banks (they reflect on the river)
				const east = hash(i, 7.1) > 0.5;
				x = east ? X(EAST_BANK) - 0.4 - a * 3 : X(WEST_EDGE) + 0.4 + a * 3;
				z = -80 + b * 100;
			} else if (i < 500) {
				// east bank (left), deep into the land
				x = X(EAST_BANK) - 1 - a * 28;
				z = -70 + b * 110;
			} else if (i < 800) {
				// the airport side and beyond (right)
				x = X(WEST_EDGE) + 1 + a * 26;
				z = -70 + b * 110;
			} else {
				// the far shore across the river, a skyline line
				x = -40 + a * 80;
				z = -75 - b * 25;
			}
			pts.push(x, 0.15 + c * 0.6, z);
			const col = hash(i, 5.5) > 0.6 ? cool : warm;
			cols.push(col.r, col.g, col.b);
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
		g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
		return g;
	}, []);
	const refl = useMemo(() => {
		const src = geo.getAttribute('position');
		const pts: number[] = [];
		const cols: number[] = [];
		const c = geo.getAttribute('color');
		for (let i = 1100; i < src.count; i++) {
			// each shore light streaks down into the water (three dimming copies), the river's only light
			for (let k = 1; k <= 3; k++) {
				pts.push(src.getX(i) + (src.getX(i) < 0 ? 1.2 * k : -1.2 * k), 0.02, src.getZ(i) + 0.9 * k);
				cols.push(c.getX(i) * 0.5, c.getY(i) * 0.5, c.getZ(i) * 0.5);
			}
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
		g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
		return g;
	}, [geo]);
	return (
		<>
			<points geometry={geo}>
				<pointsMaterial size={0.34} vertexColors sizeAttenuation transparent opacity={0.85} depthWrite={false} />
			</points>
			<points geometry={refl}>
				<pointsMaterial size={0.28} vertexColors sizeAttenuation transparent opacity={0.45} depthWrite={false} />
			</points>
		</>
	);
};

/** The section plane's grid: altitude lines every 50 ft, distance lines every 1,000 ft, as on Fig. 72. */
const SectionGrid: React.FC<{o: number}> = ({o}) => {
	const geo = useMemo(() => {
		const v: number[] = [];
		for (let alt = 0; alt <= 350; alt += 50) v.push(X(5000), Y(alt), 0, X(-1000), Y(alt), 0);
		for (let ft = -1000; ft <= 5000; ft += 1000) v.push(X(ft), 0, 0, X(ft), Y(350), 0);
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
		return g;
	}, []);
	if (o <= 0) return null;
	return (
		<lineSegments geometry={geo}>
			<lineBasicMaterial color={C.cyan} transparent opacity={0.16 * o} depthWrite={false} />
		</lineSegments>
	);
};

/** A thick line as a thin box between two points. */
const Bar: React.FC<{a: Vec3; b: Vec3; t: number; color: THREE.Color; o: number; emissive?: number}> = ({a, b, t, color, o, emissive = 1.2}) => {
	const va = new THREE.Vector3(...a);
	const vb = new THREE.Vector3(...b);
	const len = va.distanceTo(vb);
	if (len < 1e-4 || o <= 0) return null;
	const mid = va.clone().add(vb).multiplyScalar(0.5);
	const ang = Math.atan2(vb.y - va.y, vb.x - va.x);
	return (
		<mesh position={mid} rotation={[0, 0, ang]}>
			<boxGeometry args={[len, t, t]} />
			<meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissive} transparent opacity={o} />
		</mesh>
	);
};

/** The CRJ700 as a clean schematic form: slim fuselage, low swept wings, two rear engines, T-tail. Nose toward +X. */
const Jet: React.FC<{p: Vec3; o: number; pitch: number}> = ({p, o, pitch}) => {
	if (o <= 0) return null;
	const mat = <meshStandardMaterial color="#d7dee8" emissive="#5b6b82" emissiveIntensity={0.35} metalness={0.3} roughness={0.45} transparent opacity={o} />;
	return (
		<group position={p} rotation={[0, 0, pitch]} scale={1.7}>
			<mesh rotation={[0, 0, Math.PI / 2]}>
				<capsuleGeometry args={[0.22, 3.0, 6, 16]} />
				{mat}
			</mesh>
			{/* wings */}
			<mesh position={[0.15, -0.12, 0]} rotation={[0, 0.5, 0]}>
				<boxGeometry args={[0.7, 0.05, 3.4]} />
				{mat}
			</mesh>
			{/* rear engines */}
			{[-1, 1].map((s) => (
				<mesh key={s} position={[-1.0, 0.12, s * 0.42]} rotation={[0, 0, Math.PI / 2]}>
					<cylinderGeometry args={[0.13, 0.13, 0.75, 14]} />
					{mat}
				</mesh>
			))}
			{/* fin and T-tail */}
			<mesh position={[-1.55, 0.55, 0]} rotation={[0, 0, 0.45]}>
				<boxGeometry args={[0.55, 0.9, 0.05]} />
				{mat}
			</mesh>
			<mesh position={[-1.85, 1.0, 0]}>
				<boxGeometry args={[0.4, 0.04, 1.4]} />
				{mat}
			</mesh>
			{/* landing light and nav lights */}
			<mesh position={[1.75, -0.05, 0]}>
				<sphereGeometry args={[0.12, 12, 12]} />
				<meshBasicMaterial color="#ffffff" transparent opacity={o} />
			</mesh>
			<mesh position={[0.05, -0.1, 1.7]}>
				<sphereGeometry args={[0.07, 8, 8]} />
				<meshBasicMaterial color="#22c55e" transparent opacity={o} />
			</mesh>
			<mesh position={[0.05, -0.1, -1.7]}>
				<sphereGeometry args={[0.07, 8, 8]} />
				<meshBasicMaterial color="#ef4444" transparent opacity={o} />
			</mesh>
		</group>
	);
};

/** The UH-60 as a clean schematic form: cabin, tail boom, tail rotor, four main blades. Nose toward −X (it flies the
 *  other way along the river in this view only as a form; the section plane carries no heading claim). */
const Heli: React.FC<{p: Vec3; o: number; rotor: number}> = ({p, o, rotor}) => {
	if (o <= 0) return null;
	const mat = <meshStandardMaterial color="#7d876f" emissive="#3c4436" emissiveIntensity={0.5} metalness={0.2} roughness={0.6} transparent opacity={o} />;
	return (
		<group position={p} scale={1.7}>
			<mesh scale={[1.35, 0.62, 0.62]}>
				<sphereGeometry args={[0.6, 20, 14]} />
				{mat}
			</mesh>
			<mesh position={[1.25, 0.12, 0]} rotation={[0, 0, Math.PI / 2 + 0.08]}>
				<cylinderGeometry args={[0.07, 0.16, 1.6, 10]} />
				{mat}
			</mesh>
			<mesh position={[2.02, 0.42, 0]} rotation={[0, 0, -0.3]}>
				<boxGeometry args={[0.3, 0.55, 0.05]} />
				{mat}
			</mesh>
			<mesh position={[0, 0.5, 0]}>
				<cylinderGeometry args={[0.06, 0.06, 0.25, 8]} />
				{mat}
			</mesh>
			{[0, 1, 2, 3].map((k) => (
				<mesh key={k} position={[0, 0.62, 0]} rotation={[0, rotor + (k * Math.PI) / 2, 0]}>
					<boxGeometry args={[3.0, 0.02, 0.13]} />
					<meshStandardMaterial color="#9aa3ad" transparent opacity={o * 0.8} />
				</mesh>
			))}
			<mesh position={[-0.82, -0.1, 0]}>
				<sphereGeometry args={[0.07, 8, 8]} />
				<meshBasicMaterial color="#ef4444" transparent opacity={o} />
			</mesh>
		</group>
	);
};

/** A night sky: void overhead, a faint city glow at the horizon (a vertical gradient on a dome). */
const SkyDome: React.FC = () => {
	const tex = useMemo(() => {
		const H = 256;
		const d = new Uint8Array(4 * H);
		for (let y = 0; y < H; y++) {
			const t = y / (H - 1); // 0 = bottom of the texture (horizon side after flip)
			const g = Math.pow(1 - Math.min(1, Math.abs(t - 0.5) * 2.2), 2.4);
			d[y * 4] = 10 + 34 * g;
			d[y * 4 + 1] = 13 + 34 * g;
			d[y * 4 + 2] = 18 + 40 * g;
			d[y * 4 + 3] = 255;
		}
		const t = new THREE.DataTexture(d, 1, H);
		t.colorSpace = THREE.SRGBColorSpace;
		t.magFilter = THREE.LinearFilter;
		t.needsUpdate = true;
		return t;
	}, []);
	return (
		<mesh>
			<sphereGeometry args={[300, 32, 32]} />
			<meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} />
		</mesh>
	);
};

const Scene: React.FC<XProps> = (p) => {
	const water = useWaterTexture();
	const grid = p.grid ?? 1;
	const path = p.path ?? 1;
	const draw = p.pathDraw ?? 1;
	const ceiling = p.ceiling ?? 1;
	const corridor = p.corridor ?? 0;
	const jetO = p.jet ?? 1;
	const heliO = p.heli ?? 1;
	const red = p.ceilingRed ?? 0;
	const band = p.band ?? 0;
	const ceilColor = C.amber.clone().lerp(C.red, red);
	// the path, drawn left to right as dashes (Fig. 72 draws it dashed)
	const dashes: React.ReactNode[] = [];
	const N = 40;
	const ftAt = (u: number): number => 5000 - u * 5000;
	for (let i = 0; i < N; i++) {
		const u0 = i / N;
		const u1 = (i + 0.6) / N;
		if (u0 > draw) break;
		const e = Math.min(u1, draw);
		dashes.push(<Bar key={i} a={at(ftAt(u0), pathAlt(ftAt(u0)))} b={at(ftAt(e), pathAlt(ftAt(e)))} t={0.16} color={C.cyan} o={path} />);
	}
	const jetAlt = pathAlt(p.jetFt) - (p.jetBelow ?? 0);
	return (
		<>
			<CameraRig cam={p.cam} />
			<color attach="background" args={['#0a0d12']} />
			<fog attach="fog" args={['#0f141c', 90, 260]} />
			<ambientLight intensity={0.35} color="#9fb3d1" />
			<directionalLight position={[-20, 40, 30]} intensity={1.6} color="#c7d6ee" />
			<pointLight position={[X(2000), 34, 6]} intensity={18} distance={70} color="#7dd3fc" />
			{/* the river between its banks, the land either side */}
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[(X(EAST_BANK) + X(WEST_EDGE)) / 2, 0, -20]}>
				<planeGeometry args={[X(WEST_EDGE) - X(EAST_BANK), 140]} />
				<meshStandardMaterial map={water} metalness={0.5} roughness={0.42} color="#2a3d57" emissive="#0b1524" emissiveIntensity={1} />
			</mesh>
			<mesh position={[X(EAST_BANK) - 20, -0.6, -20]}>
				<boxGeometry args={[40, 1.6, 140]} />
				<meshStandardMaterial color="#121824" roughness={0.95} />
			</mesh>
			<mesh position={[X(WEST_EDGE) + 20, -0.6, -20]}>
				<boxGeometry args={[40, 1.6, 140]} />
				<meshStandardMaterial color="#121824" roughness={0.95} />
			</mesh>
			{/* runway 33: the paved strip from the threshold, and the PAPI's four lights beside it */}
			<mesh position={[X(-500), 0.22, 0]}>
				<boxGeometry args={[10, 0.05, 1.6]} />
				<meshStandardMaterial color="#2a313c" />
			</mesh>
			{[0, 1, 2, 3].map((k) => (
				<mesh key={k} position={[X(-900), 0.4, 1.4 + k * 0.45]}>
					<sphereGeometry args={[0.12, 10, 10]} />
					<meshBasicMaterial color={k < 2 ? '#ffffff' : '#ef4444'} />
				</mesh>
			))}
			<SkyDome />
			<CityLights />
			<mesh position={[0, Y(175), -0.05]}>
				<planeGeometry args={[60, Y(350)]} />
				<meshBasicMaterial color="#38bdf8" transparent opacity={0.035 * grid} depthWrite={false} side={THREE.DoubleSide} />
			</mesh>
			<SectionGrid o={grid} />
			{dashes}
			{/* the Route 4 ceiling over the east bank and the river: 200 ft */}
			<Bar a={at(5000, 200)} b={at(2600, 200)} t={0.12} color={ceilColor} o={ceiling} emissive={1.0} />
			{/* the corridor, shaded like Fig. 72 (a gradient box: approximate area only) */}
			{corridor > 0 ? (
				<mesh position={[(X(CORRIDOR[0]) + X(CORRIDOR[1])) / 2, Y(150), 0]}>
					<boxGeometry args={[X(CORRIDOR[0]) - X(CORRIDOR[1]), Y(100), 3]} />
					<meshStandardMaterial color="#94a3b8" transparent opacity={0.22 * corridor} depthWrite={false} />
				</mesh>
			) : null}
			{band > 0 ? (
				<mesh position={[X(p.heliFt), Y(p.heliAlt), 0]}>
					<boxGeometry args={[3.4, Y(200), 2.4]} />
					<meshStandardMaterial color={C.amber} emissive={C.amber} emissiveIntensity={0.4} transparent opacity={0.16 * band} depthWrite={false} />
				</mesh>
			) : null}
			<Jet p={at(p.jetFt, jetAlt)} o={jetO} pitch={-0.052} />
			<Heli p={at(p.heliFt, p.heliAlt)} o={heliO} rotor={p.rotor} />
		</>
	);
};

export const XSection: React.FC<XProps> = (p) => (
	<ThreeCanvas width={p.width} height={p.height} gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: p.cam.fov, position: p.cam.pos, near: 0.1, far: 600}}>
		<Scene {...p} />
	</ThreeCanvas>
);
