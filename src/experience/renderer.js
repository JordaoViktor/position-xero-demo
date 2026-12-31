import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CHAPTERS, chapterStateAt, clamp01 } from './timeline.js';
import { createIntroScene } from './scenes/intro.js';
import { createGalleryScene } from './scenes/gallery.js';
import { createDiscoveryScene } from './scenes/discovery.js';
import { createCalculatorScene } from './scenes/calculator.js';
import { createMethodScene } from './scenes/method.js';
import { createServicesScene } from './scenes/services.js';
import { createOutroScene } from './scenes/outro.js';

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

const LAYOUT_DESKTOP_WIDTH = 768;
const LAYOUT_DESKTOP = Object.freeze({ x: 2.0, y: 0, scale: 0.86 });
const LAYOUT_MOBILE = Object.freeze({ x: 0, y: 0.95, scale: 0.62 });
const LAYOUT_OVERRIDES = Object.freeze({
  services: Object.freeze({
    desktop: Object.freeze({ x: 2.3, y: 0.05, scale: 0.66 }),
    mobile: Object.freeze({ x: 0, y: 0.95, scale: 0.56 }),
  }),
  gallery: Object.freeze({
    desktop: Object.freeze({ x: 1.85, y: 0, scale: 0.8 }),
    mobile: Object.freeze({ x: 0, y: 0.95, scale: 0.6 }),
  }),
});

const FADE_WINDOW = 0.12;
const MAX_DELTA = 0.1;

const PLASTIC_RADIUS = 2.35;
const PLASTIC_STRENGTH = 0.44;
const PLASTIC_MAX_VERTS_PER_MESH = 9000;
const PLASTIC_MAX_VERTS_PER_SCENE = 42000;
const PLASTIC_SPRING = 130;
const PLASTIC_DAMPING = 13;

const BACKDROP_PALETTE = [
  ['#56dfff', '#ff8a45'],
  ['#ff8a45', '#7c7cff'],
  ['#7c7cff', '#56dfff'],
  ['#56dfff', '#7cffcb'],
  ['#ffb86b', '#56dfff'],
  ['#56dfff', '#ff8a45'],
  ['#ff8a45', '#7c7cff'],
].map(([a, b]) => [new THREE.Color(a), new THREE.Color(b)]);

const SCENE_FACTORIES = Object.freeze([
  { id: 'intro', create: createIntroScene },
  { id: 'proof', create: createGalleryScene },
  { id: 'discovery', create: createDiscoveryScene },
  { id: 'calculator', create: createCalculatorScene },
  { id: 'method', create: createMethodScene },
  { id: 'services', create: createServicesScene },
  { id: 'outro', create: createOutroScene },
]);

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
  if (edge1 <= edge0) return value >= edge1 ? 1 : 0;
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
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

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.45, 'rgba(255,255,255,0.45)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBackdropGlow() {
  const group = new THREE.Group();
  group.name = 'BackdropGlow';
  const texture = createGlowTexture();
  const geometry = new THREE.PlaneGeometry(18, 11);

  const make = (name, x, z) => {
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      color: 0x56dfff,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.position.set(x, 0, z);
    mesh.renderOrder = -10;
    group.add(mesh);
    return mesh;
  };

  const glowA = make('BackdropGlowA', 0.8, -9);
  const glowB = make('BackdropGlowB', -0.9, -9.5);
  return { group, meshA: glowA, meshB: glowB };
}

function collectMaterials(root) {
  const seen = new Set();
  root.traverse((node) => {
    const list = Array.isArray(node.material) ? node.material : node.material ? [node.material] : [];
    for (const material of list) {
      if (seen.has(material)) continue;
      seen.add(material);
      if (!material.userData.baseOpacityInitialized) {
        material.userData.baseOpacity = material.opacity ?? 1;
        material.userData.baseTransparent = Boolean(material.transparent);
        material.userData.baseOpacityInitialized = true;
      }
    }
  });
  return [...seen];
}

