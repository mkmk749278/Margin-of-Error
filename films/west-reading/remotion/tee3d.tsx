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

/** Lattice noise that wraps every `n` cells, so the texture tiles without a seam. */
const tnoise = (x: number, y: number, n: number, seed: number): number => {
	const x0 = Math.floor(x);
	const y0 = Math.floor(y);
	const tx = x - x0;
	const ty = y - y0;
	const sx = tx * tx * (3 - 2 * tx);
	const sy = ty * ty * (3 - 2 * ty);
	const h = (i: number, j: number): number => hash((((i % n) + n) % n) + seed * 131, (((j % n) + n) % n) + seed * 57);
	const a = h(x0, y0) + (h(x0 + 1, y0) - h(x0, y0)) * sx;
	const b = h(x0, y0 + 1) + (h(x0 + 1, y0 + 1) - h(x0, y0 + 1)) * sx;
	return a + (b - a) * sy;
};
/** Stones on a grid of `n` cells per 22 in, wrapping only after 5 x 22 in: 0 outside, a rounded height inside, and a tone. */
const stones = (u: number, v: number, n: number, keep: number, seed: number): {h: number; tone: number} => {
	const gx = Math.floor(u * n);
	const gy = Math.floor(v * n);
	const per = n * 5;
	let best = {h: 0, tone: 0};
	for (let j = -1; j <= 1; j++) {
		for (let i = -1; i <= 1; i++) {
			const cx = gx + i;
			const cy = gy + j;
			const wx = ((cx % per) + per) % per;
			const wy = ((cy % per) + per) % per;
			if (hash(wx + seed * 17, wy + seed * 29) > keep) continue;
			const px = cx + 0.25 + 0.5 * hash(wx + seed, wy + 7);
			const py = cy + 0.25 + 0.5 * hash(wx + 11, wy + seed);
			const r = 0.18 + 0.3 * hash(wx + 3, wy + seed * 5);
			const an = 6.283 * hash(wx + 5, wy + seed * 3);
			const dx = u * n - px;
			const dy = v * n - py;
			const ex = (dx * Math.cos(an) + dy * Math.sin(an)) / r;
			const ey = (dy * Math.cos(an) - dx * Math.sin(an)) / (r * 0.68);
			const q = 1 - (ex * ex + ey * ey);
			if (q > 0 && Math.sqrt(q) > best.h) best = {h: Math.sqrt(q), tone: hash(wx + 23, wy + seed * 7)};
		}
	}
	return best;
};
/** Wall geometry (inches): the back wall runs from WALL0 up WALLH; the road's gravel base and asphalt sit at its top. */
const WALL0 = -12;
const WALLH = 44;
const GRAVEL = 21.5;
/**
 * Excavated ground, unique over the whole 110 x 44 in face: nothing repeats, nothing is stretched (r3 tiled every 22 in and read as
 * wallpaper; the first version's bands read as wood). The wall is cut through the road: asphalt, its gravel base, then earth
 * that darkens with depth. An illustration of a street section, not a record of this one.
 */
