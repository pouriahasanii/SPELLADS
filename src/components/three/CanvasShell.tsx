'use client';

import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

type Props = {
  children: ReactNode;
  fallback: ReactNode;
  label: string;
  className?: string;
  cameraZ?: number;
  fov?: number;
};

/**
 * پوشش مشترک صحنه‌های WebGL: تشخیص پشتیبانی، fallback،
 * توقف رندر خارج از viewport، سقف DPR برابر ۲ و مدیریت context loss.
 *
 * نکته: این کامپوننت خودش position: relative دارد؛ برای قرار دادن absolute
 * آن را داخل یک wrapper بگذارید (به ResourcesBlock نگاه کنید).
 * cameraZ پیش‌فرض ۵٫۵ است؛ کره‌ای با شعاع ۱٫۶ همراه با rim glow بدون برش داخل کادر جا می‌شود.
 */
export function CanvasShell({
  children,
  fallback,
  label,
  className = '',
  cameraZ = 5.5,
  fov = 40,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} role='img' aria-label={label} className={`relative ${className}`}>
      {supported ? (
        <Canvas
          frameloop={visible ? 'always' : 'never'}
          dpr={[1, 2]}
          gl={{ powerPreference: 'high-performance', antialias: true, alpha: true }}
          camera={{ position: [0, 0, cameraZ], fov }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) =>
              event.preventDefault(),
            );
          }}
        >
          {children}
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
