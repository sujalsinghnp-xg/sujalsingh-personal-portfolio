import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const WIDTH = 48.0;
const HEIGHT = 27.0;
const METABALL_COUNT = 5;

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec2 vUv;
uniform float u_time;
uniform vec3 u_metaballs[5];
const float WIDTH = 48.0;
const float HEIGHT = 27.0;
out vec4 fragColor;

vec3 palette(float t) {
  vec3 a = vec3(0.5, 0.5, 0.5);
  vec3 b = vec3(0.5, 0.5, 0.5);
  vec3 c = vec3(1.0, 1.0, 1.0);
  vec3 d = vec3(0.957, 0.804, 0.623);
  return a + b * cos(6.28318 * (c * t + d));
}

void main() {
  vec2 pixel = vUv * vec2(WIDTH, HEIGHT);
  float fieldSum = 0.0;
  
  for (int i = 0; i < 5; i++) {
    vec3 mb = u_metaballs[i];
    float dx = pixel.x - mb.x;
    float dy = pixel.y - mb.y;
    float radiusSq = mb.z * mb.z;
    fieldSum += radiusSq / (dx * dx + dy * dy);
  }
  
  float t = smoothstep(0.95, 1.05, fieldSum);
  float paletteUV = pixel.x / (WIDTH * 1.5) + u_time * 0.1;
  vec3 color = palette(paletteUV);
  
  fragColor = vec4(color * t, 1.0);
}
`;

interface MetaballData {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  speed: number;
  phase: number;
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const ctx =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return !!ctx;
  } catch {
    return false;
  }
}

function MetaballField() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const metaballs = useMemo<MetaballData[]>(() => {
    return Array.from({ length: METABALL_COUNT }, () => ({
      x: Math.random() * WIDTH,
      y: Math.random() * HEIGHT,
      radius: 3.5 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      speed: 0.3 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    }));
  }, []);

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_metaballs: { value: Array.from({ length: METABALL_COUNT }, () => new THREE.Vector3(0, 0, 0)) },
    }),
    []
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    uniforms.u_time.value = time;

    for (let i = 0; i < METABALL_COUNT; i++) {
      const mb = metaballs[i];
      mb.x = WIDTH / 2 + Math.sin(time * mb.speed + mb.phase) * WIDTH * 0.35;
      mb.y = HEIGHT / 2 + Math.cos(time * mb.speed * 0.7 + mb.phase) * HEIGHT * 0.35;
      (uniforms.u_metaballs.value[i] as THREE.Vector3).set(mb.x, mb.y, mb.radius);
    }
  });

  const planeWidth = Math.max(viewport.width, WIDTH);
  const planeHeight = Math.max(viewport.height, HEIGHT);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[planeWidth, planeHeight]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={false}
        glslVersion={THREE.GLSL3}
      />
    </mesh>
  );
}

function FallbackBackground() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 30% 50%, rgba(255,75,31,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(255,144,104,0.1) 0%, transparent 50%)',
      }}
    />
  );
}

export default function Metaballs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglAvailable(checkWebGLSupport());
  }, []);

  if (webglAvailable === null) return null;

  if (!webglAvailable) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      >
        <FallbackBackground />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        opacity: 0.6,
      }}
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 5], zoom: 1, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false }}
        style={{ width: '100%', height: '100%' }}
      >
        <MetaballField />
      </Canvas>
    </div>
  );
}
