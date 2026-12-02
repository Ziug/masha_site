import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import autumnIvyBranch from '../../assets/flora/autumn_ivy_branch.webp';
import thornyBranch from '../../assets/flora/thorny_branch.webp';
import { REDESIGN_ASSETS } from '../../assets/redesign/manifest';
import {
  canUseWebGL,
  createVisibilityLoop,
  disposeSceneResources,
  getClampedDpr,
  hasFinePointer,
  isMobileViewport,
  loadTextureSafe,
  prefersReducedMotion,
  subscribeReducedMotion,
} from './webglUtils';

export interface HerbariumStageProps {
  className?: string;
}

interface BotanicalPlaneSpec {
  id: string;
  src: string;
  aspect: number;
  /** Depth in world space (-1.8 to +0.5) */
  z: number;
  /** Normalized frustum position on desktop (-1..1) */
  desktopX: number;
  desktopY: number;
  /** Fraction of frustum height at plane depth */
  desktopHeightRatio: number;
  /** Normalized frustum position on mobile (-1..1) */
  mobileX: number;
  mobileY: number;
  mobileHeightRatio: number;
  /** 0 = rooted at bottom (uv.y = 0), 1 = rooted at top (uv.y = 1) */
  rootDir: 0 | 1;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  parallax: number;
  opacityDesktop: number;
  opacityMobile: number;
  isEngraving: number;
  flipX?: boolean;
  rotationZ: number;
}

const BOTANICAL_PLANES: readonly BotanicalPlaneSpec[] = [
  {
    id: 'belladonna-engraving',
    src: REDESIGN_ASSETS.belladonnaEngraving.src,
    aspect: REDESIGN_ASSETS.belladonnaEngraving.aspectRatio,
    z: -1.72,
    desktopX: -0.84,
    desktopY: 0.24,
    desktopHeightRatio: 0.78,
    mobileX: -0.76,
    mobileY: 0.34,
    mobileHeightRatio: 0.66,
    rootDir: 0,
    swayAmp: 0.042,
    swaySpeed: 0.46,
    phase: 0.4,
    parallax: 0.08,
    opacityDesktop: 0.28,
    opacityMobile: 0.26,
    isEngraving: 1,
    rotationZ: -0.05,
  },
  {
    id: 'fern-bradbury',
    src: REDESIGN_ASSETS.fernBradburyCutout.src,
    aspect: REDESIGN_ASSETS.fernBradburyCutout.aspectRatio,
    z: -1.14,
    desktopX: -0.86,
    desktopY: -0.46,
    desktopHeightRatio: 0.72,
    mobileX: -0.78,
    mobileY: -0.46,
    mobileHeightRatio: 0.62,
    rootDir: 0,
    swayAmp: 0.068,
    swaySpeed: 0.58,
    phase: 1.7,
    parallax: 0.15,
    opacityDesktop: 0.48,
    opacityMobile: 0.44,
    isEngraving: 0,
    rotationZ: 0.07,
  },
  {
    id: 'heartleaf-vine',
    src: REDESIGN_ASSETS.heartleafVine.src,
    aspect: REDESIGN_ASSETS.heartleafVine.aspectRatio,
    z: -0.68,
    desktopX: 0.88,
    desktopY: 0.56,
    desktopHeightRatio: 0.66,
    mobileX: 0.78,
    mobileY: 0.58,
    mobileHeightRatio: 0.58,
    rootDir: 1,
    swayAmp: 0.074,
    swaySpeed: 0.64,
    phase: 2.9,
    parallax: 0.2,
    opacityDesktop: 0.4,
    opacityMobile: 0.38,
    isEngraving: 0,
    flipX: true,
    rotationZ: 0.08,
  },
  {
    id: 'rose-redoute',
    src: REDESIGN_ASSETS.roseRedouteCutout.src,
    aspect: REDESIGN_ASSETS.roseRedouteCutout.aspectRatio,
    z: -0.28,
    desktopX: 0.92,
    desktopY: -0.46,
    desktopHeightRatio: 0.68,
    mobileX: 0.82,
    mobileY: -0.44,
    mobileHeightRatio: 0.6,
    rootDir: 0,
    swayAmp: 0.058,
    swaySpeed: 0.52,
    phase: 4.1,
    parallax: 0.26,
    opacityDesktop: 0.46,
    opacityMobile: 0.42,
    isEngraving: 0,
    rotationZ: -0.09,
  },
  {
    id: 'trailing-vine-arch',
    src: REDESIGN_ASSETS.trailingVineArch.src,
    aspect: REDESIGN_ASSETS.trailingVineArch.aspectRatio,
    z: 0.14,
    desktopX: -0.76,
    desktopY: 0.64,
    desktopHeightRatio: 0.64,
    mobileX: -0.72,
    mobileY: 0.66,
    mobileHeightRatio: 0.58,
    rootDir: 1,
    swayAmp: 0.085,
    swaySpeed: 0.7,
    phase: 5.2,
    parallax: 0.34,
    opacityDesktop: 0.38,
    opacityMobile: 0.35,
    isEngraving: 0,
    rotationZ: -0.04,
  },
  {
    id: 'thorny-branch-fg',
    src: thornyBranch,
    aspect: 0.58,
    z: 0.42,
    desktopX: 0.96,
    desktopY: 0.08,
    desktopHeightRatio: 0.72,
    mobileX: 0.84,
    mobileY: 0.12,
    mobileHeightRatio: 0.64,
    rootDir: 0,
    swayAmp: 0.052,
    swaySpeed: 0.48,
    phase: 0.95,
    parallax: 0.42,
    opacityDesktop: 0.42,
    opacityMobile: 0.4,
    isEngraving: 0,
    rotationZ: -0.06,
  },
];

