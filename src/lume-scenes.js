/**
 * LUME 3D Spatial Portfolio Scenes
 * - Hero: Spatial Glass Desk (re-parented portrait + EngineerProfile.cs + negative-Z accents)
 * - Projects: 3D Orbital Project Carousel (No Auto-Orbit, high-contrast monoliths, WCAG AA)
 *
 * Security & Standards:
 * - Zero dynamic HTML string sinks (100% createElement / createElementNS / textContent)
 * - Defense-in-depth safeHttpsUrl validation matching script.js
 * - Real LUME (lume@0.3.0-alpha.46), shadowmap-type="none", cast-shadow="false", DPR <= 1.5
 * - No <lume-mixed-plane>, no backdrop-filter inside <lume-element3d>
 * - Shadow DOM canvas pointer-events: none + webglcontextlost WITHOUT e.preventDefault()
 * - Strict idempotent 5-step teardown in destroyHero(), destroyCarousel(), destroy()
 */

import { Motor } from 'lume/dist/core/Motor.js';
import { Scene } from 'lume/dist/core/Scene.js';
import { Element3D } from 'lume/dist/core/Element3D.js';
import { AmbientLight } from 'lume/dist/lights/AmbientLight.js';
import { PointLight } from 'lume/dist/lights/PointLight.js';
import { Box } from 'lume/dist/meshes/Box.js';
import { Sphere } from 'lume/dist/meshes/Sphere.js';
import { Torus } from 'lume/dist/meshes/Torus.js';
// Required side-effect imports: LUME Mesh subclasses declare initialBehaviors
// strings ('box', 'sphere', 'torus', 'physical') without importing them directly.
import 'lume/dist/behaviors/mesh-behaviors/geometries/BoxGeometryBehavior.js';
import 'lume/dist/behaviors/mesh-behaviors/geometries/SphereGeometryBehavior.js';
import 'lume/dist/behaviors/mesh-behaviors/geometries/TorusGeometryBehavior.js';
import 'lume/dist/behaviors/mesh-behaviors/materials/PhysicalMaterialBehavior.js';

const LUME_ELEMENTS = [Scene, Element3D, AmbientLight, PointLight, Box, Sphere, Torus];

const SVG_NS = 'http://www.w3.org/2000/svg';
const HERO_TILT_MAX_DEG = 5.5;
const DRAG_THRESHOLD_PX = 6;
const THEME_LERP_MS = 280;
const RING_EASE = 0.14;
const MAX_VISIBLE_TAGS = 4;

const UPDATED_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const LANG_COLORS = Object.freeze({
  'C#': '#178600',
  'C++': '#38bdf8',
  C: '#94a3b8',
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Dart: '#00b4ab',
  Python: '#3572a5',
  Shell: '#89e051',
  HTML: '#e34c26',
  CSS: '#563d7c',
  CMake: '#2dd4bf',
});

const THEME_PALETTES = Object.freeze({
  dark: {
    ambientColor: '#7dd3fc',
    ambientIntensity: 0.55,
    keyColor: '#2dd4bf',
    keyIntensity: 680,
    rimColor: '#38bdf8',
    rimIntensity: 380,
    coreSphereColor: '#14b8a6',
    coreSphereOpacity: 0.24,
    coreTorusColor: '#38bdf8',
    coreTorusOpacity: 0.34,
    heroTorusColor: '#0d9488',
    heroTorusOpacity: 0.42,
    heroTorusRoughness: 0.65,
    heroTorusMetalness: 0.22,
    heroBoxColor: '#38bdf8',
    heroBoxOpacity: 0.34,
    heroBoxRoughness: 0.72,
    heroBoxMetalness: 0.18,
  },
  light: {
    ambientColor: '#e0f2fe',
    ambientIntensity: 0.95,
    keyColor: '#0d9488',
    keyIntensity: 480,
    rimColor: '#0284c7',
    rimIntensity: 260,
    coreSphereColor: '#0f766e',
    coreSphereOpacity: 0.18,
    coreTorusColor: '#0369a1',
    coreTorusOpacity: 0.26,
    heroTorusColor: '#0f766e',
    heroTorusOpacity: 0.26,
    heroTorusRoughness: 0.72,
    heroTorusMetalness: 0.15,
    heroBoxColor: '#0369a1',
    heroBoxOpacity: 0.22,
    heroBoxRoughness: 0.75,
    heroBoxMetalness: 0.12,
  },
});

/* --------------------------------------------------------------------------
 * Shared Helpers (URL safety, color math, DOM utilities, WebGL checks)
 * ------------------------------------------------------------------------ */

