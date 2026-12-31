import { Suspense, type ReactNode } from 'react';

/**
 * Three.js is loaded on demand. Until a scene arrives its slot keeps the
 * final size, so nothing around it moves.
 */
export function Lazy3D({ children }: { children: ReactNode }) {
  return <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>{children}</Suspense>;
}
