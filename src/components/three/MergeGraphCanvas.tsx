import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, GitMerge } from 'lucide-react';
import * as THREE from 'three';
import { OPEN_SOURCE_CONTRIBUTIONS } from '../../data/portfolioData';
import { addStudioLights, attachTurntable, createStage, INK } from './stage';

interface GraphNode {
  repo: string;
  short: string;
  color: string;
  number: number;
  title: string;
  merged: string;
  /** Position on the platter before the turntable rotation. */
  x: number;
  z: number;
  radius: number;
  /** Place in the overall merge order, used for the build-up. */
  order: number;
}

interface GraphSector {
  short: string;
  color: string;
  count: number;
  angle: number;
  labelRadius: number;
  from: number;
  to: number;
  outer: number;
}

const SPOKE_MAX = 9;
const R0 = 1.3;
const DR = 0.33;
const HUB_Y = 0.22;
const BUILD_SECONDS = 2.4;
const TUBE_SEGMENTS = 36;
const TUBE_SIDES = 5;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function shortDate(iso: string) {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

/**
 * Lays every merged pull request out on a round platter. Each project owns a
 * sector, large projects get several spokes, and a project's pull requests
 * fill its spokes from the hub outward in the order they were merged.
 */
function buildLayout() {
  const sorted = [...OPEN_SOURCE_CONTRIBUTIONS].sort(
    (a, b) => b.mergedPrs.length - a.mergedPrs.length,
  );
  // Alternate large and small projects so the platter stays balanced.
  const ring: typeof sorted = [];
  for (let i = 0, j = sorted.length - 1; i <= j; i++, j--) {
    ring.push(sorted[i]);
    if (i !== j) ring.push(sorted[j]);
  }

  const GAP = 0.7;
  const spokesOf = (n: number) => Math.ceil(n / SPOKE_MAX);
  const totalUnits = ring.reduce((sum, p) => sum + spokesOf(p.mergedPrs.length) + GAP, 0);
  const unit = (Math.PI * 2) / totalUnits;

  const nodes: GraphNode[] = [];
  const sectors: GraphSector[] = [];
  const spokes: { angle: number; outer: number }[] = [];

  let cursor = 0;
  for (const project of ring) {
    const count = project.mergedPrs.length;
    const spokeCount = spokesOf(count);
    const first = cursor + GAP / 2;
    const prs = [...project.mergedPrs].sort(
      (a, b) => a.merged.localeCompare(b.merged) || a.number - b.number,
    );
    const rings = Math.ceil(count / spokeCount);

    prs.forEach((pr, i) => {
      const spoke = i % spokeCount;
      const level = Math.floor(i / spokeCount);
      const angle = (first + spoke + 0.5) * unit;
      const radius = R0 + level * DR;
      nodes.push({
        repo: project.repo,
        short: project.short,
        color: project.color,
        number: pr.number,
        title: pr.title,
        merged: pr.merged,
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        radius,
        order: 0,
      });
    });

    const outer = R0 + (rings - 1) * DR;
    for (let s = 0; s < spokeCount; s++) {
      spokes.push({ angle: (first + s + 0.5) * unit, outer });
    }
    sectors.push({
      short: project.short,
      color: project.color,
      count,
      angle: (first + spokeCount / 2) * unit,
      labelRadius: outer + 0.78,
      from: (first + 0.5) * unit,
      to: (first + spokeCount - 0.5) * unit,
      outer,
    });
    cursor += spokeCount + GAP;
  }

  [...nodes]
    .sort((a, b) => a.merged.localeCompare(b.merged) || a.number - b.number)
    .forEach((node, i) => {
      node.order = i;
    });

  return { nodes, sectors, spokes };
}

function circlePoints(radius: number, from = 0, to = Math.PI * 2, steps = 96) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  return pts;
}

const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);

/**
 * The hero graph: one hub, one arc per merged pull request, one lit node
 * where it landed upstream. Hover a node for its title, click to open it.
 */
