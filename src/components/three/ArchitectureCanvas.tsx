import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { addStudioLights, attachTurntable, createStage, INK } from './stage';

export type ArchNodeId =
  | 'gateway'
  | 'auth'
  | 'billing'
  | 'agent'
  | 'chat'
  | 'redis'
  | 'qdrant'
  | 's3';

interface ArchNode {
  id: ArchNodeId;
  label: string;
  kind: 'gateway' | 'service' | 'store';
  position: [number, number, number];
}

const SERVICE_RADIUS = 2.1;
const STORE_RADIUS = 1.45;

const at = (radius: number, turn: number, y: number): [number, number, number] => [
  Math.cos(turn * Math.PI * 2) * radius,
  y,
  Math.sin(turn * Math.PI * 2) * radius,
];

/** AgentflowAI as the page describes it: a gateway, four services, three stores. */
const NODES: ArchNode[] = [
  { id: 'gateway', label: 'API Gateway', kind: 'gateway', position: [0, 1.35, 0] },
  { id: 'auth', label: 'Auth', kind: 'service', position: at(SERVICE_RADIUS, 0.125, 0) },
  { id: 'billing', label: 'Billing', kind: 'service', position: at(SERVICE_RADIUS, 0.375, 0) },
  { id: 'agent', label: 'Agent', kind: 'service', position: at(SERVICE_RADIUS, 0.625, 0) },
  { id: 'chat', label: 'Chat', kind: 'service', position: at(SERVICE_RADIUS, 0.875, 0) },
  { id: 'redis', label: 'Redis', kind: 'store', position: at(STORE_RADIUS, 0.04, -1.45) },
  { id: 'qdrant', label: 'Qdrant', kind: 'store', position: at(STORE_RADIUS, 0.54, -1.45) },
  { id: 's3', label: 'S3', kind: 'store', position: at(STORE_RADIUS, 0.74, -1.45) },
];

const NODE_COLOR: Record<ArchNodeId, number> = {
  gateway: 0xf2a93b,
  auth: 0x3ad6ff,
  billing: 0x76e05a,
  agent: 0x8b7bff,
  chat: 0xff5fa2,
  redis: 0xff6b6b,
  qdrant: 0x5b8cff,
  s3: 0xff8a4c,
};

const EDGES: [ArchNodeId, ArchNodeId][] = [
  ['gateway', 'auth'],
  ['gateway', 'billing'],
  ['gateway', 'agent'],
  ['gateway', 'chat'],
  ['gateway', 'redis'],
  ['auth', 'redis'],
  ['agent', 'qdrant'],
  ['agent', 's3'],
];

interface ArchitectureCanvasProps {
  /** Node ids to keep lit. Null lights everything. */
  focus: ArchNodeId[] | null;
}

/**
 * AgentflowAI's service topology as a small lit model. Requests leave the
 * gateway, reach a service and continue to the store that service uses.
 */
