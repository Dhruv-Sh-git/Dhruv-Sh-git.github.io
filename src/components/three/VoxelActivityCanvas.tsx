import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 3D Isometric Voxel Contribution Skyline rendered with Three.js InstancedMesh.
 * Visualizes 2026 coding & DSA consistency as animated 3D emerald/sky/amber pillars.
 */
export function VoxelActivityCanvas() {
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
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(8.5, 6.8, 10.5);
    camera.lookAt(0, 0.4, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const cols = 30;
    const rows = 7;
    const total = cols * rows;

    const boxGeo = new THREE.BoxGeometry(0.32, 1, 0.32);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
    });
    const instanced = new THREE.InstancedMesh(boxGeo, mat, total);
    scene.add(instanced);

    // Subtle base grid
    const grid = new THREE.GridHelper(13, 26, 0x1e293b, 0x0f172a);
    grid.position.y = -0.02;
    scene.add(grid);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const heights: number[] = [];

    // Deterministic pseudo-random pattern mimicking real 2026 streaks
    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const seed = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
        const h = seed < 0.2 ? 0.12 : 0.25 + seed * 1.85;
        heights.push(h);

        if (h > 1.45) color.setHex(0x34d399); // bright emerald
        else if (h > 0.95) color.setHex(0x10b981); // emerald
        else if (h > 0.5) color.setHex(0x38bdf8); // sky
        else color.setHex(0x1e293b); // slate

        instanced.setColorAt(idx, color);
        idx++;
      }
    }
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;

    let dragging = false;
    let prev = { x: 0, y: 0 };
    let rotY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - prev.x) * 0.008;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      dragging = false;
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!dragging) rotY += 0.0025;
      instanced.rotation.y = rotY;
      grid.rotation.y = rotY;

      let i = 0;
      for (let x = 0; x < cols; x++) {
        for (let z = 0; z < rows; z++) {
          const pulse = 1 + Math.sin(t * 1.8 + x * 0.35 + z * 0.5) * 0.14;
          const h = heights[i] * pulse;
          dummy.position.set(
            (x - cols / 2) * 0.4,
            h / 2,
            (z - rows / 2) * 0.4
          );
          dummy.scale.set(1, h, 1);
          dummy.updateMatrix();
          instanced.setMatrixAt(i, dummy.matrix);
          i++;
        }
      }
      instanced.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      boxGeo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      title="Drag to rotate 3D 2026 activity skyline"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
