import * as THREE from 'three';
import { clamp01 } from '../timeline.js';

const COLOR_METAL = 0xd9e2ec;
const COLOR_CYAN = 0x56dfff;
const COLOR_WARM = 0xff8a45;

const INTRO_CHAPTER_END = 0.15;
const FIN_COUNT = 14;
const FIN_RADIUS = 1.56;
const RING_RADIUS = 1.04;
const RING_TUBE = 0.028;
const ROOT_SCALE = 0.92;
const RING_SPIN_BASE = 0;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createFinGeometry() {
  const depth = 0.1;
  const shape = new THREE.Shape();
  shape.moveTo(-0.3, -0.86);
  shape.lineTo(0.02, -1.12);
  shape.lineTo(0.36, -0.98);
  shape.lineTo(0.24, 0.72);
  shape.lineTo(0.04, 1.06);
  shape.lineTo(-0.26, 0.92);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    curveSegments: 1,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function introLocalFromState(state) {
  if (!state) return 0;
  if (state.chapter && state.chapter.id === 'intro' && Number.isFinite(state.local)) {
    return clamp01(state.local);
  }
  const progress = Number.isFinite(state.progress) ? state.progress : 0;
  return clamp01(progress / INTRO_CHAPTER_END);
}

/**
 * Build the procedural intro scene: interlocking metallic fins around a hollow ring,
 * with sparse cyan and warm light accents. Fully deterministic (no random or clock access).
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createIntroScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'IntroScene';

  const finsRoot = new THREE.Group();
  finsRoot.name = 'IntroFins';
  group.add(finsRoot);

  const lightsHolder = new THREE.Group();
  lightsHolder.name = 'IntroAccents';
  group.add(lightsHolder);

  const geometries = [];
  const materials = [];
  let disposed = false;

  const metal = new THREE.MeshStandardMaterial({
    color: COLOR_METAL,
    metalness: 0.95,
    roughness: 0.22,
    envMapIntensity: 1.2,
  });
  materials.push(metal);

  const finGeometry = createFinGeometry();
  geometries.push(finGeometry);

  const rand = mulberry32(4242);

  for (let i = 0; i < FIN_COUNT; i += 1) {
    const angle = (i / FIN_COUNT) * Math.PI * 2;
    const side = i % 2 === 0 ? 1 : -1;

    const pivot = new THREE.Group();
    pivot.rotation.y = angle;
    pivot.name = `FinPivot${i}`;

    const fin = new THREE.Mesh(finGeometry, metal);
    fin.name = `Fin${i}`;
    fin.position.set(
      FIN_RADIUS + (rand() - 0.5) * 0.08,
      side * 0.1 + (rand() - 0.5) * 0.07,
      0,
    );
    fin.rotation.set(
      (rand() - 0.5) * 0.1,
      -side * 0.22 + (rand() - 0.5) * 0.06,
      side * (0.16 + rand() * 0.05),
    );
    fin.scale.y = 0.94 + rand() * 0.14;

    pivot.add(fin);
    finsRoot.add(pivot);
  }

  const ringGeometry = new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 20, 128);
  geometries.push(ringGeometry);

  const ring = new THREE.Mesh(ringGeometry, metal);
  ring.name = 'IntroInnerRing';
  ring.rotation.x = Math.PI / 2;
  finsRoot.add(ring);

  const cyanAccent = new THREE.PointLight(COLOR_CYAN, 3.5, 5.5, 2);
  cyanAccent.name = 'IntroCyanAccent';
  cyanAccent.position.set(1.5, 0.7, 1.15);
  lightsHolder.add(cyanAccent);

  const warmAccent = new THREE.PointLight(COLOR_WARM, 2.4, 5, 2);
  warmAccent.name = 'IntroWarmAccent';
  warmAccent.position.set(-1.5, -0.55, -1.05);
  lightsHolder.add(warmAccent);

  let local = 0;
  const motionScale = reducedMotion ? 0.45 : 1;

  const update = ({ state, time = 0, delta = 0 } = {}) => {
    if (disposed) return;

    const t = Number.isFinite(time) ? time : 0;
    const dt = Number.isFinite(delta) && delta > 0 ? Math.min(delta, 0.1) : 0;
    const targetLocal = introLocalFromState(state);

    if (dt > 0) {
      const ease = 1 - Math.exp(-dt * 3.2);
      local += (targetLocal - local) * ease;
    } else {
      local = targetLocal;
    }

    const l = local * local * (3 - 2 * local);
    const breathe = Math.sin(t * 0.62);

    group.rotation.y = t * 0.12 * motionScale - l * 0.5;
    group.rotation.x = Math.sin(t * 0.37) * 0.04 * motionScale + l * 0.05;
    group.rotation.z = Math.sin(t * 0.29) * 0.025 * motionScale;
    group.scale.setScalar(ROOT_SCALE * (1 - 0.06 * l));
    group.position.y = breathe * 0.03 * motionScale - l * 0.14;

    ring.rotation.z = RING_SPIN_BASE + t * 0.12 * motionScale;
    lightsHolder.rotation.y = -t * 0.26 * motionScale;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    geometries.length = 0;
    materials.length = 0;

    group.clear();
  };

  update({ state: null, time: 0, delta: 0 });

  return { group, update, dispose };
}
