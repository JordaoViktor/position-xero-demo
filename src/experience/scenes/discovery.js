import * as THREE from 'three';
import { clamp01 } from '../timeline.js';

const COLOR_GLASS = 0x0e1620;
const COLOR_CYAN = 0x56dfff;
const COLOR_WARM = 0xff8a45;
const COLOR_WIRE = 0x2a3d52;
const COLOR_WHITE = 0xffffff;

const DISCOVERY_CHAPTER_START = 0.34;
const DISCOVERY_CHAPTER_END = 0.44;

const PLANE_WIDTH = 2.4;
const PLANE_HEIGHT = 1.5;
const PLANE_OPACITY = 0.82;
const PLANE_COUNT = 5;
const ROWS_PER_PLANE = [5, 6, 4, 5, 4];

const BAR_LENGTH = 0.9;
const BAR_HEIGHT = 0.035;
const BAR_DEPTH = 0.01;
const BAR_FRONT_Z = 0.022;
const REVEAL_MIN = 0.1;
const REVEAL_WINDOW = 0.2;
const REVEAL_START = 0.05;
const REVEAL_SPAN = 0.62;

const STRIP_SIZE = 0.024;
const STRIP_INSET = 0.014;

const SPACING_MIN = 0.34;
const SPACING_MAX = 1.08;
const STACK_SCALE = 0.72;

const WIRE_RADIUS = 1.1;
const FLOAT_AMPLITUDE = 0.045;
const FLOAT_SPEED = 0.55;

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

function smoothstep(value) {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
}

function discoveryLocalFromState(state) {
  if (!state) return 0;
  if (state.chapter && state.chapter.id === 'discovery' && Number.isFinite(state.local)) {
    return clamp01(state.local);
  }
  const progress = Number.isFinite(state.progress) ? state.progress : 0;
  const span = DISCOVERY_CHAPTER_END - DISCOVERY_CHAPTER_START;
  return clamp01((progress - DISCOVERY_CHAPTER_START) / span);
}

