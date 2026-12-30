import * as THREE from 'three';

const COLOR_METAL = 0xd9e2ec;
const COLOR_CYAN = 0x56dfff;
const COLOR_WARM = 0xff8a45;

const RING_RADIUS = 1.02;
const RING_TUBE = 0.09;
const ORBIT_RADIUS = 1.38;
const ORBIT_TUBE = 0.02;
const DOT_RADIUS = 0.085;
const TICK_RADIUS = 0.035;
const TICK_HEIGHT = 0.22;

function outroLocalFromState(state) {
  if (!state) return 0;
  const value = Number.isFinite(state.local) ? state.local : 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Build the procedural outro scene: an abstract orbital brand mark with a silver torus
 * ring, a thin tilted orbit carrying a cyan dot and a warm tick underneath.
 * @param {{ reducedMotion?: boolean }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createOutroScene({ reducedMotion = false } = {}) {
  const group = new THREE.Group();
  group.name = 'OutroScene';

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

  const orbitMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_METAL,
    metalness: 0.9,
    roughness: 0.3,
    envMapIntensity: 1.1,
  });
  materials.push(orbitMaterial);

  const cyanMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_CYAN,
    emissive: COLOR_CYAN,
    emissiveIntensity: 1.6,
    metalness: 0.1,
    roughness: 0.25,
  });
  materials.push(cyanMaterial);

  const warmMaterial = new THREE.MeshStandardMaterial({
    color: COLOR_WARM,
    emissive: COLOR_WARM,
    emissiveIntensity: 0.9,
    metalness: 0.4,
    roughness: 0.3,
  });
  materials.push(warmMaterial);

  const ringGeometry = new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 32, 128);
  geometries.push(ringGeometry);
  const ring = new THREE.Mesh(ringGeometry, metal);
  ring.name = 'OutroRing';
  group.add(ring);

  const orbitGroup = new THREE.Group();
  orbitGroup.name = 'OutroOrbitGroup';
  orbitGroup.rotation.set(1.18, 0.32, 0.18);
  group.add(orbitGroup);

  const orbitGeometry = new THREE.TorusGeometry(ORBIT_RADIUS, ORBIT_TUBE, 16, 160);
  geometries.push(orbitGeometry);
  const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
  orbit.name = 'OutroOrbit';
  orbitGroup.add(orbit);

  const dotGeometry = new THREE.SphereGeometry(DOT_RADIUS, 24, 24);
  geometries.push(dotGeometry);
  const dot = new THREE.Mesh(dotGeometry, cyanMaterial);
  dot.name = 'OutroDot';
  dot.position.set(Math.cos(0.85) * ORBIT_RADIUS, Math.sin(0.85) * ORBIT_RADIUS, 0);
  orbitGroup.add(dot);

  const tickGeometry = new THREE.CylinderGeometry(TICK_RADIUS, TICK_RADIUS, TICK_HEIGHT, 16);
  geometries.push(tickGeometry);
  const tick = new THREE.Mesh(tickGeometry, warmMaterial);
  tick.name = 'OutroTick';
  tick.position.set(0, -RING_RADIUS - 0.3, 0);
  group.add(tick);

  let local = 0;
  const motionScale = reducedMotion ? 0.4 : 1;

  const update = ({ state, time = 0, delta = 0 } = {}) => {
    if (disposed) return;

    const t = Number.isFinite(time) ? time : 0;
    const dt = Number.isFinite(delta) && delta > 0 ? Math.min(delta, 0.1) : 0;
    const targetLocal = outroLocalFromState(state);

    if (dt > 0) {
      const ease = 1 - Math.exp(-dt * 3.2);
      local += (targetLocal - local) * ease;
    } else {
      local = targetLocal;
    }

    const l = local * local * (3 - 2 * local);

    group.rotation.y = 0.25 + t * 0.15 * motionScale;
    group.rotation.x = l * 0.12;
    group.rotation.z = -l * 0.05;
    group.scale.setScalar(1 - l * 0.04);

    orbitGroup.rotation.z = 0.18 + t * 0.08 * motionScale;
    dot.scale.setScalar(1 + (t > 0 ? Math.sin(t * 1.4) * 0.06 * motionScale : 0));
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
