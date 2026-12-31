'use client';

import { useEffect, useRef, type ComponentProps } from 'react';
import { pauseOffscreen, prefersReducedMotion } from '@/utils/motion';

/** Rises into place the first time it scrolls into view. Visible without JavaScript. */
export function Reveal({ className = '', ...props }: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = 'wait';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.reveal = 'on';
      observer.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  useEffect(() => (ref.current ? pauseOffscreen(ref.current) : undefined), []);

  return <div ref={ref} className={`reveal ${className}`} {...props} />;
}
