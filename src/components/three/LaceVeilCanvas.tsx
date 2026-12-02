import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { REDESIGN_ASSETS } from '../../assets/redesign/manifest';
import {
  canUseWebGL,
  createVisibilityLoop,
  disposeSceneResources,
  getClampedDpr,
  hasFinePointer,
  loadTextureSafe,
  prefersReducedMotion,
  subscribeReducedMotion,
} from './webglUtils';

export interface LaceVeilCanvasProps {
  className?: string;
}

/* --------------------------------------------------------------------------
 * Silk Lace & Piranesi Chiaroscuro Subdivided Cloth Mesh (24×24)
 * -------------------------------------------------------------------------- */
const LACE_CLOTH_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScrollPhase;
  uniform vec2 uMouse;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vRipple;

  float silkHeight(vec2 uv) {
    float waveA = sin(uv.x * 5.2 + uTime * 0.36 + uScrollPhase * 1.15) * 0.048;
    float waveB = cos(uv.y * 4.4 - uTime * 0.28 + uv.x * 2.1) * 0.034;
    float waveC = sin((uv.x + uv.y) * 7.8 + uTime * 0.52) * 0.015;

    // Subtle pointer-reactive silk billow
    float dMouse = length(uv - uMouse);
    float pointerWave = exp(-dMouse * dMouse * 11.5) * sin(dMouse * 16.0 - uTime * 2.1) * 0.032;

    return waveA + waveB + waveC + pointerWave;
  }

  void main() {
    vUv = uv;

    float h = silkHeight(uv);
    float eps = 0.018;
    float hx = silkHeight(uv + vec2(eps, 0.0));
    float hy = silkHeight(uv + vec2(0.0, eps));

    float dhdx = (hx - h) / eps;
    float dhdy = (hy - h) / eps;
    vNormal = normalize(vec3(-dhdx * 0.65, -dhdy * 0.65, 1.0));
    vRipple = h;

    vec3 pos = position;
    pos.z += h * 1.65;
    pos.x += dhdx * 0.012;
    pos.y += dhdy * 0.012;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const LACE_CLOTH_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uLaceTex;
  uniform sampler2D uTrimTex;
  uniform sampler2D uPlateTex;
  uniform float uHasLace;
  uniform float uHasTrim;
  uniform float uHasPlate;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vRipple;

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Isotropic pixel-space tiling with MirroredRepeatWrapping preserves true 1:1 lace
    // proportions on both wide desktop sections and tall narrow mobile viewports.
    float tilePx = clamp(uResolution.x * 0.72, 360.0, 880.0);
    vec2 laceUv = (vUv * uResolution) / tilePx + vec2(uTime * 0.0025, 0.0);
    vec4 laceSample = uHasLace > 0.5 ? texture2D(uLaceTex, laceUv) : vec4(0.0);

    // Subtle scalloped Met Bobbin lace bands confined to a consistent pixel height near top/bottom
    float bandFrac = clamp(180.0 / max(uResolution.y, 1.0), 0.04, 0.22);
    float topBand = smoothstep(1.0 - bandFrac, 1.0 - bandFrac * 0.15, vUv.y);
    float bottomBand = smoothstep(bandFrac, bandFrac * 0.15, vUv.y);
    float trimRepeatX = max(1.2, uResolution.x / 360.0);
    vec2 trimUvTop = vec2(vUv.x * trimRepeatX, clamp((1.0 - vUv.y) / bandFrac, 0.0, 1.0));
    vec2 trimUvBot = vec2(vUv.x * trimRepeatX, clamp(vUv.y / bandFrac, 0.0, 1.0));
    vec4 trimTop = uHasTrim > 0.5 ? texture2D(uTrimTex, trimUvTop) * topBand : vec4(0.0);
    vec4 trimBot = uHasTrim > 0.5 ? texture2D(uTrimTex, trimUvBot) * bottomBand : vec4(0.0);
    float trimMask = clamp(max(trimTop.a, trimBot.a), 0.0, 1.0);

    // Recessed Piranesi Gothic Arch chiaroscuro etching (cover aspect fit)
    float plateAspect = 920.0 / 702.0;
    vec2 plateUv = vUv;
    if (aspect > plateAspect) {
      float scale = plateAspect / aspect;
      plateUv.y = (vUv.y - 0.5) * scale + 0.5;
    } else {
      float scale = aspect / plateAspect;
      plateUv.x = (vUv.x - 0.5) * scale + 0.5;
    }
    vec3 plateSample = uHasPlate > 0.5 ? texture2D(uPlateTex, clamp(plateUv, 0.0, 1.0)).rgb : vec3(0.0);
    float plateInk = dot(plateSample, vec3(0.299, 0.587, 0.114));

    // Moving candlelight lantern gliding calmly across the silk lace threads
    vec2 lanternPos = mix(
      vec2(0.5 + 0.28 * sin(uTime * 0.21), 0.52 + 0.16 * cos(uTime * 0.16)),
      uMouse,
      0.38
    );
    float minDim = max(min(uResolution.x, uResolution.y), 1.0);
    vec2 lanternDelta = ((vUv - lanternPos) * uResolution) / minDim;
    vec3 lightDir = normalize(vec3(-lanternDelta, 0.62));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    vec3 N = normalize(vNormal);

    float diffuse = max(dot(N, lightDir), 0.0);
    float specular = pow(max(dot(N, halfVec), 0.0), 18.0);
    float lanternFalloff = exp(-dot(lanternDelta, lanternDelta) * 2.2);

    // Deep Candlelit Espresso, Smoked Bronze & Oxidized Brass palette (zero violet/neon)
    vec3 espressoDeep = vec3(0.114, 0.082, 0.067);
    vec3 walnutMid = vec3(0.176, 0.125, 0.094);
    vec3 antiqueBronze = vec3(0.560, 0.445, 0.285);
    vec3 antiqueBrass = vec3(0.740, 0.605, 0.390);
    vec3 driedRose = vec3(0.490, 0.184, 0.231);

    float laceThread = clamp(laceSample.a * (0.45 + 0.55 * dot(laceSample.rgb, vec3(0.333))), 0.0, 1.0);
    float laceCombined = clamp(max(laceThread * 0.85, trimMask * 0.92), 0.0, 1.0);

    // Dark central reading-column vignette keeps typography & Trust Ledger razor-legible (WCAG >= 4.5:1)
    float centerReadingQuiet = smoothstep(0.10, 0.46, abs(vUv.x - 0.50));
    float bandVisibility = mix(0.42, 1.0, max(centerReadingQuiet, max(topBand, bottomBand) * 0.72));

    // Base recessed architectural engraving glow
    vec3 color = mix(espressoDeep, walnutMid, plateInk * 0.38 + diffuse * 0.16);
    color += driedRose * (0.055 * lanternFalloff * (0.55 + 0.45 * plateInk));

    // Raised silk lace threads graded to antique bronze/brass (never chalk-bright)
    vec3 threadColor = mix(antiqueBronze, antiqueBrass, 0.32 + 0.52 * specular);
    float threadHighlight = laceCombined * (0.36 + 0.44 * lanternFalloff + 0.48 * specular);
    color = mix(color, threadColor, clamp(threadHighlight * 0.62, 0.0, 0.68));
    color += antiqueBrass * specular * (0.075 + 0.14 * laceCombined);

    // Soft silk fold depth & pixel-proportional edge feathering for seamless chapter integration
    color *= 0.92 + vRipple * 0.75;
    float vFeather = clamp(120.0 / max(uResolution.y, 1.0), 0.03, 0.14);
    float verticalFeather = smoothstep(0.0, vFeather, vUv.y) * smoothstep(0.0, vFeather, 1.0 - vUv.y);
    float horizontalFeather = smoothstep(0.0, 0.08, vUv.x) * smoothstep(0.0, 0.08, 1.0 - vUv.x);

    // Strictly restrained alpha (<= 0.14-0.16 max lift over #1D1511) for guaranteed WCAG >= 4.5:1
    float alpha = (0.045 + laceCombined * 0.105 + plateInk * 0.025 + specular * 0.028)
                * bandVisibility
                * verticalFeather
                * horizontalFeather;
    alpha = clamp(alpha, 0.0, 0.16);

    gl_FragColor = vec4(color, alpha);
  }