const useSoil = (road: boolean, W: number): {map: THREE.DataTexture; bump: THREE.DataTexture} =>
	useMemo(() => {
		const H = Math.round(W * 0.4);
		const d = new Uint8Array(W * H * 4);
		const e = new Uint8Array(W * H * 4);
		for (let y = 0; y < H; y++) {
			const v = (y / H) * 2;
			const up = WALL0 + (WALLH * y) / H;
			for (let x = 0; x < W; x++) {
				const u = (x / W) * 5 + (road ? 0 : 2.37);
				const wide = tnoise(u * 1.3, v * 1.3, 97, 31);
				const clump = tnoise(u * 6, v * 6, 97, 1);
				const crumb = 0.5 * tnoise(u * 26, v * 26, 997, 2) + 0.3 * tnoise(u * 74, v * 74, 997, 3) + 0.2 * tnoise(u * 170, v * 170, 997, 4);
				const edge = 1.7 * (tnoise(u * 2.2, 3, 97, 41) - 0.5) + 0.9 * (tnoise(u * 11, 5, 97, 42) - 0.5);
				const inGravel = road && up > GRAVEL + edge;
				const inRoad = road && up > P.asphalt - 0.6 + 0.35 * edge;
				const wu = u + 0.02 * (tnoise(u * 30, v * 30, 997, 6) - 0.5) + 0.007 * (tnoise(u * 90, v * 90, 997, 7) - 0.5);
				const wv = v + 0.02 * (tnoise(u * 30, v * 30, 997, 8) - 0.5) + 0.007 * (tnoise(u * 90, v * 90, 997, 9) - 0.5);
				const i = (y * W + x) * 4;
				let r: number;
				let g: number;
				let b: number;
				let h: number;
				if (inRoad) {
					const s1 = stones(wu, wv, 44, 0.55, 17);
					const k = 0.62 + 0.5 * crumb + (s1.h > 0 ? 0.3 * s1.tone : 0);
					r = 58 * k;
					g = 60 * k;
					b = 64 * k;
					h = 0.3 + 0.4 * crumb;
				} else if (inGravel) {
					const s1 = stones(wu, wv, 15, 0.95, 21);
					const s2 = stones(wu + 0.41, wv + 0.17, 27, 0.9, 23);
					const st = s1.h > 0.2 ? s1 : s2;
					const t = st.h > 0 ? (0.55 + 0.45 * st.tone) * (0.45 + 0.55 * st.h) * (0.75 + 0.5 * crumb) : 0.24;
					r = 158 * t;
					g = 152 * t;
					b = 143 * t;
					h = st.h > 0 ? 0.35 + 0.6 * st.h : 0.1;
				} else {
					const big = stones(wu, wv, 6, 0.1, 5);
					const mid = stones(wu, wv, 17, 0.12, 9);
					const small = stones(wu, wv, 48, 0.16, 13);
					const st = big.h > 0 ? big : mid.h > 0 ? mid : small;
					const deep = road ? 0.86 + 0.2 * Math.min(1, Math.max(0, (up - WALL0) / 30)) : 0.95;
					const k = (0.52 + 0.4 * (clump - 0.45) + 0.42 * (wide - 0.5) + 0.75 * (crumb - 0.42)) * deep;
					r = 150 * k;
					g = (108 + 8 * wide) * k;
					b = (72 + 12 * wide) * k;
					h = 0.16 + 0.34 * crumb + 0.12 * clump;
					if (st.h > 0) {
						const t = (0.42 + 0.3 * st.tone) * (0.5 + 0.5 * Math.min(1, 1.6 * st.h)) * (0.6 + 0.8 * crumb);
						r = 158 * t;
						g = 137 * t;
						b = 112 * t;
						h = 0.4 + 0.34 * Math.min(1, 1.6 * st.h) + 0.2 * crumb;
					}
				}
				d[i] = Math.max(0, Math.min(255, r));
				d[i + 1] = Math.max(0, Math.min(255, g));
				d[i + 2] = Math.max(0, Math.min(255, b));
				d[i + 3] = 255;
				e[i] = e[i + 1] = e[i + 2] = Math.max(0, Math.min(255, 255 * h));
				e[i + 3] = 255;
			}
		}
		const tex = (data: Uint8Array): THREE.DataTexture => {
			const t = new THREE.DataTexture(data, W, H);
			t.magFilter = THREE.LinearFilter;
			t.minFilter = THREE.LinearMipmapLinearFilter;
			t.generateMipmaps = true;
			t.anisotropy = 8;
			t.needsUpdate = true;
			return t;
		};
		return {map: tex(d), bump: tex(e)};
	}, [road, W]);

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
	const capO = op * Math.min(1, cap / 0.3); // off is gone: the cap was never found, so it doesn't hover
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
			<group visible={capO > 0.01} position={[0, 3.6 + 2.4 * (1 - cap), 0]} rotation={[0, (1 - cap) * Math.PI * 3, 0]}>
				<mesh castShadow>
					<cylinderGeometry args={[0.95, 0.95, 0.7, 48]} />
					<meshStandardMaterial color="#5c6672" metalness={0.15} roughness={0.55} transparent opacity={capO} />
				</mesh>
				{Array.from({length: 24}, (_, i) => (
					<mesh key={i} position={[Math.cos((i / 24) * Math.PI * 2) * 0.96, 0, Math.sin((i / 24) * Math.PI * 2) * 0.96]}>
						<boxGeometry args={[0.07, 0.62, 0.07]} />
						<meshStandardMaterial color="#48515c" transparent opacity={capO} />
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
	const wall = useSoil(true, 2560);
	const floor = useSoil(false, 1600);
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
					<meshStandardMaterial map={wall.map} bumpMap={wall.bump} bumpScale={3.2} roughness={1} transparent opacity={soil} side={THREE.DoubleSide} />
				</mesh>
				<mesh position={[-14, -8, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
					<planeGeometry args={[110, 44]} />
					<meshStandardMaterial map={floor.map} bumpMap={floor.bump} bumpScale={3.2} roughness={1} transparent opacity={soil} />
				</mesh>
				<mesh position={[-14, P.asphalt + 1.5, 14]} castShadow receiveShadow>
					<boxGeometry args={[110, 3, 40]} />
					<meshStandardMaterial color="#3a3d42" roughness={0.95} transparent opacity={asphalt ?? soil} />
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

			{/* the plastic marker ball buried by the 2021 crew; collapsing pushes its top half down inside the lower one (the NTSB's photograph) */}
			{ball !== undefined ? (
				<group position={P.ball}>
					<mesh castShadow>
						<sphereGeometry args={[1.6, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
						<meshStandardMaterial color="#e2c044" roughness={0.45} side={THREE.DoubleSide} />
					</mesh>
					<mesh scale={[0.985, -0.8 + 1.8 * ball, 0.985]} castShadow>
						<sphereGeometry args={[1.6, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
						<meshStandardMaterial color="#e2c044" roughness={0.45} side={THREE.DoubleSide} />
					</mesh>
					<mesh rotation={[Math.PI / 2, 0, 0]}>
						<torusGeometry args={[1.62, 0.07, 10, 60]} />
						<meshStandardMaterial color="#c9a834" roughness={0.5} />
					</mesh>
				</group>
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
