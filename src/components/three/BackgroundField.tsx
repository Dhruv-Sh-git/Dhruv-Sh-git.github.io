import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createStage } from './stage';

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vFade;

  void main() {
    vec3 p = position;
    float t = uTime;
    // aSeed < 0 marks the wave sheet, otherwise a free floating mote
    if (aSeed < 0.0) {
      p.y += sin(p.x * 0.32 + t * 0.55) * 0.7
           + sin(p.z * 0.46 + t * 0.38) * 0.55
           + sin((p.x + p.z) * 0.18 + t * 0.27) * 0.9;
    } else {
      p.y += sin(t * 0.3 + aSeed * 40.0) * 0.6;
      p.x += cos(t * 0.2 + aSeed * 25.0) * 0.5;
    }
    float h = clamp(p.y * 0.28 + 0.5, 0.0, 1.0);
    vec3 cyan = vec3(0.23, 0.84, 1.0);
    vec3 violet = vec3(0.55, 0.48, 1.0);
    vec3 pink = vec3(1.0, 0.37, 0.64);
    vec3 amber = vec3(0.95, 0.66, 0.23);
    vColor = h < 0.4 ? mix(cyan, violet, h / 0.4)
           : h < 0.75 ? mix(violet, pink, (h - 0.4) / 0.35)
           : mix(pink, amber, (h - 0.75) / 0.25);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = aSeed < 0.0 ? 5.5 : 7.0 + aSeed * 9.0;
    gl_PointSize = max(size * uPixel * (9.0 / -mv.z), 1.6 * uPixel);
    vFade = smoothstep(48.0, 6.0, -mv.z);
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vFade);
  }
`;

/**
 * The page background: a slow sea of light points with motes drifting above
 * it. The camera sinks and turns as the page scrolls and leans toward the
 * pointer, so the whole site sits inside one moving 3D space.
 */
export function BackgroundField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const small = window.innerWidth < 700;
    const cols = small ? 70 : 150;
    const rows = small ? 44 : 70;
    const motes = small ? 160 : 420;
    const total = cols * rows + motes;
    const positions = new Float32Array(total * 3);
    const seeds = new Float32Array(total);
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        positions[i * 3] = (x / (cols - 1) - 0.5) * 80;
        positions[i * 3 + 1] = -2.4;
        positions[i * 3 + 2] = -(z / (rows - 1)) * 46 + 4;
        seeds[i++] = -1;
      }
    }
    for (let m = 0; m < motes; m++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = Math.random() * 14 - 2;
      positions[i * 3 + 2] = -Math.random() * 40 + 2;
      seeds[i++] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: { uTime: { value: 0 }, uPixel: { value: Math.min(window.devicePixelRatio, 2) } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scroll = 0;

    const stage = createStage(container, {
      fov: 55,
      onFrame: (dt, t) => {
        material.uniforms.uTime.value = t;
        pointer.x += (pointer.tx - pointer.x) * Math.min(dt * 2.5, 1);
        pointer.y += (pointer.ty - pointer.y) * Math.min(dt * 2.5, 1);
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        scroll += (window.scrollY / max - scroll) * Math.min(dt * 4, 1);
        const camera = stage!.camera;
        camera.position.set(pointer.x * 1.6, 2.4 - scroll * 2.2 + pointer.y * 0.6, 9 - scroll * 6);
        camera.lookAt(pointer.x * 0.6, -0.4 - scroll * 1.2, -12);
        points.rotation.y = scroll * 0.9 + Math.sin(t * 0.05) * 0.08;
      },
    });
    if (!stage) return;
    stage.scene.add(points);

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => stage.invalidate();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      stage.dispose();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 [&>canvas]:h-full [&>canvas]:w-full" />;
}

export default BackgroundField;
