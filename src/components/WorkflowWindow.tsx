'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Dictionary } from '@/i18n';
import { ease, pauseOffscreen, pointer, useFrame } from '@/utils/motion';
import { Logo } from './Logo';
import { Icon, type IconName } from './ui';

const stepIcons: IconName[] = ['calendar', 'strategy', 'build'];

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
    const width = stage.current?.offsetWidth ?? 0;
    const shown = nodes.current.filter((node) => node?.offsetWidth).length;
    const nodeWidth = nodes.current[0]?.offsetWidth ?? 0;
    const pad = Math.max(12, (width - 860) / 2);
    /* Phones show less of the window above the hills, so the steps sit higher. */
    const [high, low] = width < 560 ? [12, 32] : [20, 60];
    positions.current = stepIcons.map((_, i) => ({
      x: pad + ((width - pad * 2 - nodeWidth) * i) / Math.max(1, shown - 1),
      y: i % 2 ? low : high,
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
    <div ref={root} role="group" aria-label={text.label} className="hero-window absolute inset-x-0 top-0 mx-auto h-[27rem] w-[min(92%,70rem)] [perspective:1600px]">
      <div className="window-in h-full">
        <div ref={tilt} className="flex h-full bg-cream text-left text-ink shadow-2xl shadow-pine/30 will-change-transform">
          <div aria-hidden="true" className="hidden w-52 shrink-0 border-r border-line p-5 md:block">
            <Logo className="w-24" />
            <p className="mt-7 text-xs text-body">{text.services}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {text.items.map((item, i) => (
                <li key={item} className={i === 0 ? '-mx-2 bg-mist px-2 py-1.5 font-medium' : 'py-1.5'}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4 text-sm sm:px-5">
              <span className="mr-auto truncate"><span className="hidden text-body lg:inline">{text.services} / </span>{text.items[0]}<span className="hidden sm:inline"> (n8n)</span></span>
              <span className="hidden items-center gap-2 text-fern lg:flex"><i className="size-2 rounded-full bg-fern" />{saving ? text.saving : text.saved}</span>
              <span className="hidden items-center sm:flex">
                <button type="button" className={toolClass} aria-label={text.zoomOut} onClick={() => setZoom((z) => clamp(z - 0.1, 0.7, 1.3))}>−</button>
                <span className="w-11 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
                <button type="button" className={toolClass} aria-label={text.zoomIn} onClick={() => setZoom((z) => clamp(z + 0.1, 0.7, 1.3))}>+</button>
                <button type="button" className={`${toolClass} px-3`} onClick={reset}>{text.reset}</button>
              </span>
              <button type="button" onClick={() => setPublished((p) => !p)} className={`min-h-10 shrink-0 rounded-full px-4 py-1.5 sm:min-h-0 font-medium text-cream transition-colors ${published ? 'bg-fern' : 'bg-pine'}`}>
                {published ? text.published : text.publish}
              </button>
            </div>
            <div className="relative flex-1 overflow-hidden bg-mist">
              <div aria-hidden="true" className="dot-grid absolute inset-0 text-ink/15" />
              <div ref={stage} className="absolute inset-0 origin-top transition-transform duration-300 ease-out" style={{ transform: `scale(${zoom})` }}>
                <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="var(--sage)" strokeWidth="2">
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
                    className={`absolute left-0 top-0 w-[min(10rem,46%)] wrap-anywhere cursor-grab touch-pan-y select-none border border-line bg-cream p-3 transition-shadow hover:border-sage/60 hover:shadow-lg hover:shadow-pine/15 data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:border-sage data-dragging:shadow-xl sm:w-52 sm:p-3.5 ${i === 2 ? 'hidden lg:block' : ''}`}
                  >
                    <p className="flex items-center gap-2.5 text-sm font-medium leading-tight">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-fern text-cream"><Icon name={stepIcons[i]} className="size-4" /></span>
                      {step.title}
                    </p>
                    <p className="mt-2.5 text-xs text-body">{step.text}</p>
                  </div>
                ))}
              </div>
              <p className={`pointer-events-none absolute left-1/2 top-2 hidden -translate-x-1/2 text-xs text-body transition-opacity sm:block ${moved ? 'opacity-0' : ''}`}>{text.hint}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
