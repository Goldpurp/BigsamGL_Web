import { useEffect, useRef } from 'react';

export function usePointerParallax<T extends HTMLElement>(scale = 1.08, strength = 10) {
  const elementRef = useRef<T>(null);

  useEffect(() => {
    const element = elementRef.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || !finePointer.matches || reducedMotion.matches) return;

    let frame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const paint = () => {
      const x = (pointerX / window.innerWidth - 0.5) * strength;
      const y = (pointerY / window.innerHeight - 0.5) * strength;
      element.style.transform = `scale(${scale}) translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [scale, strength]);

  return elementRef;
}
