import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CHAPTERS, chapterStateAt } from './timeline.js';
import { createIntroScene } from './scenes/intro.js';

const COLOR_BG = 0x080b10;
const COLOR_TEXT = 0xf5f7fa;
const COLOR_SECONDARY = 0x90a3ba;
const COLOR_CYAN = 0x56dfff;

const CAMERA_FOV = 38;
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 80;
const CAMERA_START = [0, 0.25, 7.6];

const FOG_DENSITY = 0.055;
const GRID_EXTENT = 18;
const GRID_STEP = 1.5;
const GRID_Y = -1.7;
const GRID_COLOR = 0x16212e;
const GRID_AXIS_COLOR = 0x1e2d3d;

const PARTICLE_COUNT = 600;
const PARTICLE_SEED = 1337;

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

function createFloorGrid() {
  const positions = [];
  const colors = [];
  const lineColor = new THREE.Color(GRID_COLOR);
  const axisColor = new THREE.Color(GRID_AXIS_COLOR);

  for (let offset = -GRID_EXTENT; offset <= GRID_EXTENT + 1e-6; offset += GRID_STEP) {
    const isAxis = Math.abs(offset) < 1e-6;
    const color = isAxis ? axisColor : lineColor;

    positions.push(-GRID_EXTENT, GRID_Y, offset, GRID_EXTENT, GRID_Y, offset);
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);

    positions.push(offset, GRID_Y, -GRID_EXTENT, offset, GRID_Y, GRID_EXTENT);
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const material = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    fog: true,
  });

  const grid = new THREE.LineSegments(geometry, material);
  grid.name = 'FloorGrid';
  return grid;
}

function createParticles() {
  const rand = mulberry32(PARTICLE_SEED);
  const positions = new Float32Array(PARTICLE_COUNT * 3);

  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const i3 = i * 3;
    positions[i3] = (rand() - 0.5) * 32;
    positions[i3 + 1] = -2.5 + rand() * 10.5;
    positions[i3 + 2] = -18 + rand() * 23;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: COLOR_SECONDARY,
    size: 0.018,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    fog: true,
  });

  const points = new THREE.Points(geometry, material);
  points.name = 'DustParticles';
  points.frustumCulled = false;
  return points;
}

function disposeMaterial(material) {
  if (!material) return;
  for (const value of Object.values(material)) {
    if (value && value.isTexture) value.dispose();
  }
  material.dispose();
}

/**
 * Create the single WebGL stage: renderer, camera, lighting, procedural environment,
 * baseline floor grid + particles and the intro scene.
 * @param {{ canvas: HTMLCanvasElement, reducedMotion?: boolean, still?: boolean }} options
 */
export function createStage({ canvas, reducedMotion = false, still = false } = {}) {
  const win = typeof window !== 'undefined' ? window : null;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(COLOR_BG, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();
  scene.name = 'ExperienceStage';
  scene.background = new THREE.Color(COLOR_BG);
  scene.fog = new THREE.FogExp2(COLOR_BG, FOG_DENSITY);

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, CAMERA_NEAR, CAMERA_FAR);
  camera.position.set(CAMERA_START[0], CAMERA_START[1], CAMERA_START[2]);
  camera.lookAt(0, 0, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnvironment = new RoomEnvironment();
  const envRT = pmrem.fromScene(roomEnvironment, 0.04);
  scene.environment = envRT.texture;
  roomEnvironment.dispose();
  pmrem.dispose();

  const ambient = new THREE.AmbientLight(COLOR_SECONDARY, 0.35);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(COLOR_TEXT, 1.6);
  keyLight.position.set(3.5, 5, 4.5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(COLOR_CYAN, 2.2);
  rimLight.position.set(-4.5, 2.5, -4);
  scene.add(rimLight);

  const grid = createFloorGrid();
  scene.add(grid);

  const particles = createParticles();
  scene.add(particles);

  const intro = createIntroScene({ reducedMotion });
  scene.add(intro.group);

  let currentState = chapterStateAt(0);
  let elapsed = 0;
  let isStill = Boolean(still);
  let disposed = false;

  const render = () => {
    if (disposed) return;
    renderer.render(scene, camera);
  };

  const resize = () => {
    if (disposed) return;
    const width = Math.max(1, canvas.clientWidth || (win ? win.innerWidth : 1) || 1);
    const height = Math.max(1, canvas.clientHeight || (win ? win.innerHeight : 1) || 1);
    const devicePixelRatio = (win && win.devicePixelRatio) || 1;
    const dpr = Math.min(devicePixelRatio, width < 768 ? 1.25 : 1.5);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const setProgress = (state) => {
    if (disposed) return;
    if (typeof state === 'number') {
      currentState = chapterStateAt(state);
    } else if (state && typeof state === 'object') {
      currentState = state;
    }
    intro.update({ state: currentState, time: elapsed, delta: 0 });
  };

  const tick = (time = 0, delta = 1 / 60) => {
    if (disposed) return;
    const frozen = isStill || reducedMotion;
    const hasDelta = Number.isFinite(delta) && delta > 0;
    const step = hasDelta ? Math.min(delta, 0.1) : 1 / 60;

    if (frozen) {
      elapsed = 0;
    } else {
      elapsed += step;
    }

    particles.rotation.y = elapsed * 0.012;
    intro.update({ state: currentState, time: elapsed, delta: step });
    render();
  };

  const setStill = (flag) => {
    isStill = Boolean(flag);
    if (isStill) elapsed = 0;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    intro.dispose();

    scene.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      const materials = Array.isArray(node.material)
        ? node.material
        : node.material
          ? [node.material]
          : [];
      for (const material of materials) disposeMaterial(material);
    });

    scene.environment = null;
    envRT.dispose();
    renderer.dispose();
  };

  const getInfo = () => ({
    webgl: true,
    chapters: CHAPTERS.map((chapter) => chapter.id),
    progress: currentState && Number.isFinite(currentState.progress) ? currentState.progress : 0,
    still: isStill,
  });

  resize();
  intro.update({ state: currentState, time: 0, delta: 0 });
  render();

  return { setProgress, tick, resize, setStill, render, dispose, getInfo };
}