export function ArchitectureCanvas({ focus }: ArchitectureCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Partial<Record<ArchNodeId, HTMLSpanElement | null>>>({});
  const focusRef = useRef(focus);
  const invalidateRef = useRef<() => void>(() => {});
  focusRef.current = focus;

  useEffect(() => {
    invalidateRef.current();
  }, [focus]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const group = new THREE.Group();
    const up = new THREE.Vector3(0, 1, 0);
    const scratch = new THREE.Vector3();
    const screen = { x: 0, y: 0, z: 0 };

    const stage = createStage(container, {
      fov: 30,
      onResize: (w, h, camera) => {
        const aspect = w / h;
        const distance = Math.max(8.6, 3.3 / (Math.tan((15 * Math.PI) / 180) * aspect));
        camera.position.set(0, distance * 0.4, distance * 0.92);
        camera.lookAt(0, -0.05, 0);
      },
      onFrame: (dt) => frame(dt),
    });
    if (!stage) return;
    invalidateRef.current = stage.invalidate;

    addStudioLights(stage.scene);
    stage.scene.add(group);

    const positions = new Map<ArchNodeId, THREE.Vector3>();
    const materials = new Map<ArchNodeId, THREE.MeshStandardMaterial>();
    const level = new Map<ArchNodeId, number>();

    const serviceGeo = new RoundedBoxGeometry(0.92, 0.56, 0.92, 4, 0.1);
    const gatewayGeo = new THREE.CylinderGeometry(0.78, 0.78, 0.34, 6);
    const storeGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.5, 32);
    const storeBandGeo = new THREE.TorusGeometry(0.405, 0.012, 6, 32);

    for (const node of NODES) {
      const position = new THREE.Vector3(...node.position);
      positions.set(node.id, position);
      const material = new THREE.MeshStandardMaterial({
        color: NODE_COLOR[node.id],
        emissive: NODE_COLOR[node.id],
        emissiveIntensity: node.kind === 'gateway' ? 0.45 : 0.22,
        roughness: node.kind === 'gateway' ? 0.3 : 0.55,
        metalness: node.kind === 'store' ? 0.35 : 0.1,
        transparent: true,
      });
      const mesh = new THREE.Mesh(
        node.kind === 'gateway' ? gatewayGeo : node.kind === 'service' ? serviceGeo : storeGeo,
        material,
      );
      mesh.position.copy(position);
      if (node.kind === 'store') {
        for (const y of [-0.09, 0.09]) {
          const band = new THREE.Mesh(storeBandGeo, material);
          band.rotation.x = Math.PI / 2;
          band.position.y = y;
          mesh.add(band);
        }
      }
      group.add(mesh);
      materials.set(node.id, material);
      level.set(node.id, 1);
    }

    // Links and the requests that travel along them.
    const edges = EDGES.map(([from, to], i) => {
      const a = positions.get(from)!;
      const b = positions.get(to)!;
      const curve = new THREE.LineCurve3(a, b);
      const material = new THREE.MeshBasicMaterial({ color: 0xa9b2c6, transparent: true, opacity: 0.6 });
      group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 1, 0.012, 5, false), material));
      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 14, 10),
        new THREE.MeshStandardMaterial({
          color: INK.fg,
          emissive: NODE_COLOR[to],
          emissiveIntensity: 1.2,
          roughness: 0.3,
          transparent: true,
        }),
      );
      group.add(packet);
      return { from, to, a, b, material, packet, t: (i * 0.37) % 1, speed: 0.32 + (i % 3) * 0.06, level: 1 };
    });

    group.rotation.y = 0.5;
    const turntable = attachTurntable(container, () => stage.invalidate());
    turntable.angle = group.rotation.y;

    function frame(dt: number) {
      if (!turntable.dragging && !stage!.reduced) {
        turntable.angle += dt * 0.22 + turntable.velocity;
        turntable.velocity *= 0.92;
      }
      group.rotation.y = turntable.angle;

      const lit = focusRef.current;
      let settling = false;
      const step = stage!.reduced ? 1 : Math.min(dt * 8, 1);
      for (const node of NODES) {
        const target = !lit || lit.includes(node.id) ? 1 : 0.18;
        const current = level.get(node.id)!;
        const next = current + (target - current) * step;
        if (Math.abs(next - target) > 0.01) settling = true;
        level.set(node.id, next);
        materials.get(node.id)!.opacity = next;
        const label = labelRefs.current[node.id];
        if (label) {
          scratch.copy(positions.get(node.id)!);
          scratch.y += node.kind === 'gateway' ? 0.52 : node.kind === 'service' ? 0.62 : -0.58;
          scratch.applyAxisAngle(up, group.rotation.y);
          stage!.project(scratch, screen);
          label.style.transform = `translate(${screen.x.toFixed(1)}px, ${screen.y.toFixed(1)}px) translate(-50%, -50%)`;
          // Labels of nodes at the back step down so they never sit on a nearer shape.
          const near = scratch.z > -0.6 ? 1 : 0.4;
          label.style.opacity = ((0.3 + next * 0.7) * near).toFixed(2);
        }
      }
      for (const edge of edges) {
        const target = !lit || (lit.includes(edge.from) && lit.includes(edge.to)) ? 1 : 0;
        edge.level += (target - edge.level) * step;
        edge.material.opacity = 0.12 + edge.level * 0.48;
        if (!stage!.reduced) edge.t = (edge.t + dt * edge.speed) % 1;
        edge.packet.position.lerpVectors(edge.a, edge.b, edge.t);
        const fade = Math.sin(edge.t * Math.PI);
        (edge.packet.material as THREE.MeshStandardMaterial).opacity = edge.level * Math.min(fade * 3, 1);
      }
      if (settling) stage!.invalidate();
    }

    return () => {
      turntable.detach();
      stage.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="3D model of AgentflowAI: an API gateway routing to Auth, Billing, Agent and Chat services, backed by Redis, Qdrant and S3"
      className="stage h-full w-full cursor-grab active:cursor-grabbing"
    >
      {NODES.map((node) => (
        <span
          key={node.id}
          ref={(el) => {
            labelRefs.current[node.id] = el;
          }}
          className={`stage-label ${node.kind === 'store' ? 'meta' : 'text-fg'}`}
          aria-hidden="true"
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}

export default ArchitectureCanvas;