function safeHttpsUrl(rawUrl, requiredHost) {
  try {
    const parsed = new URL(String(rawUrl));
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    if (parsed.port) return null;
    if (requiredHost && parsed.hostname !== requiredHost) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

const FORBIDDEN_REPO_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function extractRepoKey(repoUrl) {
  const safe = safeHttpsUrl(repoUrl, 'github.com');
  if (!safe) return null;
  try {
    const parsed = new URL(safe);
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length !== 2) return null;
    const rawSlug = segments[1].replace(/\.git$/i, '');
    const key = rawSlug ? rawSlug.toLowerCase() : '';
    if (!key || FORBIDDEN_REPO_KEYS.has(key)) return null;
    return key;
  } catch {
    return null;
  }
}

function formatUpdatedDate(isoValue) {
  if (!isoValue || typeof isoValue !== 'string') return null;
  const parsed = new Date(isoValue);
  if (Number.isNaN(parsed.getTime())) return null;
  try {
    return `Updated ${UPDATED_DATE_FORMATTER.format(parsed)}`;
  } catch {
    return null;
  }
}

function normalizeTheme(theme) {
  return theme === 'light' ? 'light' : 'dark';
}

function hexToRgb(hex) {
  const clean = String(hex || '#000000').replace('#', '');
  const full = clean.length === 3
    ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function lerpNumber(a, b, t) {
  return a + (b - a) * t;
}

function lerpHex(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(lerpNumber(a.r, b.r, t));
  const g = Math.round(lerpNumber(a.g, b.g, t));
  const bl = Math.round(lerpNumber(a.b, b.b, t));
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function isWebGLAvailable() {
  try {
    if (typeof window === 'undefined' || !window.WebGLRenderingContext) return false;
    const probe = document.createElement('canvas');
    return Boolean(
      probe.getContext('webgl2') ||
      probe.getContext('webgl') ||
      probe.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

function ensureLumeDefined() {
  try {
    if (typeof customElements === 'undefined') return false;
    for (const Cls of LUME_ELEMENTS) {
      if (Cls?.elementName && !customElements.get(Cls.elementName)) {
        Cls.defineElement();
      }
    }
    return Boolean(customElements.get('lume-scene'));
  } catch {
    return false;
  }
}

function createLumeEl(tag, attrs = {}) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value !== undefined && value !== null) {
      el.setAttribute(key, String(value));
    }
  }
  return el;
}

const MAX_INIT_RAF_RETRIES = 5;

function applyRendererLimitsOnce(scene) {
  try {
    if (scene) {
      scene.backgroundOpacity = 0;
    }
    const renderer = scene?.glRenderer;
    if (!renderer) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (typeof renderer.setPixelRatio === 'function') {
      renderer.setPixelRatio(dpr);
    }
    if (typeof renderer.setClearColor === 'function') {
      renderer.setClearColor(0x000000, 0);
    }
    if (renderer.shadowMap) {
      renderer.shadowMap.enabled = false;
      renderer.shadowMap.autoUpdate = false;
    }
    return true;
  } catch {
    return false;
  }
}

function scheduleRendererLimits(state) {
  if (!state || state.disposed) return;
  let attempts = 0;
  const run = () => {
    state.rendererRaf = 0;
    if (state.disposed) return;
    if (applyRendererLimitsOnce(state.scene)) return;
    attempts += 1;
    if (attempts < MAX_INIT_RAF_RETRIES && typeof requestAnimationFrame === 'function') {
      state.rendererRaf = requestAnimationFrame(run);
    }
  };
  run();
}

function bindShadowCanvasOnce(scene, onLost) {
  const canvas = scene.shadowRoot?.querySelector('canvas');
  if (!canvas) return null;
  canvas.style.pointerEvents = 'none';
  const handler = () => {
    // Permanent Graceful Fallback: do NOT call e.preventDefault()
    onLost();
  };
  canvas.addEventListener('webglcontextlost', handler, { once: true });
  return { canvas, handler };
}

function scheduleBindShadowCanvas(state, onLost) {
  if (!state || state.disposed) return;
  let attempts = 0;
  const run = () => {
    state.canvasRaf = 0;
    if (state.disposed) return;
    const binding = bindShadowCanvasOnce(state.scene, onLost);
    if (binding) {
      state.canvasBinding = binding;
      return;
    }
    attempts += 1;
    if (attempts < MAX_INIT_RAF_RETRIES && typeof requestAnimationFrame === 'function') {
      state.canvasRaf = requestAnimationFrame(run);
    }
  };
  run();
}

function restoreDomNode(saved, fallbackParent) {
  if (!saved?.el) return;
  const targetParent = saved.parent?.isConnected ? saved.parent : fallbackParent;
  if (!targetParent) return;
  if (saved.nextSibling && saved.nextSibling.parentNode === targetParent) {
    targetParent.insertBefore(saved.el, saved.nextSibling);
  } else {
    targetParent.appendChild(saved.el);
  }
}

function createArrowSvg(size = 14) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M7 17L17 7M7 7h10v10');
  svg.appendChild(path);
  return svg;
}

function getTelemetryEntry(telemetryMap, repoUrl) {
  if (!telemetryMap || typeof telemetryMap !== 'object') return null;
  const key = extractRepoKey(repoUrl);
  if (!key) return null;
  if (!Object.prototype.hasOwnProperty.call(telemetryMap, key)) return null;
  const entry = telemetryMap[key];
  return entry && typeof entry === 'object' ? entry : null;
}

function renderTelemetrySlot(slotEl, project, telemetryMap) {
  slotEl.replaceChildren();
  const entry = getTelemetryEntry(telemetryMap, project.repoUrl);
  if (!entry) return;

  if (entry.language && typeof entry.language === 'string') {
    const langWrap = document.createElement('span');
    langWrap.className = 'telemetry-item';
    const dot = document.createElement('span');
    dot.className = 'telemetry-dot';
    dot.setAttribute('aria-hidden', 'true');
    const color = Object.prototype.hasOwnProperty.call(LANG_COLORS, entry.language)
      ? LANG_COLORS[entry.language]
      : null;
    if (color) {
      dot.style.backgroundColor = color;
    }
    const label = document.createElement('span');
    label.textContent = entry.language;
    langWrap.append(dot, label);
    slotEl.appendChild(langWrap);
  }

  const updatedText = formatUpdatedDate(entry.pushedAt);
  if (updatedText) {
    const updatedEl = document.createElement('span');
    updatedEl.className = 'telemetry-item telemetry-updated';
    updatedEl.textContent = updatedText;
    slotEl.appendChild(updatedEl);
  }

  const stars = Number(entry.stars);
  if (Number.isFinite(stars) && stars > 0) {
    const starsEl = document.createElement('span');
    starsEl.className = 'telemetry-item telemetry-stars';
    starsEl.textContent = `★ ${Math.floor(stars)}`;
    starsEl.setAttribute('aria-label', `${Math.floor(stars)} GitHub stars`);
    slotEl.appendChild(starsEl);
  }
}

function clonePalette(themeName) {
  return { ...THEME_PALETTES[normalizeTheme(themeName)] };
}

function interpolatePalette(from, to, t) {
  return {
    ambientColor: lerpHex(from.ambientColor, to.ambientColor, t),
    ambientIntensity: lerpNumber(from.ambientIntensity, to.ambientIntensity, t),
    keyColor: lerpHex(from.keyColor, to.keyColor, t),
    keyIntensity: lerpNumber(from.keyIntensity, to.keyIntensity, t),
    rimColor: lerpHex(from.rimColor, to.rimColor, t),
    rimIntensity: lerpNumber(from.rimIntensity, to.rimIntensity, t),
    coreSphereColor: lerpHex(from.coreSphereColor, to.coreSphereColor, t),
    coreSphereOpacity: lerpNumber(from.coreSphereOpacity, to.coreSphereOpacity, t),
    coreTorusColor: lerpHex(from.coreTorusColor, to.coreTorusColor, t),
    coreTorusOpacity: lerpNumber(from.coreTorusOpacity, to.coreTorusOpacity, t),
    heroTorusColor: lerpHex(from.heroTorusColor, to.heroTorusColor, t),
    heroTorusOpacity: lerpNumber(from.heroTorusOpacity, to.heroTorusOpacity, t),
    heroTorusRoughness: lerpNumber(from.heroTorusRoughness, to.heroTorusRoughness, t),
    heroTorusMetalness: lerpNumber(from.heroTorusMetalness, to.heroTorusMetalness, t),
    heroBoxColor: lerpHex(from.heroBoxColor, to.heroBoxColor, t),
    heroBoxOpacity: lerpNumber(from.heroBoxOpacity, to.heroBoxOpacity, t),
    heroBoxRoughness: lerpNumber(from.heroBoxRoughness, to.heroBoxRoughness, t),
    heroBoxMetalness: lerpNumber(from.heroBoxMetalness, to.heroBoxMetalness, t),
  };
}

function setMeshMaterial(el, color, opacity, roughness, metalness) {
  if (!el) return;
  el.setAttribute('color', color);
  el.setAttribute('material-opacity', opacity.toFixed(3));
  if (typeof roughness === 'number') el.setAttribute('roughness', roughness.toFixed(2));
  if (typeof metalness === 'number') el.setAttribute('metalness', metalness.toFixed(2));
  try {
    el.color = color;
    el.materialOpacity = opacity;
    if (typeof roughness === 'number') el.roughness = roughness;
    if (typeof metalness === 'number') el.metalness = metalness;
  } catch {
    // Attributes remain authoritative before upgrade
  }
}

function setLightProps(el, color, intensity) {
  if (!el) return;
  el.setAttribute('color', color);
  el.setAttribute('intensity', String(Math.round(intensity)));
  try {
    el.color = color;
    el.intensity = intensity;
  } catch {
    // Attributes remain authoritative before upgrade
  }
}

/* --------------------------------------------------------------------------
 * Module State
 * ------------------------------------------------------------------------ */

let currentTheme = 'dark';
let heroState = null;
let carouselState = null;

/* --------------------------------------------------------------------------
 * Scene 1: Hero — Spatial Glass Desk
 * ------------------------------------------------------------------------ */

function applyHeroPalette(state, p) {
  if (!state || state.disposed) return;
  setLightProps(state.ambientLight, p.ambientColor, p.ambientIntensity);
  setLightProps(state.keyLight, p.keyColor, p.keyIntensity);
  setLightProps(state.rimLight, p.rimColor, p.rimIntensity);
  setMeshMaterial(state.torus, p.heroTorusColor, p.heroTorusOpacity, p.heroTorusRoughness, p.heroTorusMetalness);
  setMeshMaterial(state.box, p.heroBoxColor, p.heroBoxOpacity, p.heroBoxRoughness, p.heroBoxMetalness);
}

function updateHeroLayout(state) {
  if (!state || state.disposed) return;
  const width = state.container.clientWidth || 420;
  const stageSize = clamp(width, 320, 440);
  const portraitSize = Math.round(clamp(stageSize * 0.72, 240, 316));
  const codeWidth = Math.round(clamp(stageSize * 0.94, 300, 404));
  const codeHeight = 170;

  state.portraitNode.setAttribute('size', `${portraitSize} ${portraitSize} 0`);
  state.portraitNode.setAttribute('position', `0 -36 16`);
  state.codeNode.setAttribute('size', `${codeWidth} ${codeHeight} 0`);
  state.codeNode.setAttribute('position', `12 138 56`);
  state.torus.setAttribute('size', `${Math.round(portraitSize * 0.76)} ${Math.round(portraitSize * 0.76)} 24`);
  state.box.setAttribute('size', `60 60 60`);
}

function stopHeroMotor(state) {
  if (state.motorTask) {
    try {
      Motor.removeRenderTask(state.motorTask);
    } catch {
      // Ignore if already removed
    }
    state.motorTask = null;
  }
}

function startHeroMotor(state) {
  if (!state || state.disposed || state.paused || state.motorTask) return;
  state.motorTask = Motor.addRenderTask(() => {
    if (state.disposed || state.paused) {
      stopHeroMotor(state);
      return false;
    }

    // Smooth cursor-tracked tilt (clamped ±5.5° max) and key light
    state.curRotX = lerpNumber(state.curRotX, state.targetRotX, 0.1);
    state.curRotY = lerpNumber(state.curRotY, state.targetRotY, 0.1);
    state.curLightX = lerpNumber(state.curLightX, state.targetLightX, 0.12);
    state.curLightY = lerpNumber(state.curLightY, state.targetLightY, 0.12);

    state.deskRig.setAttribute(
      'rotation',
      `${state.curRotX.toFixed(2)} ${state.curRotY.toFixed(2)} 0`
    );
    state.keyLight.setAttribute(
      'position',
      `${state.curLightX.toFixed(1)} ${state.curLightY.toFixed(1)} 280`
    );

    // Subtle non-distracting ambient drift on negative-Z depth accents
    state.accentAngle = (state.accentAngle + 0.14) % 360;
    state.torus.setAttribute('rotation', `18 ${(state.accentAngle * 0.6).toFixed(2)} ${(state.accentAngle * 0.25).toFixed(2)}`);
    state.box.setAttribute('rotation', `${(22 + Math.sin(state.accentAngle * 0.02) * 8).toFixed(2)} ${(state.accentAngle * 0.8).toFixed(2)} 14`);

    return true;
  });
}

export function initHeroScene(opts = {}) {
  const { container, restoreParent, theme, onContextLost } = opts;
  if (!container || !(container instanceof HTMLElement)) {
    return { ok: false, reason: 'invalid-container' };
  }

  // Idempotent when called again on same live container
  if (heroState && !heroState.disposed && heroState.container === container) {
    if (theme) updateTheme(theme);
    return { ok: true };
  }

  // Clean replacement on a different container
  if (heroState) {
    destroyHero();
  }

  if (!isWebGLAvailable() || !ensureLumeDefined()) {
    return { ok: false, reason: 'webgl-unavailable' };
  }

  const originParent = restoreParent || container.querySelector('.portrait-stage');
  const portraitEl = container.querySelector('.portrait-frame') || originParent?.querySelector('.portrait-frame');
  const codeCardEl = container.querySelector('.code-card') || originParent?.querySelector('.code-card');

  if (!originParent || !portraitEl || !codeCardEl) {
    return { ok: false, reason: 'invalid-container' };
  }

  currentTheme = normalizeTheme(theme ?? currentTheme);
  const initialPalette = clonePalette(currentTheme);

  // Capture exact restore metadata before re-parenting
  const savedPortrait = {
    el: portraitEl,
    parent: portraitEl.parentNode,
    nextSibling: portraitEl.nextSibling,
    margin: portraitEl.style.margin,
  };
  const savedCodeCard = {
    el: codeCardEl,
    parent: codeCardEl.parentNode,
    nextSibling: codeCardEl.nextSibling,
    margin: codeCardEl.style.margin,
    marginTop: codeCardEl.style.marginTop,
    marginLeft: codeCardEl.style.marginLeft,
    marginRight: codeCardEl.style.marginRight,
  };

  const scene = createLumeEl('lume-scene', {
    webgl: 'true',
    'shadowmap-type': 'none',
    perspective: '1000',
    'swap-layers': 'true',
    'background-opacity': '0',
  });

  const ambientLight = createLumeEl('lume-ambient-light', {
    color: initialPalette.ambientColor,
    intensity: String(initialPalette.ambientIntensity),
    'cast-shadow': 'false',
    'aria-hidden': 'true',
  });

  const keyLight = createLumeEl('lume-point-light', {
    color: initialPalette.keyColor,
    intensity: String(Math.round(initialPalette.keyIntensity)),
    'cast-shadow': 'false',
    'align-point': '0.5 0.5 0.5',
    position: '120 -90 280',
    'aria-hidden': 'true',
  });

  const rimLight = createLumeEl('lume-point-light', {
    color: initialPalette.rimColor,
    intensity: String(Math.round(initialPalette.rimIntensity)),
    'cast-shadow': 'false',
    'align-point': '0.5 0.5 0.5',
    position: '-220 140 -60',
    'aria-hidden': 'true',
  });

  const deskRig = createLumeEl('lume-element3d', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '0 0 0',
    rotation: '0 0 0',
  });

  // Negative-Z WebGL matte/satin accents (NO duplicate metric chips)
  const torus = createLumeEl('lume-torus', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '-115 -105 -125',
    rotation: '18 24 0',
    size: '216 216 24',
    'tube-thickness': '0.045',
    color: initialPalette.heroTorusColor,
    'material-opacity': initialPalette.heroTorusOpacity.toFixed(3),
    roughness: initialPalette.heroTorusRoughness.toFixed(2),
    metalness: initialPalette.heroTorusMetalness.toFixed(2),
    'cast-shadow': 'false',
    'receive-shadow': 'false',
    'aria-hidden': 'true',
  });

  const box = createLumeEl('lume-box', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '138 22 -168',
    rotation: '22 -30 14',
    size: '60 60 60',
    color: initialPalette.heroBoxColor,
    'material-opacity': initialPalette.heroBoxOpacity.toFixed(3),
    roughness: initialPalette.heroBoxRoughness.toFixed(2),
    metalness: initialPalette.heroBoxMetalness.toFixed(2),
    'cast-shadow': 'false',
    'receive-shadow': 'false',
    'aria-hidden': 'true',
  });

  const portraitNode = createLumeEl('lume-element3d', {
    class: 'hero-portrait-mount',
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '0 -36 16',
    size: '300 300 0',
  });

  const codeNode = createLumeEl('lume-element3d', {
    class: 'hero-code-mount',
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '12 138 56',
    size: '390 170 0',
  });

  // Re-parent existing loaded DOM nodes (zero <img> clone or re-fetch)
  portraitEl.style.margin = '0';
  codeCardEl.style.margin = '0';
  portraitNode.appendChild(portraitEl);
  codeNode.appendChild(codeCardEl);

  deskRig.append(torus, box, portraitNode, codeNode);
  scene.append(ambientLight, keyLight, rimLight, deskRig);
  container.classList.add('is-lume-mounted');
  container.appendChild(scene);

  const state = {
    disposed: false,
    paused: false,
    container,
    originParent,
    scene,
    ambientLight,
    keyLight,
    rimLight,
    deskRig,
    torus,
    box,
    portraitNode,
    codeNode,
    savedPortrait,
    savedCodeCard,
    palette: initialPalette,
    themeRaf: 0,
    rendererRaf: 0,
    canvasRaf: 0,
    canvasBinding: null,
    motorTask: null,
    resizeObserver: null,
    pointerTarget: container.closest('.hero') || container,
    onPointerMove: null,
    onPointerLeave: null,
    onContextLost: typeof onContextLost === 'function' ? onContextLost : null,
    curRotX: 0,
    curRotY: 0,
    targetRotX: 0,
    targetRotY: 0,
    curLightX: 120,
    curLightY: -90,
    targetLightX: 120,
    targetLightY: -90,
    accentAngle: 0,
  };

  heroState = state;
  updateHeroLayout(state);
  scheduleRendererLimits(state);

  const handleLost = () => {
    if (state.disposed) return;
    const cb = state.onContextLost;
    destroyHero();
    if (cb) cb('hero');
  };

  scheduleBindShadowCanvas(state, handleLost);

  state.onPointerMove = (event) => {
    if (state.disposed || state.paused) return;
    const rect = state.pointerTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) * 2 - 1;
    const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) * 2 - 1;
    // Clamp tilt to ±5.5° max so EngineerProfile.cs remains crisp
    state.targetRotY = nx * HERO_TILT_MAX_DEG;
    state.targetRotX = -ny * HERO_TILT_MAX_DEG;
    state.targetLightX = nx * 240;
    state.targetLightY = ny * 180;
  };

  state.onPointerLeave = () => {
    if (state.disposed) return;
    state.targetRotX = 0;
    state.targetRotY = 0;
    state.targetLightX = 120;
    state.targetLightY = -90;
  };

  state.pointerTarget.addEventListener('pointermove', state.onPointerMove, { passive: true });
  state.pointerTarget.addEventListener('pointerleave', state.onPointerLeave, { passive: true });

  if (typeof ResizeObserver === 'function') {
    state.resizeObserver = new ResizeObserver(() => {
      updateHeroLayout(state);
    });
    state.resizeObserver.observe(container);
  }

  startHeroMotor(state);
  return { ok: true };
}

