import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, RotateCcw, Shield } from 'lucide-react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { addStudioLights, createStage, INK } from './stage';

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
 * A 30 second game modelled on AgentflowAI's gateway: move the router across
 * three lanes with a click, the lane buttons, A / D or the arrow keys.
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
  const [lastEvent, setLastEvent] = useState('Press start to route traffic');

  const phaseRef = useRef(phase);
  const laneRef = useRef(activeLane);
  const shieldRef = useRef(shieldActive);
  const streakRef = useRef(streak);
  const spawnTimerRef = useRef(0);
  const invalidateRef = useRef<() => void>(() => {});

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
    setLastEvent('Rate limiter shield up for 1.2s');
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
    setLastEvent('Live: click a lane or press A / D');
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

  // Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const stage = createStage(container, {
      fov: 52,
      background: INK.deep,
      onResize: (_w, _h, camera) => {
        camera.position.set(0, 4.3, 7.1);
        camera.lookAt(0, 0.1, -3.5);
      },
      onFrame: (dt) => frame(dt),
    });
    if (!stage) return;
    const { scene } = stage;
    scene.fog = new THREE.Fog(INK.deep, 9, 24);
    addStudioLights(scene);

    // Three lanes, the active one a step lighter.
    const stripGeo = new THREE.BoxGeometry(1.7, 0.08, 24);
    const laneStrips = LANE_X.map((x) => {
      const strip = new THREE.Mesh(
        stripGeo,
        new THREE.MeshStandardMaterial({ color: INK.raised, roughness: 0.85 }),
      );
      strip.position.set(x, -0.42, -7.5);
      scene.add(strip);
      return strip;
    });

    // The gateway line packets are judged on.
    const gatewayLine = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.04, 0.06),
      new THREE.MeshBasicMaterial({ color: INK.mist }),
    );
    gatewayLine.position.set(0, -0.36, 3.0);
    scene.add(gatewayLine);

    // The router the player moves.
    const playerMat = new THREE.MeshStandardMaterial({ color: INK.fg, roughness: 0.35 });
    const playerMesh = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.38, 0.78, 4, 0.08), playerMat);
    playerMesh.position.set(LANE_X[1], -0.08, 3.0);
    scene.add(playerMesh);

    const shieldMat = new THREE.MeshStandardMaterial({
      color: INK.pos,
      emissive: INK.pos,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0,
    });
    const shieldMesh = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 40), shieldMat);
    shieldMesh.rotation.x = Math.PI / 2;
    playerMesh.add(shieldMesh);

    const packetGeo: Record<PacketKind, THREE.BufferGeometry> = {
      cache: new THREE.OctahedronGeometry(0.42, 0),
      agent: new RoundedBoxGeometry(0.62, 0.62, 0.62, 3, 0.08),
      ddos: new THREE.TetrahedronGeometry(0.52, 0),
    };
    const packetMat: Record<PacketKind, THREE.MeshStandardMaterial> = {
      cache: new THREE.MeshStandardMaterial({ color: INK.pos, roughness: 0.4, flatShading: true }),
      agent: new THREE.MeshStandardMaterial({ color: INK.accent, roughness: 0.4 }),
      ddos: new THREE.MeshStandardMaterial({ color: INK.neg, roughness: 0.4, flatShading: true }),
    };

    const packets: GamePacket[] = [];
    const laneOn = new THREE.Color(INK.steel);
    const laneOff = new THREE.Color(INK.raised);

    const spawnPacket = () => {
      const r = Math.random();
      const kind: PacketKind = r < 0.38 ? 'cache' : r < 0.74 ? 'agent' : 'ddos';
      const lane = Math.floor(Math.random() * 3);
      const group = new THREE.Group();
      group.add(new THREE.Mesh(packetGeo[kind], packetMat[kind]));
      group.position.set(LANE_X[lane], 0.2, -16.5);
      scene.add(group);
      packets.push({ group, lane, kind, speed: 0.16 + Math.random() * 0.05, resolved: false });
    };

    function frame(dt: number) {
      // The round was tuned per frame at 60fps, so scale by elapsed time.
      const step = dt * 60;

      const targetX = LANE_X[laneRef.current];
      playerMesh.position.x += (targetX - playerMesh.position.x) * Math.min(0.28 * step, 1);
      shieldMat.opacity = shieldRef.current ? 0.95 : 0;
      playerMat.color.setHex(shieldRef.current ? INK.pos : INK.fg);
      laneStrips.forEach((strip, i) => {
        strip.material.color.copy(i === laneRef.current ? laneOn : laneOff);
      });

      if (phaseRef.current === 'playing') {
        spawnTimerRef.current += step;
        if (spawnTimerRef.current >= 28) {
          spawnTimerRef.current = 0;
          spawnPacket();
        }

        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          p.group.position.z += p.speed * step;
          p.group.rotation.y += 0.04 * step;
          p.group.rotation.x += 0.025 * step;

          if (!p.resolved && p.group.position.z >= 2.45 && p.group.position.z <= 3.55) {
            if (p.lane === laneRef.current) {
              p.resolved = true;
              if (p.kind === 'cache') {
                const nextStreak = streakRef.current + 1;
                streakRef.current = nextStreak;
                setStreak(nextStreak);
                setScore((v) => v + 100 + Math.min(nextStreak * 10, 100));
                setP99((v) => Math.max(8, v - 1));
                setLastEvent('Cache hit routed via Redis, +100');
              } else if (p.kind === 'agent') {
                const nextStreak = streakRef.current + 1;
                streakRef.current = nextStreak;
                setStreak(nextStreak);
                setScore((v) => v + 150 + Math.min(nextStreak * 15, 150));
                setLastEvent('Agent task dispatched to ECS, +150');
              } else if (shieldRef.current) {
                setScore((v) => v + 120);
                setLastEvent('DDoS blocked by the rate limiter, +120');
              } else {
                streakRef.current = 0;
                setStreak(0);
                setScore((v) => Math.max(0, v - 120));
                setP99((v) => Math.min(240, v + 32));
                setLastEvent('429 spike from an unshielded DDoS, -120');
              }
              scene.remove(p.group);
              packets.splice(i, 1);
              continue;
            }
          }

          if (p.group.position.z > 4.6) {
            if (!p.resolved && p.kind === 'ddos') setScore((v) => v + 40);
            scene.remove(p.group);
            packets.splice(i, 1);
          }
        }
      } else {
        while (packets.length > 0) scene.remove(packets.pop()!.group);
      }
    }

    invalidateRef.current = stage.invalidate;
    return () => {
      while (packets.length > 0) scene.remove(packets.pop()!.group);
      Object.values(packetGeo).forEach((g) => g.dispose());
      Object.values(packetMat).forEach((m) => m.dispose());
      stage.dispose();
    };
  }, []);

  useEffect(() => {
    invalidateRef.current();
  }, [phase, activeLane, shieldActive]);

  const tier =
    score >= 2400
      ? 'S tier, principal throughput'
      : score >= 1400
        ? 'A tier, senior systems'
        : 'B tier, solid latency';

  const stats: [string, string][] = [
    ['Score', score.toLocaleString('en-US')],
    ['Streak', `${streak}x`],
    ['P99', `${p99}ms`],
    ['Time', `${timeLeft}s`],
    ['Best', bestScore.toLocaleString('en-US')],
  ];

  return (
    <div className="overflow-hidden spot rounded-2xl border border-line bg-card/80 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
        <p className="min-w-0 truncate text-sm leading-5 text-fg2" aria-live="polite">
          {lastEvent}
        </p>
        <dl className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {stats.map(([label, value]) => (
            <div key={label} className="flex items-baseline gap-2">
              <dt className="text-xs leading-4 text-fg3">{label}</dt>
              <dd className="font-mono text-sm leading-5 tabular-nums text-fg">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Click a lane to move the router while a round is running */}
      <div onClick={handleArenaClick} className="relative h-80 w-full select-none sm:h-96">
        <div ref={mountRef} className="stage h-full w-full" />

        {phase !== 'playing' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-deep/60 px-5 text-center">
            {phase === 'finished' ? (
              <>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.01em] text-fg sm:text-[28px]">
                  {score.toLocaleString('en-US')} points
                </h3>
                <p className="mt-2 text-sm leading-5 text-fg2">{tier}</p>
                <p className="meta mt-2">
                  Final P99 {p99}ms · best {bestScore.toLocaleString('en-US')}
                </p>
              </>
            ) : (
              <>
                <h3 className="max-w-md text-2xl font-medium leading-tight tracking-[-0.01em] text-fg sm:text-[28px]">
                  Route agent traffic, dodge DDoS spikes
                </h3>
                <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm leading-5 text-fg2">
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-pos" />
                    Catch cache hits
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    Catch agent tasks
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-neg" />
                    Avoid DDoS, or shield with <kbd className="kbd">Space</kbd>
                  </li>
                </ul>
              </>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="btn btn-primary mt-6"
            >
              {phase === 'finished' ? (
                <>
                  <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                  <span>Play again</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" strokeWidth={1.5} />
                  <span>Start a 30 second round</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((lane) => (
            <button
              key={lane}
              type="button"
              onClick={() => selectLane(lane)}
              aria-pressed={activeLane === lane}
              className={`btn btn-sm h-10 sm:h-8 ${
                activeLane === lane
                  ? 'border border-line2 bg-raised text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]'
                  : 'border border-line text-fg2 hover:text-fg'
              }`}
            >
              Lane {lane + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1 text-xs leading-4 text-fg3 md:inline-flex">
            <kbd className="kbd">A</kbd>
            <kbd className="kbd">D</kbd>
            <span className="ml-1">or arrow keys to move</span>
          </span>
          <button
            type="button"
            disabled={phase !== 'playing' || shieldCooldown}
            onClick={triggerShield}
            className="btn btn-sm btn-secondary h-10 sm:h-8"
          >
            <Shield className="h-4 w-4 text-fg2" strokeWidth={1.5} />
            <span>{shieldCooldown ? 'Cooling down' : 'Rate shield'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
