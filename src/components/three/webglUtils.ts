import type * as THREE from 'three';

let cachedWebGLSupport: boolean | null = null;

/**
 * SSR-safe WebGL availability check.
 * Probes once and immediately releases the probe context via WEBGL_lose_context
 * so the browser's active WebGL context pool is never polluted.
 */
export function canUseWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }

  try {
    const canvas = document.createElement('canvas');
    const attrs: WebGLContextAttributes = {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: false,
    };
    const gl =
      (canvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ??
      (canvas.getContext('webgl', attrs) as WebGLRenderingContext | null) ??
      (canvas.getContext('experimental-webgl', attrs) as WebGLRenderingContext | null);

    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }

    const loseExt = gl.getExtension('WEBGL_lose_context');
    loseExt?.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

/**
 * SSR-safe reduced-motion query.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Subscribes to live prefers-reduced-motion changes.
 */
export function subscribeReducedMotion(onChange: (reduced: boolean) => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }

  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handler = (event: MediaQueryListEvent) => {
    onChange(event.matches);
  };

  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }

  // Fallback for older Safari builds
  mql.addListener(handler);
  return () => mql.removeListener(handler);
}

/**
 * Clamps devicePixelRatio to keep fill-rate light and frame times stable on Retina displays.
 */
export function getClampedDpr(maxDpr = 1.5): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, maxDpr);
}

/**
 * SSR-safe mobile viewport check used to scale particle budgets and framing.
 */
export function isMobileViewport(breakpointPx = 768): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < breakpointPx;
}

/**
 * SSR-safe check for fine hover-capable pointer devices.
 */
export function hasFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export interface VisibilityLoopOptions {
  rootMargin?: string;
  threshold?: number;
  maxDeltaSeconds?: number;
  onActiveChange?: (active: boolean) => void;
}

export interface VisibilityLoopHandle {
  start: () => void;
  stop: () => void;
  destroy: () => void;
  isRunning: () => boolean;
}

/**
 * RAF controller synchronized with both IntersectionObserver and document.visibilitychange.
 * Automatically pauses rendering when scrolled off-screen or when the browser tab is hidden,
 * and accumulates elapsed time cleanly without delta spikes upon resume.
 */
export function createVisibilityLoop(
  target: Element,
  onFrame: (elapsedSeconds: number, deltaSeconds: number) => void,
  options: VisibilityLoopOptions = {},
): VisibilityLoopHandle {
  const {
    rootMargin = '120px 0px',
    threshold = 0.01,
    maxDeltaSeconds = 0.05,
    onActiveChange,
  } = options;

  let enabled = false;
  let destroyed = false;
  let isIntersecting = true;
  let isDocumentVisible = typeof document === 'undefined' ? true : !document.hidden;
  let rafId: number | null = null;
  let lastTimestamp = 0;
  let elapsedSeconds = 0;

  const shouldRun = () => enabled && !destroyed && isIntersecting && isDocumentVisible;

  const stopRaf = () => {
    if (rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      lastTimestamp = 0;
      onActiveChange?.(false);
    }
  };

  const tick = (now: number) => {
    if (!shouldRun()) {
      rafId = null;
      lastTimestamp = 0;
      return;
    }

    if (lastTimestamp === 0) {
      lastTimestamp = now;
    }

    const rawDelta = Math.max(0, (now - lastTimestamp) * 0.001);
    const delta = Math.min(rawDelta, maxDeltaSeconds);
    lastTimestamp = now;
    elapsedSeconds += delta;

    onFrame(elapsedSeconds, delta);
    rafId = window.requestAnimationFrame(tick);
  };

  const syncState = () => {
    if (shouldRun()) {
      if (rafId === null && typeof window !== 'undefined') {
        lastTimestamp = 0;
        onActiveChange?.(true);
        rafId = window.requestAnimationFrame(tick);
      }
    } else {
      stopRaf();
    }
  };

  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        syncState();
      },
      { rootMargin, threshold },
    );
    observer.observe(target);
  }

  const handleVisibility = () => {
    isDocumentVisible = !document.hidden;
    syncState();
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibility, { passive: true });
  }

  return {
    start() {
      if (destroyed) return;
      enabled = true;
      syncState();
    },
    stop() {
      enabled = false;
      stopRaf();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      enabled = false;
      stopRaf();
      observer?.disconnect();
      observer = null;
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
    },
    isRunning() {
      return rafId !== null;
    },
  };
}

