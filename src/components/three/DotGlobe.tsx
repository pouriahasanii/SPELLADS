'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type * as THREE from 'three';
import { CanvasShell } from '@/components/three/CanvasShell';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const RADIUS = 1.5;
const SECONDS_PER_TURN = 40;

function Globe({ color, count }: { color: string; count: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const reduced = usePrefersReducedMotion();

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const theta = golden * i;
      array[i * 3] = Math.cos(theta) * ring * RADIUS;
      array[i * 3 + 1] = y * RADIUS;
      array[i * 3 + 2] = Math.sin(theta) * ring * RADIUS;
    }
    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (groupRef.current && !reduced) {
      groupRef.current.rotation.y += ((Math.PI * 2) / SECONDS_PER_TURN) * delta;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.35, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach='attributes-position' args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.022}
          color={color}
          transparent
          opacity={0.85}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

type Props = {
  className?: string;
  color?: string;
  count?: number;
};

/** کرهٔ نقطه‌ای: ۳۰۰۰ نقطه، یک دور کامل در ۴۰ ثانیه (بر اساس delta زمان، بدون jitter). */
export function DotGlobe({ className = '', color = '#ff5a1f', count = 3000 }: Props) {
  return (
    <CanvasShell
      className={className}
      label='کرهٔ نقطه‌ای متحرک'
      cameraZ={4.6}
      fallback={
        <div
          aria-hidden='true'
          className='absolute inset-[10%] rounded-full border border-dashed border-line'
        />
      }
    >
      <Globe color={color} count={count} />
    </CanvasShell>
  );
}
