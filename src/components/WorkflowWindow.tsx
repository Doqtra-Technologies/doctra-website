'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Dictionary } from '@/i18n';
import { ease, pauseOffscreen, pointer, useFrame } from '@/utils/motion';
import { Icon, type IconName } from './ui';

const stepIcons: IconName[] = ['calendar', 'strategy', 'build'];

/** Below this width the steps are a plain list laid out by CSS; above it they sit freely and can be dragged. */
const isCanvas = () => window.matchMedia('(min-width: 64rem)').matches;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Workspace that rises from behind the hills, tilts with the pointer, and has draggable steps. */
export function WorkflowWindow({ text }: { text: Dictionary['workflow'] }) {
  const root = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const links = useRef<(SVGPathElement | null)[]>([]);
  const positions = useRef(stepIcons.map(() => ({ x: 0, y: 0 })));
  const drag = useRef<{ index: number; startX: number; startY: number; x: number; y: number } | null>(null);
  const angle = useRef({ x: 0, y: 0 });
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [zoom, setZoom] = useState(1);
  const [saving, setSaving] = useState(false);
  const [moved, setMoved] = useState(false);
  const [published, setPublished] = useState(false);

  const draw = useCallback(() => {
    /* Measure everything before writing, so the browser lays out once. */
    const sizes = nodes.current.map((node) => ({ width: node?.offsetWidth ?? 0, height: node?.offsetHeight ?? 0 }));
    nodes.current.forEach((node, i) => {
      const { x, y } = positions.current[i];
      if (node) node.style.transform = `translate(${x}px, ${y}px)`;
    });
    links.current.forEach((link, i) => {
      if (!link) return;
      const a = positions.current[i];
      const b = positions.current[i + 1];
      const x1 = a.x + sizes[i].width;
      const y1 = a.y + sizes[i].height / 2;
      const y2 = b.y + sizes[i + 1].height / 2;
      const pull = Math.max(24, Math.abs(b.x - x1) / 2);
      link.setAttribute('d', sizes[i + 1].width ? `M${x1} ${y1}C${x1 + pull} ${y1} ${b.x - pull} ${y2} ${b.x} ${y2}` : '');
    });
  }, []);

  const arrange = useCallback(() => {
    if (!isCanvas()) {
      nodes.current.forEach((node) => node?.style.removeProperty('transform'));
      return;
    }
    const width = stage.current?.offsetWidth ?? 0;
    const nodeWidth = nodes.current[0]?.offsetWidth ?? 0;
    const pad = Math.max(12, (width - 860) / 2);
    positions.current = stepIcons.map((_, i) => ({
      x: pad + ((width - pad * 2 - nodeWidth) * i) / (stepIcons.length - 1),
      y: i % 2 ? 60 : 20,
    }));
    draw();
  }, [draw]);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new ResizeObserver(arrange);
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      clearTimeout(saveTimer.current);
    };
  }, [arrange]);

  useEffect(() => (root.current ? pauseOffscreen(root.current) : undefined), []);

  useFrame(root, (dt) => {
    const targetX = pointer.active ? (pointer.y / innerHeight - 0.6) * -7 : 0;
    const targetY = pointer.active ? (pointer.x / innerWidth - 0.5) * 9 : 0;
    const k = ease(5, dt);
    angle.current.x += (targetX - angle.current.x) * k;
    angle.current.y += (targetY - angle.current.y) * k;
    if (tilt.current) tilt.current.style.transform = `rotateX(${angle.current.x.toFixed(3)}deg) rotateY(${angle.current.y.toFixed(3)}deg)`;
  });

  function save() {
    setSaving(true);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaving(false), 900);
  }

  function grab(e: PointerEvent<HTMLDivElement>, index: number) {
    if (!isCanvas()) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { index, startX: e.clientX, startY: e.clientY, ...positions.current[index] };
    e.currentTarget.dataset.dragging = '';
    setMoved(true);
    save();
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || !stage.current) return;
    positions.current[d.index] = {
      x: clamp(d.x + (e.clientX - d.startX) / zoom, -20, stage.current.offsetWidth - e.currentTarget.offsetWidth + 20),
      y: clamp(d.y + (e.clientY - d.startY) / zoom, 4, 220),
    };
    draw();
  }

  function release(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    save();
  }

  function reset() {
    arrange();
    setZoom(1);
    save();
  }

  const toolClass = 'flex h-8 min-w-8 items-center justify-center rounded-full hover:bg-mist';

  return (
    <div ref={root} role="group" aria-label={text.label} className="hero-window relative mx-auto w-[min(92%,70rem)] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[27rem] [perspective:1600px]">
      <div className="window-in h-full">
        <div ref={tilt} className="flex h-full overflow-hidden rounded-[1.25rem] bg-cream text-left text-ink shadow-float ring-1 ring-ink/5 will-change-transform">
          <div aria-hidden="true" className="hidden w-52 shrink-0 border-r border-line bg-mist/50 p-5 md:block">
            <p className="flex gap-2"><i className="size-3 rounded-full bg-[#e5b8c4]" /><i className="size-3 rounded-full bg-mint" /><i className="size-3 rounded-full bg-sage" /></p>
            <p className="mt-6 text-xs text-body">{text.services}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {text.items.map((item, i) => (
                <li key={item} className={i === 0 ? '-mx-2 rounded-lg bg-mint/60 px-2 py-1.5 font-medium' : 'py-1.5'}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line pl-4 pr-2 text-sm sm:px-5 lg:h-14">
              <span aria-hidden="true" className="flex gap-1.5 max-[22rem]:hidden md:hidden"><i className="size-2.5 rounded-full bg-[#e5b8c4]" /><i className="size-2.5 rounded-full bg-mint" /><i className="size-2.5 rounded-full bg-sage" /></span>
              <span className="mr-auto truncate font-medium lg:font-normal"><span className="hidden text-body lg:inline">{text.services} / </span>{text.items[0]}<span className="hidden sm:inline"> (n8n)</span></span>
              <span className="hidden items-center gap-2 text-fern lg:flex"><i className="size-2 rounded-full bg-fern" />{saving ? text.saving : text.saved}</span>
              <span className="hidden items-center lg:flex">
                <button type="button" className={toolClass} aria-label={text.zoomOut} onClick={() => setZoom((z) => clamp(z - 0.1, 0.7, 1.3))}>−</button>
                <span className="w-11 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
                <button type="button" className={toolClass} aria-label={text.zoomIn} onClick={() => setZoom((z) => clamp(z + 0.1, 0.7, 1.3))}>+</button>
                <button type="button" className={`${toolClass} px-3`} onClick={reset}>{text.reset}</button>
              </span>
              <button type="button" onClick={() => setPublished((p) => !p)} className={`relative shrink-0 rounded-full px-4 py-1.5 after:absolute after:-inset-y-1.5 after:inset-x-0 lg:after:hidden font-medium text-cream transition-colors ${published ? 'bg-fern' : 'bg-pine'}`}>
                {published ? text.published : text.publish}
              </button>
            </div>
            <div className="relative flex-1 overflow-hidden bg-mist pb-28 lg:pb-0">
              <div aria-hidden="true" className="dot-grid absolute inset-0 text-ink/15" />
              <div ref={stage} className="relative flex flex-col gap-2.5 p-3 sm:gap-3.5 sm:p-5 lg:absolute lg:inset-0 lg:block lg:origin-top lg:scale-(--zoom) lg:p-0 lg:transition-transform lg:duration-300 lg:ease-out" style={{ '--zoom': zoom } as CSSProperties}>
                <svg aria-hidden="true" className="absolute inset-0 hidden size-full overflow-visible lg:block" fill="none" stroke="var(--sage)" strokeWidth="2">
                  {text.steps.slice(1).map((step, i) => (
                    <path key={step.title} ref={(el) => { links.current[i] = el; }} className="flow-line" />
                  ))}
                </svg>
                {text.steps.map((step, i) => (
                  <div
                    key={step.title}
                    ref={(el) => { nodes.current[i] = el; }}
                    onPointerDown={(e) => grab(e, i)}
                    onPointerMove={move}
                    onPointerUp={release}
                    onPointerCancel={release}
                    className={"relative grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-2xl border border-line bg-cream px-3 py-2 sm:py-2.5 lg:absolute lg:left-0 lg:top-0 lg:w-52 lg:cursor-grab lg:touch-pan-y lg:select-none lg:gap-x-2.5 lg:rounded-xl lg:p-3.5 lg:transition-shadow lg:hover:border-sage/60 lg:hover:shadow-lg lg:hover:shadow-pine/15 data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:border-sage data-dragging:shadow-xl"}
                  >
                    {i > 0 && (
                      <svg aria-hidden="true" className="absolute bottom-full left-[1.8125rem] h-2.5 w-0.5 sm:h-3.5 lg:hidden" stroke="var(--sage)" strokeWidth="2"><path d="M1 0V14" strokeDasharray="3 2" /></svg>
                    )}
                    <span className="row-span-2 flex size-9 items-center justify-center rounded-full bg-fern text-cream lg:row-span-1 lg:size-7"><Icon name={stepIcons[i]} className="size-[1.125rem] lg:size-4" /></span>
                    <p className="text-[0.9375rem] font-medium leading-tight lg:text-sm lg:leading-tight">{step.title}</p>
                    <p className="mt-0.5 text-[0.8125rem] leading-snug text-body lg:col-span-2 lg:mt-2.5 lg:text-xs">{step.text}</p>
                  </div>
                ))}
              </div>
              <p className={`pointer-events-none absolute left-1/2 top-2 hidden -translate-x-1/2 text-xs text-body transition-opacity lg:block ${moved ? 'opacity-0' : ''}`}>{text.hint}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