export interface LoadTextureOptions {
  wrapS?: THREE.Wrapping;
  wrapT?: THREE.Wrapping;
  srgb?: boolean;
  anisotropy?: number;
}

/**
 * Loads a Three.js texture cleanly with proper colorSpace and mipmap filtering,
 * returning null instead of rejecting unhandled on network/decode errors.
 */
export function loadTextureSafe(
  loader: THREE.TextureLoader,
  url: string,
  three: typeof THREE,
  options: LoadTextureOptions = {},
): Promise<THREE.Texture | null> {
  return new Promise((resolve) => {
    loader.load(
      url,
      (texture) => {
        texture.colorSpace = options.srgb === false ? three.NoColorSpace : three.SRGBColorSpace;
        texture.minFilter = three.LinearMipmapLinearFilter;
        texture.magFilter = three.LinearFilter;
        texture.generateMipmaps = true;
        if (options.wrapS !== undefined) {
          texture.wrapS = options.wrapS;
        }
        if (options.wrapT !== undefined) {
          texture.wrapT = options.wrapT;
        }
        if (options.anisotropy !== undefined) {
          texture.anisotropy = options.anisotropy;
        }
        texture.needsUpdate = true;
        resolve(texture);
      },
      undefined,
      () => {
        resolve(null);
      },
    );
  });
}

function disposeMaterial(material: THREE.Material, disposedTextures: Set<THREE.Texture>): void {
  const matRecord = material as unknown as Record<string, unknown>;

  // Standard material texture slots
  for (const value of Object.values(matRecord)) {
    if (value && typeof value === 'object' && 'isTexture' in value && (value as { isTexture?: boolean }).isTexture) {
      const tex = value as THREE.Texture;
      if (!disposedTextures.has(tex)) {
        disposedTextures.add(tex);
        tex.dispose();
      }
    }
  }

  // ShaderMaterial uniform textures
  const uniforms = (material as THREE.ShaderMaterial).uniforms;
  if (uniforms && typeof uniforms === 'object') {
    for (const uniform of Object.values(uniforms)) {
      const val = uniform?.value;
      if (val && typeof val === 'object' && 'isTexture' in val && (val as { isTexture?: boolean }).isTexture) {
        const tex = val as THREE.Texture;
        if (!disposedTextures.has(tex)) {
          disposedTextures.add(tex);
          tex.dispose();
        }
      }
    }
  }

  material.dispose();
}

/**
 * Recursively disposes every geometry, material, texture (including ShaderMaterial uniforms),
 * and renderer resources to guarantee zero GPU memory leaks across mounts and route changes.
 */
export function disposeSceneResources(
  scene: THREE.Scene,
  renderer?: THREE.WebGLRenderer,
  extraDisposables: Array<{ dispose: () => void }> = [],
): void {
  const disposedGeometries = new Set<THREE.BufferGeometry>();
  const disposedMaterials = new Set<THREE.Material>();
  const disposedTextures = new Set<THREE.Texture>();

  scene.traverse((object) => {
    const renderable = object as THREE.Object3D & {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };

    if (renderable.geometry && !disposedGeometries.has(renderable.geometry)) {
      disposedGeometries.add(renderable.geometry);
      renderable.geometry.dispose();
    }

    if (renderable.material) {
      const materials = Array.isArray(renderable.material)
        ? renderable.material
        : [renderable.material];
      for (const mat of materials) {
        if (mat && !disposedMaterials.has(mat)) {
          disposedMaterials.add(mat);
          disposeMaterial(mat, disposedTextures);
        }
      }
    }
  });

  for (const item of extraDisposables) {
    try {
      item.dispose();
    } catch {
      // Ignore already-disposed items during teardown
    }
  }

  scene.clear();

  if (renderer) {
    renderer.renderLists.dispose();
    renderer.dispose();
  }
}
