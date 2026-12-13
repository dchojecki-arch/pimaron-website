import { useEffect, useRef } from 'react';

import { hasFinePointer, prefersReducedMotion } from '@/lib/motion';

/**
 * Page-wide visual layer: scroll progress bar, film grain and a cursor halo
 * that only shows over dark surfaces. Purely decorative and pointer-transparent.
 */
export default function AmbientFx() {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current?.style.setProperty('--progress', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !hasFinePointer() || prefersReducedMotion()) return;
    let raf = 0;
    let tx = -999;
    let ty = -999;
    let x = tx;
    let y = ty;
    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      glow.style.setProperty('--cx', `${x.toFixed(1)}px`);
      glow.style.setProperty('--cy', `${y.toFixed(1)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (x === -999) {
        x = e.clientX;
        y = e.clientY;
      }
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add('is-active');
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => glow.classList.remove('is-active');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={barRef} className="scroll-progress" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}
