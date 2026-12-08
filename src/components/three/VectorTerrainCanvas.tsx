import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Architectural 3D undulating vector terrain rendered with Three.js.
 * Subtle monochrome & amber elevation grid that responds to pointer movement.
 */
export function VectorTerrainCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.2, 11.5);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Undulating plane mesh
    const cols = 42;
    const rows = 26;
    const planeGeo = new THREE.PlaneGeometry(24, 15, cols, rows);
    planeGeo.rotateX(-Math.PI / 2.25);

    const posAttr = planeGeo.attributes.position;
    const baseCoords = new Float32Array(posAttr.array.length);
    baseCoords.set(posAttr.array as Float32Array);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const terrainMesh = new THREE.Mesh(planeGeo, wireMat);
    terrainMesh.position.set(0, -1.6, -1.5);
    scene.add(terrainMesh);

    // Subtle sky-blue vertex points on peaks
    const pointsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.055,
      transparent: true,
      opacity: 0.6,
    });
    const peakPoints = new THREE.Points(planeGeo, pointsMat);
    peakPoints.position.copy(terrainMesh.position);
    scene.add(peakPoints);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = baseCoords[i * 3];
        const bz = baseCoords[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.35 + t * 0.7) * 0.42 +
          Math.cos(bz * 0.45 + t * 0.55) * 0.35;
        arr[i * 3 + 1] = baseCoords[i * 3 + 1] + wave;
      }
      posAttr.needsUpdate = true;

      camera.position.x = pointer.x * 0.9;
      camera.position.y = 4.2 + pointer.y * 0.45;
      camera.lookAt(0, -0.4, -1);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden opacity-85"
    />
  );
}