/* --------------------------------------------------------------------------
 * Layer 1: Candlelight Chiaroscuro Backdrop Shader
 * -------------------------------------------------------------------------- */
const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPointerActive;
  uniform vec2 uResolution;
  uniform float uBreath;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      value += amp * valueNoise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Ultra-slow organic herbarium mist drift
    vec2 driftA = vec2(uTime * 0.016, -uTime * 0.010);
    vec2 driftB = vec2(-uTime * 0.012, uTime * 0.008);
    vec2 mistCoord = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    float mist1 = fbm(mistCoord * 1.85 + driftA);
    float mist2 = fbm(mistCoord * 3.0 + driftB + mist1 * 0.42);
    float mist = mix(mist1, mist2, 0.45);

    // Deep nocturnal forest pine palette (#0B110E -> #0D1410 -> #15201A)
    vec3 pineAbyss = vec3(0.043, 0.067, 0.055);
    vec3 pineDeep = vec3(0.051, 0.078, 0.063);
    vec3 pineMid = vec3(0.082, 0.125, 0.102);
    vec3 mossVelvet = vec3(0.098, 0.153, 0.118);
    vec3 antiqueBrass = vec3(0.773, 0.639, 0.416);
    vec3 driedRose = vec3(0.490, 0.184, 0.231);

    // Velvety dark forest depth: keep the left headline/subtitle column rich #0D1410 pine
    float rightChamberMask = smoothstep(0.28, 0.72, uv.x);
    vec3 color = mix(pineAbyss, pineDeep, smoothstep(0.08, 0.92, mist * 0.85 + uv.y * 0.15));
    color = mix(color, pineMid, smoothstep(0.32, 0.88, mist) * (0.36 + 0.34 * rightChamberMask));
    color = mix(color, mossVelvet, smoothstep(0.55, 0.94, mist2) * 0.22);

    // Tight, intimate candlelit lantern halo cradling the right-center Pointed-Arch Relic
    vec2 anchorPos = vec2(0.70, 0.53);
    vec2 dAnchor = (uv - anchorPos) * vec2(aspect, 1.0);
    float distAnchor = length(dAnchor);
    float primaryGlow = exp(-distAnchor * distAnchor * 6.2);
    float primaryRoseRim = exp(-distAnchor * distAnchor * 2.8) * (0.45 + 0.55 * rightChamberMask);

    // Subtle pointer-following candle warmth (only wakes on real pointer movement)
    vec2 dMouse = (uv - uMouse) * vec2(aspect, 1.0);
    float distMouse = length(dMouse);
    float pointerGlow = exp(-distMouse * distMouse * 7.8) * uPointerActive;

    // Restrained oxidized-brass & dried-rose candlelight (zero olive/khaki wash, zero violet)
    float candlePulse = 0.88 + 0.12 * uBreath;
    color += antiqueBrass * primaryGlow * (0.082 * candlePulse + mist * 0.014);
    color += driedRose * primaryRoseRim * (0.044 * candlePulse);
    color += antiqueBrass * pointerGlow * (0.056 * candlePulse);
    color += driedRose * pointerGlow * 0.018;

    // Gentle outer chamber chiaroscuro vignette preserving #0D1410 perimeter richness
    vec2 vigCoord = (uv - 0.5) * vec2(1.16, 1.12);
    float vignette = smoothstep(0.98, 0.22, length(vigCoord));
    color *= mix(0.74, 1.0, vignette);

    // Micro-dither to prevent 8-bit dark-forest banding
    float grain = (hash21(gl_FragCoord.xy + fract(uTime) * 19.3) - 0.5) * (1.4 / 255.0);
    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`;

/* --------------------------------------------------------------------------
 * Layer 2: Stem-Rooted Wind-Sway Botanical & Engraving Plane Shader
 * -------------------------------------------------------------------------- */
const BOTANICAL_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uRootDir;
  uniform float uSwayAmp;
  uniform float uSwaySpeed;
  uniform float uPhase;
  uniform float uScrollGust;
  uniform vec2 uMouseNdc;
  uniform float uParallax;

  varying vec2 vUv;
  varying float vTipFlex;
  varying vec2 vScreenUv;

  void main() {
    vUv = uv;

    // 0 at stem root (anchored), 1 at botanical tip
    float distFromRoot = uRootDir < 0.5 ? uv.y : (1.0 - uv.y);
    float flex = smoothstep(0.0, 1.0, distFromRoot);
    float bend = flex * flex;
    vTipFlex = bend;

    vec3 pos = position;

    // Phase-staggered dual-harmonic organic breeze + scroll gust impulse
    float wavePrimary = sin(uTime * uSwaySpeed + uPhase + distFromRoot * 2.05);
    float waveSecondary = sin(uTime * (uSwaySpeed * 1.68) + uPhase * 1.7 + uv.x * 3.1) * 0.32;
    float gust = uScrollGust * (0.65 + 0.35 * sin(uPhase + distFromRoot * 2.4));

    pos.x += (wavePrimary + waveSecondary) * uSwayAmp * bend + gust * 0.24 * bend;
    pos.y += abs(wavePrimary) * uSwayAmp * 0.14 * bend * (uRootDir < 0.5 ? -1.0 : 1.0);
    pos.z += cos(uTime * (uSwaySpeed * 0.85) + uPhase + distFromRoot * 1.8) * (uSwayAmp * 1.6) * bend
           + gust * 0.14 * bend;

    // Subtle depth-layered pointer parallax
    pos.x += uMouseNdc.x * uParallax;
    pos.y += uMouseNdc.y * (uParallax * 0.65);

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vScreenUv = (clipPos.xy / max(clipPos.w, 0.0001)) * 0.5 + 0.5;
    gl_Position = clipPos;
  }
`;

