'use client';

import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import type { Dictionary } from '@/i18n';
import { ease, pointer, pointerInside, prefersReducedMotion, useFrame } from '@/utils/motion';
import type { BrandName } from './icons';
import { BrandIcon, Icon, type IconName } from './ui';

type ArtText = { text: Dictionary['art'] };

const panelRect = (el: HTMLElement) => (el.closest('[data-panel]') ?? el).getBoundingClientRect();

/* Home positions inside a 320 x 224 box; `scale` below maps them to the rendered size. */
const discs: { icon: BrandName; x: number; y: number; className: string }[] = [
  { icon: 'gmail', x: 92, y: 84, className: 'size-24' },
  { icon: 'n8n', x: 172, y: 146, className: 'size-[4.5rem]' },
  { icon: 'googlecalendar', x: 254, y: 62, className: 'size-14' },
];
const linkLengths = discs.slice(1).map((d, i) => Math.hypot(d.x - discs[i].x, d.y - discs[i].y));

/** Connected apps passing work along. The discs are sprung, linked, and can be pulled around. */
export function AutomateArt() {
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const line = useRef<SVGPathElement>(null);
  const held = useRef(-1);
  const bodies = useRef(discs.map(({ x, y }) => ({ x, y, vx: 0, vy: 0 })));

  useFrame(root, (dt) => {
    const el = root.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scale = rect.width / 320;
    const px = (pointer.x - rect.left) / scale;
    const py = (pointer.y - rect.top) / scale;
    const attracted = pointerInside(panelRect(el));
    const all = bodies.current;

    all.forEach((b, i) => {
      if (i === held.current) {
        Object.assign(b, { x: px, y: py, vx: 0, vy: 0 });
        return;
      }
      let ax = (discs[i].x - b.x) * 38;
      let ay = (discs[i].y - b.y) * 38;
      if (attracted) {
        const dx = px - b.x;
        const dy = py - b.y;
        const distance = Math.hypot(dx, dy) + 0.01;
        const force = Math.max(0, 1 - distance / 230) * 900;
        ax += (dx / distance) * force;
        ay += (dy / distance) * force;
      }
      const damping = Math.pow(0.02, dt);
      b.vx = (b.vx + ax * dt) * damping;
      b.vy = (b.vy + ay * dt) * damping;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    });

    /* Pull neighbours back toward the length of the link between them. */
    linkLengths.forEach((length, i) => {
      const a = all[i];
      const b = all[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distance = Math.hypot(dx, dy) || 1;
      const error = ((distance - length) / distance) * 0.6;
      const shareA = held.current === i ? 0 : held.current === i + 1 ? 1 : 0.5;
      a.x += dx * error * shareA;
      a.y += dy * error * shareA;
      b.x -= dx * error * (1 - shareA);
      b.y -= dy * error * (1 - shareA);
    });

    all.forEach((b, i) => {
      const node = els.current[i];
      if (node) node.style.transform = `translate(-50%, -50%) translate(${(b.x - discs[i].x) * scale}px, ${(b.y - discs[i].y) * scale}px)`;
    });
    line.current?.setAttribute('d', `M${all.map((b) => `${b.x.toFixed(1)} ${b.y.toFixed(1)}`).join('L')}`);
  });

  function grab(e: PointerEvent<HTMLSpanElement>, index: number) {
    if (prefersReducedMotion()) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    held.current = index;
  }
  const release = () => { held.current = -1; };

  return (
    <div ref={root} aria-hidden="true" className="relative z-10 mx-auto aspect-[320/224] w-full max-w-80">
      <svg viewBox="0 0 320 224" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="var(--pine)" strokeWidth="3">
        <path ref={line} className="flow-line" d="M92 84L172 146L254 62" />
      </svg>
      {discs.map((disc, i) => (
        <span
          key={disc.icon}
          ref={(el) => { els.current[i] = el; }}
          onPointerDown={(e) => grab(e, i)}
          onPointerUp={release}
          onPointerCancel={release}
          style={{ left: `${disc.x / 3.2}%`, top: `${disc.y / 2.24}%`, transform: 'translate(-50%, -50%)' }}
          className={`absolute flex cursor-grab touch-pan-y select-none items-center justify-center rounded-full bg-cream text-ink shadow-xl shadow-pine/30 active:cursor-grabbing ${disc.className}`}
        >
          <BrandIcon name={disc.icon} className={disc.icon === 'n8n' ? 'size-[62%]' : 'size-[42%]'} />
        </span>
      ))}
    </div>
  );
}

const BLOCKS = 4;
const CURSOR_HOME = { x: 0.6, y: 0.66 };

/** One layout, two screen sizes. Each block lights up on both screens at once. */
export function BuildArt({ text }: ArtText) {
  const root = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const at = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(-1);
  const [label, setLabel] = useState(text.looksRight);
  const hovering = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let next = 0;
    const timer = setInterval(() => {
      if (!hovering.current) setActive(next++ % BLOCKS);
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  useFrame(root, (dt) => {
    const el = root.current;
    if (!el || !cursor.current) return;
    const rect = el.getBoundingClientRect();
    const inside = pointerInside(panelRect(el));
    const target = inside
      ? { x: pointer.x - rect.left + 12, y: pointer.y - rect.top + 12 }
      : { x: rect.width * CURSOR_HOME.x, y: rect.height * CURSOR_HOME.y };
    at.current ??= target;
    at.current.x += (target.x - at.current.x) * ease(13, dt);
    at.current.y += (target.y - at.current.y) * ease(13, dt);
    cursor.current.style.transform = `translate(${at.current.x}px, ${at.current.y}px)`;
  });

  const screen = (name: string) => ({
    onPointerEnter: () => { hovering.current = true; setLabel(name); },
    onPointerLeave: () => { hovering.current = false; setLabel(text.looksRight); },
  });
  const block = (index: number) => ({
    'data-active': active === index ? '' : undefined,
    onPointerEnter: () => setActive(index),
  });
  const screenClass = 'transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-sage';

  return (
    <div ref={root} aria-hidden="true" className="relative z-10 mx-auto h-56 w-full max-w-[34rem]">
      <div {...screen(text.desktop)} className={`absolute left-0 top-0 h-48 w-[82%] overflow-hidden rounded-xl border border-line bg-cream shadow-float ${screenClass}`}>
        <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
          <i className="size-2 rounded-full bg-mint" />
          <i className="size-2 rounded-full bg-mint" />
          <i className="size-2 rounded-full bg-mint" />
        </div>
        <div className="grid h-[calc(100%-1.75rem)] grid-cols-[1.2fr_1fr] gap-4 p-4">
          <div className="flex flex-col gap-2.5">
            <div {...block(0)} className="sweep space-y-2.5">
              <i className="block h-4 w-11/12 bg-pine" />
              <i className="block h-4 w-2/3 bg-pine" />
            </div>
            <div {...block(1)} className="sweep mt-1 space-y-2.5">
              <i className="block h-1.5 w-full bg-ink/25" />
              <i className="block h-1.5 w-4/5 bg-ink/25" />
            </div>
            <i {...block(2)} className="sweep mt-auto h-6 w-20 bg-sage" />
          </div>
          <div {...block(3)} className="sweep bg-mint" />
        </div>
      </div>
      <div {...screen(text.mobile)} className={`absolute bottom-0 right-0 flex h-44 w-24 flex-col gap-2 rounded-2xl border border-line bg-cream p-3 shadow-float ${screenClass}`}>
        <i {...block(3)} className="sweep h-12 bg-mint" />
        <div {...block(0)} className="sweep mt-1 space-y-2">
          <i className="block h-2.5 w-full bg-pine" />
          <i className="block h-2.5 w-2/3 bg-pine" />
        </div>
        <i {...block(1)} className="sweep h-1.5 w-full bg-ink/25" />
        <i {...block(2)} className="sweep mt-auto h-5 w-full bg-sage" />
      </div>
      <div ref={cursor} className="pointer-events-none absolute left-0 top-0 z-10 motion-reduce:hidden">
        <svg viewBox="0 0 256 256" className="size-6 overflow-visible"><path d="M220.49,207.8,207.8,220.49a12,12,0,0,1-17,0l-56.57-56.57L115,214.08l-.13.33A15.84,15.84,0,0,1,100.26,224l-.78,0a15.82,15.82,0,0,1-14.41-11L32.8,52.92A15.95,15.95,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.33.13-50.16,19.27,56.57,56.56A12,12,0,0,1,220.49,207.8Z" fill="var(--ink)" stroke="var(--cream)" strokeWidth="14" strokeLinejoin="round" paintOrder="stroke" /></svg>
        <b className="absolute left-4 top-4 whitespace-nowrap rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink shadow-lg shadow-pine/40">{label}</b>
      </div>
    </div>
  );
}

/* Rising curve in a 100 x 100 box. */
const curveY = (u: number) => 78 - 70 * Math.pow(u, 1.8) + 3 * Math.sin(u * 5.2) * (1 - u);
const curve = `M${Array.from({ length: 61 }, (_, i) => `${((i / 60) * 100).toFixed(2)} ${curveY(i / 60).toFixed(2)}`).join('L')}`;
const kinds = [0.14, 0.48, 0.82];

/** The three kinds of AI work, set along one rising line that the pointer scrubs. */
export function AiArt({ text }: ArtText) {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLElement>(null);
  const guide = useRef<HTMLElement>(null);
  const fill = useId();
  const position = useRef(kinds[1]);
  const [active, setActive] = useState(1);

  useFrame(root, (dt, now) => {
    const el = root.current;
    if (!el || !dot.current || !guide.current) return;
    const rect = el.getBoundingClientRect();
    const scrubbing = pointerInside(panelRect(el));
    const target = scrubbing
      ? Math.max(0.03, Math.min(0.98, (pointer.x - rect.left) / rect.width))
      : kinds[Math.floor(now / 2600) % kinds.length];
    position.current += (target - position.current) * ease(scrubbing ? 9 : 3, dt);

    const u = position.current;
    const y = (curveY(u) / 100) * rect.height;
    dot.current.style.transform = `translate(${u * rect.width}px, ${y}px)`;
    guide.current.style.transform = `translate(${u * rect.width}px, ${y}px)`;
    guide.current.style.height = `${rect.height - y}px`;
    const nearest = kinds.reduce((best, k, i) => (Math.abs(k - u) < Math.abs(kinds[best] - u) ? i : best), 0);
    setActive(nearest);
  });

  return (
    <div ref={root} aria-hidden="true" className="relative h-56 w-full cursor-crosshair">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--sage)" stopOpacity="0.45" />
            <stop offset="1" stopColor="var(--sage)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${curve}L100 100L0 100Z`} fill={`url(#${fill})`} />
        <path d={curve} fill="none" stroke="var(--pine)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <i ref={guide} className="absolute left-0 top-0 border-l border-dashed border-pine/50 motion-reduce:hidden" />
      {kinds.map((u, i) => (
        <span key={u} className="absolute" style={{ left: `${u * 100}%`, top: `${curveY(u)}%` }}>
          <i className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pine" />
          <b className={`absolute bottom-4 left-0 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color,scale] duration-300 ${i === active ? 'scale-110 bg-fern text-cream' : 'bg-cream text-ink'}`}>{text.kinds[i]}</b>
        </span>
      ))}
      <i ref={dot} className="absolute left-0 top-0 -ml-2 -mt-2 size-4 rounded-full bg-fern ring-4 ring-sage/40 motion-reduce:hidden" />
    </div>
  );
}

const modules: IconName[] = ['box', 'cart', 'chart', 'people'];
const moduleLines = ['M160 112L70 40', 'M160 112L250 40', 'M160 112L70 184', 'M160 112L250 184'];
const moduleSpots = ['left-0 top-0', 'right-0 top-0', 'bottom-0 left-0', 'bottom-0 right-0'];

/** Business departments reporting into one system. Each lights up in turn, or under the pointer. */
export function ErpArt({ text }: ArtText) {
  const [active, setActive] = useState(0);
  const hovering = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (!hovering.current) setActive((i) => (i + 1) % modules.length);
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div aria-hidden="true" className="relative z-10 mx-auto h-56 w-full max-w-96">
      <svg viewBox="0 0 320 224" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="var(--pine)">
        {moduleLines.map((d, i) => (
          <path key={d} d={d} className="flow-line transition-[stroke-opacity] duration-300" vectorEffect="non-scaling-stroke" strokeWidth={i === active ? 3 : 1.5} strokeOpacity={i === active ? 1 : 0.4} />
        ))}
      </svg>
      <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-xl font-semibold text-ink shadow-xl shadow-pine/30">ERP</span>
      {modules.map((icon, i) => (
        <span
          key={icon}
          data-active={i === active ? '' : undefined}
          onPointerEnter={() => { hovering.current = true; setActive(i); }}
          onPointerLeave={() => { hovering.current = false; }}
          className={`absolute flex w-32 items-center gap-2.5 rounded-xl border p-3 text-sm font-medium transition-colors duration-300 sm:w-36 ${moduleSpots[i]} ${i === active ? 'border-fern bg-fern text-cream' : 'border-line bg-cream text-ink'}`}
        >
          <Icon name={icon} className="size-5" />
          {text.modules[i]}
        </span>
      ))}
    </div>
  );
}
