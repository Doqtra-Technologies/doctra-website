'use client';

import Image, { type StaticImageData } from 'next/image';
import type { ComponentProps, PointerEvent } from 'react';
import hillsBack from '../../public/scene/hills-back.webp';
import reeds from '../../public/scene/reeds.webp';
import { Reveal } from './Reveal';

interface ScenePanelProps extends ComponentProps<'div'> {
  view?: 'hills' | 'reeds';
  /** A full painted scene to show instead of the grass, with classes to place it. */
  scene?: { image: StaticImageData; className?: string };
  /** Darkens the grass along the bottom so cream text can sit on it. */
  shade?: boolean;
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

/** Blush panel. Grass along the bottom edge drifts against the pointer. */
export function ScenePanel({ view = 'hills', scene, shade = true, className = '', children, ...props }: ScenePanelProps) {
  return (
    <Reveal {...props} data-panel onPointerMove={shiftGrass} onPointerLeave={settleGrass} className={`relative isolate overflow-hidden bg-blush text-ink ${className}`}>
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 text-ink/10" />
      <div aria-hidden="true" className={`panel-grass absolute -inset-x-4 -z-10 ${scene || view === 'reeds' ? '-inset-y-2' : '-bottom-2 h-[46%]'}`}>
        {scene ? (
          <Image src={scene.image} alt="" sizes="(max-width: 1024px) 100vw, 1100px" className={`size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:transform-none ${scene.className ?? ''}`} />
        ) : view === 'reeds' ? (
          <Image src={reeds} alt="" sizes="(max-width: 768px) 100vw, 1400px" className="size-full object-cover object-right-bottom" />
        ) : (
          <Image src={hillsBack} alt="" sizes="(max-width: 768px) 100vw, 900px" className="size-full object-cover object-top" />
        )}
      </div>
      {shade && <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 -z-10 ${scene ? 'h-[85%] sm:h-[62%]' : 'h-[38%]'} bg-gradient-to-t from-pine via-pine/80 via-45% to-transparent`} />}
      {children}
    </Reveal>
  );
}
