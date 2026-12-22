import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

// HERO 1 (treatment "Hero builds" 1; PLAYBOOK §6.8 rule 4): a generic Textron 208B Caravan on a snowy ramp, our own
// model from the type's public proportions: no livery, no registration, no logo. Always on screen with the
// RECONSTRUCTION label. Long fuselage with the underbelly cargo pod, high braced wing, fixed gear, one turboprop.
// World units are metres: X forward (the nose at +5), Y up (the ramp at 0), Z to the right wing.
// Every value is a pure function of the props: no clock, no randomness (texture noise is a fixed hash).

export type Vec3 = [number, number, number];

/** Baked shading for painted skin: faces turned down go darker (the belly in the snow's shade), as in daylight
 * photographs of white airframes; `flat` keeps a part uniform (surfaces stood upright, like the fin). */
const shade = (g: THREE.BufferGeometry, flat = false): THREE.BufferGeometry => {
	const n = g.getAttribute('normal');
	const col: number[] = [];
	for (let i = 0; i < n.count; i++) {
		const k = flat ? 0.93 : 0.62 + 0.38 * Math.pow((n.getY(i) + 1) / 2, 0.8);
		col.push(k, k, k * 1.01);
	}
	g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
	return g;
};
export type Cam = {pos: Vec3; look: Vec3; fov: number};

/** A deterministic 0–1 hash: texture only, never motion. */
const hash = (x: number, y: number): number => {
	let h = (Math.imul(Math.round(x * 1000) | 0, 374761393) + Math.imul(Math.round(y * 1000) | 0, 668265263)) | 0;
	h = Math.imul(h ^ (h >>> 13), 1274126177);
	h ^= h >>> 16;
	return (h >>> 0) / 4294967296;
};

/** Screen position (1920×1080) of a world point under `cam`: HTML labels ride on the 3D scene. */
export const project = (cam: Cam, p: Vec3, w = 1920, h = 1080): [number, number] => {
	const c = new THREE.PerspectiveCamera(cam.fov, w / h, 0.1, 400);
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

// ── Geometry ────────────────────────────────────────────────────────────────────────────────────────────────────

/** Station of a lofted body: x, width, height, centre height, corner radius as a share of the smaller side. */
type Station = {x: number; w: number; h: number; y: number; r?: number};

const ringPoint = (s: Station, u: number): [number, number] => {
	// a rounded rectangle (superellipse) sampled by angle: exponent 2 = ellipse, higher = boxier
	const n = 2 + 6 * (s.r ?? 0.35);
	const a = u * Math.PI * 2;
	const c = Math.cos(a);
	const sn = Math.sin(a);
	const px = Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * (s.w / 2);
	const py = Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n) * (s.h / 2);
	return [px, py];
};