export function setHeroPaused(paused) {
  if (!heroState || heroState.disposed) return;
  heroState.paused = Boolean(paused);
  if (heroState.paused) {
    stopHeroMotor(heroState);
  } else {
    startHeroMotor(heroState);
  }
}

export function destroyHero() {
  const state = heroState;
  if (!state || state.disposed) return;
  // Step 1: mark disposed & detach module pointer immediately (recursive-safe)
  state.disposed = true;
  heroState = null;

  // Step 2: remove all listeners & ResizeObserver
  if (state.pointerTarget && state.onPointerMove) {
    state.pointerTarget.removeEventListener('pointermove', state.onPointerMove);
  }
  if (state.pointerTarget && state.onPointerLeave) {
    state.pointerTarget.removeEventListener('pointerleave', state.onPointerLeave);
  }
  if (state.canvasBinding) {
    state.canvasBinding.canvas.removeEventListener('webglcontextlost', state.canvasBinding.handler);
    state.canvasBinding = null;
  }
  if (state.resizeObserver) {
    state.resizeObserver.disconnect();
    state.resizeObserver = null;
  }

  // Step 3: remove Motor tasks & cancel rAFs
  stopHeroMotor(state);
  if (state.themeRaf) cancelAnimationFrame(state.themeRaf);
  if (state.rendererRaf) cancelAnimationFrame(state.rendererRaf);
  if (state.canvasRaf) cancelAnimationFrame(state.canvasRaf);

  // Step 4: restore original DOM nodes, exact order & margins and remove <lume-scene>
  const { savedPortrait, savedCodeCard, originParent, container, scene } = state;
  if (savedCodeCard?.el) {
    savedCodeCard.el.style.margin = savedCodeCard.margin || '';
    savedCodeCard.el.style.marginTop = savedCodeCard.marginTop || '';
    savedCodeCard.el.style.marginLeft = savedCodeCard.marginLeft || '';
    savedCodeCard.el.style.marginRight = savedCodeCard.marginRight || '';
    restoreDomNode(savedCodeCard, originParent);
  }
  if (savedPortrait?.el) {
    savedPortrait.el.style.margin = savedPortrait.margin || '';
    restoreDomNode(savedPortrait, originParent);
  }
  container.classList.remove('is-lume-mounted');

  // Step 5: dispose renderer strictly after step 2 & detach scene
  const renderer = scene?.glRenderer;
  scene?.remove();
  try {
    renderer?.dispose?.();
  } catch {
    // Ignore disposal errors on already-lost context
  }
}

