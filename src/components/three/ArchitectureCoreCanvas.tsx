import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Microservices Cluster for AgentflowAI.
 * Central API Gateway + 4 orbiting service nodes (Auth, Billing, Agent, Chat)
 * + live animated RPC data packets traveling along edges. Drag to inspect.
 */
export function ArchitectureCoreCanvas() {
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
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.15, 6.2);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Central API Gateway Octahedron (solid + wireframe)
    const gwGeo = new THREE.OctahedronGeometry(0.88, 0);
    const gwSolid = new THREE.Mesh(
      gwGeo,
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.16 })
    );
    group.add(gwSolid);
    const gwWire = new THREE.WireframeGeometry(gwGeo);
    const gwMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
    });
    const gwMesh = new THREE.LineSegments(gwWire, gwMat);
    group.add(gwMesh);

    // 4 Service Nodes (Auth, Billing, Agent, Chat)
    const serviceGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
    const serviceWire = new THREE.WireframeGeometry(serviceGeo);
    const serviceColors = [0x38bdf8, 0x10b981, 0xa78bfa, 0xf59e0b];
    const serviceNodes: THREE.LineSegments[] = [];
    const nodePositions: THREE.Vector3[] = [];
    const edgeVerts: number[] = [];

    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const x = Math.cos(angle) * 2.15;
      const z = Math.sin(angle) * 2.15;
      const y = i % 2 === 0 ? 0.38 : -0.38;

      const sMat = new THREE.LineBasicMaterial({
        color: serviceColors[i],
        transparent: true,
        opacity: 0.85,
      });
      const node = new THREE.LineSegments(serviceWire, sMat);
      node.position.set(x, y, z);
      group.add(node);
      serviceNodes.push(node);
      nodePositions.push(new THREE.Vector3(x, y, z));

      edgeVerts.push(0, 0, 0, x, y, z);
    }

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.75,
    });
    group.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // Live RPC Data Packets traveling along edges
    const pulseGeo = new THREE.SphereGeometry(0.07, 10, 10);
    const pulses = nodePositions.map((pos, idx) => {
      const pMat = new THREE.MeshBasicMaterial({ color: serviceColors[idx] });
      const mesh = new THREE.Mesh(pulseGeo, pMat);
      group.add(mesh);
      return {
        mesh,
        target: pos,
        progress: idx * 0.25,
        dir: 1,
        speed: 0.015 + idx * 0.002,
      };
    });

    // Data-plane ring (Qdrant + Redis + S3)
    const ringGeo = new THREE.TorusGeometry(2.15, 0.014, 8, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    // Outer tilted telemetry ring
    const outerRingGeo = new THREE.TorusGeometry(2.65, 0.01, 8, 84);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 3;
    outerRing.rotation.y = Math.PI / 6;
    group.add(outerRing);

    let isDragging = false;
    let prev = { x: 0, y: 0 };
    let vel = { x: 0.002, y: 0.006 };

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      vel = { x: dy * 0.003, y: dx * 0.003 };
      group.rotation.y += dx * 0.008;
      group.rotation.x += dy * 0.008;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      isDragging = false;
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
    const origin = new THREE.Vector3(0, 0, 0);
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isDragging) {
        group.rotation.y += vel.y;
        group.rotation.x += vel.x * 0.4;
        vel.x += (0.0015 - vel.x) * 0.02;
        vel.y += (0.0055 - vel.y) * 0.02;
      }
      gwMesh.rotation.y -= 0.01;
      gwSolid.rotation.y -= 0.01;
      outerRing.rotation.z += 0.004;

      for (const n of serviceNodes) {
        n.rotation.x += 0.008;
        n.rotation.y += 0.01;
      }

      for (const p of pulses) {
        p.progress += p.speed * p.dir;
        if (p.progress >= 1) {
          p.progress = 1;
          p.dir = -1;
        } else if (p.progress <= 0) {
          p.progress = 0;
          p.dir = 1;
        }
        p.mesh.position.lerpVectors(origin, p.target, p.progress);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      gwGeo.dispose();
      gwWire.dispose();
      gwMat.dispose();
      (gwSolid.material as THREE.Material).dispose();
      serviceGeo.dispose();
      serviceWire.dispose();
      serviceNodes.forEach((n) => (n.material as THREE.Material).dispose());
      edgeGeo.dispose();
      edgeMat.dispose();
      pulseGeo.dispose();
      pulses.forEach((p) => (p.mesh.material as THREE.Material).dispose());
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      title="Drag to inspect 3D microservice topology"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
