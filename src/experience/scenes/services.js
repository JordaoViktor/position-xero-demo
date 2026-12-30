import * as THREE from 'three';
import { clamp01 } from '../timeline.js';

const COLOR_METAL = 0xd9e2ec;
const COLOR_DARK = 0x0e1620;
const COLOR_CYAN = 0x56dfff;
const COLOR_WARM = 0xff8a45;

const SERVICES_CHAPTER_ID = 'services';
const SERVICES_CHAPTER_END = 0.91;

const MODULE_X = [-2.2, 0, 2.2];
const MODULE_Y = [0.02, 0.16, -0.04];
const MODULE_Z = [-0.32, 0.26, -0.32];
const MODULE_YAW = [0.26, 0, -0.26];

const SLAB_LAYERS = [
  { x: -0.05, y: -0.04, z: -0.17, scale: 1 },
  { x: 0.02, y: 0.02, z: -0.02, scale: 0.94 },
  { x: -0.01, y: 0.05, z: 0.13, scale: 0.88 },
];

const DIAL_DEFS = [
  { radius: 0.5, tube: 0.055, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, speed: 0.32 },
  { radius: 0.38, tube: 0.05, x: 0.2, y: 0.14, z: 0.05, rx: 0.62, ry: 0.35, rz: 0, speed: -0.46 },
  { radius: 0.3, tube: 0.045, x: -0.2, y: -0.16, z: -0.04, rx: -0.5, ry: 0.9, rz: 0.4, speed: 0.58 },
];

function servicesLocalFromState(state) {
  if (!state) return 0;
  const rawChapter = state.chapter;
  const id = rawChapter && typeof rawChapter === 'object' ? rawChapter.id : rawChapter;
  if (Number.isFinite(state.local) && (id === SERVICES_CHAPTER_ID || id === undefined || id === null)) {
    return clamp01(state.local);
  }
  const progress = Number.isFinite(state.progress) ? state.progress : 0;
  return clamp01(progress / SERVICES_CHAPTER_END);
}

function createRoundedRectShape(width, height, radius) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w, h);
  const shape = new THREE.Shape();

  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  return shape;
}