/** A body lofted through rounded-rectangle stations along X. */
const loft = (stations: Station[], seg = 48): THREE.BufferGeometry => {
	const pos: number[] = [];
	const idx: number[] = [];
	stations.forEach((s) => {
		for (let i = 0; i < seg; i++) {
			const [z, y] = ringPoint(s, i / seg);
			pos.push(s.x, s.y + y, z);
		}
	});
	for (let k = 0; k + 1 < stations.length; k++) {
		for (let i = 0; i < seg; i++) {
			const a = k * seg + i;
			const b = k * seg + ((i + 1) % seg);
			const c = (k + 1) * seg + i;
			const d = (k + 1) * seg + ((i + 1) % seg);
			idx.push(a, c, b, b, c, d);
		}
	}
	// caps
	const capA = pos.length / 3;
	pos.push(stations[0].x, stations[0].y, 0);
	const capB = pos.length / 3;
	const last = stations[stations.length - 1];
	pos.push(last.x, last.y, 0);
	for (let i = 0; i < seg; i++) {
		idx.push(capA, i, (i + 1) % seg);
		const o = (stations.length - 1) * seg;
		idx.push(capB, o + ((i + 1) % seg), o + i);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

/** A wing or tail surface: a cambered airfoil extruded along Z between two chords (root and tip). */
const surface = (root: {x: number; c: number}, tip: {x: number; c: number}, span: number, t = 0.13, camber = 0.03, seg = 28): THREE.BufferGeometry => {
	// the airfoil in chord units: upper and lower surfaces from the leading edge (0) to the trailing edge (1)
	const prof: [number, number][] = [];
	for (let i = 0; i <= seg; i++) {
		const u = 1 - Math.cos((i / seg) * Math.PI * 0.5) ** 1; // cluster at the leading edge
		const xx = (1 - Math.cos((i / seg) * Math.PI)) / 2;
		void u;
		const th = 5 * t * (0.2969 * Math.sqrt(xx) - 0.126 * xx - 0.3516 * xx * xx + 0.2843 * xx ** 3 - 0.1015 * xx ** 4);
		const cm = camber * 4 * xx * (1 - xx);
		prof.push([xx, cm + th]);
	}
	const lower: [number, number][] = [];
	for (let i = seg; i >= 0; i--) {
		const xx = (1 - Math.cos((i / seg) * Math.PI)) / 2;
		const th = 5 * t * (0.2969 * Math.sqrt(xx) - 0.126 * xx - 0.3516 * xx * xx + 0.2843 * xx ** 3 - 0.1015 * xx ** 4);
		const cm = camber * 4 * xx * (1 - xx);
		lower.push([xx, cm - th]);
	}
	const ring = [...prof, ...lower.slice(1, -1)];
	const n = ring.length;
	const pos: number[] = [];
	const idx: number[] = [];
	const rows = 10;
	for (let r = 0; r <= rows; r++) {
		const k = r / rows;
		const le = root.x + (tip.x - root.x) * k;
		const c = root.c + (tip.c - root.c) * k;
		const z = span * k;
		for (const [xx, yy] of ring) pos.push(le - xx * c, yy * c, z);
	}
	for (let r = 0; r < rows; r++) {
		for (let i = 0; i < n; i++) {
			const a = r * n + i;
			const b = r * n + ((i + 1) % n);
			const c = (r + 1) * n + i;
			const d = (r + 1) * n + ((i + 1) % n);
			idx.push(a, b, c, b, d, c);
		}
	}
	// tip cap (a fan)
	const tipStart = rows * n;
	for (let i = 1; i + 1 < n; i++) idx.push(tipStart, tipStart + i, tipStart + i + 1);
	for (let i = 1; i + 1 < n; i++) idx.push(0, i + 1, i);
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

/** A thin strip along a surface's leading edge (the porous TKS panels), as a narrow surface hugging the nose. */
const leStrip = (root: {x: number; c: number}, tip: {x: number; c: number}, span: number, from: number, to: number, t = 0.13): THREE.BufferGeometry => {
	const pos: number[] = [];
	const idx: number[] = [];
	const ring: [number, number][] = [];
	const seg = 12;
	for (let i = 0; i <= seg; i++) {
		const a = -Math.PI / 2 + (i / seg) * Math.PI;
		ring.push([0.055 * (1 - Math.cos(a)), 0.74 * t * Math.sin(a) + 0.006]);
	}
	const rows = 8;
	for (let r = 0; r <= rows; r++) {
		const k = from + ((to - from) * r) / rows;
		const le = root.x + (tip.x - root.x) * k;
		const c = root.c + (tip.c - root.c) * k;
		for (const [xx, yy] of ring) pos.push(le - xx * c + 0.004, yy * c * 1.04, span * k);
	}
	const n = ring.length;
	for (let r = 0; r < rows; r++) {
		for (let i = 0; i + 1 < n; i++) {
			const a = r * n + i;
			idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

// The 208B's shape, in metres (proportions from public three-view drawings; the film never states them).
const FUSELAGE: Station[] = [
	{x: 4.98, w: 0.06, h: 0.06, y: 1.62, r: 0},
	{x: 4.86, w: 0.34, h: 0.34, y: 1.62, r: 0},
	{x: 4.72, w: 0.56, h: 0.56, y: 1.62, r: 0},
	{x: 4.62, w: 0.8, h: 0.86, y: 1.6, r: 0.3},
	{x: 4.3, w: 1.0, h: 1.08, y: 1.63, r: 0.38},
	{x: 3.45, w: 1.22, h: 1.3, y: 1.72, r: 0.42},
	{x: 2.75, w: 1.5, h: 1.56, y: 1.84, r: 0.48},
	{x: 2.1, w: 1.62, h: 1.68, y: 1.9, r: 0.55},
	{x: -3.4, w: 1.62, h: 1.68, y: 1.9, r: 0.55},
	{x: -4.6, w: 1.32, h: 1.4, y: 2.02, r: 0.5},
	{x: -5.9, w: 0.84, h: 0.98, y: 2.18, r: 0.42},
	{x: -7.1, w: 0.36, h: 0.56, y: 2.34, r: 0.3},
	{x: -7.62, w: 0.12, h: 0.28, y: 2.42, r: 0.2},
];
const POD: Station[] = [
	{x: 2.7, w: 0.7, h: 0.2, y: 1.02, r: 0.4},
	{x: 2.25, w: 1.2, h: 0.5, y: 0.9, r: 0.6},
	{x: -3.0, w: 1.2, h: 0.5, y: 0.9, r: 0.6},
	{x: -3.9, w: 0.7, h: 0.18, y: 1.06, r: 0.4},
];
const WING_ROOT = {x: 1.25, c: 1.98};
const WING_TIP = {x: 1.05, c: 1.3};
const WING_HALF = 7.15;
const WING_Y = 2.76;
const HT_ROOT = {x: -6.0, c: 1.45};
const HT_TIP = {x: -6.5, c: 0.95};
const HT_HALF = 3.1;

// ── Scene ───────────────────────────────────────────────────────────────────────────────────────────────────────

export type CaravanProps = {
	width: number;
	height: number;
	cam: Cam;
	/** propeller angle, radians (0 when the engine is off) */
	prop?: number;
	/** 0..1 the TKS leading-edge panels glow cyan (Act II) */
	tks?: number;
	/** 0..1 the ice on the unprotected surfaces (Act IV), amber-white */
	ice?: number;
	/** 0..1 snow falling density (texture streaks, frame-driven) */
	snowFrame?: number;
	/** 0..1 how much of the airframe is lit as an x-ray (cyan wireframe), for the weight beats */
	xray?: number;
	/** 0..1 the cabin load block (amber) inside the fuselage */
	load?: number;
	/** 0..1 how full the wing tanks are drawn (amber volumes inside the wings) */
	fuel?: number;
	/** in flight (Act IV): no ramp, no chocks, gear kept (the 208B's gear is fixed); cloud wisps stream past at
	 *  `speed` (m/s along -X); the airframe pitched and rolled about its centre of gravity, degrees */
	air?: {frame: number; pitch?: number; roll?: number; speed?: number};
};

const CameraRig: React.FC<{cam: Cam}> = ({cam}) => {
	const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
	useLayoutEffect(() => {
		camera.position.set(...cam.pos);
		camera.fov = cam.fov;
		camera.near = 0.1;
		camera.far = 400;
		camera.lookAt(...cam.look);
		camera.updateProjectionMatrix();
	}, [camera, cam]);
	return null;
};

/** The ramp: packed snow with tyre tracks and faint drift, by a fixed hash. */
const useSnowTexture = (): THREE.DataTexture =>
	useMemo(() => {
		const W = 512;
		const H = 512;
		const d = new Uint8Array(W * H * 4);
		for (let y = 0; y < H; y++) {
			for (let x = 0; x < W; x++) {
				const n1 = 0.5 * hash(x, y) + 0.5 * hash(Math.floor(x / 3), Math.floor(y / 3));
				const n2 = hash(Math.floor(x / 23), Math.floor(y / 23));
				const drift = 0.5 + 0.5 * Math.sin(x * 0.035 + y * 0.011) * Math.cos(y * 0.021 - x * 0.006);
				void n2;
				// two tyre tracks running along X across the texture
				const tr = Math.abs(((y % 256) - 128) / 128);
				const track = tr > 0.82 && tr < 0.9 ? 0.86 : 1;
				const patch = hash(Math.floor(x / 41), Math.floor(y / 41)); // thin-snow patches where gravel shows
				const stone = patch > 0.55 && hash(x * 3 + 7, y * 5 + 11) > 0.993 - 0.02 * (patch - 0.55) ? 1 : 0;
				const grey = hash(x + 501, y + 77);
				const v0 = (205 + n1 * 22 + drift * 14) * track * (1 - 0.06 * patch);
				const v = stone ? 70 + 60 * grey : v0;
				const i = (y * W + x) * 4;
				d[i] = v * (stone ? 0.98 : 0.93);
				d[i + 1] = v * (stone ? 0.96 : 0.96);
				d[i + 2] = Math.min(255, v * (stone ? 0.94 : 1.02));
				d[i + 3] = 255;
			}
		}
		const t = new THREE.DataTexture(d, W, H);
		t.wrapS = THREE.RepeatWrapping;
		t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(14, 14);
		t.magFilter = THREE.LinearFilter;
		t.minFilter = THREE.LinearMipmapLinearFilter;
		t.generateMipmaps = true;
		t.anisotropy = 8;
		t.needsUpdate = true;
		return t;
	}, []);

const Wing: React.FC<{side: 1 | -1; tks: number; ice: number; fuel: number; mat: THREE.Material}> = ({side, tks, ice, fuel, mat}) => {
	const g = useMemo(() => shade(surface(WING_ROOT, WING_TIP, WING_HALF, 0.135, 0.035)), []);
	const strip = useMemo(() => leStrip(WING_ROOT, WING_TIP, WING_HALF, 0.06, 0.96, 0.135), []);
	return (
		<group position={[0, WING_Y, side * 0.78]} scale={[1, 1, side]} rotation={[side * 0.035, 0, 0]}>
			<mesh geometry={g} material={mat} castShadow receiveShadow />
			<mesh geometry={strip}>
				<meshStandardMaterial
					color={new THREE.Color('#c3cad1').lerp(new THREE.Color('#38bdf8'), tks)}
					emissive={new THREE.Color('#38bdf8')}
					emissiveIntensity={tks * 0.9}
					metalness={0.25}
					roughness={0.55}
					side={THREE.DoubleSide}
				/>
			</mesh>
			{ice > 0 ? (
				<mesh geometry={strip} scale={[1, 1.06, 1]} position={[-0.32, 0, 0]}>
					<meshStandardMaterial color="#eef6ff" transparent opacity={ice * 0.8} roughness={0.2} side={THREE.DoubleSide} />
				</mesh>
			) : null}
			{/* the wing tank (illustrative extent): an amber volume whose depth the fuel beat drives */}
			{fuel > 0 ? (
				<mesh position={[0.3, -0.06 + 0.1 * fuel, 1.7]} renderOrder={10}>
					<boxGeometry args={[1.05, Math.max(0.01, 0.2 * fuel), 2.9]} />
					<meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.9} transparent opacity={0.88} depthWrite={false} depthTest={false} />
				</mesh>
			) : null}
		</group>
	);
};

const Strut: React.FC<{side: 1 | -1; mat: THREE.Material}> = ({side, mat}) => {
	const a = new THREE.Vector3(0.55, 1.08, side * 0.78);
	const b = new THREE.Vector3(0.4, WING_Y + 0.02, side * 2.75);
	const mid = a.clone().add(b).multiplyScalar(0.5);
	const len = a.distanceTo(b);
	const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
	return (
		<mesh position={mid} quaternion={q} material={mat} castShadow>
			<cylinderGeometry args={[0.045, 0.045, len, 10]} />
		</mesh>
	);
};

const Wheel: React.FC<{p: Vec3; r: number; w: number}> = ({p, r, w}) => (
	<group position={p}>
		<mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
			<cylinderGeometry args={[r, r, w, 24]} />
			<meshStandardMaterial color="#141619" roughness={0.95} />
		</mesh>
		<mesh rotation={[Math.PI / 2, 0, 0]}>
			<cylinderGeometry args={[r * 0.5, r * 0.5, w * 1.05, 18]} />
			<meshStandardMaterial color="#8b939c" metalness={0.6} roughness={0.4} />
		</mesh>
	</group>
);

const Leg: React.FC<{a: Vec3; b: Vec3; r?: number}> = ({a, b, r = 0.05}) => {
	const A = new THREE.Vector3(...a);
	const B = new THREE.Vector3(...b);
	const mid = A.clone().add(B).multiplyScalar(0.5);
	const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
	return (
		<mesh position={mid} quaternion={q} castShadow>
			<cylinderGeometry args={[r, r * 0.8, A.distanceTo(B), 10]} />
			<meshStandardMaterial color="#cfd5db" metalness={0.5} roughness={0.4} />
		</mesh>
	);
};

/** The fuselage's station at any x (linear between the defined stations). */
const stationAt = (st: Station[], x: number): Station => {
	for (let k = 0; k + 1 < st.length; k++) {
		const a = st[k];
		const b = st[k + 1];
		if (x <= a.x && x >= b.x) {
			const t = (a.x - x) / (a.x - b.x);
			const m = (p: number, q: number): number => p + (q - p) * t;
			return {x, w: m(a.w, b.w), h: m(a.h, b.h), y: m(a.y, b.y), r: m(a.r ?? 0.35, b.r ?? 0.35)};
		}
	}
	return st[st.length - 1];
};

/** A patch of the fuselage skin (x from x0 back to x1, ring angle u0..u1), pushed out 1% so it sits on the skin. */
const skinPatch = (x0: number, x1: number, u0: number, u1: number, lift = 1.012): THREE.BufferGeometry => {
	const nx = 10;
	const nu = 10;
	const pos: number[] = [];
	const idx: number[] = [];
	for (let i = 0; i <= nx; i++) {
		const x = x0 + ((x1 - x0) * i) / nx;
		const s = stationAt(FUSELAGE, x);
		for (let j = 0; j <= nu; j++) {
			const [z, y] = ringPoint(s, u0 + ((u1 - u0) * j) / nu);
			pos.push(x, s.y + y * lift, z * lift);
		}
	}
	for (let i = 0; i < nx; i++) {
		for (let j = 0; j < nu; j++) {
			const a = i * (nu + 1) + j;
			idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

const Windshield: React.FC = () => {
	const panes = useMemo(() => [skinPatch(2.88, 2.3, 0.155, 0.243), skinPatch(2.88, 2.3, 0.257, 0.345), skinPatch(2.25, 1.85, 0.045, 0.13), skinPatch(2.25, 1.85, 0.37, 0.455)], []);
	return (
		<group>
			{panes.map((g, i) => (
				<mesh key={i} geometry={g}>
					<meshPhysicalMaterial color="#05080b" metalness={0.1} roughness={0.03} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={0.55} side={THREE.DoubleSide} />
				</mesh>
			))}
		</group>
	);
};

const Windows: React.FC = () => {
	const glass = <meshPhysicalMaterial color="#05080b" metalness={0.1} roughness={0.03} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={0.55} />;
	const cabin = [1.55, 0.85, 0.15, -0.55, -1.25, -1.95, -2.65];
	return (
		<group>
			{[1, -1].map((side) => (
				<group key={side}>
					{cabin.map((x) => (
						<mesh key={x} position={[x, 2.1, side * 0.812]} rotation={[0, side > 0 ? 0 : Math.PI, 0]}>
							<planeGeometry args={[0.36, 0.42]} />
							{glass}
						</mesh>
					))}
				</group>
			))}
			<Windshield />
		</group>
	);
};

// four blades: "a McCauley 4HFR34C778 ... four-blade, controllable pitch propeller" (NTSB AIR-26-05, 1.3.2)
/** A turning propeller as the eye (and a camera at 1/120 s) sees it: a faint disc, a darker hub ring, the tips' yellow ring. */
const PropDisc: React.FC = () => (
	<group position={[4.9, 1.62, 0]} rotation={[0, Math.PI / 2, 0]}>
		<mesh>
			<circleGeometry args={[1.32, 64]} />
			<meshBasicMaterial color="#2a2f35" transparent opacity={0.16} depthWrite={false} side={THREE.DoubleSide} />
		</mesh>
		<mesh>
			<ringGeometry args={[1.22, 1.32, 64]} />
			<meshBasicMaterial color="#e8b923" transparent opacity={0.12} depthWrite={false} side={THREE.DoubleSide} />
		</mesh>
	</group>
);

const Propeller: React.FC<{angle: number; spinning?: boolean}> = ({angle, spinning}) => spinning ? <PropDisc /> : (
	<group position={[4.9, 1.62, 0]} rotation={[angle, 0, 0]}>
		{[0, 1, 2, 3].map((i) => (
			<mesh key={i} rotation={[(i * Math.PI) / 2 + 0.4, 0, 0]} position={[0, 0, 0]}>
				<group>
					<mesh position={[0, 0.7, 0]} rotation={[0, 0.5, 0]} castShadow>
						<boxGeometry args={[0.04, 1.2, 0.17]} />
						<meshStandardMaterial color="#1a1d21" roughness={0.6} />
					</mesh>
					<mesh position={[0, 1.27, 0]} rotation={[0, 0.5, 0]}>
						<boxGeometry args={[0.042, 0.1, 0.17]} />
						<meshStandardMaterial color="#e8b923" roughness={0.5} />
					</mesh>
				</group>
			</mesh>
		))}
	</group>
);

const Airframe: React.FC<{prop: number; tks: number; ice: number; xray: number; load: number; fuel: number; chocks?: boolean}> = ({prop, tks, ice, xray, load, fuel, chocks = true}) => {
	const fus = useMemo(() => shade(loft(FUSELAGE)), []);
	const pod = useMemo(() => shade(loft(POD)), []);
	const ht = useMemo(() => shade(surface(HT_ROOT, HT_TIP, HT_HALF, 0.11, 0.0)), []);
	const htStrip = useMemo(() => leStrip(HT_ROOT, HT_TIP, HT_HALF, 0.08, 0.96, 0.11), []);
	// the fin: a swept surface standing on the tail cone (built as a surface in the X–Z plane, turned upright)
	const fin = useMemo(() => shade(surface({x: -5.35, c: 2.2}, {x: -6.85, c: 1.05}, 2.05, 0.1, 0.0), true), []);
	const dorsal = useMemo(() => shade(surface({x: -4.2, c: 1.4}, {x: -5.4, c: 0.3}, 0.5, 0.06, 0.0), true), []);
	const skin = useMemo(
		() =>
			new THREE.MeshPhysicalMaterial({color: '#e4e8ec', roughness: 0.3, metalness: 0.02, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.75, vertexColors: true, side: THREE.DoubleSide, transparent: xray > 0, opacity: 1 - xray * 0.82}),
		[xray],
	);
	const podMat = useMemo(() => {
		const m = (skin as THREE.MeshPhysicalMaterial).clone();
		m.color = new THREE.Color('#d3d8dd');
		m.clearcoat = 0.25;
		return m;
	}, [skin]);
	const metal = useMemo(() => new THREE.MeshStandardMaterial({color: '#c9cfd6', roughness: 0.35, metalness: 0.55}), []);
	const wire = useMemo(() => new THREE.MeshBasicMaterial({color: '#38bdf8', wireframe: true, transparent: true, opacity: xray * 0.35}), [xray]);
	return (
		<group>
			<mesh geometry={fus} material={skin} castShadow receiveShadow />
			{xray > 0 ? <mesh geometry={fus} material={wire} /> : null}
			<mesh geometry={pod} material={podMat} castShadow receiveShadow />
			{/* cowling seam and exhaust stacks */}
			<mesh position={[3.75, 1.62, 0]} rotation={[0, 0, Math.PI / 2]}>
				<torusGeometry args={[0.52, 0.012, 6, 40]} />
				<meshStandardMaterial color="#9aa3ad" />
			</mesh>
			{[1, -1].map((s) => (
				<mesh key={s} position={[3.95, 1.7, s * 0.56]} rotation={[0, 0, Math.PI / 2 + 0.3]}>
					<cylinderGeometry args={[0.06, 0.075, 0.16, 14]} />
					<meshStandardMaterial color="#5b6168" metalness={0.6} roughness={0.45} />
				</mesh>
			))}
			<Windows />
			<Propeller angle={prop} spinning={!chocks} />
			<mesh position={[4.93, 1.62, 0]} rotation={[0, 0, -Math.PI / 2]}>
				<coneGeometry args={[0.17, 0.34, 24]} />
				<meshStandardMaterial color="#e9ecef" metalness={0.3} roughness={0.35} />
			</mesh>
			<Wing side={1} tks={tks} ice={ice} fuel={fuel} mat={skin} />
			<Wing side={-1} tks={tks} ice={ice} fuel={fuel} mat={skin} />
			<Strut side={1} mat={metal} />
			<Strut side={-1} mat={metal} />
			{[1, -1].map((side) => (
				<group key={side} position={[0, 2.38, side * 0.12]} scale={[1, 1, side]}>
					<mesh geometry={ht} material={skin} castShadow />
					<mesh geometry={htStrip}>
						<meshStandardMaterial color={new THREE.Color('#c3cad1').lerp(new THREE.Color('#38bdf8'), tks)} emissive="#38bdf8" emissiveIntensity={tks * 0.9} metalness={0.25} roughness={0.55} side={THREE.DoubleSide} />
					</mesh>
				</group>
			))}
			<group position={[0, 2.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<mesh geometry={fin} material={skin} castShadow />
			</group>
			<group position={[0, 2.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<mesh geometry={dorsal} material={skin} />
			</group>
			{/* ventral fins under the tail cone */}
			{[1, -1].map((s) => (
				<mesh key={s} position={[-6.6, 1.95, s * 0.22]} rotation={[s * 0.5, 0, 0.12]}>
					<boxGeometry args={[0.9, 0.36, 0.03]} />
					<meshStandardMaterial color="#eef1f4" roughness={0.45} />
				</mesh>
			))}
			{/* gear: spring-steel mains splayed out, nose leg under the engine */}
			{[1, -1].map((s) => (
				<group key={s}>
					<Leg a={[-0.25, 0.98, s * 0.5]} b={[-0.45, 0.42, s * 1.82]} r={0.06} />
					<Wheel p={[-0.45, 0.38, s * 1.86]} r={0.38} w={0.2} />
				</group>
			))}
			{/* wheel chocks on the mains, as on any parked airplane */}
			{chocks && [1, -1].map((s) => [-0.88, -0.02].map((dx) => (
				<mesh key={`${s}${dx}`} position={[dx, 0.08, s * 1.86]} castShadow>
					<boxGeometry args={[0.16, 0.12, 0.26]} />
					<meshStandardMaterial color="#1c1e21" roughness={0.85} />
				</mesh>
			)))}
			<Leg a={[3.55, 1.12, 0]} b={[3.62, 0.32, 0]} r={0.045} />
			<Wheel p={[3.62, 0.3, 0]} r={0.3} w={0.15} />
			{/* the load in the cabin: an amber block whose size the weight beats drive */}
			{load > 0 ? (
				<mesh position={[-0.6, 1.62 + 0.55 * load * 0.5, 0]}>
					<boxGeometry args={[4.6, 0.55 * Math.max(0.02, load), 1.3]} />
					<meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.35} transparent opacity={0.55} />
				</mesh>
			) : null}
		</group>
	);
};

/** Overcast sky: a dome shading from the pale horizon to a darker zenith (fixed, no motion). */
const Sky: React.FC = () => {
	const g = useMemo(() => {
		const geo = new THREE.SphereGeometry(190, 32, 16);
		const pos = geo.getAttribute('position');
		const col: number[] = [];
		const lo = new THREE.Color('#5a6673');
		const hi = new THREE.Color('#1d252e');
		for (let i = 0; i < pos.count; i++) {
			const k = Math.min(1, Math.max(0, pos.getY(i) / 190));
			const c = lo.clone().lerp(hi, Math.pow(k, 0.55));
			col.push(c.r, c.g, c.b);
		}
		geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
		return geo;
	}, []);
	return (
		<mesh geometry={g}>
			<meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} />
		</mesh>
	);
};

/** Falling snow: short streaks whose positions are a pure function of the frame. */
const Snow: React.FC<{frame: number}> = ({frame}) => {
	const geo = useMemo(() => {
		const N = 1400;
		const p = new Float32Array(N * 6);
		return {N, p};
	}, []);
	const g = useMemo(() => new THREE.BufferGeometry(), []);
	const arr = geo.p;
	for (let i = 0; i < geo.N; i++) {
		const x0 = (hash(i, 1) - 0.5) * 60;
		const z0 = (hash(i, 2) - 0.5) * 60;
		const speed = 1.2 + hash(i, 3) * 1.4; // m/s
		const y = 14 - ((hash(i, 4) * 14 + (frame / 60) * speed) % 14);
		const drift = (frame / 60) * 1.6; // wind from the left
		const x = ((x0 + drift + 30) % 60) - 30;
		arr.set([x, y, z0, x + 0.06, y + 0.22, z0], i * 6);
	}
	g.setAttribute('position', new THREE.Float32BufferAttribute(arr.slice(), 3));
	return (
		<lineSegments geometry={g}>
			<lineBasicMaterial color="#e8eef5" transparent opacity={0.55} />
		</lineSegments>
	);
};

/** Smooth value noise: the fixed hash on a lattice, bilinear with a smoothstep. */
const vnoise = (x: number, y: number): number => {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const sx = (x - xi) * (x - xi) * (3 - 2 * (x - xi));
	const sy = (y - yi) * (y - yi) * (3 - 2 * (y - yi));
	const a = hash(xi, yi) + (hash(xi + 1, yi) - hash(xi, yi)) * sx;
	const b = hash(xi, yi + 1) + (hash(xi + 1, yi + 1) - hash(xi, yi + 1)) * sx;
	return a + (b - a) * sy;
};

/** A soft cloud puff: a feathered, lumpy alpha by a fixed hash (no randomness). */
const usePuff = (): THREE.DataTexture =>
	useMemo(() => {
		const W = 128;
		const d = new Uint8Array(W * W * 4);
		for (let y = 0; y < W; y++) {
			for (let x = 0; x < W; x++) {
				const u = (x / W - 0.5) * 2;
				const v = (y / W - 0.5) * 2;
				const n = 0.6 * vnoise(x / 14, y / 14) + 0.3 * vnoise(x / 6 + 31, y / 6 + 17) + 0.1 * vnoise(x / 3 + 7, y / 3 + 3);
				const r = Math.sqrt(u * u + v * v * 1.6) + (n - 0.5) * 0.35;
				const a = Math.max(0, Math.min(1, (1 - r) * 1.6));
				const i = (y * W + x) * 4;
				d[i] = 226;
				d[i + 1] = 231;
				d[i + 2] = 236;
				d[i + 3] = Math.round(255 * a * a);
			}
		}
		const t = new THREE.DataTexture(d, W, W);
		t.magFilter = THREE.LinearFilter;
		t.minFilter = THREE.LinearFilter;
		t.needsUpdate = true;
		return t;
	}, []);

/** Cloud in flight: soft puffs streaming past along -X, positions a pure function of the frame. */
const Cloud: React.FC<{frame: number; speed: number}> = ({frame, speed}) => {
	const puff = usePuff();
	const N = 140;
	const L = 180;
	return (
		<group>
			{Array.from({length: N}, (_, i) => {
				const x = L / 2 - ((hash(i, 11) * L + (frame / 60) * speed) % L);
				const y = (hash(i, 12) - 0.5) * 30 + 1.6;
				const z = (hash(i, 13) - 0.5) * 90;
				if (Math.abs(z) < 5 && Math.abs(y - 1.6) < 4) return null; // never through the airplane
				const w = 8 + hash(i, 14) * 18;
				return (
					<mesh key={i} position={[x, y, z]} rotation={[0, (hash(i, 15) - 0.5) * 0.6, 0]}>
						<planeGeometry args={[w * 1.8, w * 0.7]} />
						<meshBasicMaterial map={puff} transparent opacity={0.22 + 0.3 * hash(i, 16)} depthWrite={false} side={THREE.DoubleSide} fog />
					</mesh>
				);
			})}
		</group>
	);
};

/** Image-based light: an overcast sky with a bright low band, prefiltered once; paint and glass reflect it. */
const OvercastEnv: React.FC = () => {
	const {gl, scene} = useThree();
	const env = useMemo(() => {
		const sky = new THREE.Scene();
		const geo = new THREE.SphereGeometry(10, 48, 24);
		const pos = geo.getAttribute('position');
		const col: number[] = [];
		const zen = new THREE.Color('#7d8894');
		const band = new THREE.Color('#e9edf1');
		const snow = new THREE.Color('#d7dde3');
		for (let i = 0; i < pos.count; i++) {
			const y = pos.getY(i) / 10;
			const c = y >= 0 ? band.clone().lerp(zen, Math.pow(y, 0.45)) : band.clone().lerp(snow, Math.min(1, -y * 6));
			col.push(c.r, c.g, c.b);
		}
		geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
		sky.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide})));
		const pm = new THREE.PMREMGenerator(gl);
		const tex = pm.fromScene(sky, 0.02).texture;
		pm.dispose();
		return tex;
	}, [gl]);
	scene.environment = env;
	return null;
};

export const Caravan3D: React.FC<CaravanProps> = ({width, height, cam, prop = 0, tks = 0, ice = 0, snowFrame, xray = 0, load = 0, fuel = 0, air}) => {
	const snowTex = useSnowTexture();
	return (
		<div style={{position: 'relative', width, height}}>
		<ThreeCanvas width={width} height={height} gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.88}} shadows="soft">
			<OvercastEnv />
			<CameraRig cam={cam} />
			<color attach="background" args={[air ? '#6b7682' : '#3b4653']} />
			<fog attach="fog" args={air ? ['#76818c', 18, 120] : ['#46525f', 30, 150]} />
			<Sky />
			<hemisphereLight args={['#c9d6e3', '#8f99a3', 0.4]} />
			<directionalLight position={[-6, 24, 5]} intensity={1.15} color="#eef2f6" castShadow shadow-bias={-0.0004} shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
			<directionalLight position={[14, 6, -10]} intensity={0.25} color="#9fb3c8" />
			{air ? null : (
				<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
					<planeGeometry args={[300, 300]} />
					<meshStandardMaterial map={snowTex} roughness={0.95} />
				</mesh>
			)}
			{air ? <Cloud frame={air.frame} speed={air.speed ?? 60} /> : null}
			{/* attitude about the centre of gravity (x 0.4, y 1.6): pitch about Z (nose is +X), roll about X */}
			<group position={[0.4, 1.6, 0]} rotation={[((air?.roll ?? 0) * Math.PI) / 180, 0, ((air?.pitch ?? 0) * Math.PI) / 180, 'XZY']}>
				<group position={[-0.4, -1.6, 0]}>
					<Airframe prop={prop} tks={tks} ice={ice} xray={xray} load={load} fuel={fuel} chocks={!air} />
				</group>
			</group>
			{snowFrame !== undefined ? <Snow frame={snowFrame} /> : null}
		</ThreeCanvas>
			{/* lens: a soft vignette and a fixed-pattern grain whose offset steps with the frame (no randomness) */}
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 55%, rgba(6,9,13,0.38) 100%)'}} />
			<svg width={width} height={height} style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
				<filter id="cvgrain">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={((snowFrame ?? 0) % 8) + 1} />
				</filter>
				<rect width="100%" height="100%" filter="url(#cvgrain)" />
			</svg>
		</div>
	);
};