/**
 * Create the single WebGL stage: renderer, camera, lighting, procedural environment,
 * baseline floor grid + particles and every chapter scene wrapped for visibility,
 * transitions and responsive framing.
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
  ambient.name = 'AmbientLight';
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(COLOR_TEXT, 1.6);
  keyLight.name = 'KeyLight';
  keyLight.position.set(3.5, 5, 4.5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(COLOR_CYAN, 2.2);
  rimLight.name = 'RimLight';
  rimLight.position.set(-4.5, 2.5, -4);
  scene.add(rimLight);

  const grid = createFloorGrid();
  scene.add(grid);

  const particles = createParticles();
  scene.add(particles);

  const backdrop = createBackdropGlow();
  scene.add(backdrop.group);

  const stageRoot = new THREE.Group();
  stageRoot.name = 'StageRoot';
  scene.add(stageRoot);

  const layoutRoot = new THREE.Group();
  layoutRoot.name = 'LayoutRoot';
  stageRoot.add(layoutRoot);

  const entries = SCENE_FACTORIES.map((factory, index) => {
    const chapterId = CHAPTERS[index]?.id ?? factory.id;
    const chapterScene = factory.create({ reducedMotion });

    const wrapper = new THREE.Group();
    wrapper.name = `ChapterWrapper:${chapterId}`;
    wrapper.userData.chapterId = chapterId;
    wrapper.userData.sceneIndex = index;
    wrapper.add(chapterScene.group);
    layoutRoot.add(wrapper);

    const materials = collectMaterials(chapterScene.group);
    return { id: chapterId, index, scene: chapterScene, wrapper, materials };
  });

  scene.userData.stage = {
    stageRoot: stageRoot.name,
    layoutRoot: layoutRoot.name,
    chapters: entries.map((entry) => entry.id),
  };

  let currentState = chapterStateAt(0);
  let elapsed = 0;
  let isStill = Boolean(still);
  let disposed = false;
  let viewportWidth = 1;
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let hasPointer = false;
  let plasticPress = 0;
  let plasticVel = 0;
  let plasticEntry = null;

  const clampIndex = (value) => {
    if (!Number.isFinite(value)) return 0;
    return Math.min(entries.length - 1, Math.max(0, Math.trunc(value)));
  };

  const getActiveEntry = () => entries[clampIndex(currentState ? currentState.index : 0)];

  const applyLayout = (index) => {
    const desktop = viewportWidth >= LAYOUT_DESKTOP_WIDTH;
    const entry = entries[clampIndex(index)];
    const override = entry && LAYOUT_OVERRIDES[entry.id];
    const layout = (override && (desktop ? override.desktop : override.mobile)) || (desktop ? LAYOUT_DESKTOP : LAYOUT_MOBILE);
    layoutRoot.position.set(layout.x, layout.y, 0);
    layoutRoot.scale.setScalar(layout.scale);
    layoutRoot.userData.layout = desktop ? 'desktop' : 'mobile';
    layoutRoot.userData.chapter = entry ? entry.id : null;
  };

  const setEntryOpacity = (entry, alpha) => {
    const a = clamp01(alpha);
    const fading = a < 0.999;
    for (const material of entry.materials) {
      material.opacity = material.userData.baseOpacity * a;
      const transparent = fading || material.userData.baseTransparent;
      if (material.transparent !== transparent) material.transparent = transparent;
    }
  };

  const applyBackdrop = (index, local, progress) => {
    const palette = BACKDROP_PALETTE[Math.min(index, BACKDROP_PALETTE.length - 1)];
    const nextPalette = BACKDROP_PALETTE[Math.min(index + 1, BACKDROP_PALETTE.length - 1)];
    const shift = smoothstep(0.6, 1, local) * 0.55;
    backdrop.meshA.material.color.copy(palette[0]).lerp(nextPalette[0], shift);
    backdrop.meshB.material.color.copy(palette[1]).lerp(nextPalette[1], shift);

    const drift = Math.sin(progress * 8.4);
    backdrop.meshA.position.set(0.8 + drift * 0.9, -0.1 + Math.cos(progress * 6.1) * 0.5, backdrop.meshA.position.z);
    backdrop.meshB.position.set(-0.9 - drift * 0.8, 0.25 + Math.sin(progress * 5.3) * 0.55, backdrop.meshB.position.z);
  };

  const applyComposition = (state) => {
    const index = clampIndex(state ? state.index : 0);
    const local = clamp01(state ? state.local : 0);
    const progress = clamp01(state ? state.progress : 0);
    const blendingIn = local < FADE_WINDOW && index > 0;
    const blend = blendingIn ? smoothstep(0, FADE_WINDOW, local) : 1;
    const active = entries[index];
    const previous = blendingIn ? entries[index - 1] : null;

    for (const entry of entries) {
      const isActive = entry === active;
      const isPrevious = entry === previous;
      entry.wrapper.visible = isActive || isPrevious;
      entry.scene.group.visible = entry.wrapper.visible;

      if (isActive) {
        setEntryOpacity(entry, blendingIn ? blend : 1);
        const settle = blendingIn ? blend : 1;
        entry.wrapper.scale.setScalar(0.93 + 0.07 * settle);
        entry.wrapper.position.set(0, (1 - settle) * 0.14, (1 - settle) * -0.9);
        entry.wrapper.rotation.set(0, (1 - settle) * 0.08, 0);
      } else if (isPrevious) {
        setEntryOpacity(entry, 1 - blend);
        entry.wrapper.scale.setScalar(1 + 0.05 * blend);
        entry.wrapper.position.set(0, blend * 0.1, blend * 0.65);
        entry.wrapper.rotation.set(0, -blend * 0.06, 0);
      } else {
        setEntryOpacity(entry, 0);
        entry.wrapper.scale.setScalar(1);
        entry.wrapper.position.set(0, 0, 0);
        entry.wrapper.rotation.set(0, 0, 0);
      }
    }

    applyBackdrop(index, local, progress);
  };

  const plasticTmpP = new THREE.Vector3();
  const plasticTmpA = new THREE.Vector3();
  const plasticTmpDir = new THREE.Vector3();
  const plasticTmpScale = new THREE.Vector3();
  const plasticCamDir = new THREE.Vector3();
  const plasticWorldP = new THREE.Vector3();

  const ensurePlastic = (entry) => {
    if (entry.plastic) return entry.plastic;
    const counts = new Map();
    entry.scene.group.traverse((node) => {
      if (!node.isMesh || !node.geometry) return;
      counts.set(node.geometry, (counts.get(node.geometry) || 0) + 1);
    });

    const items = [];
    const replaced = new Set();
    let total = 0;
    entry.scene.group.traverse((node) => {
      if (!node.isMesh || !node.geometry) return;
      const original = node.geometry;
      const sourcePos = original.getAttribute('position');
      if (!sourcePos || sourcePos.count === 0) return;
      if (sourcePos.count > PLASTIC_MAX_VERTS_PER_MESH) return;
      if (total + sourcePos.count > PLASTIC_MAX_VERTS_PER_SCENE) return;

      let geometry = original;
      if ((counts.get(original) || 0) > 1) {
        geometry = original.clone();
        replaced.add(original);
        node.geometry = geometry;
      }
      const pos = geometry.getAttribute('position');
      const rest = new Float32Array(pos.array.length);
      rest.set(pos.array);
      items.push({ mesh: node, geo: geometry, pos, rest, dirty: false });
      total += pos.count;
    });

    entry.plastic = { items, replaced, total };
    return entry.plastic;
  };

  const restorePlastic = (entry) => {
    if (!entry || !entry.plastic) return;
    for (const item of entry.plastic.items) {
      if (!item.dirty) continue;
      item.pos.array.set(item.rest);
      item.pos.needsUpdate = true;
      item.geo.computeVertexNormals();
      item.dirty = false;
    }
  };

  const applyPlastic = (step, frozen) => {
    const active = getActiveEntry();
    if (!active) return;
    if (plasticEntry && plasticEntry !== active) {
      restorePlastic(plasticEntry);
      plasticEntry = null;
    }
    if (frozen) {
      plasticPress = 0;
      plasticVel = 0;
      restorePlastic(active);
      plasticEntry = null;
      return;
    }

    const target = hasPointer ? 1 : 0;
    plasticVel += (target - plasticPress) * PLASTIC_SPRING * step;
    plasticVel -= plasticVel * PLASTIC_DAMPING * step;
    plasticPress += plasticVel * step;

    if (target === 0 && Math.abs(plasticPress) < 0.002 && Math.abs(plasticVel) < 0.002) {
      plasticPress = 0;
      plasticVel = 0;
      restorePlastic(active);
      plasticEntry = null;
      return;
    }
    if (Math.abs(plasticPress) < 0.002) return;

    const data = ensurePlastic(active);
    plasticEntry = active;
    if (!data.items.length) return;

    camera.getWorldDirection(plasticCamDir);
    plasticTmpA.set(pointerX, pointerY, 0.5).unproject(camera);
    plasticTmpDir.copy(plasticTmpA).sub(camera.position).normalize();
    const t = Math.abs(plasticTmpDir.z) > 1e-5 ? -camera.position.z / plasticTmpDir.z : 10;
    plasticWorldP.copy(camera.position).addScaledVector(plasticTmpDir, t);

    const press = plasticPress;
    for (const item of data.items) {
      const mesh = item.mesh;
      mesh.updateWorldMatrix(true, false);
      const localP = mesh.worldToLocal(plasticTmpP.copy(plasticWorldP));
      const ahead = mesh.worldToLocal(plasticTmpA.copy(plasticWorldP).addScaledVector(plasticCamDir, 0.5));
      const dir = plasticTmpDir.copy(ahead).sub(localP);
      const dirLen = dir.length() || 1;
      dir.multiplyScalar(1 / dirLen);

      mesh.getWorldScale(plasticTmpScale);
      const avgScale = Math.max(0.0001, (Math.abs(plasticTmpScale.x) + Math.abs(plasticTmpScale.y) + Math.abs(plasticTmpScale.z)) / 3);
      const radius = PLASTIC_RADIUS / avgScale;
      const radius2 = radius * radius;
      const arr = item.pos.array;
      const rest = item.rest;
      const px = localP.x;
      const py = localP.y;
      const pz = localP.z;
      const dx0 = dir.x;
      const dy0 = dir.y;
      const dz0 = dir.z;
      const amp = PLASTIC_STRENGTH * press;
      let changed = false;

      for (let i = 0; i < arr.length; i += 3) {
        const rx = rest[i];
        const ry = rest[i + 1];
        const rz = rest[i + 2];
        const dx = rx - px;
        const dy = ry - py;
        const dz = rz - pz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= radius2) {
          if (arr[i] !== rx || arr[i + 1] !== ry || arr[i + 2] !== rz) {
            arr[i] = rx;
            arr[i + 1] = ry;
            arr[i + 2] = rz;
            changed = true;
          }
          continue;
        }
        const dist = Math.sqrt(d2);
        const f = 1 - dist / radius;
        const w = f * f * (0.55 + 0.45 * f);
        const radial = dist > 1e-4 ? (0.22 * w * amp) / dist : 0;
        arr[i] = rx + dx0 * w * amp + dx * radial;
        arr[i + 1] = ry + dy0 * w * amp + dy * radial;
        arr[i + 2] = rz + dz0 * w * amp + dz * radial;
        changed = true;
      }

      if (changed) {
        item.pos.needsUpdate = true;
        item.geo.computeVertexNormals();
        item.dirty = true;
      }
    }
  };

  const updateActiveScene = (delta) => {
    const entry = getActiveEntry();
    if (!entry) return;
    entry.scene.update({ state: currentState, time: elapsed, delta });
  };

  const render = () => {
    if (disposed) return;
    renderer.render(scene, camera);
  };

  const resize = () => {
    if (disposed) return;
    const width = Math.max(1, canvas.clientWidth || (win ? win.innerWidth : 1) || 1);
    const height = Math.max(1, canvas.clientHeight || (win ? win.innerHeight : 1) || 1);
    const devicePixelRatio = (win && win.devicePixelRatio) || 1;
    const dpr = Math.min(devicePixelRatio, width < LAYOUT_DESKTOP_WIDTH ? 1.25 : 1.5);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    viewportWidth = width;
    applyLayout(currentState ? currentState.index : 0);
  };

  const setProgress = (state) => {
    if (disposed) return;
    if (typeof state === 'number') {
      currentState = chapterStateAt(state);
    } else if (state && typeof state === 'object') {
      if (Number.isFinite(state.index)) {
        currentState = state;
      } else {
        const progress = Number.isFinite(state.progress) ? state.progress : 0;
        currentState = chapterStateAt(progress);
      }
    } else {
      currentState = chapterStateAt(0);
    }

    updateActiveScene(0);
    applyComposition(currentState);
    applyLayout(currentState.index);
  };

  const tick = (time = 0, delta = 1 / 60) => {
    if (disposed) return;
    const frozen = isStill || reducedMotion;
    const hasDelta = Number.isFinite(delta) && delta > 0;
    const step = hasDelta ? Math.min(delta, MAX_DELTA) : 1 / 60;

    elapsed = frozen ? 0 : elapsed + step;

    if (!frozen) {
      const ease = Math.min(1, step * 2.5);
      pointerX += (pointerTargetX - pointerX) * ease;
      pointerY += (pointerTargetY - pointerY) * ease;
    } else {
      pointerX = 0;
      pointerY = 0;
    }
    camera.position.x = CAMERA_START[0] + pointerX * 0.42;
    camera.position.y = CAMERA_START[1] - pointerY * 0.24;
    camera.lookAt(0, 0, 0);

    particles.rotation.y = elapsed * 0.012;
    backdrop.group.rotation.z = elapsed * 0.014;
    updateActiveScene(step);
    applyComposition(currentState);
    applyPlastic(step, frozen);
    render();
  };

  const onPointerMove = (event) => {
    if (!win) return;
    const w = win.innerWidth || 1;
    const h = win.innerHeight || 1;
    pointerTargetX = Math.max(-1, Math.min(1, (event.clientX / w) * 2 - 1));
    pointerTargetY = Math.max(-1, Math.min(1, (event.clientY / h) * 2 - 1));
    hasPointer = true;
  };

  const onPointerLeave = () => {
    hasPointer = false;
    pointerTargetX = 0;
    pointerTargetY = 0;
  };

  if (win && !reducedMotion) {
    win.addEventListener('pointermove', onPointerMove, { passive: true });
    win.document.documentElement.addEventListener('pointerleave', onPointerLeave);
    win.addEventListener('blur', onPointerLeave);
  }

  const setStill = (flag) => {
    isStill = Boolean(flag);
    if (isStill) {
      elapsed = 0;
      pointerX = 0;
      pointerY = 0;
      plasticPress = 0;
      plasticVel = 0;
      hasPointer = false;
      restorePlastic(plasticEntry);
      plasticEntry = null;
    }
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    if (win && !reducedMotion) {
      win.removeEventListener('pointermove', onPointerMove);
      win.document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      win.removeEventListener('blur', onPointerLeave);
    }

    for (const entry of entries) {
      if (entry.plastic && entry.plastic.replaced) {
        for (const geometry of entry.plastic.replaced) geometry.dispose();
      }
      if (entry.scene && typeof entry.scene.dispose === 'function') entry.scene.dispose();
      entry.wrapper.clear();
      entry.wrapper.removeFromParent();
    }
    entries.length = 0;
    layoutRoot.clear();
    stageRoot.clear();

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
    plastic: plasticEntry && plasticEntry.plastic
      ? { meshes: plasticEntry.plastic.items.length, vertices: plasticEntry.plastic.total, press: Math.round(plasticPress * 1000) / 1000 }
      : { meshes: 0, vertices: 0, press: Math.round(plasticPress * 1000) / 1000 },
  });

  resize();
  updateActiveScene(0);
  applyComposition(currentState);
  render();

  return { setProgress, tick, resize, setStill, render, dispose, getInfo };
}