const BOTANICAL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uIsEngraving;
  uniform float uFlipX;
  uniform float uBreath;
  uniform vec2 uMouse;

  varying vec2 vUv;
  varying float vTipFlex;
  varying vec2 vScreenUv;

  void main() {
    vec2 sampleUv = vec2(uFlipX > 0.5 ? 1.0 - vUv.x : vUv.x, vUv.y);
    vec4 tex = texture2D(uMap, sampleUv);
    if (tex.a < 0.015) discard;

    // Softly feather extreme UV boundaries so plane bounds never look rectangular
    float edgeFade =
      smoothstep(0.0, 0.055, vUv.x) *
      smoothstep(0.0, 0.055, 1.0 - vUv.x) *
      smoothstep(0.0, 0.045, vUv.y) *
      smoothstep(0.0, 0.045, 1.0 - vUv.y);

    vec3 forestShadow = vec3(0.068, 0.106, 0.084);
    vec3 vellumBone = vec3(0.937, 0.910, 0.863);
    vec3 antiqueBrass = vec3(0.773, 0.639, 0.416);
    vec3 driedRose = vec3(0.490, 0.184, 0.231);

    // Distance to pointer lantern & hero candle anchor
    float dMouse = length(vScreenUv - uMouse);
    float dAnchor = length(vScreenUv - vec2(0.66, 0.52));
    float candleProximity = clamp(exp(-dMouse * dMouse * 3.2) * 0.72 + exp(-dAnchor * dAnchor * 2.1) * 0.65, 0.0, 1.0);
    float warmth = candleProximity * (0.86 + 0.14 * uBreath);

    vec3 col;
    if (uIsEngraving > 0.5) {
      // Luminous antique copperplate ink tinted bone -> oxidized brass near candlelight
      float inkLuma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
      col = mix(antiqueBrass * 0.82, vellumBone, smoothstep(0.35, 0.95, inkLuma));
      col = mix(col * 0.72, col + antiqueBrass * 0.22, warmth);
    } else {
      // Grade natural cutouts into the nocturnal forest sanctuary without losing petal/leaf character
      float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
      vec3 mutedNatural = mix(vec3(luma), tex.rgb, 0.74);
      col = mix(forestShadow, mutedNatural * vec3(0.78, 0.82, 0.74), 0.76);
      // Warm candlelight rim glow grazing the swaying botanical tips
      float rimWeight = (0.35 + 0.65 * vTipFlex) * warmth;
      col += antiqueBrass * (0.14 * rimWeight) + driedRose * (0.045 * rimWeight);
    }

    float finalAlpha = tex.a * uOpacity * edgeFade;
    gl_FragColor = vec4(col, finalAlpha);
  }
