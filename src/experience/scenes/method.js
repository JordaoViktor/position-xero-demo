import * as THREE from 'three';
import { clamp01 } from '../timeline.js';

const COLOR_METAL = 0xd9e2ec;
const COLOR_TUBE = 0x2b3c50;
const COLOR_CYAN = 0x56dfff;
const COLOR_LIGHT = 0xf5f7fa;

const METHOD_CHAPTER_START = 0.58;
const METHOD_CHAPTER_END = 0.73;

const NODE_COUNT = 4;
const TUBE_SEGMENTS = 64;
const TUBE_RADIUS = 0.02;
const TUBE_RADIAL_SEGMENTS = 8;

const NODE_RADIUS = 0.16;
const CORE_RADIUS = 0.085;
const HALO_RADIUS = 0.3;
const HALO_TUBE = 0.012;
const HALO_OPACITY = 0.5;
const HALO_OPACITY_IDLE = 0.3;
const HALO_OPACITY_ACTIVE = 0.95;
const NODE_SCALE_ACTIVE = 1.35;
const HANDOFF_START = 0.7;

const ROTATION_RANGE = 0.15;
const FLOAT_AMPLITUDE = 0.05;
const FLOAT_SPEED = 0.75;

const CURVE_POINTS = [
  [-2.3, 0.3, 0],
  [-0.8, 0.8, 0.2],
  [0.7, -0.2, 0.1],
  [2.2, 0.5, 0],
];

function smoothstep(value) {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
}

function methodLocalFromState(state) {
  if (!state) return 0;
  if (state.chapter && state.chapter.id === 'method' && Number.isFinite(state.local)) {
    return clamp01(state.local);
  }
  const progress = Number.isFinite(state.progress) ? state.progress : 0;
  const span = METHOD_CHAPTER_END - METHOD_CHAPTER_START;
  return clamp01((progress - METHOD_CHAPTER_START) / span);
}

/**
 * Build the procedural "Method" scene: four illuminated nodes strung along an
 * authored curve and connected by a thin tube, with a deterministic highlight that
 * advances through the nodes as the chapter local progress moves from 0 to 1.
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createMethodScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'MethodScene';

  const geometries = [];
  const materials = [];
  const nodes = [];
  let disposed = false;

  const curve = new THREE.CatmullRomCurve3(
    CURVE_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    'catmullrom',
    0.5,
  );

  const tubeGeometry = new THREE.TubeGeometry(
    curve,
    TUBE_SEGMENTS,
    TUBE_RADIUS,
    TUBE_RADIAL_SEGMENTS,
    false,
  );
  geometries.push(tubeGeometry);

  const tubeMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_TUBE,
    metalness: 0.6,
    roughness: 0.4,
  });
  materials.push(tubeMaterial);

  const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
  tube.name = 'MethodPath';
  group.add(tube);

  const nodeGeometry = new THREE.IcosahedronGeometry(NODE_RADIUS, 1);
  geometries.push(nodeGeometry);

  const coreGeometry = new THREE.SphereGeometry(CORE_RADIUS, 16, 12);
  geometries.push(coreGeometry);

  const haloGeometry = new THREE.TorusGeometry(HALO_RADIUS, HALO_TUBE, 10, 48);
  geometries.push(haloGeometry);

  const nodeMetal = new THREE.MeshStandardMaterial({
    color: COLOR_METAL,
    metalness: 0.9,
    roughness: 0.22,
    wireframe: true,
  });
  materials.push(nodeMetal);

  const coreCyan = new THREE.MeshBasicMaterial({ color: COLOR_CYAN });
  materials.push(coreCyan);

  const coreLight = new THREE.MeshBasicMaterial({ color: COLOR_LIGHT });
  materials.push(coreLight);

  const point = new THREE.Vector3();

  for (let i = 0; i < NODE_COUNT; i += 1) {
    curve.getPoint(i / (NODE_COUNT - 1), point);

    const root = new THREE.Group();
    root.name = `MethodNode${i}`;
    root.position.copy(point);

    const shell = new THREE.Mesh(nodeGeometry, nodeMetal);
    shell.name = `MethodNodeShell${i}`;
    shell.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    root.add(shell);

    const core = new THREE.Mesh(coreGeometry, i % 2 === 0 ? coreCyan : coreLight);
    core.name = `MethodNodeCore${i}`;
    root.add(core);

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: COLOR_CYAN,
      transparent: true,
      opacity: HALO_OPACITY,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    materials.push(haloMaterial);

    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    halo.name = `MethodNodeHalo${i}`;
    root.add(halo);

    group.add(root);
    nodes.push({ root, haloMaterial });
  }

  const update = ({ state, time = 0 } = {}) => {
    if (disposed) return;

    const t = reducedMotion ? 0 : (Number.isFinite(time) ? time : 0);
    const local = methodLocalFromState(state);
    const scaled = local * NODE_COUNT;
    const activeNode = Math.min(NODE_COUNT - 1, Math.max(0, Math.floor(scaled)));
    const fraction = clamp01(scaled - activeNode);
    const handoff = activeNode < NODE_COUNT - 1
      ? smoothstep((fraction - HANDOFF_START) / (1 - HANDOFF_START))
      : 0;

    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      let highlight = 0;
      if (i === activeNode) highlight = 1 - handoff;
      else if (i === activeNode + 1) highlight = handoff;

      node.root.scale.setScalar(1 + (NODE_SCALE_ACTIVE - 1) * highlight);
      node.haloMaterial.opacity = HALO_OPACITY_IDLE + (HALO_OPACITY_ACTIVE - HALO_OPACITY_IDLE) * highlight;
    }

    group.rotation.y = -ROTATION_RANGE + ROTATION_RANGE * 2 * local;
    group.position.y = t > 0 ? Math.sin(t * FLOAT_SPEED) * FLOAT_AMPLITUDE : 0;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    geometries.length = 0;
    materials.length = 0;
    nodes.length = 0;

    group.clear();
  };

  update({ state: null, time: 0, delta: 0 });

  return { group, update, dispose };
}