/* --------------------------------------------------------------------------
 * Scene 2: Projects — 3D Orbital Project Carousel (No Auto-Orbit)
 * ------------------------------------------------------------------------ */

function applyCarouselPalette(state, p) {
  if (!state || state.disposed) return;
  setLightProps(state.ambientLight, p.ambientColor, p.ambientIntensity);
  setLightProps(state.keyLight, p.keyColor, p.keyIntensity);
  setLightProps(state.rimLight, p.rimColor, p.rimIntensity);
  setMeshMaterial(state.coreSphere, p.coreSphereColor, p.coreSphereOpacity, 0.78, 0.1);
  setMeshMaterial(state.coreTorus, p.coreTorusColor, p.coreTorusOpacity, 0.7, 0.18);
}

function getCarouselResult(state) {
  const count = state ? state.projects.length : 0;
  if (!state || count === 0) {
    return { activeIndex: -1, count: 0, project: null };
  }
  const activeIndex = clamp(state.activeIndex, 0, count - 1);
  return {
    activeIndex,
    count,
    project: state.projects[activeIndex] || null,
  };
}

function circularDistance(i, active, count) {
  if (count <= 1) return 0;
  if (count === 2) return i === active ? 0 : 1;
  const diff = Math.abs(i - active);
  return Math.min(diff, count - diff);
}

