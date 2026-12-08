import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 3D Double-Helix Tensor Strand background for Contact / Footer section.
 */
export function NeuralDNAHelixCanvas() {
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
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 9.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.z = Math.PI / 2.4;
    scene.add(group);

    const pairs = 26;
    const sphereGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const matA = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
    const matB = new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.65 });
    const lineMat = new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25 });

    const lineVerts: number[] = [];
    for (let i = 0; i < pairs; i++) {
      const y = (i - pairs / 2) * 0.45;
      const angle = i * 0.42;
      const r = 1.25;
      const x1 = Math.cos(angle) * r;
      const z1 = Math.sin(angle) * r;
      const x2 = Math.cos(angle + Math.PI) * r;
      const z2 = Math.sin(angle + Math.PI) * r;

      const s1 = new THREE.Mesh(sphereGeo, matA);
      s1.position.set(x1, y, z1);
      group.add(s1);

      const s2 = new THREE.Mesh(sphereGeo, matB);
      s2.position.set(x2, y, z2);
      group.add(s2);

      lineVerts.push(x1, y, z1, x2, y, z2);
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    group.add(new THREE.LineSegments(lineGeo, lineMat));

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
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      group.rotation.y += 0.006;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      sphereGeo.dispose();
      matA.dispose();
      matB.dispose();
      lineGeo.dispose();
      lineMat.dispose();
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
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden opacity-55"
    />
  );
}
