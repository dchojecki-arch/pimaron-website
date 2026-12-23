import type { PointerEvent } from 'react';

/**
 * Handlers that publish the pointer position to CSS (--mx, --my, --spot-o) so a
 * surface can paint soft light under the cursor. Mouse only; touch gets nothing.
 */
export function usePointerLight<T extends HTMLElement>() {
  const onPointerMove = (event: PointerEvent<T>) => {
    if (event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    el.style.setProperty('--spot-o', '1');
  };
  const onPointerLeave = (event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty('--spot-o', '0');
  };
  return { onPointerMove, onPointerLeave };
}
