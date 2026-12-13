import { useCallback, useRef } from 'react';

import { hasFinePointer, prefersReducedMotion } from '@/lib/motion';

const MAX_SHIFT = 4;

export function useMagnetic<T extends HTMLElement>() {
  const frame = useRef(0);

  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    if (e.pointerType !== 'mouse' || !hasFinePointer() || prefersReducedMotion()) return;
    const el = e.currentTarget;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const dx = ((x - rect.left) / rect.width - 0.5) * 2;
      const dy = ((y - rect.top) / rect.height - 0.5) * 2;
      el.style.setProperty('--mx', `${(dx * MAX_SHIFT).toFixed(2)}px`);
      el.style.setProperty('--my', `${(dy * MAX_SHIFT * 0.6).toFixed(2)}px`);
    });
  }, []);

  const onPointerLeave = useCallback((e: React.PointerEvent<T>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  }, []);

  return { onPointerMove, onPointerLeave };
}
