import * as THREE from 'three';
import { clamp01 } from '../timeline.js';

const COLOR_METAL = 0xd9e2ec;
const COLOR_DARK = 0x0e1620;
const COLOR_CYAN = 0x56dfff;

const CALCULATOR_CHAPTER_ID = 'calculator';
const CALCULATOR_CHAPTER_END = 0.58;

const COLUMN_COUNT = 8;
const COLUMN_SPACING = 0.56;
const ROW_Z = [-0.45, 0.28];
const BAR_MIN_HEIGHT = 0.35;
const BAR_HEIGHT_RANGE = 1.85;
const CAP_HEIGHT = 0.06;
const SHIMMER_AMPLITUDE = 0.02;
const HEIGHT_SEED = 97;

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

function smoothstep(edge0, edge1, value) {
  const span = edge1 - edge0;
  const t = span > 0 ? clamp01((value - edge0) / span) : value >= edge1 ? 1 : 0;
  return t * t * (3 - 2 * t);
}

function calculatorLocalFromState(state) {
  if (!state) return 0;
  const rawChapter = state.chapter;
  const id = rawChapter && typeof rawChapter === 'object' ? rawChapter.id : rawChapter;
  if (Number.isFinite(state.local) && (id === CALCULATOR_CHAPTER_ID || id === undefined || id === null)) {
    return clamp01(state.local);
  }
  const progress = Number.isFinite(state.progress) ? state.progress : 0;
  return clamp01(progress / CALCULATOR_CHAPTER_END);
}

/**
 * Build the ambient bar-chart sculpture: metallic columns on a dark angled base that grow
 * with chapter progress, each topped with a cyan cap. Deterministic for a given state;
 * shimmer and growth easing only advance when time > 0.
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createCalculatorScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'CalculatorScene';
  group.position.set(0.25, -1.04, -0.15);

  const tilt = new THREE.Group();
  tilt.name = 'CalculatorTilt';
  tilt.rotation.x = 0.1;
  group.add(tilt);

  const geometries = [];
  const materials = [];
  let disposed = false;

  const metal = new THREE.MeshStandardMaterial({
    color: COLOR_METAL,
    metalness: 0.9,
    roughness: 0.25,
    envMapIntensity: 1.2,
  });
  const dark = new THREE.MeshStandardMaterial({
    color: COLOR_DARK,
    metalness: 0.7,
    roughness: 0.38,
  });
  const capMaterial = new THREE.MeshBasicMaterial({
    color: COLOR_CYAN,
    transparent: true,
    opacity: 0.88,
    toneMapped: false,
  });
  materials.push(metal, dark, capMaterial);

  const baseGeometry = new THREE.BoxGeometry(4.62, 0.12, 1.5);
  const barGeometry = new THREE.BoxGeometry(0.32, 1, 0.32);
  barGeometry.translate(0, 0.5, 0);
  const capGeometry = new THREE.BoxGeometry(0.36, CAP_HEIGHT, 0.36);
  geometries.push(baseGeometry, barGeometry, capGeometry);

  const base = new THREE.Mesh(baseGeometry, dark);
  base.name = 'CalculatorBase';
  base.position.set(0, -0.06, -0.085);
  tilt.add(base);

  const rand = mulberry32(HEIGHT_SEED);
  const bars = [];

  for (let row = 0; row < ROW_Z.length; row += 1) {
    for (let col = 0; col < COLUMN_COUNT; col += 1) {
      const height = BAR_MIN_HEIGHT + rand() * BAR_HEIGHT_RANGE;
      const x = (col - (COLUMN_COUNT - 1) / 2) * COLUMN_SPACING;
      const z = ROW_Z[row];

      const mesh = new THREE.Mesh(barGeometry, metal);
      mesh.name = `CalculatorBar${row}-${col}`;
      mesh.position.set(x, 0, z);
      mesh.scale.y = 0.001;

      const cap = new THREE.Mesh(capGeometry, capMaterial);
      cap.name = `CalculatorCap${row}-${col}`;
      cap.position.set(x, CAP_HEIGHT / 2, z);

      tilt.add(mesh);
      tilt.add(cap);

      bars.push({
        mesh,
        cap,
        baseHeight: height,
        col,
        speed: 1.45 + (col % 5) * 0.17 + row * 0.11,
        phase: row * 1.7 + col * 0.55,
      });
    }
  }

  let local = 0;
  const motionScale = reducedMotion ? 0.4 : 1;

  const update = ({ state, time = 0, delta = 0 } = {}) => {
    if (disposed) return;

    const t = Number.isFinite(time) && time > 0 ? time : 0;
    const dt = Number.isFinite(delta) && delta > 0 ? Math.min(delta, 0.1) : 0;
    const targetLocal = calculatorLocalFromState(state);

    if (t > 0 && dt > 0) {
      local += (targetLocal - local) * (1 - Math.exp(-dt * 3.4));
    } else {
      local = targetLocal;
    }

    const l = local;
    group.rotation.y = -0.24 + l * 0.44;
    group.rotation.x = 0.03 + l * 0.02;

    const active = t > 0 ? motionScale : 0;
    capMaterial.opacity = 0.88 + Math.sin(t * 2.2) * 0.1 * active;

    for (let i = 0; i < bars.length; i += 1) {
      const bar = bars[i];
      const startCol = bar.col * 0.06;
      const grow = smoothstep(startCol, startCol + 0.5, l + bar.col * 0.04);
      const height = Math.max(0.001, bar.baseHeight * grow);
      const shimmer = Math.sin(t * bar.speed + bar.phase) * SHIMMER_AMPLITUDE * active;

      bar.mesh.scale.y = height;
      bar.mesh.position.y = shimmer;
      bar.cap.position.y = height + CAP_HEIGHT / 2 + shimmer;
    }
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    geometries.length = 0;
    materials.length = 0;
    bars.length = 0;

    tilt.clear();
    group.clear();
  };

  update({ state: null, time: 0, delta: 0 });

  return { group, update, dispose };
}