`;

/* --------------------------------------------------------------------------
 * Layer 3: 3D Depth-of-Field Golden Spores Shader
 * -------------------------------------------------------------------------- */
const SPORE_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aTone;

  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uBounds;
  uniform vec2 uMouseNdc;
  uniform float uBreath;

  varying float vAlpha;
  varying float vBlur;
  varying float vTone;

  void main() {
    vec3 pos = position;

    // Gentle upward & lateral herbarium drift with seamless wrapping
    float spanY = uBounds.y * 2.15;
    float yShift = mod(pos.y + uBounds.y * 1.075 + uTime * aSpeed * 0.18, spanY) - uBounds.y * 1.075;
    float xDrift = sin(uTime * (0.28 + aSpeed * 0.16) + aPhase) * 0.24
                 + cos(uTime * 0.15 + aPhase * 1.9) * 0.12;
    float zDrift = sin(uTime * 0.22 + aPhase * 1.3) * 0.16;

    pos.x += xDrift;
    pos.y = yShift;
    pos.z += zDrift;

    // Subtle pointer wake gently parting nearby spores
    vec2 relMouse = vec2(pos.x / max(uBounds.x, 0.5), pos.y / max(uBounds.y, 0.5)) - uMouseNdc;
    float mouseDist = length(relMouse);
    float wake = exp(-mouseDist * mouseDist * 5.2);
    vec2 pushDir = relMouse / max(mouseDist, 0.08);
    pos.xy += pushDir * wake * 0.26;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Depth-of-field bokeh size & softness based on distance from focal plane (z ≈ 0)
    float focalDelta = abs(pos.z);
    vBlur = clamp(focalDelta * 0.62, 0.08, 0.88);
    vTone = aTone;

    float twinkle = 0.64 + 0.36 * sin(uTime * (0.65 + aSpeed * 0.5) + aPhase * 3.1);
    float edgeFadeY = smoothstep(uBounds.y * 1.05, uBounds.y * 0.58, abs(pos.y));
    float edgeFadeX = smoothstep(uBounds.x * 1.08, uBounds.x * 0.72, abs(pos.x));
    vAlpha = twinkle * edgeFadeY * edgeFadeX * (0.86 + 0.14 * uBreath) * (1.0 - vBlur * 0.36);

    float depthScale = 26.0 / max(-mvPos.z, 1.2);
    gl_PointSize = clamp(aScale * depthScale * uDpr * (1.0 + vBlur * 0.48), 2.5, 22.0);
  }
`;

