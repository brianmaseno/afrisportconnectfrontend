import { useEffect, type RefObject } from 'react';

/**
 * One pointer listener for the whole marketing site: moves the cursor glow and
 * writes `--rx` / `--ry` onto whichever `[data-tilt]` card is under the pointer.
 * Skipped on touch devices and under reduced motion.
 */
export function usePointerFx(glowRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const glow = glowRef.current;
        if (glow) {
          glow.classList.add('on');
          glow.style.translate = `${e.clientX}px ${e.clientY}px`;
        }

        const card = (e.target as Element | null)?.closest<HTMLElement>('[data-tilt]');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        // ±4deg, tilting towards the pointer.
        card.style.setProperty('--ry', `${(((e.clientX - rect.left) / rect.width - 0.5) * 8).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - (e.clientY - rect.top) / rect.height) * 8).toFixed(2)}deg`);
      });
    };
    const onLeave = () => glowRef.current?.classList.remove('on');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [glowRef]);
}
