import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js background for Experience section:
 * Floating architectural wireframe polyhedrons slowly drifting in perspective.
 */
export function MatrixGridBgCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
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
    camera.position.set(0, 0, 9);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const shardGeo = new THREE.OctahedronGeometry(0.42, 0);
    const shardWire = new THREE.WireframeGeometry(shardGeo);
    const shards: Array<{ mesh: THREE.LineSegments; speed: number; baseY: number }> = [];

    const colors = [0x38bdf8, 0x818cf8, 0xf59e0b];

    for (let i = 0; i < 14; i++) {
      const mat = new THREE.LineBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.22,
      });
      const mesh = new THREE.LineSegments(shardWire, mat);
      const baseY = (Math.random() - 0.5) * 5.5;
      mesh.position.set((Math.random() - 0.5) * 14, baseY, (Math.random() - 0.5) * 4);
      scene.add(mesh);
      shards.push({ mesh, speed: 0.3 + Math.random() * 0.4, baseY });
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      shards.forEach((s, idx) => {
        s.mesh.rotation.x = t * 0.25 * s.speed;
        s.mesh.rotation.y = t * 0.35 * s.speed;
        s.mesh.position.y = s.baseY + Math.sin(t * 0.6 + idx) * 0.25;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      shardGeo.dispose();
      shardWire.dispose();
      shards.forEach((s) => (s.mesh.material as THREE.Material).dispose());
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
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden opacity-75"
    />
  );
}