`;

/* --------------------------------------------------------------------------
 * Slow Drifting Warm Ember Motes Shader (~24 motes)
 * -------------------------------------------------------------------------- */
const EMBER_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aTone;

  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uBounds;

  varying float vAlpha;
  varying float vTone;

  void main() {
    vec3 pos = position;

    float spanY = uBounds.y * 2.1;
    pos.y = mod(pos.y + uBounds.y * 1.05 + uTime * aSpeed * 0.16, spanY) - uBounds.y * 1.05;
    pos.x += sin(uTime * (0.24 + aSpeed * 0.12) + aPhase) * 0.18;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vTone = aTone;
    float shimmer = 0.55 + 0.45 * sin(uTime * (0.6 + aSpeed * 0.4) + aPhase * 2.7);
    float fadeY = smoothstep(uBounds.y * 1.02, uBounds.y * 0.55, abs(pos.y));
    vAlpha = shimmer * fadeY * 0.46;

    gl_PointSize = clamp(aScale * (16.0 / max(-mvPos.z, 1.0)) * uDpr, 2.5, 14.0);
  }
`;

const EMBER_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying float vAlpha;
  varying float vTone;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    if (dist > 0.5) discard;

    float glow = pow(smoothstep(0.5, 0.04, dist), 1.9);
    vec3 antiqueBrass = vec3(0.773, 0.639, 0.416);
    vec3 driedRoseEmber = vec3(0.68, 0.29, 0.34);
    vec3 col = mix(antiqueBrass, driedRoseEmber, smoothstep(0.55, 1.0, vTone));

    gl_FragColor = vec4(col, glow * vAlpha);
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
 * Lightweight living antique lace & Piranesi chiaroscuro WebGL backdrop for the
 * candlelit Espresso MoodInterlude chapter. Auto-pauses completely when off-screen,
 * uses dynamic Three.js import for clean Node SSG, and falls back to static lace under reduced motion.
 */
