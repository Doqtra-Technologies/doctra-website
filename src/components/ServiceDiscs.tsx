'use client';

import { useRef } from 'react';
import { ease, inFocusBand, isTouchOnly, pointer, pointerInside, useFrame } from '@/utils/motion';
import { ServiceIcon, type ServiceIconName } from './ServiceIcon';
import { Icon, type IconName } from './ui';

/* Where each disc sits, in pixels from the centre of the main one, once the card is hovered. */
const homes = [{ x: 0, y: 0 }, { x: 104, y: 46 }, { x: 178, y: -8 }];

/**
 * The service icon on its card. Hovering or focusing the card sends out two linked
 * discs, sprung and drawn to the pointer like the ones in AutomateArt.
 */
export function ServiceDiscs({ icon, related }: { icon: ServiceIconName; related: [IconName, IconName] }) {
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const line = useRef<SVGPathElement>(null);
  const open = useRef(0);
  const bodies = useRef(homes.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 })));

  useFrame(root, (dt) => {
    const el = root.current;
    const panel = el?.closest<HTMLElement>('[data-panel]');
    if (!el || !panel) return;
    const rect = el.getBoundingClientRect();
    const area = panel.getBoundingClientRect();
    const hovered = !isTouchOnly() && pointerInside(area);
    const active = hovered || (isTouchOnly() && inFocusBand(area)) || panel.querySelector(':focus-visible') !== null;
    open.current += ((active ? 1 : 0) - open.current) * ease(active ? 7 : 5, dt);
    const px = pointer.x - rect.left - rect.width / 2;
    const py = pointer.y - rect.top - rect.height / 2;
    const damping = Math.pow(0.02, dt);

    bodies.current.forEach((b, i) => {
      let ax = (homes[i].x * open.current - b.x) * 38;
      let ay = (homes[i].y * open.current - b.y) * 38;
      if (hovered) {
        const dx = px - b.x;
        const dy = py - b.y;
        const distance = Math.hypot(dx, dy) + 0.01;
        const force = Math.max(0, 1 - distance / 320) * 800;
        ax += (dx / distance) * force;
        ay += (dy / distance) * force;
      }
      b.vx = (b.vx + ax * dt) * damping;
      b.vy = (b.vy + ay * dt) * damping;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      const node = els.current[i];
      if (node) node.style.transform = `translate(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px) scale(${i ? open.current.toFixed(3) : 1})`;
    });

    if (line.current) {
      line.current.setAttribute('d', `M${bodies.current.map((b) => `${(b.x + 40).toFixed(1)} ${(b.y + 40).toFixed(1)}`).join('L')}`);
      line.current.style.opacity = open.current.toFixed(3);
    }
  });

  const discClass = 'absolute flex items-center justify-center rounded-full bg-cream text-ink shadow-xl shadow-pine/25';
  return (
    <div ref={root} aria-hidden="true" className="relative size-20">
      <svg className="absolute inset-0 size-full overflow-visible" fill="none" stroke="var(--pine)" strokeWidth="3">
        <path ref={line} className="flow-line opacity-0" />
      </svg>
      {related.map((name, i) => (
        <span key={name} ref={(el) => { els.current[i + 1] = el; }} style={{ transform: 'scale(0)' }} className={`${discClass} ${i ? 'inset-[0.875rem]' : 'inset-2.5'}`}>
          <Icon name={name} className={i ? 'size-6' : 'size-7'} />
        </span>
      ))}
      <span ref={(el) => { els.current[0] = el; }} className={`${discClass} inset-0`}>
        <ServiceIcon name={icon} className="size-10" />
      </span>
    </div>
  );
}
