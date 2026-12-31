import * as THREE from 'three';

/** Palette shared by every 3D scene, matched to the page tokens. */
export const INK = {
  page: 0x0b0d14,
  deep: 0x07080d,
  card: 0x11141c,
  raised: 0x1a1e28,
  steel: 0x3a4152,
  mist: 0x7a8296,
  fg: 0xeef0f5,
  accent: 0xf2a93b,
  pos: 0x4cc38a,
  neg: 0xe5484d,
};

export interface Stage {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** True when the visitor asked for reduced motion: render on demand only. */
  reduced: boolean;
  width: number;
  height: number;
  /** Ask for one more frame, used by interactions when the loop is idle. */
  invalidate: () => void;
  /** Project a world position to CSS pixels inside the container. */
  project: (v: THREE.Vector3, out: { x: number; y: number; z: number }) => void;
  dispose: () => void;
}

interface StageOptions {
  fov?: number;
  /** Clear color, or null for a transparent canvas. */
  background?: number | null;
  /** Called every frame while visible. dt in seconds, t since start. */
  onFrame: (dt: number, t: number) => void;
  onResize?: (width: number, height: number, camera: THREE.PerspectiveCamera) => void;
}

/**
 * One renderer with the housekeeping every scene needs: it sizes itself to
 * its container, stops rendering when scrolled out of view or when the tab is
 * hidden, and falls back to on-demand frames for reduced motion.
 * Returns null when WebGL is not available.
 */
export function createStage(
  container: HTMLElement,
  options: StageOptions,
): Stage | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: options.background == null,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(options.fov ?? 35, 1, 0.1, 200);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (options.background == null) renderer.setClearColor(0x000000, 0);
  else renderer.setClearColor(options.background, 1);
  container.appendChild(renderer.domElement);

  const stage: Stage = {
    renderer,
    scene,
    camera,
    reduced,
    width: 1,
    height: 1,
    invalidate: () => {
      dirty = true;
      schedule();
    },
    project: (v, out) => {
      tmp.copy(v).project(camera);
      out.x = (tmp.x * 0.5 + 0.5) * stage.width;
      out.y = (-tmp.y * 0.5 + 0.5) * stage.height;
      out.z = tmp.z;
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };

  const tmp = new THREE.Vector3();
  let raf = 0;
  let visible = false;
  let dirty = true;
  let disposed = false;
  let last = 0;
  let elapsed = 0;

  const frame = (now: number) => {
    raf = 0;
    if (disposed) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    elapsed += dt;
    dirty = false;
    options.onFrame(dt, elapsed);
    renderer.render(scene, camera);
    schedule();
  };

  function schedule() {
    if (raf || disposed || !visible || document.hidden) return;
    if (reduced && !dirty) return;
    raf = requestAnimationFrame(frame);
  }

  const resize = () => {
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    stage.width = w;
    stage.height = h;
    camera.aspect = w / h;
    options.onResize?.(w, h, camera);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    stage.invalidate();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const viewObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible) {
        last = 0;
        dirty = true;
        schedule();
      }
    },
    { rootMargin: '120px' },
  );
  viewObserver.observe(container);

  const onVisibility = () => {
    if (!document.hidden) {
      last = 0;
      schedule();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  return stage;
}

/** Soft studio light: cool fill from the sky, a warm key, a rim from behind. */
export function addStudioLights(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight(0xcfd8ff, 0x0b0d14, 1.1));
  const key = new THREE.DirectionalLight(0xfff1dc, 2.4);
  key.position.set(4, 8, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fa8ff, 1.2);
  rim.position.set(-6, 3, -6);
  scene.add(rim);
}

/**
 * Horizontal drag to spin a group, with a little inertia. Vertical drags are
 * left to the page so the scene never traps a scroll on touch screens.
 */
export function attachTurntable(
  el: HTMLElement,
  onChange: () => void,
): { angle: number; velocity: number; dragging: boolean; detach: () => void } {
  const state = {
    angle: 0,
    velocity: 0,
    dragging: false,
    detach: () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    },
  };
  let lastX = 0;
  let moved = 0;

  const down = (e: PointerEvent) => {
    state.dragging = true;
    lastX = e.clientX;
    moved = 0;
  };
  const move = (e: PointerEvent) => {
    if (!state.dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    if (moved > 6 && !el.hasPointerCapture(e.pointerId)) {
      el.setPointerCapture(e.pointerId);
    }
    state.angle += dx * 0.006;
    state.velocity = dx * 0.006;
    onChange();
  };
  const up = (e: PointerEvent) => {
    state.dragging = false;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  return state;
}