export function LaceVeilCanvas({ className = '' }: LaceVeilCanvasProps) {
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
        const initialHeight = Math.max(1, Math.round(rect.height || 640));

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'default',
          depth: false,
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
        const camera = new THREE.PerspectiveCamera(38, initialWidth / initialHeight, 0.1, 16);
        camera.position.set(0, 0, 4.6);

        const mouseTarget = new THREE.Vector2(0.5, 0.5);
        const mouseCurrent = new THREE.Vector2(0.5, 0.5);
        let scrollPhaseTarget = 0;
        let scrollPhaseCurrent = 0;

        // --- 24×24 Subdivided Silk Lace Cloth Mesh ---
        const clothGeo = new THREE.PlaneGeometry(1, 1, 24, 24);
        const clothUniforms = {
          uLaceTex: { value: null as THREE.Texture | null },
          uTrimTex: { value: null as THREE.Texture | null },
          uPlateTex: { value: null as THREE.Texture | null },
          uHasLace: { value: 0 },
          uHasTrim: { value: 0 },
          uHasPlate: { value: 0 },
          uTime: { value: 0 },
          uScrollPhase: { value: 0 },
          uMouse: { value: mouseCurrent.clone() },
          uResolution: { value: new THREE.Vector2(initialWidth, initialHeight) },
        };

        const clothMat = new THREE.ShaderMaterial({
          vertexShader: LACE_CLOTH_VERTEX_SHADER,
          fragmentShader: LACE_CLOTH_FRAGMENT_SHADER,
          uniforms: clothUniforms,
          transparent: true,
          depthWrite: false,
          depthTest: false,
        });

        const clothMesh = new THREE.Mesh(clothGeo, clothMat);
        clothMesh.position.z = 0;
        clothMesh.renderOrder = 1;
        scene.add(clothMesh);

        // --- ~24 Drifting Warm Ember Motes ---
        const emberCount = 24;
        const boundsInit = visibleBoundsAtZ(camera, 0);
        const emberPos = new Float32Array(emberCount * 3);
        const emberScale = new Float32Array(emberCount);
        const emberPhase = new Float32Array(emberCount);
        const emberSpeed = new Float32Array(emberCount);
        const emberTone = new Float32Array(emberCount);

        for (let i = 0; i < emberCount; i++) {
          emberPos[i * 3] = (Math.random() - 0.5) * boundsInit.width * 1.04;
          emberPos[i * 3 + 1] = (Math.random() - 0.5) * boundsInit.height * 1.04;
          emberPos[i * 3 + 2] = 0.25 + Math.random() * 0.65;
          emberScale[i] = 0.75 + Math.random() * 1.35;
          emberPhase[i] = Math.random() * Math.PI * 2;
          emberSpeed[i] = 0.4 + Math.random() * 0.85;
          emberTone[i] = Math.random();
        }

        const emberGeo = new THREE.BufferGeometry();
        emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
        emberGeo.setAttribute('aScale', new THREE.BufferAttribute(emberScale, 1));
        emberGeo.setAttribute('aPhase', new THREE.BufferAttribute(emberPhase, 1));
        emberGeo.setAttribute('aSpeed', new THREE.BufferAttribute(emberSpeed, 1));
        emberGeo.setAttribute('aTone', new THREE.BufferAttribute(emberTone, 1));

        const emberUniforms = {
          uTime: { value: 0 },
          uDpr: { value: getClampedDpr(1.5) },
          uBounds: { value: new THREE.Vector2(boundsInit.width * 0.54, boundsInit.height * 0.54) },
        };

        const emberMat = new THREE.ShaderMaterial({
          vertexShader: EMBER_VERTEX_SHADER,
          fragmentShader: EMBER_FRAGMENT_SHADER,
          uniforms: emberUniforms,
          transparent: true,
          depthWrite: false,
          depthTest: false,
          blending: THREE.AdditiveBlending,
        });

        const emberPoints = new THREE.Points(emberGeo, emberMat);
        emberPoints.renderOrder = 2;
        scene.add(emberPoints);

        const fitToContainer = (w: number, h: number) => {
          camera.aspect = w / Math.max(h, 1);
          camera.updateProjectionMatrix();
          const b = visibleBoundsAtZ(camera, 0);
          clothMesh.scale.set(b.width * 1.08, b.height * 1.08, 1);
          clothUniforms.uResolution.value.set(w, h);
          emberUniforms.uBounds.value.set(b.width * 0.54, b.height * 0.54);
        };
        fitToContainer(initialWidth, initialHeight);

        // Load Met Museum antique lace & Piranesi engraving textures (MirroredRepeatWrapping removes UV seams)
        const loader = new THREE.TextureLoader();
        const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        Promise.all([
          loadTextureSafe(loader, REDESIGN_ASSETS.metGrospointLace.src, THREE, {
            wrapS: THREE.MirroredRepeatWrapping,
            wrapT: THREE.MirroredRepeatWrapping,
            anisotropy: maxAniso,
            srgb: false,
          }),
          loadTextureSafe(loader, REDESIGN_ASSETS.metBobbinLaceTrim.src, THREE, {
            wrapS: THREE.MirroredRepeatWrapping,
            wrapT: THREE.ClampToEdgeWrapping,
            anisotropy: maxAniso,
            srgb: false,
          }),
          loadTextureSafe(loader, REDESIGN_ASSETS.piranesiGothicArchPlate.src, THREE, {
            wrapS: THREE.ClampToEdgeWrapping,
            wrapT: THREE.ClampToEdgeWrapping,
            anisotropy: maxAniso,
            srgb: false,
          }),
        ]).then(([laceTex, trimTex, plateTex]) => {
          if (cancelled) {
            laceTex?.dispose();
            trimTex?.dispose();
            plateTex?.dispose();
            return;
          }
          if (laceTex) {
            clothUniforms.uLaceTex.value = laceTex;
            clothUniforms.uHasLace.value = 1;
          }
          if (trimTex) {
            clothUniforms.uTrimTex.value = trimTex;
            clothUniforms.uHasTrim.value = 1;
          }
          if (plateTex) {
            clothUniforms.uPlateTex.value = plateTex;
            clothUniforms.uHasPlate.value = 1;
          }
          renderer.render(scene, camera);
          setWebglReady(true);
        });

        // Pointer & scroll listeners
        const finePointer = hasFinePointer();
        const onPointerMove = (event: PointerEvent) => {
          if (!finePointer) return;
          const box = container.getBoundingClientRect();
          if (box.width <= 0 || box.height <= 0) return;
          const u = (event.clientX - box.left) / box.width;
          const v = 1 - (event.clientY - box.top) / box.height;
          if (u >= -0.15 && u <= 1.15 && v >= -0.15 && v <= 1.15) {
            mouseTarget.set(Math.min(1, Math.max(0, u)), Math.min(1, Math.max(0, v)));
          }
        };

        const onScroll = () => {
          const box = container.getBoundingClientRect();
          const vh = Math.max(window.innerHeight, 1);
          const progress = (vh - box.top) / (vh + Math.max(box.height, 1));
          scrollPhaseTarget = Math.max(-1.5, Math.min(2.5, progress * Math.PI * 1.4));
        };
        onScroll();

        if (finePointer) {
          window.addEventListener('pointermove', onPointerMove, { passive: true });
        }
        window.addEventListener('scroll', onScroll, { passive: true });

        const handleResize = () => {
          if (cancelled) return;
          const box = container.getBoundingClientRect();
          const w = Math.max(1, Math.round(box.width));
          const h = Math.max(1, Math.round(box.height));
          const dpr = getClampedDpr(1.5);
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, false);
          emberUniforms.uDpr.value = dpr;
          fitToContainer(w, h);
        };

        const resizeObserver =
          typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
        resizeObserver?.observe(container);

        const handleContextLost = (event: Event) => {
          event.preventDefault();
          loop.stop();
          setWebglReady(false);
        };
        renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

        // Auto-paused off-screen via IntersectionObserver + visibilitychange
        const loop = createVisibilityLoop(
          container,
          (elapsed, delta) => {
            const damp = 1 - Math.exp(-delta * 3.0);
            mouseCurrent.lerp(mouseTarget, damp);
            scrollPhaseCurrent += (scrollPhaseTarget - scrollPhaseCurrent) * damp;

            clothUniforms.uTime.value = elapsed;
            clothUniforms.uScrollPhase.value = scrollPhaseCurrent;
            clothUniforms.uMouse.value.copy(mouseCurrent);

            emberUniforms.uTime.value = elapsed;

            renderer.render(scene, camera);
          },
          { rootMargin: '120px 0px', threshold: 0.01 },
        );

        const unsubMotion = subscribeReducedMotion((reduced) => {
          if (reduced) {
            loop.stop();
            setWebglReady(false);
          } else {
            loop.start();
            setWebglReady(true);
          }
        });

        loop.start();

        cleanup = () => {
          unsubMotion();
          loop.destroy();
          resizeObserver?.disconnect();
          if (finePointer) {
            window.removeEventListener('pointermove', onPointerMove);
          }
          window.removeEventListener('scroll', onScroll);
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          disposeSceneResources(scene, renderer);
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
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Graceful SSR & Reduced-Motion Espresso Lace + Piranesi Fallback */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.07] mix-blend-luminosity"
          style={{
            backgroundImage: `url("${REDESIGN_ASSETS.piranesiGothicArchPlate.src}")`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `url("${REDESIGN_ASSETS.metGrospointLace.src}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '420px auto',
            maskImage:
              'radial-gradient(ellipse 84% 78% at 50% 50%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.85) 68%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 78% at 50% 50%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.85) 68%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 45%, rgba(29, 21, 17, 0.55) 0%, rgba(29, 21, 17, 0.88) 100%)',
          }}
        />
      </div>

      {/* Live WebGL Silk Lace & Ember Veil Mount */}
      <div
        ref={mountRef}
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
