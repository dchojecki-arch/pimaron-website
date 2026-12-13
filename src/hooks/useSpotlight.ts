import { useCallback, useRef } from 'react';

import { hasFinePointer } from '@/lib/motion';

export function useSpotlight<T extends HTMLElement>() {
  const frame = useRef(0);

  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    if (e.pointerType !== 'mouse' || !hasFinePointer()) return;
    const el = e.currentTarget;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${x - rect.left}px`);
      el.style.setProperty('--spot-y', `${y - rect.top}px`);
    });
  }, []);

  const onPointerLeave = useCallback(() => cancelAnimationFrame(frame.current), []);

  return { onPointerMove, onPointerLeave };
}