function computeTargetAngle(state) {
  const count = state.projects.length;
  if (count <= 1) return 0;
  if (count === 2) {
    // Dual front arc: index 0 -> +30°, index 1 -> -30°
    return state.activeIndex === 0 ? 30 : -30;
  }
  return -state.activeIndex * (360 / count);
}

function normalizeAngleDelta(target, current) {
  let delta = ((target - current + 540) % 360) - 180;
  if (delta < -180) delta += 360;
  return delta;
}

function applyCarouselLayout(state) {
  if (!state || state.disposed) return;
  const stageW = state.container.clientWidth || 720;
  const stageH = state.container.clientHeight || 460;
  const cardW = Math.round(clamp(stageW * 0.68, 260, 390));
  const cardH = Math.round(clamp(stageH - 64, 340, 392));
  const count = state.projects.length;

  state.cardWidth = cardW;
  state.cardHeight = cardH;
  state.container.classList.toggle('is-single', count <= 1);

  // Soft WebGL core stays strictly smaller than the front monolith footprint
  const coreSize = Math.round(Math.min(cardW * 0.42, 148));
  const haloSize = Math.round(Math.min(cardW * 0.62, 214));
  state.coreSphere.setAttribute('size', `${coreSize} ${coreSize} ${coreSize}`);
  state.coreTorus.setAttribute('size', `${haloSize} ${haloSize} 10`);

  if (count === 0) {
    state.coreGroup.setAttribute('visible', 'false');
    state.radius = 0;
    return;
  }

  state.coreGroup.setAttribute('visible', 'true');

  if (count === 1) {
    state.radius = 0;
    state.coreGroup.setAttribute('position', '0 0 -180');
    const item = state.items[0];
    if (item) {
      item.node.setAttribute('size', `${cardW} ${cardH} 0`);
      item.node.setAttribute('position', '0 0 90');
      item.node.setAttribute('rotation', '0 0 0');
    }
    return;
  }

  if (count === 2) {
    const dualRadius = Math.round(clamp(cardW * 0.88, 250, 340));
    state.radius = dualRadius;
    state.coreGroup.setAttribute('position', '0 0 -150');
    const angles = [-30, 30];
    state.items.forEach((item, i) => {
      const deg = angles[i];
      const rad = (deg * Math.PI) / 180;
      const x = Math.sin(rad) * dualRadius;
      const z = Math.cos(rad) * dualRadius - dualRadius * 0.78;
      item.node.setAttribute('size', `${cardW} ${cardH} 0`);
      item.node.setAttribute('position', `${x.toFixed(1)} 0 ${z.toFixed(1)}`);
      item.node.setAttribute('rotation', `0 ${deg} 0`);
    });
    return;
  }

  // 3+ card full cylinder
  const minRing = (cardW + 44) / (2 * Math.sin(Math.PI / count));
  const radius = Math.round(clamp(Math.max(cardW * 0.9, minRing), 260, 470));
  state.radius = radius;
  state.coreGroup.setAttribute('position', `0 0 ${Math.round(-radius * 0.25)}`);

  const stepDeg = 360 / count;
  state.items.forEach((item, i) => {
    const deg = i * stepDeg;
    const rad = (deg * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    item.node.setAttribute('size', `${cardW} ${cardH} 0`);
    item.node.setAttribute('position', `${x.toFixed(1)} 0 ${z.toFixed(1)}`);
    item.node.setAttribute('rotation', `0 ${deg.toFixed(2)} 0`);
  });

  // Shift ring center back so front monolith stays crisp near z ≈ 40
  state.ring.setAttribute('position', `0 0 ${Math.round(-radius + 44)}`);
}

function syncMonolithStates(state) {
  const count = state.projects.length;
  state.items.forEach((item, i) => {
    const dist = circularDistance(i, state.activeIndex, count);
    const card = item.card;
    const isActive = dist === 0;
    const isFlank = dist === 1;

    card.classList.toggle('is-active', isActive);
    card.classList.toggle('is-flank', !isActive && isFlank);
    card.classList.toggle('is-rear', !isActive && !isFlank);

    if (isActive) {
      card.removeAttribute('aria-hidden');
      card.inert = false;
      item.node.style.zIndex = '10';
    } else {
      card.setAttribute('aria-hidden', 'true');
      card.inert = true;
      item.node.style.zIndex = isFlank ? '5' : '1';
    }
  });
}

function stopCarouselAnimation(state) {
  if (state.ringRaf) {
    cancelAnimationFrame(state.ringRaf);
    state.ringRaf = 0;
  }
  if (state.motorTask) {
    try {
      Motor.removeRenderTask(state.motorTask);
    } catch {
      // Ignore
    }
    state.motorTask = null;
  }
}

function applyRingRotation(state) {
  const count = state.projects.length;
  if (count <= 1) {
    state.ring.setAttribute('rotation', '0 0 0');
    state.ring.setAttribute('position', '0 0 0');
    return;
  }
  if (count === 2) {
    // Keep front-angled dual arc centered smoothly around active card
    state.ring.setAttribute('position', '0 0 20');
    state.ring.setAttribute('rotation', `0 ${state.currentAngle.toFixed(2)} 0`);
    return;
  }
  state.ring.setAttribute('rotation', `0 ${state.currentAngle.toFixed(2)} 0`);
}

function animateRingToTarget(state, immediate = false) {
  if (!state || state.disposed) return;
  if (immediate || state.paused) {
    state.currentAngle = state.targetAngle;
    applyRingRotation(state);
    return;
  }
  if (state.ringRaf) return;

  const tick = () => {
    if (state.disposed || state.paused) {
      state.ringRaf = 0;
      return;
    }
    const delta = state.projects.length >= 3
      ? normalizeAngleDelta(state.targetAngle, state.currentAngle)
      : state.targetAngle - state.currentAngle;

    if (Math.abs(delta) < 0.08) {
      state.currentAngle = state.targetAngle;
      applyRingRotation(state);
      state.ringRaf = 0;
      return;
    }

    state.currentAngle += delta * RING_EASE;
    applyRingRotation(state);
    state.ringRaf = requestAnimationFrame(tick);
  };

  state.ringRaf = requestAnimationFrame(tick);
}

function startCarouselCoreIdle(state) {
  // WCAG 2.2.2: NO Auto-Orbit of project monoliths!
  // Only subtle, non-disruptive WebGL wireframe core shimmer when visible and unpaused.
  if (!state || state.disposed || state.paused || state.motorTask) return;
  state.motorTask = Motor.addRenderTask(() => {
    if (state.disposed || state.paused) {
      if (state.motorTask) {
        try { Motor.removeRenderTask(state.motorTask); } catch { /* ignore */ }
        state.motorTask = null;
      }
      return false;
    }
    state.coreAngle = (state.coreAngle + 0.12) % 360;
    state.coreSphere.setAttribute('rotation', `12 ${state.coreAngle.toFixed(2)} 0`);
    state.coreTorus.setAttribute('rotation', `66 ${(state.coreAngle * 0.45).toFixed(2)} ${(state.coreAngle * 0.7).toFixed(2)}`);
    return true;
  });
}

function buildMonolithCard(state, project, telemetryMap) {
  const card = document.createElement('article');
  card.className = 'carousel-monolith';
  card.setAttribute('data-project-id', project.id);

  // Top meta row
  const top = document.createElement('div');
  top.className = 'project-card-top';
  const meta = document.createElement('span');
  meta.className = 'project-meta';
  meta.textContent = project.categoryLabel;
  top.appendChild(meta);

  if (project.featured) {
    const feat = document.createElement('span');
    feat.className = 'project-featured-tag';
    feat.textContent = 'Featured';
    top.appendChild(feat);
  }
  card.appendChild(top);

  // Title & Summary
  const title = document.createElement('h3');
  title.className = 'project-title';
  title.textContent = project.title;
  card.appendChild(title);

  const desc = document.createElement('p');
  desc.className = 'project-desc';
  desc.textContent = project.summary;
  card.appendChild(desc);

  // Reserved min-height: 24px telemetry row
  const telemetrySlot = document.createElement('div');
  telemetrySlot.className = 'project-telemetry monolith-telemetry';
  telemetrySlot.setAttribute('data-telemetry-slot', project.id);
  renderTelemetrySlot(telemetrySlot, project, telemetryMap);
  card.appendChild(telemetrySlot);

  // Capped tags (max 4 + "+N more" pill)
  const tagsWrap = document.createElement('div');
  tagsWrap.className = 'project-tags';
  const tags = Array.isArray(project.tags) ? project.tags : [];
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  for (const tag of visibleTags) {
    const chip = document.createElement('span');
    chip.className = 'project-tag';
    chip.textContent = tag;
    tagsWrap.appendChild(chip);
  }
  const hiddenCount = tags.length - visibleTags.length;
  if (hiddenCount > 0) {
    const more = document.createElement('span');
    more.className = 'project-tag-more';
    more.textContent = `+${hiddenCount} more`;
    tagsWrap.appendChild(more);
  }
  card.appendChild(tagsWrap);

  // Footer actions (safeHttpsUrl defense-in-depth + accessible Details button)
  const actions = document.createElement('div');
  actions.className = 'project-actions';

  const safeHref = safeHttpsUrl(project.repoUrl, 'github.com');
  if (safeHref) {
    const repoLink = document.createElement('a');
    repoLink.className = 'project-link';
    repoLink.href = safeHref;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    const label = document.createElement('span');
    label.textContent = 'Source';
    repoLink.append(label, createArrowSvg(14));
    actions.appendChild(repoLink);
  }

  const detailsBtn = document.createElement('button');
  detailsBtn.type = 'button';
  detailsBtn.className = 'details-btn';
  detailsBtn.setAttribute('data-open-modal', project.id);
  detailsBtn.textContent = 'Details →';
  detailsBtn.addEventListener('click', (event) => {
    if (state.suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (state.onOpenModal) {
      state.onOpenModal(project.id, detailsBtn);
    }
  });
  actions.appendChild(detailsBtn);
  card.appendChild(actions);

  return { card, telemetrySlot };
}

function patchTelemetryInPlace(state, projects, telemetryMap) {
  state.projects = projects.slice();
  state.telemetryMap = telemetryMap || null;
  state.items.forEach((item, i) => {
    renderTelemetrySlot(item.telemetrySlot, state.projects[i], state.telemetryMap);
  });
}

function rebuildCarouselRing(state, projects, telemetryMap, preferredIndex = 0) {
  state.ring.replaceChildren();
  state.items = [];
  state.projects = Array.isArray(projects) ? projects.slice() : [];
  state.telemetryMap = telemetryMap || null;

  const count = state.projects.length;
  state.activeIndex = count > 0 ? clamp(preferredIndex, 0, count - 1) : -1;

  state.projects.forEach((project) => {
    const node = createLumeEl('lume-element3d', {
      class: 'carousel-monolith-node',
      'align-point': '0.5 0.5 0.5',
      'mount-point': '0.5 0.5 0.5',
    });
    const { card, telemetrySlot } = buildMonolithCard(state, project, state.telemetryMap);
    node.appendChild(card);
    state.ring.appendChild(node);
    state.items.push({ id: project.id, node, card, telemetrySlot });
  });

  applyCarouselLayout(state);
  syncMonolithStates(state);
  state.targetAngle = computeTargetAngle(state);
  state.currentAngle = state.targetAngle;
  applyRingRotation(state);
}

function emitActiveChange(state) {
  if (!state || state.disposed || !state.onActiveChange) return;
  state.onActiveChange(getCarouselResult(state));
}

export function initCarouselScene(opts = {}) {
  const {
    container,
    projects = [],
    telemetryMap = null,
    theme,
    initialIndex = 0,
    onActiveChange,
    onOpenModal,
    onContextLost,
  } = opts;

  if (!container || !(container instanceof HTMLElement)) {
    return { ok: false, reason: 'invalid-container' };
  }

  // Idempotent when called again on same live container
  if (carouselState && !carouselState.disposed && carouselState.container === container) {
    if (theme) updateTheme(theme);
    updateProjects(projects, telemetryMap);
    return { ok: true };
  }

  if (carouselState) {
    destroyCarousel();
  }

  if (!isWebGLAvailable() || !ensureLumeDefined()) {
    return { ok: false, reason: 'webgl-unavailable' };
  }

  currentTheme = normalizeTheme(theme ?? currentTheme);
  const initialPalette = clonePalette(currentTheme);

  const scene = createLumeEl('lume-scene', {
    webgl: 'true',
    'shadowmap-type': 'none',
    perspective: '1100',
    'swap-layers': 'true',
    'background-opacity': '0',
  });
  scene.style.touchAction = 'pan-y';

  const ambientLight = createLumeEl('lume-ambient-light', {
    color: initialPalette.ambientColor,
    intensity: String(initialPalette.ambientIntensity),
    'cast-shadow': 'false',
    'aria-hidden': 'true',
  });

  const keyLight = createLumeEl('lume-point-light', {
    color: initialPalette.keyColor,
    intensity: String(Math.round(initialPalette.keyIntensity)),
    'cast-shadow': 'false',
    'align-point': '0.5 0.5 0.5',
    position: '180 -140 340',
    'aria-hidden': 'true',
  });

  const rimLight = createLumeEl('lume-point-light', {
    color: initialPalette.rimColor,
    intensity: String(Math.round(initialPalette.rimIntensity)),
    'cast-shadow': 'false',
    'align-point': '0.5 0.5 0.5',
    position: '-240 120 -80',
    'aria-hidden': 'true',
  });

  const coreGroup = createLumeEl('lume-element3d', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '0 0 -100',
    'aria-hidden': 'true',
  });

  const coreSphere = createLumeEl('lume-sphere', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    size: '140 140 140',
    wireframe: 'true',
    color: initialPalette.coreSphereColor,
    'material-opacity': initialPalette.coreSphereOpacity.toFixed(3),
    roughness: '0.78',
    metalness: '0.10',
    'cast-shadow': 'false',
    'receive-shadow': 'false',
  });

  const coreTorus = createLumeEl('lume-torus', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    size: '204 204 10',
    'tube-thickness': '0.02',
    rotation: '66 0 0',
    color: initialPalette.coreTorusColor,
    'material-opacity': initialPalette.coreTorusOpacity.toFixed(3),
    roughness: '0.70',
    metalness: '0.18',
    'cast-shadow': 'false',
    'receive-shadow': 'false',
  });

  coreGroup.append(coreSphere, coreTorus);

  const ring = createLumeEl('lume-element3d', {
    'align-point': '0.5 0.5 0.5',
    'mount-point': '0.5 0.5 0.5',
    position: '0 0 0',
    rotation: '0 0 0',
  });

  scene.append(ambientLight, keyLight, rimLight, coreGroup, ring);
  container.replaceChildren(scene);

  const state = {
    disposed: false,
    paused: false,
    container,
    scene,
    ambientLight,
    keyLight,
    rimLight,
    coreGroup,
    coreSphere,
    coreTorus,
    ring,
    projects: [],
    items: [],
    telemetryMap,
    activeIndex: 0,
    radius: 360,
    cardWidth: 340,
    cardHeight: 370,
    currentAngle: 0,
    targetAngle: 0,
    coreAngle: 0,
    palette: initialPalette,
    themeRaf: 0,
    ringRaf: 0,
    rendererRaf: 0,
    canvasRaf: 0,
    canvasBinding: null,
    motorTask: null,
    resizeObserver: null,
    onActiveChange: typeof onActiveChange === 'function' ? onActiveChange : null,
    onOpenModal: typeof onOpenModal === 'function' ? onOpenModal : null,
    onContextLost: typeof onContextLost === 'function' ? onContextLost : null,
    // Drag state
    pointerId: null,
    dragStartX: 0,
    dragStartY: 0,
    dragStartAngle: 0,
    dragging: false,
    suppressClick: false,
    clickResetTimer: 0,
    onPointerDown: null,
    onPointerMove: null,
    onPointerUp: null,
    onPointerCancel: null,
  };

  carouselState = state;
  rebuildCarouselRing(state, projects, telemetryMap, initialIndex);
  scheduleRendererLimits(state);

  const handleLost = () => {
    if (state.disposed) return;
    const cb = state.onContextLost;
    destroyCarousel();
    if (cb) cb('carousel');
  };

  scheduleBindShadowCanvas(state, handleLost);

  state.onPointerDown = (event) => {
    if (state.disposed || state.paused || state.projects.length <= 1) return;
    if (event.button !== undefined && event.button !== 0) return;
    state.pointerId = event.pointerId;
    state.dragStartX = event.clientX;
    state.dragStartY = event.clientY;
    state.dragStartAngle = state.currentAngle;
    state.dragging = false;
    state.suppressClick = false;
  };

  state.onPointerMove = (event) => {
    if (state.disposed || state.paused || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.dragStartX;
    const dy = event.clientY - state.dragStartY;

    if (!state.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      // Preserve vertical scrolling on touch devices
      if (Math.abs(dy) > Math.abs(dx)) {
        state.pointerId = null;
        return;
      }
      state.dragging = true;
      state.suppressClick = true;
      container.classList.add('is-dragging');
      stopCarouselAnimation(state);
      try {
        container.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if capture unsupported
      }
    }

    const degreesPerPx = 120 / Math.max(container.clientWidth || 360, 260);
    if (state.projects.length === 2) {
      state.currentAngle = clamp(state.dragStartAngle + dx * degreesPerPx, -48, 48);
    } else {
      state.currentAngle = state.dragStartAngle + dx * degreesPerPx;
    }
    applyRingRotation(state);
  };

  const endDrag = (event) => {
    if (state.pointerId !== event.pointerId) return;
    const wasDragging = state.dragging;
    const dx = event.clientX - state.dragStartX;
    state.pointerId = null;
    state.dragging = false;
    container.classList.remove('is-dragging');

    try {
      if (container.hasPointerCapture?.(event.pointerId)) {
        container.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }

    if (!wasDragging) return;

    const count = state.projects.length;
    if (count === 2) {
      if (dx < -36) state.activeIndex = 1;
      else if (dx > 36) state.activeIndex = 0;
    } else if (count >= 3) {
      const stepDeg = 360 / count;
      const rawIdx = Math.round(-state.currentAngle / stepDeg);
      state.activeIndex = ((rawIdx % count) + count) % count;
    }

    state.targetAngle = computeTargetAngle(state);
    syncMonolithStates(state);
    animateRingToTarget(state);
    startCarouselCoreIdle(state);
    emitActiveChange(state);

    // Clear click suppression after current event turn
    if (state.clickResetTimer) clearTimeout(state.clickResetTimer);
    state.clickResetTimer = setTimeout(() => {
      state.clickResetTimer = 0;
      if (!state.disposed) state.suppressClick = false;
    }, 0);
  };

  state.onPointerUp = endDrag;
  state.onPointerCancel = endDrag;

  container.addEventListener('pointerdown', state.onPointerDown);
  container.addEventListener('pointermove', state.onPointerMove);
  container.addEventListener('pointerup', state.onPointerUp);
  container.addEventListener('pointercancel', state.onPointerCancel);

  if (typeof ResizeObserver === 'function') {
    state.resizeObserver = new ResizeObserver(() => {
      applyCarouselLayout(state);
      applyRingRotation(state);
    });
    state.resizeObserver.observe(container);
  }

  startCarouselCoreIdle(state);
  emitActiveChange(state);
  return { ok: true };
}

export function updateProjects(projects = [], telemetryMap = null) {
  const state = carouselState;
  if (!state || state.disposed) {
    return { activeIndex: -1, count: 0, project: null };
  }

  const nextList = Array.isArray(projects) ? projects : [];
  const sameOrder =
    nextList.length === state.projects.length &&
    nextList.every((p, idx) => p && state.projects[idx] && p.id === state.projects[idx].id);

  if (sameOrder) {
    // In-place telemetry badge patching preserves DOM nodes & modal focus restoration
    patchTelemetryInPlace(state, nextList, telemetryMap);
    return getCarouselResult(state);
  }

  rebuildCarouselRing(state, nextList, telemetryMap, 0);
  const result = getCarouselResult(state);
  emitActiveChange(state);
  return result;
}

export function stepCarousel(delta = 0) {
  const state = carouselState;
  if (!state || state.disposed || state.projects.length === 0) {
    return { activeIndex: -1, count: 0, project: null };
  }

  const count = state.projects.length;
  const step = Number(delta) || 0;
  if (count === 1 || step === 0) {
    return getCarouselResult(state);
  }

  if (count === 2) {
    state.activeIndex = clamp(state.activeIndex + step, 0, 1);
  } else {
    state.activeIndex = ((state.activeIndex + step) % count + count) % count;
  }

  state.targetAngle = computeTargetAngle(state);
  syncMonolithStates(state);
  animateRingToTarget(state);
  const result = getCarouselResult(state);
  emitActiveChange(state);
  return result;
}

export function goToProject(index = 0) {
  const state = carouselState;
  if (!state || state.disposed || state.projects.length === 0) {
    return { activeIndex: -1, count: 0, project: null };
  }

  state.activeIndex = clamp(Math.floor(Number(index) || 0), 0, state.projects.length - 1);
  state.targetAngle = computeTargetAngle(state);
  syncMonolithStates(state);
  animateRingToTarget(state);
  const result = getCarouselResult(state);
  emitActiveChange(state);
  return result;
}

export function setCarouselPaused(paused) {
  if (!carouselState || carouselState.disposed) return;
  carouselState.paused = Boolean(paused);
  if (carouselState.paused) {
    stopCarouselAnimation(carouselState);
  } else {
    animateRingToTarget(carouselState);
    startCarouselCoreIdle(carouselState);
  }
}

export function destroyCarousel() {
  const state = carouselState;
  if (!state || state.disposed) return;
  // Step 1: mark disposed & detach module pointer (recursive-safe)
  state.disposed = true;
  carouselState = null;

  // Step 2: remove listeners & ResizeObserver
  const { container, scene } = state;
  if (container) {
    if (state.onPointerDown) container.removeEventListener('pointerdown', state.onPointerDown);
    if (state.onPointerMove) container.removeEventListener('pointermove', state.onPointerMove);
    if (state.onPointerUp) container.removeEventListener('pointerup', state.onPointerUp);
    if (state.onPointerCancel) container.removeEventListener('pointercancel', state.onPointerCancel);
    container.classList.remove('is-dragging', 'is-single');
  }
  if (state.canvasBinding) {
    state.canvasBinding.canvas.removeEventListener('webglcontextlost', state.canvasBinding.handler);
    state.canvasBinding = null;
  }
  if (state.resizeObserver) {
    state.resizeObserver.disconnect();
    state.resizeObserver = null;
  }

  // Step 3: remove Motor tasks, cancel rAFs & timers
  stopCarouselAnimation(state);
  if (state.themeRaf) cancelAnimationFrame(state.themeRaf);
  if (state.rendererRaf) cancelAnimationFrame(state.rendererRaf);
  if (state.canvasRaf) cancelAnimationFrame(state.canvasRaf);
  if (state.clickResetTimer) {
    clearTimeout(state.clickResetTimer);
    state.clickResetTimer = 0;
  }

  // Step 4: remove <lume-scene>
  const renderer = scene?.glRenderer;
  scene?.remove();

  // Step 5: dispose renderer strictly after step 2
  try {
    renderer?.dispose?.();
  } catch {
    // Ignore disposal errors on already-lost context
  }
}

/* --------------------------------------------------------------------------
 * Shared Theme Transition (smooth ~280ms color lerp, zero context recreation)
 * ------------------------------------------------------------------------ */

function lerpScenePalette(state, targetPalette, applyFn) {
  if (!state || state.disposed) return;
  if (state.themeRaf) {
    cancelAnimationFrame(state.themeRaf);
    state.themeRaf = 0;
  }
  const startPalette = { ...state.palette };
  if (state.paused) {
    state.palette = { ...targetPalette };
    applyFn(state, state.palette);
    return;
  }

  const startTime = performance.now();
  const step = (now) => {
    if (state.disposed) {
      state.themeRaf = 0;
      return;
    }
    const rawT = clamp((now - startTime) / THEME_LERP_MS, 0, 1);
    const eased = easeOutCubic(rawT);
    state.palette = interpolatePalette(startPalette, targetPalette, eased);
    applyFn(state, state.palette);
    if (rawT < 1) {
      state.themeRaf = requestAnimationFrame(step);
    } else {
      state.themeRaf = 0;
    }
  };

  state.themeRaf = requestAnimationFrame(step);
}

export function updateTheme(theme) {
  currentTheme = normalizeTheme(theme);
  const target = THEME_PALETTES[currentTheme];
  if (heroState && !heroState.disposed) {
    lerpScenePalette(heroState, target, applyHeroPalette);
  }
  if (carouselState && !carouselState.disposed) {
    lerpScenePalette(carouselState, target, applyCarouselPalette);
  }
}

export function destroy() {
  destroyHero();
  destroyCarousel();
}