/**
 * Build the procedural "Position Zero" discovery scene: a stack of tilted dark glass
 * planes that spread apart and reveal glowing answer-line rows, thin emissive edge
 * strips, and a slowly rotating wireframe icosahedron behind the sculpture.
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createDiscoveryScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'DiscoveryScene';

  const stackRoot = new THREE.Group();
  stackRoot.name = 'DiscoveryStack';
  stackRoot.scale.setScalar(STACK_SCALE);
  group.add(stackRoot);

  const geometries = [];
  const materials = [];
  const planes = [];
  const bars = [];
  let disposed = false;

  const planeGeometry = new THREE.PlaneGeometry(PLANE_WIDTH, PLANE_HEIGHT);
  geometries.push(planeGeometry);

  const stripGeometry = new THREE.BoxGeometry(PLANE_WIDTH, STRIP_SIZE, STRIP_SIZE);
  geometries.push(stripGeometry);

  const barGeometry = new THREE.BoxGeometry(BAR_LENGTH, BAR_HEIGHT, BAR_DEPTH);
  barGeometry.translate(BAR_LENGTH / 2, 0, 0);
  geometries.push(barGeometry);

  const wireGeometry = new THREE.IcosahedronGeometry(WIRE_RADIUS, 1);
  geometries.push(wireGeometry);

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_GLASS,
    metalness: 0.35,
    roughness: 0.32,
    transparent: true,
    opacity: PLANE_OPACITY,
    side: THREE.DoubleSide,
  });
  materials.push(glassMaterial);

  const cyanStripMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_GLASS,
    emissive: COLOR_CYAN,
    emissiveIntensity: 1.8,
    metalness: 0.3,
    roughness: 0.35,
  });
  materials.push(cyanStripMaterial);

  const warmStripMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_GLASS,
    emissive: COLOR_WARM,
    emissiveIntensity: 1.5,
    metalness: 0.3,
    roughness: 0.35,
  });
  materials.push(warmStripMaterial);

  const cyanBarMaterial = new THREE.MeshBasicMaterial({ color: COLOR_CYAN });
  materials.push(cyanBarMaterial);

  const whiteBarMaterial = new THREE.MeshBasicMaterial({ color: COLOR_WHITE });
  materials.push(whiteBarMaterial);

  const wireMaterial = new THREE.MeshBasicMaterial({ color: COLOR_WIRE, wireframe: true });
  materials.push(wireMaterial);

  const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
  wireframe.name = 'DiscoveryWireframe';
  wireframe.position.set(0, -0.05, -1.35);
  group.add(wireframe);

  const rand = mulberry32(2718);
  const totalRows = ROWS_PER_PLANE.reduce((sum, count) => sum + count, 0);
  const centerIndex = (PLANE_COUNT - 1) / 2;
  let rowOrder = 0;

  for (let i = 0; i < PLANE_COUNT; i += 1) {
    const planeRoot = new THREE.Group();
    planeRoot.name = `DiscoveryPlane${i}`;

    const surface = new THREE.Mesh(planeGeometry, glassMaterial);
    surface.name = `DiscoveryPlaneSurface${i}`;
    planeRoot.add(surface);

    const topStrip = new THREE.Mesh(stripGeometry, cyanStripMaterial);
    topStrip.name = `DiscoveryEdgeStrip${i}`;
    topStrip.position.set(0, PLANE_HEIGHT / 2, STRIP_INSET);
    planeRoot.add(topStrip);

    if (i === 2) {
      const warmLength = 0.42;
      const warmStrip = new THREE.Mesh(stripGeometry, warmStripMaterial);
      warmStrip.name = 'DiscoveryWarmStrip';
      warmStrip.scale.x = warmLength;
      warmStrip.position.set(
        -PLANE_WIDTH / 2 + (PLANE_WIDTH * warmLength) / 2,
        -PLANE_HEIGHT / 2,
        STRIP_INSET,
      );
      planeRoot.add(warmStrip);
    }

    const rowCount = ROWS_PER_PLANE[i];
    const rowStep = 0.9 / (rowCount - 1);

    for (let j = 0; j < rowCount; j += 1) {
      const rowY = 0.45 - j * rowStep;
      const baseIndent = j === 0 ? 0.26 : (j % 3 === 2 ? 0.16 : 0);
      const startX = -0.78 + baseIndent + (rand() - 0.5) * 0.06;
      const rowStart = REVEAL_START + (rowOrder / Math.max(1, totalRows - 1)) * REVEAL_SPAN;
      rowOrder += 1;

      const barMaterial = (i + j) % 3 === 1 ? whiteBarMaterial : cyanBarMaterial;

      const bar = new THREE.Mesh(barGeometry, barMaterial);
      bar.position.set(startX, rowY, BAR_FRONT_Z);
      planeRoot.add(bar);
      bars.push({ mesh: bar, rowStart, baseScale: 1 });

      if ((i + j) % 2 === 0) {
        const tailLength = 0.2 + rand() * 0.24;
        const tail = new THREE.Mesh(barGeometry, barMaterial);
        tail.position.set(startX + BAR_LENGTH + 0.08, rowY, BAR_FRONT_Z);
        planeRoot.add(tail);
        bars.push({ mesh: tail, rowStart, baseScale: tailLength / BAR_LENGTH });
      }
    }

    stackRoot.add(planeRoot);

    planes.push({
      root: planeRoot,
      baseX: (rand() - 0.5) * 0.24,
      baseZ: (i - centerIndex) * 0.08,
      baseTiltX: -0.95 + (rand() - 0.5) * 0.06,
      baseYaw: (rand() - 0.5) * 0.1,
      baseRoll: (i - centerIndex) * 0.028 + (rand() - 0.5) * 0.03,
      tiltDelta: (i % 2 === 0 ? 1 : -1) * 0.08,
      yawDelta: (i % 2 === 0 ? -1 : 1) * 0.16,
      rollDelta: (i - centerIndex) * 0.012,
    });
  }

  const update = ({ state, time = 0 } = {}) => {
    if (disposed) return;

    const t = reducedMotion ? 0 : (Number.isFinite(time) ? time : 0);
    const local = discoveryLocalFromState(state);
    const l = smoothstep(local);
    const spacing = SPACING_MIN + (SPACING_MAX - SPACING_MIN) * l;

    for (let i = 0; i < planes.length; i += 1) {
      const plane = planes[i];
      const root = plane.root;
      root.position.set(plane.baseX, (i - centerIndex) * spacing, plane.baseZ);
      root.rotation.set(
        plane.baseTiltX + l * plane.tiltDelta,
        plane.baseYaw + l * plane.yawDelta,
        plane.baseRoll + l * plane.rollDelta,
      );
    }

    for (let b = 0; b < bars.length; b += 1) {
      const entry = bars[b];
      const reveal = smoothstep((local - entry.rowStart) / REVEAL_WINDOW);
      entry.mesh.scale.x = (REVEAL_MIN + (1 - REVEAL_MIN) * reveal) * entry.baseScale;
    }

    stackRoot.rotation.y = -0.3 + l * 0.6;

    wireframe.rotation.set(0.35 + l * 0.25, -0.5 + l * 1.15, l * 0.2);
    wireframe.position.y = -0.05 + l * 0.16;

    group.position.y = t > 0 ? Math.sin(t * FLOAT_SPEED) * FLOAT_AMPLITUDE : 0;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    geometries.length = 0;
    materials.length = 0;
    planes.length = 0;
    bars.length = 0;

    group.clear();
  };

  update({ state: null, time: 0, delta: 0 });

  return { group, update, dispose };
}
