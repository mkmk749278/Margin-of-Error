import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

// Shared by this film's two 3D builds (the falling submersible, the mail rack). Every value is a pure function of props.
export type Vec3 = [number, number, number];
export type Cam = {pos: Vec3; look: Vec3; fov: number};

export const clamp01 = (t: number): number => Math.min(1, Math.max(0, t));
export const smooth = (t: number): number => {
	const x = clamp01(t);
	return x * x * (3 - 2 * x);
};
/** Fixed hash: no Math.random (PLAYBOOK §10). */
export const hash = (x: number, y = 0): number => {
	const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
	return s - Math.floor(s);
};

/** One camera move: every part of `a` blended to `b`. */
export const mixCam = (a: Cam, b: Cam, t: number): Cam => ({
	pos: a.pos.map((v, i) => v + (b.pos[i] - v) * t) as Vec3,
	look: a.look.map((v, i) => v + (b.look[i] - v) * t) as Vec3,
	fov: a.fov + (b.fov - a.fov) * t,
});

/** Screen position of a world point, so 2D labels ride on the 3D picture. */
export const project = (cam: Cam, p: Vec3, w = 1920, h = 1080): [number, number] => {
	const c = new THREE.PerspectiveCamera(cam.fov, w / h, 0.1, 400);
	c.position.set(...cam.pos);
	c.lookAt(...cam.look);
	c.updateMatrixWorld();
	c.updateProjectionMatrix();
	const v = new THREE.Vector3(...p).project(c);
	return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h];
};

export const CameraRig: React.FC<{cam: Cam}> = ({cam}) => {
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

export const StudioEnv: React.FC<{intensity: number}> = ({intensity}) => {
	const gl = useThree((s) => s.gl);
	const scene = useThree((s) => s.scene);
	const env = useMemo(() => {
		const pmrem = new THREE.PMREMGenerator(gl);
		const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
		pmrem.dispose();
		return tex;
	}, [gl]);
	useLayoutEffect(() => {
		scene.environment = env;
		scene.environmentIntensity = intensity;
	}, [scene, env, intensity]);
	return null;
};