/**
 * Build the three-module metallic cluster (layered website slab, search lens with warm handle,
 * interlocking automation dials). Cluster yaw follows chapter progress; module float and dial
 * spin only advance when time > 0 so the pose at time = 0 is a pure function of local progress.
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createServicesScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'ServicesScene';

  const geometries = [];
  const materials = [];
  let disposed = false;

  const metal = new THREE.MeshStandardMaterial({
    color: COLOR_METAL,
    metalness: 0.92,
    roughness: 0.22,
    envMapIntensity: 1.25,
  });
  const darkGlass = new THREE.MeshStandardMaterial({
    color: COLOR_DARK,
    metalness: 0.9,
    roughness: 0.25,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const cyan = new THREE.MeshBasicMaterial({
    color: COLOR_CYAN,
    toneMapped: false,
  });
  const warm = new THREE.MeshStandardMaterial({
    color: COLOR_WARM,
    metalness: 0.92,
    roughness: 0.22,
    emissive: COLOR_WARM,
    emissiveIntensity: 0.4,
  });
  materials.push(metal, darkGlass, cyan, warm);

  const website = new THREE.Group();
  website.name = 'ServicesWebsite';
  website.position.set(MODULE_X[0], MODULE_Y[0], MODULE_Z[0]);
  group.add(website);

  const slabGeometry = new THREE.ExtrudeGeometry(createRoundedRectShape(1.3, 0.95, 0.12), {
    depth: 0.14,
    steps: 1,
    curveSegments: 8,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  slabGeometry.translate(0, 0, -0.07);
  geometries.push(slabGeometry);

  for (let i = 0; i < SLAB_LAYERS.length; i += 1) {
    const def = SLAB_LAYERS[i];
    const layer = new THREE.Mesh(slabGeometry, metal);
    layer.name = `ServicesWebsiteLayer${i}`;
    layer.position.set(def.x, def.y, def.z);
    layer.scale.setScalar(def.scale);
    website.add(layer);
  }

  const tileGeometry = new THREE.BoxGeometry(0.26, 0.21, 0.06);
  geometries.push(tileGeometry);

  const frontLayer = SLAB_LAYERS[SLAB_LAYERS.length - 1];
  const tileZ = frontLayer.z + 0.09 + 0.02;

  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const isAccent = (row === 0 && col === 1) || (row === 1 && col === 2);
      const tile = new THREE.Mesh(tileGeometry, isAccent ? cyan : metal);
      tile.name = `ServicesWebsiteTile${row}-${col}`;
      tile.position.set(
        frontLayer.x + (col - 1) * 0.32,
        frontLayer.y + (row === 0 ? 0.155 : -0.155),
        tileZ,
      );
      website.add(tile);
    }
  }

  const search = new THREE.Group();
  search.name = 'ServicesSearch';
  search.position.set(MODULE_X[1], MODULE_Y[1], MODULE_Z[1]);
  group.add(search);

  const searchRingGeometry = new THREE.TorusGeometry(0.55, 0.07, 16, 48);
  geometries.push(searchRingGeometry);
  const searchRing = new THREE.Mesh(searchRingGeometry, metal);
  searchRing.name = 'ServicesSearchRing';
  search.add(searchRing);

  const lensGeometry = new THREE.CircleGeometry(0.42, 48);
  geometries.push(lensGeometry);
  const lens = new THREE.Mesh(lensGeometry, darkGlass);
  lens.name = 'ServicesSearchLens';
  lens.position.z = 0.005;
  search.add(lens);

  const lensRimGeometry = new THREE.TorusGeometry(0.42, 0.012, 8, 48);
  geometries.push(lensRimGeometry);
  const lensRim = new THREE.Mesh(lensRimGeometry, cyan);
  lensRim.name = 'ServicesSearchRim';
  lensRim.position.z = 0.02;
  search.add(lensRim);

  const handleGeometry = new THREE.CylinderGeometry(0.045, 0.07, 0.44, 16);
  geometries.push(handleGeometry);
  const handle = new THREE.Mesh(handleGeometry, warm);
  handle.name = 'ServicesSearchHandle';
  handle.position.set(0.6, -0.6, 0);
  handle.rotation.z = -Math.PI * 0.75;
  search.add(handle);

  const automation = new THREE.Group();
  automation.name = 'ServicesAutomation';
  automation.position.set(MODULE_X[2], MODULE_Y[2], MODULE_Z[2]);
  group.add(automation);

  const dials = [];

  for (let i = 0; i < DIAL_DEFS.length; i += 1) {
    const def = DIAL_DEFS[i];
    const geometry = new THREE.TorusGeometry(def.radius, def.tube, 12, 48);
    geometries.push(geometry);

    const dial = new THREE.Mesh(geometry, metal);
    dial.name = `ServicesAutomationDial${i}`;
    dial.position.set(def.x, def.y, def.z);
    dial.rotation.set(def.rx, def.ry, def.rz);
    automation.add(dial);

    dials.push({ mesh: dial, rz: def.rz, speed: def.speed });
  }

  const coreGeometry = new THREE.SphereGeometry(0.11, 24, 16);
  geometries.push(coreGeometry);
  const core = new THREE.Mesh(coreGeometry, warm);
  core.name = 'ServicesAutomationCore';
  core.position.set(0.02, 0.02, 0.02);
  automation.add(core);

  const dotGeometry = new THREE.SphereGeometry(0.045, 16, 12);
  geometries.push(dotGeometry);
  const dot = new THREE.Mesh(dotGeometry, cyan);
  dot.name = 'ServicesAutomationAccent';
  dot.position.set(0.35, -0.35, 0.05);
  automation.add(dot);

  let local = 0;
  const motionScale = reducedMotion ? 0.45 : 1;

  const update = ({ state, time = 0, delta = 0 } = {}) => {
    if (disposed) return;

    const t = Number.isFinite(time) && time > 0 ? time : 0;
    const dt = Number.isFinite(delta) && delta > 0 ? Math.min(delta, 0.1) : 0;
    const targetLocal = servicesLocalFromState(state);

    if (t > 0 && dt > 0) {
      local += (targetLocal - local) * (1 - Math.exp(-dt * 3.2));
    } else {
      local = targetLocal;
    }

    const l = local;
    const active = t > 0 ? motionScale : 0;
    const zPush = l * 0.14;

    group.rotation.y = -0.25 + l * 0.5;
    group.rotation.x = 0.02 + l * 0.015;

    website.position.set(
      MODULE_X[0],
      MODULE_Y[0] + Math.sin(t * 0.9) * 0.06 * active,
      MODULE_Z[0] + zPush,
    );
    search.position.set(
      MODULE_X[1],
      MODULE_Y[1] + Math.sin(t * 1.15) * 0.05 * active,
      MODULE_Z[1] + zPush,
    );
    automation.position.set(
      MODULE_X[2],
      MODULE_Y[2] + Math.sin(t * 0.78) * 0.065 * active,
      MODULE_Z[2] + zPush,
    );

    website.rotation.y = MODULE_YAW[0] + Math.sin(t * 0.72) * 0.16 * active;
    website.rotation.z = Math.sin(t * 0.54) * 0.04 * active;
    search.rotation.y = MODULE_YAW[1] + Math.sin(t * 0.83) * 0.2 * active;
    search.rotation.z = Math.sin(t * 0.61) * 0.06 * active;
    automation.rotation.y = MODULE_YAW[2] + Math.sin(t * 0.68) * 0.18 * active;
    automation.rotation.z = Math.sin(t * 0.49) * 0.05 * active;

    for (let i = 0; i < dials.length; i += 1) {
      const dial = dials[i];
      dial.mesh.rotation.z = dial.rz + t * dial.speed * motionScale;
    }
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    geometries.length = 0;
    materials.length = 0;
    dials.length = 0;

    website.clear();
    search.clear();
    automation.clear();
    group.clear();
  };

  update({ state: null, time: 0, delta: 0 });

  return { group, update, dispose };
}
