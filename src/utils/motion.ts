'use client';

import { useEffect, useRef, type RefObject } from 'react';

/** Last known pointer position in viewport pixels, shared by every animated piece. */
export const pointer = { x: 0, y: 0, active: false };

let listening = false;
function trackPointer() {
  if (listening) return;
  listening = true;
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointer.active = false; });
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs `callback` every frame while `ref` is on screen. Never runs for visitors
 * who ask for reduced motion, so markup must look right without it.
 */
export function useFrame(ref: RefObject<HTMLElement | null>, callback: (dt: number, now: number) => void) {
  const latest = useRef(callback);
  useEffect(() => { latest.current = callback; });

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    trackPointer();
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.033, (now - last) / 1000) : 0.016;
      last = now;
      latest.current(dt, now);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/** Frame-rate independent easing factor; `rate` is roughly "per second". */
export const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

export function pointerInside(rect: DOMRect) {
  return pointer.active && pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
}

/** Touch screens have no hover, so there a card counts as active while it crosses the middle of the screen. */
export function inFocusBand(rect: DOMRect) {
  const middle = rect.top + rect.height / 2;
  return middle > innerHeight * 0.25 && middle < innerHeight * 0.75;
}

let touchOnly: boolean | undefined;
export const isTouchOnly = () => (touchOnly ??= window.matchMedia('(hover: none)').matches);

/** Flags an element while it is out of view so CSS can pause the looping animations inside it. */
export function pauseOffscreen(el: HTMLElement) {
  const observer = new IntersectionObserver(([entry]) => {
    el.toggleAttribute('data-offscreen', !entry.isIntersecting);
  });
  observer.observe(el);
  return () => observer.disconnect();
}
