'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { CanvasShell } from '@/components/three/CanvasShell';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const VERTEX = `
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewDir = -mv.xyz;
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT = `
uniform sampler2D uMap;
uniform vec3 uRim;
uniform float uConcave;
uniform float uRimPower;

varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;

void main() {
  vec2 uv = vUv;
  if (uConcave > 0.5) uv.x = 1.0 - uv.x;
  vec3 base = texture2D(uMap, uv).rgb;

  vec3 n = normalize(vNormalView);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vViewDir);

  float ndv = clamp(dot(n, v), 0.0, 1.0);
  float rim = pow(1.0 - ndv, uRimPower);
  float vignette = smoothstep(0.0, 0.6, ndv);

  vec3 lightDir = normalize(vec3(-0.4, 0.6, 0.7));
  vec3 h = normalize(lightDir + v);
  float spec = pow(max(dot(n, h), 0.0), 48.0);

  vec3 color = base * mix(0.35, 1.0, vignette) + uRim * rim * 0.9 + vec3(spec) * 0.35;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** TODO(phase-0): جایگزینی با بافت پانورامای ۳۶۰° واقعی (prop با نام panoramaSrc). */
function createProceduralPanorama(accent: string): THREE.CanvasTexture {
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#04060c');
    bg.addColorStop(0.5, '#10162a');
    bg.addColorStop(1, '#04060c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const rand = mulberry32(7);
    for (let i = 0; i < 7; i += 1) {
      const x = rand() * W;
      const y = H * (0.25 + rand() * 0.5);
      const r = 140 + rand() * 260;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, accent);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += W / 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += H / 8) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 500; i += 1) {
      ctx.globalAlpha = 0.2 + rand() * 0.6;
      const s = 0.8 + rand() * 1.8;
      ctx.fillRect(rand() * W, rand() * H, s, s);
    }
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

type SceneProps = {
  autoRotate: boolean;
  speed: number;
  rimColor: string;
  mode: 'convex' | 'concave';
  panoramaSrc?: string;
};

function SphereScene({ autoRotate, speed, rimColor, mode, panoramaSrc }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dragging = useRef(false);
  const hovering = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const gl = useThree((state) => state.gl);
  const reduced = usePrefersReducedMotion();
  const [remote, setRemote] = useState<THREE.Texture | null>(null);

  const procedural = useMemo(() => createProceduralPanorama(rimColor), [rimColor]);
  useEffect(() => () => procedural.dispose(), [procedural]);

  useEffect(() => {
    if (!panoramaSrc) return;
    let disposed = false;
    let loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().load(panoramaSrc, (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      loaded = texture;
      setRemote(texture);
    });
    return () => {
      disposed = true;
      loaded?.dispose();
    };
  }, [panoramaSrc]);

  const texture = remote ?? procedural;

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uRim: { value: new THREE.Color(rimColor) },
      uConcave: { value: mode === 'concave' ? 1 : 0 },
      uRimPower: { value: 2.6 },
    }),
    [texture, rimColor, mode],
  );

  useEffect(() => {
    const el = gl.domElement;
    el.style.touchAction = 'pan-y';
    el.style.cursor = 'grab';

    const onDown = (event: PointerEvent) => {
      dragging.current = true;
      last.current = { x: event.clientX, y: event.clientY };
      el.style.cursor = 'grabbing';
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        /* pointer already released */
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.current = {
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((event.clientY - rect.top) / rect.height) * 2 - 1),
      };
      const group = groupRef.current;
      if (!dragging.current || !group) return;
      const dx = event.clientX - last.current.x;
      const dy = event.clientY - last.current.y;
      last.current = { x: event.clientX, y: event.clientY };
      velocity.current = { x: dy * 0.004, y: dx * 0.005 };
      group.rotation.y += dx * 0.005;
      group.rotation.x = THREE.MathUtils.clamp(group.rotation.x + dy * 0.004, -1, 1);
    };

    const onUp = (event: PointerEvent) => {
      dragging.current = false;
      el.style.cursor = 'grab';
      try {
        el.releasePointerCapture(event.pointerId);
      } catch {
        /* not captured */
      }
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hovering.current = true;
    };

    const onLeave = () => {
      hovering.current = false;
      pointer.current = { x: 0, y: 0 };
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [gl]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (!dragging.current) {
      group.rotation.y += velocity.current.y;
      group.rotation.x += velocity.current.x;
      velocity.current = { x: velocity.current.x * 0.92, y: velocity.current.y * 0.92 };
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0, 2, delta);
      if (autoRotate && !reduced && !hovering.current) {
        group.rotation.y += speed * delta;
      }
    }

    if (!reduced) {
      group.position.x = THREE.MathUtils.damp(group.position.x, pointer.current.x * 0.15, 4, delta);
      group.position.y = THREE.MathUtils.damp(group.position.y, pointer.current.y * 0.1, 4, delta);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.6, 96, 96]} />
        <shaderMaterial
          key={mode}
          vertexShader={VERTEX}
          fragmentShader={FRAGMENT}
          uniforms={uniforms}
          side={mode === 'concave' ? THREE.BackSide : THREE.FrontSide}
        />
      </mesh>
    </group>
  );
}

function SphereFallback() {
  return (
    <div
      aria-hidden='true'
      className='absolute inset-[8%] rounded-full border border-line bg-[radial-gradient(circle_at_30%_30%,var(--accent),transparent_65%)] opacity-40'
    />
  );
}

type Props = {
  className?: string;
  autoRotate?: boolean;
  speed?: number;
  rimColor?: string;
  mode?: 'convex' | 'concave';
  panoramaSrc?: string;
};

export function HeroSphere({
  className = '',
  autoRotate = true,
  speed = 0.18,
  rimColor = '#ff5a1f',
  mode = 'convex',
  panoramaSrc,
}: Props) {
  return (
    <CanvasShell
      className={className}
      label='کرهٔ سه‌بعدی تعاملی'
      fallback={<SphereFallback />}
    >
      <SphereScene
        autoRotate={autoRotate}
        speed={speed}
        rimColor={rimColor}
        mode={mode}
        panoramaSrc={panoramaSrc}
      />
    </CanvasShell>
  );
}
