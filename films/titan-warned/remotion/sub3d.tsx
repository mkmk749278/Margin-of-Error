import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Cam, CameraRig, StudioEnv, Vec3, hash, smooth} from './three';

// HERO (scenes/picture_plan.md): Titan from the OUTSIDE, falling. Film one lived inside the hull; this one never goes in.
// ILLUSTRATION, always labelled by the scene that uses it. Generic outside shape: a white covering over the cylinder, the
// metal front dome with its one window, a tapered tail, side thrusters, a landing frame. No size, no logo, no readout: the
// outside was compared with the Coast Guard report's photographs (ROI Figs. 181, 190, 233) on 28 DEC 2026; it carries no number.
// The nose points +X. It sinks because the water moves UP past it: `fall` is the distance fallen, in scene units.

export type SubProps = {
	width: number;
	height: number;
	cam: Cam;
	/** distance fallen (scene units): drives the drifting particles only, the submersible stays at the origin */
	fall: number;
	/** 0 surface light – 1 no daylight left */
	deep: number;
	/** the submersible's own lamps, 0–1 */
	lamps?: number;
	/** degrees */
	pitch?: number;
	yaw?: number;
	roll?: number;
	/** 0–1: the submersible's own visibility in the water (1 = there) */
	o?: number;
};

const R = 1.4;

const useProfile = (): THREE.LatheGeometry =>
	useMemo(() => {
		// revolved about X: covering, a soft shoulder at the front ring, a long tail taper
		const pts: [number, number][] = [
			[-5.0, 0.02], [-4.95, 0.16], [-4.6, 0.36], [-4.0, 0.68], [-3.3, 1.0], [-2.6, 1.25], [-2.0, 1.38], [-1.5, R + 0.02], [-0.6, R + 0.04], [0.6, R + 0.04], [1.7, R + 0.03], [2.0, R - 0.01], [2.08, R - 0.09],
		];
		const curve = new THREE.CatmullRomCurve3(pts.map(([x, r]) => new THREE.Vector3(r, x, 0)), false, 'centripetal');
		const g = new THREE.LatheGeometry(curve.getPoints(90).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y)), 96);
		g.rotateZ(-Math.PI / 2);
		return g;
	}, []);

const Tube: React.FC<{a: Vec3; b: Vec3; r: number; color: string; metal?: number}> = ({a, b, r, color, metal = 0.7}) => {
	const {pos, q, len} = useMemo(() => {
		const A = new THREE.Vector3(...a);
		const B = new THREE.Vector3(...b);
		const d = B.clone().sub(A);
		return {pos: A.clone().add(B).multiplyScalar(0.5), len: d.length(), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())};
	}, [a, b]);
	return (
		<mesh position={pos} quaternion={q}>
			<cylinderGeometry args={[r, r, len, 20]} />
			<meshStandardMaterial color={color} metalness={metal} roughness={0.42} />
		</mesh>
	);
};

const Thruster: React.FC<{at: Vec3; up?: boolean}> = ({at, up = false}) => (
	<group position={at} rotation={up ? [0, 0, Math.PI / 2] : [0, 0, 0]}>
		<mesh rotation={[0, Math.PI / 2, 0]}>
			<torusGeometry args={[0.33, 0.07, 16, 48]} />
			<meshStandardMaterial color="#1b222b" metalness={0.3} roughness={0.5} />
		</mesh>
		<mesh rotation={[0, 0, Math.PI / 2]}>
			<cylinderGeometry args={[0.1, 0.13, 0.62, 24]} />
			<meshStandardMaterial color="#2b343f" metalness={0.5} roughness={0.4} />
		</mesh>
		{[0, 1, 2].map((i) => (
			<mesh key={i} rotation={[(i * Math.PI * 2) / 3, 0, 0]} position={[0.1, 0, 0]}>
				<boxGeometry args={[0.03, 0.56, 0.09]} />
				<meshStandardMaterial color="#566270" metalness={0.6} roughness={0.4} />
			</mesh>
		))}
	</group>
);

