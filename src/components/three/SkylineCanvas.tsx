import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { addStudioLights, attachTurntable, createStage, INK } from './stage';

export type ContributionDay = [date: string, count: number];

interface SkylineCanvasProps {
  days: ContributionDay[];
  /** Index of the day to light up, driven by the flat calendar below. */
  highlight: number | null;
  onHover: (index: number | null) => void;
}

const CELL = 0.24;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);

/**
 * The contribution calendar as a skyline: one column per day, one row of
 * seven per week, height and color from that day's contribution count.
 */
export function SkylineCanvas({ days, highlight, onHover }: SkylineCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const highlightRef = useRef(highlight);
  const onHoverRef = useRef(onHover);
  const invalidateRef = useRef<() => void>(() => {});
  const builtRef = useRef(false);
  highlightRef.current = highlight;
  onHoverRef.current = onHover;

  const weeks = Math.ceil(days.length / 7);
  const monthMarks: { week: number; name: string }[] = [];
  days.forEach(([date], i) => {
    if (date.endsWith('-01')) {
      monthMarks.push({ week: Math.floor(i / 7), name: MONTHS[Number(date.slice(5, 7)) - 1] });
    }
  });

  useEffect(() => {
    invalidateRef.current();
  }, [highlight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || days.length === 0) return;

    const group = new THREE.Group();
    const up = new THREE.Vector3(0, 1, 0);
    const scratch = new THREE.Vector3();
    const screen = { x: 0, y: 0, z: 0 };
    const halfLength = (weeks * CELL) / 2;
    const halfDepth = (7 * CELL) / 2;
    let restAngle = -0.38;
    let turntable: ReturnType<typeof attachTurntable> | null = null;

    const stage = createStage(container, {
      fov: 28,
      onResize: (w, h, camera) => {
        const aspect = w / h;
        // Narrow screens look down the length of the year instead of across it.
        restAngle = aspect < 1.5 ? -1.08 : -0.38;
        const extent =
          Math.abs(Math.cos(restAngle)) * halfLength + Math.abs(Math.sin(restAngle)) * halfDepth + 0.6;
        // The near end of the year is closer to the camera, so leave it room.
        const distance = Math.max(7, (extent * (aspect < 1.5 ? 1.45 : 1.2)) / (Math.tan((14 * Math.PI) / 180) * aspect));
        camera.position.set(0, distance * 0.42, distance * 0.9);
        camera.lookAt(0, 0.35, 0);
        if (turntable) turntable.angle = restAngle;
      },
      onFrame: (dt, t) => frame(dt, t),
    });
    if (!stage) return;
    invalidateRef.current = stage.invalidate;
    const table = attachTurntable(container, () => stage.invalidate());
    table.angle = restAngle;
    turntable = table;

    addStudioLights(stage.scene);
    stage.scene.add(group);

    const max = Math.max(...days.map((d) => d[1]), 1);
    const heights = days.map(([, count]) =>
      count === 0 ? 0.05 : 0.14 + Math.sqrt(count / max) * 1.7,
    );
    // One hue, brighter with more contributions, matching the calendar below.
    const stops = [0x2f7fd6, 0x8b7bff, 0xff5fa2, 0xf2a93b].map((c) => new THREE.Color(c));
    const ramp = (v: number) => {
      const x = Math.min(Math.max(v, 0), 0.999) * 3;
      return stops[Math.floor(x)].clone().lerp(stops[Math.floor(x) + 1], x % 1);
    };
    const empty = new THREE.Color(INK.raised);
    const white = new THREE.Color(INK.fg);
    const colors = days.map(([, count]) =>
      count === 0 ? empty.clone() : ramp(Math.sqrt(count / max)),
    );

    const columns = new THREE.InstancedMesh(
      new THREE.BoxGeometry(CELL * 0.8, 1, CELL * 0.8),
      new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.05, emissive: 0x16122e }),
      days.length,
    );
    const dummy = new THREE.Object3D();
    const cellX = (i: number) => (Math.floor(i / 7) + 0.5) * CELL - halfLength;
    const cellZ = (i: number) => ((i % 7) + 0.5) * CELL - halfDepth;
    const write = (i: number, grow: number) => {
      const h = Math.max(heights[i] * grow, 0.02);
      dummy.position.set(cellX(i), h / 2, cellZ(i));
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      columns.setMatrixAt(i, dummy.matrix);
    };
    const animate = !stage.reduced && !builtRef.current;
    days.forEach((_, i) => {
      write(i, animate ? 0 : 1);
      columns.setColorAt(i, colors[i]);
    });
    group.add(columns);

    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(weeks * CELL + 0.3, 0.06, 7 * CELL + 0.3),
      new THREE.MeshStandardMaterial({ color: INK.card, roughness: 0.8 }),
    );
    plate.position.y = -0.03;
    group.add(plate);

    let lit = -1;
    let start = -1;
    const pointer = { x: 0, y: 0, inside: false };

    function frame(dt: number, t: number) {
      if (!table.dragging && !stage!.reduced) {
        // Ease back to the resting view so the year never ends up edge-on.
        table.angle += (restAngle - table.angle) * Math.min(dt * 1.5, 1);
      }
      table.angle = Math.min(Math.max(table.angle, restAngle - 0.7), restAngle + 0.7);
      group.rotation.y = table.angle;
      const settling = Math.abs(table.angle - restAngle) > 0.002;

      if (animate && start < 0) start = t;
      const building = animate && t - start < 1.6;
      if (building) {
        days.forEach((_, i) => write(i, easeOut((t - start - (Math.floor(i / 7) / weeks) * 0.9) / 0.6)));
        columns.instanceMatrix.needsUpdate = true;
      } else if (animate && !builtRef.current) {
        days.forEach((_, i) => write(i, 1));
        columns.instanceMatrix.needsUpdate = true;
        builtRef.current = true;
      }

      if (pointer.inside && !table.dragging) {
        let best = -1;
        let bestDistance = 14 * 14;
        days.forEach((_, i) => {
          scratch.set(cellX(i), heights[i], cellZ(i)).applyAxisAngle(up, group.rotation.y);
          stage!.project(scratch, screen);
          const d = (screen.x - pointer.x) ** 2 + (screen.y - pointer.y) ** 2;
          if (d < bestDistance) {
            bestDistance = d;
            best = i;
          }
        });
        if (best !== highlightRef.current) onHoverRef.current(best >= 0 ? best : null);
      }

      const target = highlightRef.current ?? -1;
      if (target !== lit) {
        if (lit >= 0) columns.setColorAt(lit, colors[lit]);
        if (target >= 0) columns.setColorAt(target, white);
        lit = target;
        if (columns.instanceColor) columns.instanceColor.needsUpdate = true;
      }

      monthMarks.forEach((mark, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        scratch
          .set((mark.week + 0.5) * CELL - halfLength, 0, halfDepth + 0.32)
          .applyAxisAngle(up, group.rotation.y);
        stage!.project(scratch, screen);
        el.style.transform = `translate(${screen.x.toFixed(1)}px, ${screen.y.toFixed(1)}px) translate(-50%, -50%)`;
      });

      if (building || settling) stage!.invalidate();
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
      stage.invalidate();
    };
    const onLeave = () => {
      pointer.inside = false;
      onHoverRef.current(null);
    };
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    return () => {
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      table.detach();
      stage.dispose();
    };
    // monthMarks is derived from days
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days, weeks]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="3D chart of daily GitHub contributions over the last year"
      className="stage h-full w-full cursor-grab active:cursor-grabbing"
    >
      {monthMarks.map((mark, i) => (
        <span
          key={`${mark.name}-${mark.week}`}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          className="stage-label meta hidden md:block"
          aria-hidden="true"
        >
          {mark.name}
        </span>
      ))}
    </div>
  );
}

export default SkylineCanvas;
