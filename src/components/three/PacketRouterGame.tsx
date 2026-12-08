import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, RotateCcw, Shield, Zap } from 'lucide-react';

type PacketKind = 'cache' | 'agent' | 'ddos';

interface GamePacket {
  group: THREE.Group;
  lane: number;
  kind: PacketKind;
  speed: number;
  resolved: boolean;
}

const LANE_X = [-2.2, 0, 2.2];
const ROUND_SECONDS = 30;
const BEST_SCORE_KEY = 'dhruv_gateway_best_score';

/**
 * Playable 3D Three.js Mini-Game: "Gateway Router // Packet Dispatch"
 * Click directly on the 3D lanes, use Lane 1/2/3 buttons, or A/D / Arrow keys.
 */
export function PacketRouterGame() {
  const mountRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [streak, setStreak] = useState(0);
  const [p99, setP99] = useState(14);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [activeLane, setActiveLane] = useState(1);
  const [shieldActive, setShieldActive] = useState(false);
  const [shieldCooldown, setShieldCooldown] = useState(false);
  const [lastEvent, setLastEvent] = useState('Standby — hit Start to route traffic');

  const phaseRef = useRef(phase);
  const laneRef = useRef(activeLane);
  const shieldRef = useRef(shieldActive);
  const streakRef = useRef(streak);
  const spawnTimerRef = useRef(0);

  phaseRef.current = phase;
  laneRef.current = activeLane;
  shieldRef.current = shieldActive;
  streakRef.current = streak;

  const selectLane = useCallback((lane: number) => {
    const clamped = Math.max(0, Math.min(2, lane));
    laneRef.current = clamped;
    setActiveLane(clamped);
  }, []);

  const triggerShield = useCallback(() => {
    if (phaseRef.current !== 'playing' || shieldCooldown || shieldRef.current) return;
    shieldRef.current = true;
    setShieldActive(true);
    setShieldCooldown(true);
    setLastEvent('RATE LIMITER SHIELD ACTIVE (1.2s)');
    window.setTimeout(() => {
      shieldRef.current = false;
      setShieldActive(false);
    }, 1200);
    window.setTimeout(() => setShieldCooldown(false), 3200);
  }, [shieldCooldown]);

  const startGame = useCallback(() => {
    phaseRef.current = 'playing';
    laneRef.current = 1;
    shieldRef.current = false;
    streakRef.current = 0;
    spawnTimerRef.current = 26; // Spawn first packet immediately

    setScore(0);
    setStreak(0);
    setP99(14);
    setTimeLeft(ROUND_SECONDS);
    setActiveLane(1);
    setShieldActive(false);
    setShieldCooldown(false);
    setLastEvent('LIVE: Click 3D lanes, buttons, or press A / D');
    setPhase('playing');
  }, []);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          phaseRef.current = 'finished';
          setPhase('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Persist best score
  useEffect(() => {
    if (phase === 'finished' && score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // ignore storage errors
      }
    }
  }, [phase, score, bestScore]);

  // Keyboard controls while playing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        selectLane(laneRef.current - 1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        selectLane(laneRef.current + 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        triggerShield();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectLane, triggerShield]);

  // Direct click on 3D arena to switch lanes
  const handleArenaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (phaseRef.current !== 'playing') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    if (relX < 0.36) selectLane(0);
    else if (relX > 0.64) selectLane(2);
    else selectLane(1);
  };

  // Three.js WebGL Engine
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b14, 0.035);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.3, 7.1);
    camera.lookAt(0, 0.1, -3.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x070b14, 1);
    container.appendChild(renderer.domElement);

    // Subtle floor grid
    const grid = new THREE.GridHelper(28, 28, 0x1e293b, 0x0f172a);
    grid.position.set(0, -0.38, -6);
    scene.add(grid);

    // 3 Lane Floor Strips + Rails
    const stripGeo = new THREE.PlaneGeometry(1.5, 22);
    stripGeo.rotateX(-Math.PI / 2);
    const laneStrips: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const stripMat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0x38bdf8 : 0x1e293b,
        transparent: true,
        opacity: i === 1 ? 0.16 : 0.08,
      });
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(LANE_X[i], -0.36, -6.5);
      scene.add(strip);
      laneStrips.push(strip);
    }

    // Gateway finish line bar
    const lineGeo = new THREE.BoxGeometry(7.2, 0.06, 0.12);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const gatewayLine = new THREE.Mesh(lineGeo, lineMat);
    gatewayLine.position.set(0, -0.33, 3.0);
    scene.add(gatewayLine);

    // Player Gateway Router Switch
    const playerGeo = new THREE.BoxGeometry(1.3, 0.38, 0.78);
    const playerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });
    const playerMesh = new THREE.Mesh(playerGeo, playerMat);
    playerMesh.position.set(LANE_X[1], -0.08, 3.0);
    scene.add(playerMesh);

    const playerWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(playerGeo),
      new THREE.LineBasicMaterial({ color: 0xe0f2fe })
    );
    playerMesh.add(playerWire);

    // Shield ring
    const shieldGeo = new THREE.TorusGeometry(0.95, 0.05, 8, 32);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.0,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.rotation.x = Math.PI / 2;
    playerMesh.add(shieldMesh);

    // Shared geometries for packets
    const cacheGeo = new THREE.OctahedronGeometry(0.45, 0);
    const agentGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const ddosGeo = new THREE.TetrahedronGeometry(0.55, 0);

    const packets: GamePacket[] = [];

    const spawnPacket = () => {
      const r = Math.random();
      const kind: PacketKind = r < 0.38 ? 'cache' : r < 0.74 ? 'agent' : 'ddos';
      const lane = Math.floor(Math.random() * 3);

      const geo = kind === 'cache' ? cacheGeo : kind === 'agent' ? agentGeo : ddosGeo;
      const color =
        kind === 'cache' ? 0x10b981 : kind === 'agent' ? 0xf59e0b : 0xef4444;

      const group = new THREE.Group();
      const coreMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.55,
      });
      const wireMat = new THREE.MeshBasicMaterial({
        color: kind === 'cache' ? 0x6ee7b7 : kind === 'agent' ? 0xfde68a : 0xfca5a5,
        wireframe: true,
      });
      group.add(new THREE.Mesh(geo, coreMat));
      group.add(new THREE.Mesh(geo, wireMat));

      group.position.set(LANE_X[lane], 0.2, -16.5);
      scene.add(group);

      packets.push({
        group,
        lane,
        kind,
        speed: 0.16 + Math.random() * 0.05,
        resolved: false,
      });
    };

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

      const targetX = LANE_X[laneRef.current];
      playerMesh.position.x += (targetX - playerMesh.position.x) * 0.28;
      shieldMat.opacity = shieldRef.current ? 0.95 : 0.0;
      playerMat.color.setHex(shieldRef.current ? 0x10b981 : 0x38bdf8);

      for (let i = 0; i < 3; i++) {
        const mat = laneStrips[i].material as THREE.MeshBasicMaterial;
        const active = i === laneRef.current;
        mat.color.setHex(active ? 0x38bdf8 : 0x1e293b);
        mat.opacity = active ? 0.2 : 0.07;
      }

      if (phaseRef.current === 'playing') {
        spawnTimerRef.current += 1;
        if (spawnTimerRef.current >= 28) {
          spawnTimerRef.current = 0;
          spawnPacket();
        }

        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          p.group.position.z += p.speed;
          p.group.rotation.y += 0.04;
          p.group.rotation.x += 0.025;

          if (!p.resolved && p.group.position.z >= 2.45 && p.group.position.z <= 3.55) {
            if (p.lane === laneRef.current) {
              p.resolved = true;
              if (p.kind === 'cache') {
                const nextStreak = streakRef.current + 1;
                streakRef.current = nextStreak;
                setStreak(nextStreak);
                setScore((s) => s + 100 + Math.min(nextStreak * 10, 100));
                setP99((v) => Math.max(8, v - 1));
                setLastEvent('CACHE_HIT routed via Redis (+100)');
              } else if (p.kind === 'agent') {
                const nextStreak = streakRef.current + 1;
                streakRef.current = nextStreak;
                setStreak(nextStreak);
                setScore((s) => s + 150 + Math.min(nextStreak * 15, 150));
                setLastEvent('AGENT_TASK dispatched to ECS (+150)');
              } else if (p.kind === 'ddos') {
                if (shieldRef.current) {
                  setScore((s) => s + 120);
                  setLastEvent('DDoS blocked by Rate Limiter (+120)');
                } else {
                  streakRef.current = 0;
                  setStreak(0);
                  setScore((s) => Math.max(0, s - 120));
                  setP99((v) => Math.min(240, v + 32));
                  setLastEvent('429 SPIKE! Hit unshielded DDoS (-120)');
                }
              }
              scene.remove(p.group);
              p.group.children.forEach((c) => ((c as THREE.Mesh).material as THREE.Material).dispose());
              packets.splice(i, 1);
              continue;
            }
          }

          if (p.group.position.z > 4.6) {
            if (!p.resolved && p.kind === 'ddos') {
              setScore((s) => s + 40);
            }
            scene.remove(p.group);
            p.group.children.forEach((c) => ((c as THREE.Mesh).material as THREE.Material).dispose());
            packets.splice(i, 1);
          }
        }
      } else {
        while (packets.length > 0) {
          const p = packets.pop()!;
          scene.remove(p.group);
          p.group.children.forEach((c) => ((c as THREE.Mesh).material as THREE.Material).dispose());
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      while (packets.length > 0) {
        const p = packets.pop()!;
        scene.remove(p.group);
        p.group.children.forEach((c) => ((c as THREE.Mesh).material as THREE.Material).dispose());
      }
      stripGeo.dispose();
      laneStrips.forEach((s) => (s.material as THREE.Material).dispose());
      lineGeo.dispose();
      lineMat.dispose();
      playerGeo.dispose();
      playerMat.dispose();
      shieldGeo.dispose();
      shieldMat.dispose();
      cacheGeo.dispose();
      agentGeo.dispose();
      ddosGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const tier =
    score >= 2400
      ? 'S-Tier // Principal Throughput'
      : score >= 1400
        ? 'A-Tier // Senior Systems'
        : 'B-Tier // Solid Latency';

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#090d16] px-4 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sky-400">GATEWAY_ROUTER.3D</span>
          <span className="hidden text-slate-600 sm:inline">|</span>
          <span className="text-slate-300">{lastEvent}</span>
        </div>

        <div className="flex items-center gap-4">
          <span>
            SCORE <strong className="text-amber-400">{score}</strong>
          </span>
          <span>
            STREAK <strong className="text-emerald-400">{streak}x</strong>
          </span>
          <span>
            P99 <strong className="text-sky-300">{p99}ms</strong>
          </span>
          <span>
            TTL <strong className="text-white">{timeLeft}s</strong>
          </span>
          <span className="hidden text-slate-500 sm:inline">BEST {bestScore}</span>
        </div>
      </div>

      {/* 3D WebGL Arena (click anywhere on lanes while playing) */}
      <div
        onClick={handleArenaClick}
        className="relative h-72 w-full cursor-pointer select-none sm:h-80"
      >
        <div ref={mountRef} className="h-full w-full" />

        {phase !== 'playing' && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              startGame();
            }}
            className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-[#070b14]/80 px-4 text-center backdrop-blur-[2px]"
          >
            {phase === 'finished' ? (
              <>
                <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  30s Benchmark Complete
                </div>
                <div
                  className="mt-2 text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {score} pts · {tier}
                </div>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  Final P99 Latency: {p99}ms · Best Score: {bestScore}
                </p>
              </>
            ) : (
              <>
                <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
                  Interactive 3D Systems Mini-Game
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Route Agent Traffic. Dodge DDoS Spikes.
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300">
                  Catch <span className="text-emerald-400">Emerald (Cache Hit)</span> and{' '}
                  <span className="text-amber-400">Amber (Agent Task)</span> packets. Avoid{' '}
                  <span className="text-red-400">Red (DDoS)</span> or press{' '}
                  <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-100">Space</kbd> to shield.
                </p>
              </>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-colors hover:bg-sky-300"
            >
              {phase === 'finished' ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Play Again</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Start 30s Dispatch</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Tactile Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#090d16] px-4 py-2.5">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((lane) => (
            <button
              key={lane}
              type="button"
              onClick={() => selectLane(lane)}
              className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                activeLane === lane
                  ? 'border-sky-400/70 bg-sky-400/15 text-sky-300'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              Lane {lane + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={phase !== 'playing' || shieldCooldown}
            onClick={triggerShield}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>{shieldCooldown ? 'Cooldown...' : 'Rate Shield (Space)'}</span>
          </button>

          <span className="hidden items-center gap-1 font-mono text-[11px] text-slate-500 md:inline-flex">
            <Zap className="h-3 w-3 text-amber-400" />
            Click 3D Lanes · A / D · ← / →
          </span>
        </div>
      </div>
    </div>
  );
}
