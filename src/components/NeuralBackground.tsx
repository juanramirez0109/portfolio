import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  count?: number;
  /** Line buffer = count × multiplier (each segment is 2 vertices). Lower = less CPU (O(n²) scan). */
  lineSegMultiplier?: number;
}

function ParticleSystem({ count = 72, lineSegMultiplier = 10 }: ParticleSystemProps) {
  const meshRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      vel[i * 3] = (Math.random() - 0.5) * 0.018;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.018;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    
    return [pos, vel];
  }, [count]);
  
  const maxLineSegments = count * lineSegMultiplier;

  const linePositions = useMemo(() => {
    return new Float32Array(maxLineSegments * 6);
  }, [maxLineSegments]);

  const lineColors = useMemo(() => {
    return new Float32Array(maxLineSegments * 6);
  }, [maxLineSegments]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const posArray = meshRef.current.geometry.attributes.position.array as Float32Array;
    
    // Update particle positions
    for (let i = 0; i < count; i++) {
      posArray[i * 3] += velocities[i * 3];
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];
      
      // Boundary check
      if (Math.abs(posArray[i * 3]) > 10) velocities[i * 3] *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > 10) velocities[i * 3 + 1] *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > 5) velocities[i * 3 + 2] *= -1;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.06;
    
    // Update connections
    if (linesRef.current) {
      let lineIndex = 0;
      const linePos = linesRef.current.geometry.attributes.position.array as Float32Array;
      const lineCol = linesRef.current.geometry.attributes.color.array as Float32Array;
      
      const maxSegments = Math.floor(linePos.length / 6);

      outer: for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          if (lineIndex >= maxSegments) break outer;
          const dx = posArray[i * 3] - posArray[j * 3];
          const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
          const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 2.5) {
            linePos[lineIndex * 6] = posArray[i * 3];
            linePos[lineIndex * 6 + 1] = posArray[i * 3 + 1];
            linePos[lineIndex * 6 + 2] = posArray[i * 3 + 2];
            linePos[lineIndex * 6 + 3] = posArray[j * 3];
            linePos[lineIndex * 6 + 4] = posArray[j * 3 + 1];
            linePos[lineIndex * 6 + 5] = posArray[j * 3 + 2];

            const alpha = 1 - dist / 2.5;
            // Cyan to purple gradient based on distance
            lineCol[lineIndex * 6] = 0 * alpha;
            lineCol[lineIndex * 6 + 1] = 0.94 * alpha;
            lineCol[lineIndex * 6 + 2] = 1 * alpha;
            lineCol[lineIndex * 6 + 3] = 0.44 * alpha;
            lineCol[lineIndex * 6 + 4] = 0 * alpha;
            lineCol[lineIndex * 6 + 5] = 1 * alpha;

            lineIndex++;
          }
        }
      }

      // Only draw filled vertex pairs; drawing the full buffer caused WebGL to choke on tens of thousands of junk line segments.
      linesRef.current.geometry.setDrawRange(0, lineIndex * 2);

      linesRef.current.geometry.attributes.position.needsUpdate = true;
      linesRef.current.geometry.attributes.color.needsUpdate = true;
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.06;
    }
  });

  return (
    <>
      <points ref={meshRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color="#00F0FF"
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments ref={linesRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}

type ParticleTier = { count: number; lineSegMultiplier: number };

/** True if a WebGL context can be created (fails in many sandboxes / GPU-off setups). */
function probeWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const opts: WebGLContextAttributes = {
      alpha: true,
      antialias: false,
      depth: true,
      stencil: false,
      failIfMajorPerformanceCaveat: false,
      powerPreference: 'default',
    };
    const gl2 = canvas.getContext('webgl2', opts);
    if (gl2) {
      gl2.getExtension('WEBGL_lose_context')?.loseContext();
      return true;
    }
    const gl1 = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts as never);
    if (!gl1 || !('getExtension' in gl1)) return false;
    gl1.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function readParticleTier(): ParticleTier {
  if (typeof window === 'undefined') return { count: 72, lineSegMultiplier: 10 };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { count: 28, lineSegMultiplier: 6 };
  }
  if (window.matchMedia('(pointer: coarse) and (hover: none)').matches) {
    return { count: 44, lineSegMultiplier: 8 };
  }
  // Chrome + integrated GPU: keep O(n²) line scan cheap; still reads well at 72/80.
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (mem != null && mem <= 4) return { count: 56, lineSegMultiplier: 8 };
  if (cores <= 4) return { count: 64, lineSegMultiplier: 9 };
  return { count: 80, lineSegMultiplier: 10 };
}

function NeuralBackground() {
  const webglOk = useMemo(() => probeWebGL(), []);
  const [tier, setTier] = useState<ParticleTier>(() => readParticleTier());

  useEffect(() => {
    const mqs = [
      '(prefers-reduced-motion: reduce)',
      '(pointer: coarse) and (hover: none)',
    ] as const;
    const lists = mqs.map((q) => window.matchMedia(q));
    const sync = () => setTier(readParticleTier());
    lists.forEach((mq) => mq.addEventListener('change', sync));
    return () => {
      lists.forEach((mq) => mq.removeEventListener('change', sync));
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 h-dvh min-h-dvh w-full"
      style={{ background: 'radial-gradient(ellipse at center, #0a0a0a 0%, #050505 100%)' }}
    >
      <div className="absolute inset-0 h-full w-full min-h-0">
        {webglOk ? (
          <Canvas
            className="h-full w-full min-h-0 !block touch-none"
            style={{ width: '100%', height: '100%', minHeight: '100%' }}
            camera={{ position: [0, 0, 12], fov: 60 }}
            dpr={[1, 1.5]}
            frameloop="always"
            gl={{
              antialias: false,
              alpha: true,
              powerPreference: 'default',
              stencil: false,
              depth: true,
            }}
          >
            <ambientLight intensity={0.55} />
            <ParticleSystem
              key={`${tier.count}-${tier.lineSegMultiplier}`}
              count={tier.count}
              lineSegMultiplier={tier.lineSegMultiplier}
            />
          </Canvas>
        ) : (
          <div
            className="neural-bg-css-fallback h-full w-full min-h-0"
            role="img"
            aria-label="Decorative animated background (WebGL unavailable in this environment)"
          />
        )}
      </div>
    </div>
  );
}

export default NeuralBackground;