const SPORE_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying float vAlpha;
  varying float vBlur;
  varying float vTone;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Soft radial bokeh disc with subtle depth defocus
    float core = smoothstep(0.5, 0.06 + vBlur * 0.16, dist);
    float bokeh = pow(core, mix(2.1, 1.35, vBlur));

    vec3 antiqueBrass = vec3(0.773, 0.639, 0.416);
    vec3 warmVellum = vec3(0.937, 0.910, 0.863);
    vec3 driedRoseEmber = vec3(0.65, 0.32, 0.36);

    vec3 col = mix(antiqueBrass, warmVellum, smoothstep(0.15, 0.88, vTone));
    col = mix(col, driedRoseEmber, smoothstep(0.88, 1.0, vTone) * 0.55);

    gl_FragColor = vec4(col, bokeh * vAlpha * 0.52);
  }
`;

function visibleBoundsAtZ(camera: THREE.PerspectiveCamera, z: number) {
  const distance = Math.max(0.2, camera.position.z - z);
  const vFovRad = (camera.fov * Math.PI) / 180;
  const height = 2 * Math.tan(vFovRad * 0.5) * distance;
  const width = height * camera.aspect;
  return { width, height };
}

/**
 * Hero living 3D nocturnal herbarium stage.
 * Renders a layered static candlelight & botanical sanctuary immediately on SSR and reduced motion,
 * then cross-fades smoothly into a custom-GLSL Three.js stage when WebGL is available.
 */
export function HerbariumStage({ className = '' }: HerbariumStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;
    if (!canUseWebGL() || prefersReducedMotion()) {
      setWebglReady(false);
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const initScene = async () => {
      try {
        const THREE = await import('three');
        if (cancelled) return;

        const rect = container.getBoundingClientRect();
        const initialWidth = Math.max(1, Math.round(rect.width || window.innerWidth));
        const initialHeight = Math.max(1, Math.round(rect.height || window.innerHeight));

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          depth: true,
          stencil: false,
        });
        renderer.setPixelRatio(getClampedDpr(1.5));
        renderer.setSize(initialWidth, initialHeight, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        mount.innerHTML = '';
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, initialWidth / initialHeight, 0.1, 24);
        camera.position.set(0, 0, 5.4);

        const extraDisposables: Array<{ dispose: () => void }> = [];

        // --- Shared reactive state (pointer + scroll gust) ---
        const mouseTargetUv = new THREE.Vector2(0.7, 0.53);
        const mouseCurrentUv = new THREE.Vector2(0.7, 0.53);
        const mouseCurrentNdc = new THREE.Vector2(0.4, 0.06);
        let pointerActiveTarget = 0;
        let pointerActiveCurrent = 0;
        let scrollGustTarget = 0;
        let scrollGustCurrent = 0;
        let lastScrollY = window.scrollY;

        // --- Layer 1: Candlelight Chiaroscuro Backdrop Plane ---
        const backdropZ = -3.6;
        const backdropGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
        const backdropUniforms = {
          uTime: { value: 0 },
          uMouse: { value: mouseCurrentUv.clone() },
          uPointerActive: { value: 0 },
          uResolution: { value: new THREE.Vector2(initialWidth, initialHeight) },
          uBreath: { value: 0.5 },
        };
        const backdropMat = new THREE.ShaderMaterial({
          vertexShader: BACKDROP_VERTEX_SHADER,
          fragmentShader: BACKDROP_FRAGMENT_SHADER,
          uniforms: backdropUniforms,
          depthWrite: false,
          depthTest: false,
        });
        const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
        backdropMesh.position.z = backdropZ;
        backdropMesh.renderOrder = 0;
        scene.add(backdropMesh);

        // --- Layer 2: 6 Layered 3D Botanical & Engraving Planes ---
        interface ActiveBotanicalPlane {
          spec: BotanicalPlaneSpec;
          mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
          material: THREE.ShaderMaterial;
        }
        const activePlanes: ActiveBotanicalPlane[] = [];
        const textureLoader = new THREE.TextureLoader();

        const positionBackdropAndPlanes = (width: number, height: number) => {
          const mobile = width < 768;
          camera.aspect = width / Math.max(height, 1);
          camera.updateProjectionMatrix();

          const bgBounds = visibleBoundsAtZ(camera, backdropZ);
          backdropMesh.scale.set(bgBounds.width * 1.06, bgBounds.height * 1.06, 1);
          backdropUniforms.uResolution.value.set(width, height);

          for (const item of activePlanes) {
            const { spec, mesh, material } = item;
            const bounds = visibleBoundsAtZ(camera, spec.z);
            const hRatio = mobile ? spec.mobileHeightRatio : spec.desktopHeightRatio;
            const planeHeight = bounds.height * hRatio;
            const planeWidth = planeHeight * spec.aspect;
            mesh.scale.set(planeWidth, planeHeight, 1);

            const nx = mobile ? spec.mobileX : spec.desktopX;
            const ny = mobile ? spec.mobileY : spec.desktopY;
            mesh.position.set((bounds.width * 0.5) * nx, (bounds.height * 0.5) * ny, spec.z);
            mesh.rotation.z = spec.rotationZ;
            material.uniforms.uOpacity.value = mobile ? spec.opacityMobile : spec.opacityDesktop;
          }
        };

        // --- Layer 3: 3D Depth-of-Field Golden Spores ---
        const mobileInit = isMobileViewport();
        const sporeCount = mobileInit ? 42 : 80;
        const sporeBounds = visibleBoundsAtZ(camera, 0);
        const sporePositions = new Float32Array(sporeCount * 3);
        const sporeScales = new Float32Array(sporeCount);
        const sporePhases = new Float32Array(sporeCount);
        const sporeSpeeds = new Float32Array(sporeCount);
        const sporeTones = new Float32Array(sporeCount);

        for (let i = 0; i < sporeCount; i++) {
          sporePositions[i * 3] = (Math.random() - 0.5) * sporeBounds.width * 1.12;
          sporePositions[i * 3 + 1] = (Math.random() - 0.5) * sporeBounds.height * 1.12;
          sporePositions[i * 3 + 2] = -1.95 + Math.random() * 3.15;
          sporeScales[i] = 0.65 + Math.random() * 1.55;
          sporePhases[i] = Math.random() * Math.PI * 2;
          sporeSpeeds[i] = 0.45 + Math.random() * 0.95;
          sporeTones[i] = Math.random();
        }

        const sporeGeo = new THREE.BufferGeometry();
        sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePositions, 3));
        sporeGeo.setAttribute('aScale', new THREE.BufferAttribute(sporeScales, 1));
        sporeGeo.setAttribute('aPhase', new THREE.BufferAttribute(sporePhases, 1));
        sporeGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sporeSpeeds, 1));
        sporeGeo.setAttribute('aTone', new THREE.BufferAttribute(sporeTones, 1));

        const sporeUniforms = {
          uTime: { value: 0 },
          uDpr: { value: getClampedDpr(1.5) },
          uBounds: { value: new THREE.Vector2(sporeBounds.width * 0.55, sporeBounds.height * 0.55) },
          uMouseNdc: { value: mouseCurrentNdc.clone() },
          uBreath: { value: 0.5 },
        };

        const sporeMat = new THREE.ShaderMaterial({
          vertexShader: SPORE_VERTEX_SHADER,
          fragmentShader: SPORE_FRAGMENT_SHADER,
          uniforms: sporeUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const sporePoints = new THREE.Points(sporeGeo, sporeMat);
        sporePoints.renderOrder = 10;
        scene.add(sporePoints);

        positionBackdropAndPlanes(initialWidth, initialHeight);

        // Load real botanical RGBA textures asynchronously without blocking initial stage render
        const sharedPlaneGeo = new THREE.PlaneGeometry(1, 1, 10, 14);
        extraDisposables.push(sharedPlaneGeo);

        const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        Promise.all(
          BOTANICAL_PLANES.map(async (spec, index) => {
            // Custom ShaderMaterial outputs directly in sRGB space to match CSS #0D1410 seamlessly
            const tex = await loadTextureSafe(textureLoader, spec.src, THREE, {
              anisotropy: maxAniso,
              srgb: false,
            });
            if (!tex) return;
            if (cancelled) {
              tex.dispose();
              return;
            }

            const mat = new THREE.ShaderMaterial({
              vertexShader: BOTANICAL_VERTEX_SHADER,
              fragmentShader: BOTANICAL_FRAGMENT_SHADER,
              uniforms: {
                uMap: { value: tex },
                uTime: { value: 0 },
                uRootDir: { value: spec.rootDir },
                uSwayAmp: { value: spec.swayAmp },
                uSwaySpeed: { value: spec.swaySpeed },
                uPhase: { value: spec.phase },
                uScrollGust: { value: 0 },
                uMouseNdc: { value: mouseCurrentNdc.clone() },
                uMouse: { value: mouseCurrentUv.clone() },
                uParallax: { value: spec.parallax },
                uOpacity: { value: isMobileViewport() ? spec.opacityMobile : spec.opacityDesktop },
                uIsEngraving: { value: spec.isEngraving },
                uFlipX: { value: spec.flipX ? 1 : 0 },
                uBreath: { value: 0.5 },
              },
              transparent: true,
              depthWrite: false,
              side: THREE.DoubleSide,
            });

            const mesh = new THREE.Mesh(sharedPlaneGeo, mat);
            mesh.renderOrder = 2 + index;
            scene.add(mesh);
            activePlanes.push({ spec, mesh, material: mat });
          }),
        ).then(() => {
          if (cancelled) return;
          const curRect = container.getBoundingClientRect();
          positionBackdropAndPlanes(
            Math.max(1, Math.round(curRect.width || initialWidth)),
            Math.max(1, Math.round(curRect.height || initialHeight)),
          );
        });

        // --- Pointer & Scroll Listeners ---
        const finePointer = hasFinePointer();
        const onPointerMove = (event: PointerEvent) => {
          if (!finePointer) return;
          const box = container.getBoundingClientRect();
          if (box.width <= 0 || box.height <= 0) return;
          const u = (event.clientX - box.left) / box.width;
          const v = 1 - (event.clientY - box.top) / box.height;
          mouseTargetUv.set(Math.min(1, Math.max(0, u)), Math.min(1, Math.max(0, v)));
          pointerActiveTarget = 1;
        };

        const onScroll = () => {
          const nextY = window.scrollY;
          const deltaY = nextY - lastScrollY;
          lastScrollY = nextY;
          const impulse = Math.max(-0.55, Math.min(0.55, deltaY * 0.0045));
          scrollGustTarget = Math.max(-0.6, Math.min(0.6, scrollGustTarget + impulse));
        };

        if (finePointer) {
          window.addEventListener('pointermove', onPointerMove, { passive: true });
        }
        window.addEventListener('scroll', onScroll, { passive: true });

        // --- ResizeObserver ---
        const handleResize = () => {
          if (cancelled) return;
          const box = container.getBoundingClientRect();
          const w = Math.max(1, Math.round(box.width));
          const h = Math.max(1, Math.round(box.height));
          const dpr = getClampedDpr(1.5);
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, false);
          positionBackdropAndPlanes(w, h);
          const nextSporeBounds = visibleBoundsAtZ(camera, 0);
          sporeUniforms.uDpr.value = dpr;
          sporeUniforms.uBounds.value.set(
            nextSporeBounds.width * 0.55,
            nextSporeBounds.height * 0.55,
          );
        };

        const resizeObserver =
          typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
        resizeObserver?.observe(container);

        // --- WebGL Context Loss Protection ---
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          loop.stop();
          setWebglReady(false);
        };
        renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

        // --- RAF Loop (IntersectionObserver + visibilitychange gated) ---
        const loop = createVisibilityLoop(
          container,
          (elapsed, delta) => {
            // Smooth exponential damping for pointer lantern & scroll breeze
            const lerpAlpha = 1 - Math.exp(-delta * 3.4);
            mouseCurrentUv.lerp(mouseTargetUv, lerpAlpha);
            mouseCurrentNdc.set(mouseCurrentUv.x * 2 - 1, mouseCurrentUv.y * 2 - 1);
            pointerActiveCurrent += (pointerActiveTarget - pointerActiveCurrent) * lerpAlpha;

            scrollGustTarget *= Math.exp(-delta * 4.5);
            scrollGustCurrent += (scrollGustTarget - scrollGustCurrent) * (1 - Math.exp(-delta * 5.2));

            // Slow organic 8–10s candlelight breathing (never strobing)
            const breath =
              0.5 +
              0.31 * Math.sin(elapsed * 0.72) +
              0.19 * Math.sin(elapsed * 0.49 + 1.35);

            backdropUniforms.uTime.value = elapsed;
            backdropUniforms.uMouse.value.copy(mouseCurrentUv);
            backdropUniforms.uPointerActive.value = pointerActiveCurrent;
            backdropUniforms.uBreath.value = breath;

            for (const item of activePlanes) {
              const u = item.material.uniforms;
              u.uTime.value = elapsed;
              u.uScrollGust.value = scrollGustCurrent;
              u.uBreath.value = breath;
              u.uMouseNdc.value.copy(mouseCurrentNdc);
              u.uMouse.value.copy(mouseCurrentUv);
            }

            sporeUniforms.uTime.value = elapsed;
            sporeUniforms.uMouseNdc.value.copy(mouseCurrentNdc);
            sporeUniforms.uBreath.value = breath;

            renderer.render(scene, camera);
          },
          { rootMargin: '160px 0px', threshold: 0.01 },
        );

        // Live reduced-motion toggle listener
        const unsubMotion = subscribeReducedMotion((reduced) => {
          if (reduced) {
            loop.stop();
            setWebglReady(false);
          } else {
            loop.start();
            setWebglReady(true);
          }
        });

        // Paint one initial frame immediately so cross-fade reveals a crisp scene
        renderer.render(scene, camera);
        loop.start();
        if (!cancelled) {
          setWebglReady(true);
        }

        cleanup = () => {
          unsubMotion();
          loop.destroy();
          resizeObserver?.disconnect();
          if (finePointer) {
            window.removeEventListener('pointermove', onPointerMove);
          }
          window.removeEventListener('scroll', onScroll);
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          disposeSceneResources(scene, renderer, extraDisposables);
          if (renderer.domElement.parentNode === mount) {
            mount.removeChild(renderer.domElement);
          }
        };
      } catch {
        if (!cancelled) {
          setWebglReady(false);
        }
      }
    };

    void initScene();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#0D1410] ${className}`}
    >
      {/* Graceful SSR & Reduced-Motion Candlelit Herbarium Sanctuary Fallback */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 67% 46%, rgba(197, 163, 106, 0.14) 0%, rgba(125, 47, 59, 0.08) 38%, rgba(23, 35, 28, 0.62) 72%, rgba(13, 20, 16, 0.98) 100%)',
        }}
      >
        <img
          src={REDESIGN_ASSETS.belladonnaEngraving.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -top-6 -left-10 h-[56%] w-auto select-none object-contain opacity-20 mix-blend-screen sm:-left-6 sm:h-[68%]"
        />
        <img
          src={REDESIGN_ASSETS.fernBradburyCutout.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -bottom-10 -left-12 h-[54%] w-auto select-none object-contain opacity-30 brightness-75 saturate-75 sm:-left-6 sm:h-[66%]"
        />
        <img
          src={REDESIGN_ASSETS.roseRedouteCutout.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -right-12 -bottom-10 h-[52%] w-auto select-none object-contain opacity-30 brightness-75 saturate-75 sm:-right-4 sm:h-[64%]"
        />
        <img
          src={thornyBranch}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute top-[10%] -right-8 hidden h-[64%] w-auto select-none object-contain opacity-28 brightness-75 saturate-75 md:block"
        />
        <img
          src={autumnIvyBranch}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -top-8 left-[4%] hidden h-[42%] w-auto -scale-y-100 select-none object-contain opacity-22 brightness-75 saturate-75 lg:block"
        />
      </div>

      {/* Live WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Quiet bottom seam feather into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, #0D1410 0%, rgba(13, 20, 16, 0) 100%)',
        }}
      />
    </div>
  );
}
