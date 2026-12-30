import * as THREE from 'three';
import { demoProjects } from '../../data/demo-projects.js';
import { clamp01 } from '../timeline.js';

const PANEL_W = 1.7;
const PANEL_H = 1.1;
const PANEL_DEPTH = 0.06;
const PANEL_RADIUS = 0.085;

const SCREEN_W = 1.52;
const SCREEN_H = 0.95;
const SCREEN_Y = -0.025;
const SCREEN_Z = 0.046;

const BAR_Y = 0.497;
const DOT_X = [-0.735, -0.69, -0.645];

const ARC_RADIUS = 2.7;
const ARC_SPREAD = 0.9;
const FRONT_PULL_Z = 0.42;
const FRONT_SCALE = 0.06;

const CANVAS_W = 512;
const CANVAS_H = 320;

const PALETTE = {
  bg: '#0B1118',
  panel: '#0E1620',
  lines: '#223246',
  metal: '#D9E2EC',
  text: '#F5F7FA',
  muted: '#90A3BA',
};

const FONT_SANS = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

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

function roundedRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawVehicleMotif(ctx, accent) {
  const groundY = 162;
  ctx.strokeStyle = PALETTE.lines;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(54, groundY);
  ctx.lineTo(312, groundY);
  ctx.stroke();

  ctx.fillStyle = PALETTE.metal;
  ctx.beginPath();
  ctx.moveTo(82, 152);
  ctx.lineTo(86, 136);
  ctx.quadraticCurveTo(90, 126, 106, 122);
  ctx.lineTo(138, 120);
  ctx.lineTo(160, 100);
  ctx.quadraticCurveTo(166, 96, 176, 96);
  ctx.lineTo(206, 96);
  ctx.quadraticCurveTo(216, 96, 222, 102);
  ctx.lineTo(246, 122);
  ctx.lineTo(282, 130);
  ctx.quadraticCurveTo(296, 133, 298, 144);
  ctx.lineTo(298, 152);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(160, 119);
  ctx.lineTo(177, 104);
  ctx.lineTo(202, 104);
  ctx.lineTo(224, 120);
  ctx.closePath();
  ctx.fillStyle = PALETTE.bg;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (const wx of [126, 258]) {
    ctx.beginPath();
    ctx.arc(wx, 152, 14, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.bg;
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(wx, 152, 5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.metal;
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(291, 140, 3, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  const swatchW = 40;
  const swatchH = 18;
  const gap = 8;
  const colors = [accent, PALETTE.metal, PALETTE.muted];
  const alphas = [1, 0.65, 0.35];

  for (let row = 0; row < 3; row += 1) {
    const y = 86 + row * 26;
    for (let col = 0; col < 3; col += 1) {
      const x = 336 + col * (swatchW + gap);
      roundedRectPath(ctx, x, y, swatchW, swatchH, 5);
      ctx.save();
      ctx.globalAlpha = alphas[row];
      ctx.fillStyle = colors[col];
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawHouseMotif(ctx, accent) {
  ctx.strokeStyle = PALETTE.lines;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66.5, 88.5, 72, 80);

  ctx.strokeStyle = PALETTE.muted;
  ctx.beginPath();
  ctx.moveTo(102, 88);
  ctx.lineTo(102, 126);
  ctx.moveTo(66, 126);
  ctx.lineTo(138, 126);
  ctx.stroke();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(102, 168, 18, Math.PI, Math.PI * 1.5);
  ctx.stroke();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.4;

  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = accent;
  ctx.fillRect(186, 118, 100, 46);
  ctx.restore();
  ctx.strokeRect(186, 118, 100, 46);
  ctx.strokeRect(286, 102, 116, 62);

  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(200, 84, 80, 34);
  ctx.strokeRect(200, 84, 80, 34);

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = PALETTE.metal;
  ctx.strokeRect(196, 138, 16, 16);
  ctx.strokeRect(226, 138, 16, 16);
  ctx.strokeRect(362, 134, 20, 30);

  ctx.strokeStyle = PALETTE.lines;
  ctx.beginPath();
  ctx.moveTo(286, 100);
  ctx.lineTo(402, 100);
  ctx.stroke();
}

function drawTilesMotif(ctx, accent) {
  const tileW = 118;
  const tileH = 48;
  const gapX = 16;
  const gapY = 12;
  const startX = (CANVAS_W - (tileW * 3 + gapX * 2)) / 2;
  const startY = 84;

  for (let i = 0; i < 6; i += 1) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = startX + col * (tileW + gapX);
    const y = startY + row * (tileH + gapY);
    const hot = i === 1;

    roundedRectPath(ctx, x, y, tileW, tileH, 8);
    ctx.fillStyle = PALETTE.bg;
    ctx.fill();
    ctx.strokeStyle = hot ? accent : PALETTE.lines;
    ctx.lineWidth = hot ? 2 : 1.2;
    ctx.stroke();

    const cx = x + tileW / 2;
    const cy = y + tileH / 2;
    ctx.save();
    ctx.strokeStyle = hot ? accent : PALETTE.muted;
    ctx.fillStyle = hot ? accent : PALETTE.metal;
    ctx.lineWidth = 2;

    switch (i) {
      case 0:
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case 1:
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 2:
        ctx.beginPath();
        ctx.moveTo(cx - 20, cy - 6);
        ctx.lineTo(cx + 20, cy - 6);
        ctx.moveTo(cx - 20, cy + 2);
        ctx.lineTo(cx + 8, cy + 2);
        ctx.stroke();
        break;
      case 3:
        ctx.beginPath();
        ctx.moveTo(cx - 16, cy + 9);
        ctx.lineTo(cx + 16, cy - 9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 14, cy - 8, 3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 4:
        ctx.beginPath();
        ctx.moveTo(cx - 12, cy + 7);
        ctx.lineTo(cx, cy - 7);
        ctx.lineTo(cx + 12, cy + 7);
        ctx.stroke();
        break;
      default:
        for (let gx = -12; gx <= 12; gx += 12) {
          for (let gy = -7; gy <= 7; gy += 14) {
            ctx.beginPath();
            ctx.arc(cx + gx, cy + gy, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
    }
    ctx.restore();
  }
}

function drawMachinedMotif(ctx, accent) {
  const cx = CANVAS_W / 2;
  const cy = 127;

  ctx.strokeStyle = PALETTE.lines;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 62, cy);
  ctx.lineTo(cx + 62, cy);
  ctx.moveTo(cx, cy - 60);
  ctx.lineTo(cx, cy + 60);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.lines;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * 48, cy + Math.sin(angle) * 48, 3, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.metal;
    ctx.fill();
  }

  const rings = [
    [33, accent, 2.4],
    [23, PALETTE.muted, 1.6],
    [13, accent, 1.6],
  ];
  for (const [radius, color, lineWidth] of rings) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
}

function drawWorkflowMotif(ctx, accent) {
  const nodeW = 72;
  const nodeH = 42;
  const cy = 127;
  const centers = [86, 200, 314, 428];

  for (let i = 0; i < centers.length; i += 1) {
    const cx = centers[i];
    const x = cx - nodeW / 2;
    const y = cy - nodeH / 2;
    const first = i === 0;
    const last = i === centers.length - 1;

    roundedRectPath(ctx, x, y, nodeW, nodeH, 10);
    ctx.fillStyle = PALETTE.bg;
    ctx.fill();
    if (last) {
      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = first || last ? accent : PALETTE.lines;
    ctx.lineWidth = first || last ? 2 : 1.4;
    ctx.stroke();

    ctx.fillStyle = first || last ? accent : PALETTE.muted;
    roundedRectPath(ctx, cx - 18, cy - 9, 36, 6, 3);
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = PALETTE.muted;
    roundedRectPath(ctx, cx - 18, cy + 3, 24, 5, 2.5);
    ctx.fill();
    ctx.restore();
  }

  for (let i = 0; i < centers.length - 1; i += 1) {
    const x0 = centers[i] + nodeW / 2 + 6;
    const x1 = centers[i + 1] - nodeW / 2 - 6;

    ctx.strokeStyle = PALETTE.muted;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x0, cy);
    ctx.lineTo(x1 - 2, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(x1 - 7, cy - 4.5);
    ctx.lineTo(x1 - 7, cy + 4.5);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
  }
}

function paintMotif(ctx, motif, accent) {
  switch (motif) {
    case 'vehicle':
      drawVehicleMotif(ctx, accent);
      break;
    case 'house':
      drawHouseMotif(ctx, accent);
      break;
    case 'tiles':
      drawTilesMotif(ctx, accent);
      break;
    case 'machined':
      drawMachinedMotif(ctx, accent);
      break;
    case 'workflow':
      drawWorkflowMotif(ctx, accent);
      break;
    default:
      break;
  }
}

function paintProjectPanel(ctx, project, accent) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 14px ${FONT_MONO}`;
  ctx.fillText(String(project.sector ?? '').toUpperCase(), 28, 43);

  const tag = 'SIMULATED';
  ctx.font = `700 11px ${FONT_SANS}`;
  const pillW = ctx.measureText(tag).width + 22;
  const pillH = 22;
  const pillX = CANVAS_W - 24 - pillW;
  const pillY = 24;

  roundedRectPath(ctx, pillX, pillY, pillW, pillH, 11);
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.restore();

  roundedRectPath(ctx, pillX, pillY, pillW, pillH, 11);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 11px ${FONT_SANS}`;
  ctx.fillText(tag, pillX + pillW / 2, pillY + pillH / 2 + 0.5);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.panel;
  roundedRectPath(ctx, 24, 58, CANVAS_W - 48, 138, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.lines;
  ctx.lineWidth = 1;
  ctx.stroke();

  paintMotif(ctx, project.artwork?.motif, accent);

  ctx.fillStyle = PALETTE.text;
  ctx.font = `700 28px ${FONT_SANS}`;
  ctx.fillText(String(project.name ?? ''), 28, 236);

  ctx.fillStyle = accent;
  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillText(String(project.metric?.value ?? ''), 28, 284);

  ctx.fillStyle = PALETTE.muted;
  ctx.font = `400 13px ${FONT_SANS}`;
  ctx.fillText(String(project.metric?.label ?? ''), 28, 306);
}

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x + width, y + height - radius);
  shape.absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(x + radius, y + height);
  shape.absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + radius);
  shape.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false);
  shape.closePath();

  return shape;
}

function createBezelGeometry() {
  const shape = createRoundedRectShape(PANEL_W, PANEL_H, PANEL_RADIUS);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: PANEL_DEPTH,
    steps: 1,
    curveSegments: 8,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geometry.translate(0, 0, -PANEL_DEPTH / 2);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Build the Proof chapter gallery: five floating browser-panel cards on a gentle arc,
 * each screen painted per project with a CanvasTexture. Purely a function of state.local
 * when time is 0 (deterministic); time > 0 adds a gentle float unless reducedMotion.
 * @param {{ reducedMotion?: boolean, projects?: typeof demoProjects }} [options]
 * @returns {{ group: THREE.Group, update: (frame?: { state?: object, time?: number, delta?: number }) => void, dispose: () => void }}
 */
export function createGalleryScene({ reducedMotion = false, projects = demoProjects } = {}) {
  const list = Array.isArray(projects) && projects.length > 0 ? projects : demoProjects;
  const count = list.length;

  const group = new THREE.Group();
  group.name = 'GalleryScene';

  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  const panels = [];
  let disposed = false;

  const bezelMaterial = new THREE.MeshStandardMaterial({
    color: 0x16202c,
    metalness: 0.8,
    roughness: 0.35,
  });
  const barMaterial = new THREE.MeshBasicMaterial({ color: 0x0e1620 });
  const dotMutedMaterial = new THREE.MeshBasicMaterial({ color: 0x90a3ba });
  materials.add(bezelMaterial);
  materials.add(barMaterial);
  materials.add(dotMutedMaterial);

  const bezelGeometry = createBezelGeometry();
  const screenGeometry = new THREE.PlaneGeometry(SCREEN_W, SCREEN_H);
  const barGeometry = new THREE.BoxGeometry(SCREEN_W, 0.016, 0.006);
  const dotGeometry = new THREE.CircleGeometry(0.014, 16);
  for (const geometry of [bezelGeometry, screenGeometry, barGeometry, dotGeometry]) {
    geometries.add(geometry);
  }

  const rand = mulberry32(9001);

  for (let i = 0; i < count; i += 1) {
    const project = list[i];
    const accent = project.artwork?.accent ?? '#56DFFF';

    const canvas = document.createElement('canvas');
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    const ctx = canvas.getContext('2d');
    if (ctx) paintProjectPanel(ctx, project, accent);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    textures.add(texture);

    const screenMaterial = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    const dotAccentMaterial = new THREE.MeshBasicMaterial({ color: accent });
    materials.add(screenMaterial);
    materials.add(dotAccentMaterial);

    const panel = new THREE.Group();
    panel.name = `GalleryPanel${i}`;

    const bezel = new THREE.Mesh(bezelGeometry, bezelMaterial);
    bezel.name = 'Bezel';
    panel.add(bezel);

    const bar = new THREE.Mesh(barGeometry, barMaterial);
    bar.name = 'TopBar';
    bar.position.set(0, BAR_Y, SCREEN_Z);
    panel.add(bar);

    DOT_X.forEach((dx, d) => {
      const dot = new THREE.Mesh(
        dotGeometry,
        d === DOT_X.length - 1 ? dotAccentMaterial : dotMutedMaterial,
      );
      dot.name = `BarDot${d}`;
      dot.position.set(dx, BAR_Y, SCREEN_Z + 0.0055);
      panel.add(dot);
    });

    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.name = 'Screen';
    screen.position.set(0, SCREEN_Y, SCREEN_Z);
    panel.add(screen);

    const t = count > 1 ? i / (count - 1) : 0.5;
    const angle = -ARC_SPREAD + t * ARC_SPREAD * 2;
    const baseY = (i % 2 === 0 ? 1 : -1) * (0.06 + rand() * 0.05);
    const baseTiltX = (rand() - 0.5) * 0.05;
    const phase = rand() * Math.PI * 2;

    panel.position.set(Math.sin(angle) * ARC_RADIUS, baseY, Math.cos(angle) * ARC_RADIUS);
    panel.rotation.set(baseTiltX, -angle * 0.5, 0);
    group.add(panel);

    panels.push({ group: panel, baseY, baseZ: panel.position.z, phase });
  }

  const motionScale = reducedMotion ? 0 : 1;

  const update = ({ state, time = 0 } = {}) => {
    if (disposed) return;

    const t = Number.isFinite(time) ? Math.max(0, time) : 0;
    const local = clamp01(state && Number.isFinite(state.local) ? state.local : 0);

    group.rotation.y = -0.45 + local * 0.9;

    const position = local * Math.max(0, count - 1);
    const floatOn = t > 0 && motionScale > 0;

    for (let i = 0; i < count; i += 1) {
      const item = panels[i];
      const proximity = clamp01(1 - Math.abs(position - i));
      const lift = proximity * proximity * (3 - 2 * proximity);

      item.group.position.z = item.baseZ + FRONT_PULL_Z * lift;
      item.group.scale.setScalar(1 + FRONT_SCALE * lift);

      if (floatOn) {
        item.group.position.y = item.baseY + Math.sin(t * 0.9 + item.phase) * 0.03;
        item.group.rotation.z = Math.sin(t * 0.7 + item.phase * 1.3) * 0.01;
      } else {
        item.group.position.y = item.baseY;
        item.group.rotation.z = 0;
      }
    }
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;

    for (const texture of textures) texture.dispose();
    for (const material of materials) material.dispose();
    for (const geometry of geometries) geometry.dispose();
    textures.clear();
    materials.clear();
    geometries.clear();
    panels.length = 0;

    group.clear();
  };

  update({ state: null, time: 0 });

  return { group, update, dispose };
}