const Titan: React.FC<{lamps: number}> = ({lamps}) => {
	const shell = useProfile();
	return (
		<group>
			<mesh geometry={shell}>
				<meshPhysicalMaterial color="#e6eaec" metalness={0} roughness={0.38} clearcoat={0.35} clearcoatRoughness={0.35} side={THREE.DoubleSide} />
			</mesh>
			{/* panel seams on the covering */}
			{[-2.0, -0.35, 1.35].map((x) => (
				<mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
					<torusGeometry args={[x === -2.0 ? 1.385 : R + 0.042, 0.009, 8, 120]} />
					<meshStandardMaterial color="#8b969f" roughness={0.8} />
				</mesh>
			))}
			{/* front metal ring and dome, bolted; one window */}
			<mesh position={[2.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
				<cylinderGeometry args={[R + 0.05, R + 0.05, 0.2, 96]} />
				<meshStandardMaterial color="#9aa4ad" metalness={1} roughness={0.33} />
			</mesh>
			<mesh position={[2.22, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 0.86, 1]}>
				<sphereGeometry args={[R - 0.02, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2]} />
				<meshStandardMaterial color="#aeb7bf" metalness={1} roughness={0.36} />
			</mesh>
			{Array.from({length: 18}, (_, i) => {
				const a = (i / 18) * Math.PI * 2;
				return (
					<mesh key={i} position={[2.27, Math.cos(a) * (R + 0.0), Math.sin(a) * (R + 0.0)]} rotation={[0, 0, Math.PI / 2]}>
						<cylinderGeometry args={[0.045, 0.045, 0.1, 6]} />
						<meshStandardMaterial color="#d3dae0" metalness={1} roughness={0.3} />
					</mesh>
				);
			})}
			<mesh position={[3.36, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
				<cylinderGeometry args={[0.5, 0.56, 0.12, 64]} />
				<meshStandardMaterial color="#7e8993" metalness={1} roughness={0.35} />
			</mesh>
			<mesh position={[3.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 0.28, 1]}>
				<sphereGeometry args={[0.42, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
				<meshPhysicalMaterial color="#0d2a33" metalness={0} roughness={0.05} clearcoat={1} emissive="#ffdca0" emissiveIntensity={0.16 * lamps} />
			</mesh>
			{/* landing frame: two runners, four legs, cross tubes */}
			{[1, -1].map((s) => (
				<group key={s}>
					<Tube a={[-2.5, -2.05, s * 1.0]} b={[2.3, -2.05, s * 1.0]} r={0.085} color="#737f8a" />
					{[-1.7, 1.4].map((x) => (
						<Tube key={x} a={[x, -2.05, s * 1.0]} b={[x, -1.0, s * 0.95]} r={0.07} color="#737f8a" />
					))}
					{/* side pod with the vertical thruster in its mouth (ROI Figs. 181 and 233) */}
					<mesh position={[-0.35, 0.62, s * 1.32]} rotation={[0, s * 0.05, 0.06]} scale={[2.05, 0.6, 0.62]}>
						<sphereGeometry args={[1, 64, 40]} />
						<meshPhysicalMaterial color="#e6eaec" metalness={0} roughness={0.38} clearcoat={0.35} clearcoatRoughness={0.35} />
					</mesh>
					<mesh position={[0.3, 0.7, s * 1.86]} rotation={[0, s > 0 ? 0 : Math.PI, 0]} scale={[0.62, 0.22, 0.16]}>
						<sphereGeometry args={[1, 40, 24]} />
						<meshStandardMaterial color="#141a20" roughness={0.8} />
					</mesh>
					<Thruster at={[1.15, -0.95, s * 1.62]} />
					<Tube a={[1.15, -0.95, s * 1.05]} b={[1.15, -0.95, s * 1.4]} r={0.07} color="#2b343f" />
					{/* lamp housings */}
					<mesh position={[2.15, 0.95, s * 1.25]} rotation={[0, 0, Math.PI / 2]}>
						<cylinderGeometry args={[0.13, 0.1, 0.26, 24]} />
						<meshStandardMaterial color="#20262d" metalness={0.5} roughness={0.4} />
					</mesh>
					<mesh position={[2.29, 0.95, s * 1.25]} rotation={[0, Math.PI / 2, 0]}>
						<circleGeometry args={[0.11, 24]} />
						<meshBasicMaterial color={new THREE.Color('#ffe7c0').multiplyScalar(0.15 + 0.85 * lamps)} toneMapped={false} />
					</mesh>
				</group>
			))}
			{[-1.7, 1.4].map((x) => (
				<Tube key={x} a={[x, -2.05, -1.0]} b={[x, -2.05, 1.0]} r={0.06} color="#737f8a" />
			))}
		</group>
	);
};

/** A lamp beam in the water: bright at the lamp, gone before its far end (vertex alpha), so no hard edge shows. */
const Beam: React.FC<{at: Vec3; lamps: number}> = ({at, lamps}) => {
	const geo = useMemo(() => {
		const g = new THREE.CylinderGeometry(1.5, 0.1, 8, 48, 24, true);
		const pos = g.getAttribute('position');
		const col = new Float32Array(pos.count * 4);
		for (let i = 0; i < pos.count; i++) {
			const t = (pos.getY(i) + 4) / 8; // 0 at the lamp, 1 at the far end
			col[i * 4] = col[i * 4 + 1] = col[i * 4 + 2] = 1;
			col[i * 4 + 3] = Math.pow(1 - t, 2.2);
		}
		g.setAttribute('color', new THREE.BufferAttribute(col, 4));
		return g;
	}, []);
	return (
		<mesh geometry={geo} position={at} rotation={[0, 0, -Math.PI / 2 - 0.05]}>
			<meshBasicMaterial vertexColors color="#ffe7c0" transparent opacity={0.13 * lamps} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
		</mesh>
	);
};

/** Marine snow: a fixed cloud in a box that wraps as the submersible falls through it. */
const Snow: React.FC<{fall: number; deep: number}> = ({fall, deep}) => {
	const N = 2600;
	const sprite = useMemo(() => {
		const S = 32;
		const d = new Uint8Array(S * S * 4);
		for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
			const r = Math.hypot(x - 15.5, y - 15.5) / 15.5;
			const i = (y * S + x) * 4;
			d[i] = d[i + 1] = d[i + 2] = 255;
			d[i + 3] = Math.round(255 * Math.pow(Math.max(0, 1 - r), 1.6));
		}
		const t = new THREE.DataTexture(d, S, S);
		t.needsUpdate = true;
		return t;
	}, []);
	const geo = useMemo(() => {
		const H = 26;
		const p = new Float32Array(N * 3);
		for (let i = 0; i < N; i++) {
			p[i * 3] = (hash(i, 1) - 0.5) * 44;
			const y = hash(i, 2) * H + fall * (0.9 + 0.2 * hash(i, 5));
			p[i * 3 + 1] = (((y % H) + H) % H) - H / 2;
			p[i * 3 + 2] = (hash(i, 3) - 0.5) * 34 - 4;
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.BufferAttribute(p, 3));
		return g;
	}, [fall]);
	return (
		<points geometry={geo}>
			<pointsMaterial map={sprite} size={0.15} color="#b9d8d6" transparent opacity={0.4 + 0.3 * deep} depthWrite={false} sizeAttenuation />
		</points>
	);
};

export const FallingSub: React.FC<SubProps> = ({width, height, cam, fall, deep, lamps = 0, pitch = 0, yaw = 0, roll = 0, o = 1}) => {
	const d = smooth(deep);
	const mix = (a: string, b: string): string => `#${new THREE.Color(a).lerp(new THREE.Color(b), d).getHexString()}`;
	const rad = Math.PI / 180;
	return (
		<div style={{position: 'relative', width, height, background: `linear-gradient(180deg, ${mix('#2f7f86', '#0c1c22')} 0%, ${mix('#12464f', '#0a1319')} 48%, ${mix('#0a2229', '#0a0d12')} 100%)`}}>
			<ThreeCanvas width={width} height={height} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1}} style={{background: 'transparent'}}>
				<CameraRig cam={cam} />
				<fog attach="fog" args={[mix('#1a5a63', '#0a1319'), 14, 46]} />
				<StudioEnv intensity={0.34 - 0.2 * d} />
				<hemisphereLight args={[mix('#a9e2e0', '#5d8f97'), '#071015', 1.5 - 0.95 * d]} />
				{/* daylight straight down, dying with depth; a cold edge from behind keeps the shape readable in the dark */}
				<directionalLight position={[2, 14, 4]} intensity={2.6 * (1 - d) + 0.35} color="#d6f3ef" />
				<directionalLight position={[-6, 5, -10]} intensity={1.7} color="#6fc3c4" />
				<directionalLight position={[8, 1, 9]} intensity={0.35 + 0.25 * d} color="#cfe5e6" />
								{o > 0.01 ? (
					<group rotation={[roll * rad, yaw * rad, pitch * rad]} scale={o < 1 ? 0.92 + 0.08 * o : 1}>
						<Titan lamps={lamps} />
						{/* lamp beams in the water */}
						{lamps > 0.01
							? [1, -1].map((s) => <Beam key={s} at={[6.3, 0.75, s * 1.25]} lamps={lamps} />)
							: null}
					</group>
				) : null}
				<Snow fall={fall} deep={d} />
			</ThreeCanvas>
			<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 48%, rgba(6,9,13,0.6) 100%)'}} />
		</div>
	);
};
