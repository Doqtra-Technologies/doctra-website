'use client';

import Image from 'next/image';
import type { ComponentProps, PointerEvent } from 'react';
import hillsBack from '../../public/scene/hills-back.webp';
import reeds from '../../public/scene/reeds.webp';
import { Reveal } from './Reveal';

interface ScenePanelProps extends ComponentProps<'div'> {
  view?: 'hills' | 'reeds';
}

function shiftGrass(e: PointerEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--px', `${((e.clientX - rect.left) / rect.width - 0.5) * -28}px`);
  e.currentTarget.style.setProperty('--py', `${((e.clientY - rect.top) / rect.height - 0.5) * -14}px`);
}

function settleGrass(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty('--px');
  e.currentTarget.style.removeProperty('--py');
}

/** Deep-blue panel. Grass along the bottom edge drifts against the pointer. */
export function ScenePanel({ view = 'hills', className = '', children, ...props }: ScenePanelProps) {
  return (
    <Reveal {...props} data-panel onPointerMove={shiftGrass} onPointerLeave={settleGrass} className={`relative isolate overflow-hidden bg-deep text-white ${className}`}>
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 text-white/10" />
      <div aria-hidden="true" className={`panel-grass absolute -inset-x-4 -z-10 ${view === 'reeds' ? '-inset-y-2' : '-bottom-2 h-[46%]'}`}>
        {view === 'reeds' ? (
          <Image src={reeds} alt="" sizes="(max-width: 768px) 100vw, 1400px" className="size-full object-cover object-right-bottom" />
        ) : (
          <Image src={hillsBack} alt="" sizes="(max-width: 768px) 100vw, 900px" className="size-full object-cover object-top" />
        )}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-deep/45 to-transparent" />
      {children}
    </Reveal>
  );
}