export function MergeGraphCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLAnchorElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const layout = useMemo(() => buildLayout(), []);
  const [active, setActive] = useState<{ index: number; pinned: boolean } | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const { nodes, sectors, spokes } = layout;

    const group = new THREE.Group();
    const up = new THREE.Vector3(0, 1, 0);
    const scratch = new THREE.Vector3();
    const screen = { x: 0, y: 0, z: 0 };
    const nodeScreen = nodes.map(() => ({ x: 0, y: 0, z: 0 }));
    let narrow = false;

    const stage = createStage(container, {
      fov: 30,
      onResize: (w, h, camera) => {
        const aspect = w / h;
        // Narrow screens look down on the platter so it fills a square slot.
        narrow = w < 560;
        const distance = Math.max(12.4, 5.15 / (Math.tan((15 * Math.PI) / 180) * aspect));
        const elevation = ((aspect < 1.25 ? 50 : 28) * Math.PI) / 180;
        camera.position.set(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance);
        camera.lookAt(0, aspect < 1.25 ? 0.2 : 0.7, 0);
      },
      onFrame: (dt, t) => frame(dt, t),
    });
    if (!stage) return;
    stage.scene.fog = new THREE.Fog(INK.page, 16, 34);
    addStudioLights(stage.scene);
    stage.scene.add(group);

    // Platter: a dark disc to stand on, faint rings count outward from the hub.
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(R0 + SPOKE_MAX * DR + 0.55, R0 + SPOKE_MAX * DR + 0.55, 0.05, 96),
      new THREE.MeshBasicMaterial({ color: 0x0c0e16, transparent: true, opacity: 0.72 }),
    );
    disc.position.y = -0.09;
    disc.material.depthWrite = false;
    disc.renderOrder = -1;
    group.add(disc);
    const ringMat = new THREE.LineBasicMaterial({ color: INK.steel, transparent: true, opacity: 0.55 });
    for (let level = 0; level < SPOKE_MAX; level += 2) {
      const ring = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(circlePoints(R0 + level * DR)),
        ringMat,
      );
      group.add(ring);
    }

    const railMat = new THREE.LineBasicMaterial({ color: INK.mist, transparent: true, opacity: 0.7 });
    for (const spoke of spokes) {
      const dir = new THREE.Vector3(Math.cos(spoke.angle), 0, Math.sin(spoke.angle));
      const rail = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          dir.clone().multiplyScalar(R0 - 0.2),
          dir.clone().multiplyScalar(spoke.outer + 0.2),
        ]),
        railMat,
      );
      group.add(rail);
    }
    for (const sector of sectors) {
      if (sector.to - sector.from < 0.01) continue;
      const bracket = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(
          circlePoints(sector.outer + 0.36, sector.from, sector.to, 24),
        ),
        railMat,
      );
      group.add(bracket);
    }

    // Hub: the fork every branch leaves from.
    const hub = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.24, 2),
      new THREE.MeshStandardMaterial({ color: INK.fg, roughness: 0.35, metalness: 0.1 }),
    );
    hub.position.y = HUB_Y;
    group.add(hub);
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, HUB_Y, 8),
      new THREE.MeshStandardMaterial({ color: INK.mist, roughness: 0.6 }),
    );
    stem.position.y = HUB_Y / 2;
    group.add(stem);

    // One arc per pull request, from the hub to where it merged.
    const curves: THREE.QuadraticBezierCurve3[] = [];
    const arcs: THREE.Mesh<THREE.TubeGeometry, THREE.MeshBasicMaterial>[] = [];
    const indexCount = TUBE_SEGMENTS * TUBE_SIDES * 6;
    nodes.forEach((node) => {
      const end = new THREE.Vector3(node.x, 0, node.z);
      const control = new THREE.Vector3(node.x * 0.42, 0.9 + node.radius * 0.72, node.z * 0.42);
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, HUB_Y, 0), control, end);
      curves.push(curve);
      const arc = new THREE.Mesh(
        new THREE.TubeGeometry(curve, TUBE_SEGMENTS, 0.012, TUBE_SIDES, false),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.55 }),
      );
      arc.geometry.setDrawRange(0, stage.reduced ? indexCount : 0);
      group.add(arc);
      arcs.push(arc);
    });

    // The merged commits themselves.
    const dots = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.098, 20, 14),
      new THREE.MeshBasicMaterial(),
      nodes.length,
    );
    const tint = new THREE.Color();
    nodes.forEach((node, i) => dots.setColorAt(i, tint.set(node.color)));

    // A soft additive halo behind every commit, in its project's color.
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 64;
    const ctx = glowCanvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.25, 'rgba(255,255,255,0.45)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(nodes.flatMap((n) => [n.x, 0.02, n.z]), 3),
    );
    haloGeo.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(nodes.flatMap((n) => tint.set(n.color).toArray()), 3),
    );
    const haloMat = new THREE.PointsMaterial({
      size: 1.5,
      map: new THREE.CanvasTexture(glowCanvas),
      vertexColors: true,
      transparent: true,
      opacity: stage.reduced ? 0.8 : 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const halos = new THREE.Points(haloGeo, haloMat);
    halos.renderOrder = 3;
    halos.frustumCulled = false;
    group.add(halos);
    const hubGlow = new THREE.PointsMaterial({
      size: 2.6,
      map: haloMat.map,
      color: 0x8b7bff,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const hubGeo = new THREE.BufferGeometry();
    hubGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, HUB_Y, 0], 3));
    const hubHalo = new THREE.Points(hubGeo, hubGlow);
    hubHalo.renderOrder = 3;
    hubHalo.frustumCulled = false;
    group.add(hubHalo);
    const dummy = new THREE.Object3D();
    const nodeScale: number[] = nodes.map(() => (stage.reduced ? 1 : 0));
    const nodeBump: number[] = nodes.map(() => 0);
    const writeNode = (i: number) => {
      const s = nodeScale[i] * (1 + nodeBump[i] * 0.7);
      dummy.position.set(nodes[i].x, 0, nodes[i].z);
      dummy.scale.setScalar(Math.max(s, 0.0001));
      dummy.updateMatrix();
      dots.setMatrixAt(i, dummy.matrix);
    };
    nodes.forEach((_, i) => writeNode(i));
    group.add(dots);

    // Pulses: a commit travelling from the fork to its merge.
    const pulseGeo = new THREE.SphereGeometry(0.045, 10, 8);
    const pulseMat = new THREE.MeshBasicMaterial({ color: INK.fg });
    const pulses = [0, 1, 2, 3, 4, 5].map((k) => {
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      mesh.visible = false;
      group.add(mesh);
      return { mesh, node: 0, t: -1, wait: 0.3 + k * 0.4 };
    });

    group.rotation.y = -0.5;
    const turntable = attachTurntable(container, () => stage.invalidate());
    turntable.angle = group.rotation.y;

    let hoverIndex = -1;
    let pointerInside = false;
    let lit = -1;

    const setLit = (index: number) => {
      if (lit === index) return;
      if (lit >= 0) {
        arcs[lit].material.color.set(nodes[lit].color);
        arcs[lit].material.opacity = 0.55;
        nodeBump[lit] = 0;
        writeNode(lit);
      }
      lit = index;
      if (lit >= 0) {
        arcs[lit].material.color.setHex(INK.fg);
        arcs[lit].material.opacity = 1;
        nodeBump[lit] = 1;
        writeNode(lit);
      }
      dots.instanceMatrix.needsUpdate = true;
    };

    function frame(dt: number, t: number) {
      const current = activeRef.current;
      const hold = turntable.dragging || pointerInside || current?.pinned;
      if (!turntable.dragging && !stage!.reduced) {
        if (!hold) turntable.angle += dt * 0.12;
        else if (Math.abs(turntable.velocity) > 0.0005 && !pointerInside) {
          turntable.angle += turntable.velocity;
        }
        turntable.velocity *= 0.92;
      }
      group.rotation.y = turntable.angle;
      if (!stage!.reduced) {
        haloMat.opacity = Math.min((t / (BUILD_SECONDS + 0.8)) * 0.8, 0.8) * (0.85 + Math.sin(t * 1.6) * 0.15);
        hubGlow.opacity = 0.75 + Math.sin(t * 2.2) * 0.2;
        hub.rotation.y = t * 0.6;
      }

      // Build-up in merge order, then idle pulses.
      let matricesDirty = false;
      if (!stage!.reduced && t < BUILD_SECONDS + 1.2) {
        nodes.forEach((node, i) => {
          const start = (node.order / nodes.length) * BUILD_SECONDS;
          const p = easeOut((t - start) / 0.7);
          const count = Math.floor((p * indexCount) / 6) * 6;
          arcs[i].geometry.setDrawRange(0, count);
          const s = easeOut((t - start - 0.5) / 0.35);
          if (s !== nodeScale[i]) {
            nodeScale[i] = s;
            writeNode(i);
            matricesDirty = true;
          }
        });
      } else if (!stage!.reduced) {
        for (const pulse of pulses) {
          if (pulse.t < 0) {
            pulse.wait -= dt;
            if (pulse.wait <= 0) {
              pulse.node = Math.floor(Math.random() * nodes.length);
              pulse.t = 0;
              pulse.mesh.visible = true;
            }
            continue;
          }
          pulse.t += dt / 1.3;
          if (pulse.t >= 1) {
            pulse.t = -1;
            pulse.wait = 0.2 + Math.random() * 0.9;
            pulse.mesh.visible = false;
            if (pulse.node !== lit) nodeBump[pulse.node] = 0.8;
            continue;
          }
          curves[pulse.node].getPoint(pulse.t, pulse.mesh.position);
        }
        nodes.forEach((_, i) => {
          if (i === lit || nodeBump[i] <= 0) return;
          nodeBump[i] = Math.max(0, nodeBump[i] - dt * 2.4);
          writeNode(i);
          matricesDirty = true;
        });
      }
      if (matricesDirty) dots.instanceMatrix.needsUpdate = true;

      setLit(current ? current.index : -1);
      group.updateMatrixWorld();
      stage!.camera.updateMatrixWorld();

      nodes.forEach((node, i) => {
        scratch.set(node.x, 0, node.z).applyAxisAngle(up, group.rotation.y);
        stage!.project(scratch, nodeScreen[i]);
      });

      sectors.forEach((sector, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        scratch
          .set(Math.cos(sector.angle) * sector.labelRadius, 0, Math.sin(sector.angle) * sector.labelRadius)
          .applyAxisAngle(up, group.rotation.y);
        const depth = scratch.z;
        stage!.project(scratch, screen);
        const x = Math.min(Math.max(screen.x, 48), stage!.width - 48);
        el.style.transform = `translate(${x.toFixed(1)}px, ${screen.y.toFixed(1)}px) translate(-50%, -50%)`;
        el.style.opacity = (narrow && depth < 0.4 ? 0 : Math.min(Math.max(0.6 + depth * 0.35, 0.28), 1)).toFixed(2);
      });

      const tip = tipRef.current;
      if (tip && current) {
        const p = nodeScreen[current.index];
        const flip = p.x > stage!.width * 0.55;
        const tx = Math.min(Math.max(p.x + (flip ? -16 : 16), flip ? 248 : 8), stage!.width - (flip ? 8 : 248));
        tip.style.transform = `translate(${tx.toFixed(1)}px, ${(p.y - 12).toFixed(1)}px) translate(${flip ? '-100%' : '0'}, -100%)`;
      }
    }

    const pick = (clientX: number, clientY: number, reach: number) => {
      const rect = container.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      let best = -1;
      let bestDistance = reach * reach;
      nodeScreen.forEach((p, i) => {
        if (nodeScale[i] < 0.5) return;
        const d = (p.x - px) ** 2 + (p.y - py) ** 2;
        if (d < bestDistance) {
          bestDistance = d;
          best = i;
        }
      });
      return best;
    };

    let downAt = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerInside = true;
      if (turntable.dragging) return;
      const index = pick(e.clientX, e.clientY, 20);
      if (index !== hoverIndex) {
        hoverIndex = index;
        container.style.cursor = index >= 0 ? 'pointer' : 'grab';
        setActive(index >= 0 ? { index, pinned: false } : null);
      }
      stage.invalidate();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerInside = false;
      hoverIndex = -1;
      setActive((prev) => (prev?.pinned ? prev : null));
    };
    const onDown = (e: PointerEvent) => {
      downAt = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      const travelled = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
      if (travelled > 6) return;
      if ((e.target as HTMLElement).closest('a')) return;
      const index = pick(e.clientX, e.clientY, e.pointerType === 'touch' ? 32 : 20);
      if (e.pointerType === 'touch') {
        setActive(index >= 0 ? { index, pinned: true } : null);
      } else if (index >= 0) {
        const node = nodes[index];
        window.open(`https://github.com/${node.repo}/pull/${node.number}`, '_blank', 'noopener,noreferrer');
      }
      stage.invalidate();
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onDown);
    container.addEventListener('pointerup', onUp);

    return () => {
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerup', onUp);
      turntable.detach();
      stage.dispose();
    };
  }, [layout]);

  const node = active ? layout.nodes[active.index] : null;

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`3D graph of ${layout.nodes.length} merged pull requests across ${layout.sectors.length} open source projects. The full list follows in the open source section.`}
      className="stage h-full w-full cursor-grab active:cursor-grabbing"
    >
      {layout.sectors.map((sector, i) => (
        <span
          key={sector.short}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          className="stage-label"
          aria-hidden="true"
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: sector.color, boxShadow: `0 0 8px ${sector.color}` }} />
          {sector.short}
          <span className="meta ml-1">{sector.count}</span>
        </span>
      ))}

      <a
        ref={tipRef}
        href={node ? `https://github.com/${node.repo}/pull/${node.number}` : undefined}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden={!node}
        className={`absolute left-0 top-0 z-10 block w-60 rounded-xl border border-line2 bg-raised p-3 shadow-[0_8px_24px_rgb(7_8_13/0.6)] transition-opacity duration-150 ease-out ${
          node ? 'opacity-100' : 'opacity-0'
        } ${active?.pinned ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        {node && (
          <>
            <span className="flex items-center justify-between gap-2">
              <span className="pr" style={{ color: node.color }}>
                <GitMerge className="h-3.5 w-3.5" strokeWidth={1.5} />#{node.number}
              </span>
              <span className="meta">merged {shortDate(node.merged)}</span>
            </span>
            <span className="mt-1 block text-[13px] leading-5 text-fg">{node.title}</span>
            <span className="meta mt-1 flex items-center justify-between gap-2">
              <span className="truncate">{node.repo}</span>
              {active?.pinned && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg2" strokeWidth={1.5} />}
            </span>
          </>
        )}
      </a>
    </div>
  );
}

export default MergeGraphCanvas;
