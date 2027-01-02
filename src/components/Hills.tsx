'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import hillsBack from '../../public/scene/hills-back.webp';
import hillsFront from '../../public/scene/hills-front.webp';
import { ease, pointer, prefersReducedMotion, useFrame } from '@/utils/motion';

/* All shader coordinates are in units of the scene's width. */
const BACK_H = hillsBack.height / hillsBack.width;
const FRONT_H = hillsFront.height / hillsFront.width;
const FRONT_TOP = 0.22 * 0.38;
const SCENE_H = FRONT_TOP + FRONT_H;

const VERTEX = `#version 300 es
in vec2 a;
out vec2 p;
void main() {
  p = vec2(a.x * .5 + .5, (.5 - a.y * .5) * ${SCENE_H.toFixed(5)});
  gl_Position = vec4(a, 0., 1.);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D back, front;
uniform float time, lean, touch, scroll, live;
uniform vec2 mouse, shift;
in vec2 p;
out vec4 color;

float hash(vec2 v) {
  v = fract(v * vec2(123.34, 345.45));
  v += dot(v, v + 34.345);
  return fract(v.x * v.y);
}
float noise(vec2 v) {
  vec2 i = floor(v), f = fract(v);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec4 grass(sampler2D tex, vec2 q, float height, float seed) {
  /* Broad gusts roll across the slope. Per-blade noise stays under a pixel or two so strokes don't smear. */
  vec2 g = q * vec2(3.2, 6.5) + seed;
  float gust = noise(g - vec2(time * .42, time * .1)) * .65 + noise(g * 2.3 - vec2(time * .8, 0.)) * .35;
  gust = smoothstep(.36, .8, gust);
  float blade = noise(q * vec2(150., 60.) + seed);
  float flutter = sin(time * 3.4 + blade * 12. + q.x * 26.) * (.0003 + gust * .0005);

  vec2 d = q - mouse;
  float near = exp(-dot(d, d) * 48.) * touch;
  float bend = lean * (.6 + .4 * gust) + (blade - .5) * .0008 + gust * .006 + near * lean * .8 + flutter;
  /* Everything below grows from nothing, so the first frame is the still image exactly. */
  bend *= live;

  vec2 uv = q - vec2(bend, abs(bend) * .22);
  uv = vec2((uv.x - .5) * .955 + .5, uv.y / height);
  if (uv.y < 0. || uv.y > 1.) return vec4(0.);
  vec4 c = texture(tex, uv);
  /* Moving the image between pixels softens it, so restore the blade edges against the neighbouring texels. */
  vec2 t = 1. / vec2(textureSize(tex, 0));
  vec3 around = texture(tex, uv + vec2(t.x, 0.)).rgb + texture(tex, uv - vec2(t.x, 0.)).rgb
              + texture(tex, uv + vec2(0., t.y)).rgb + texture(tex, uv - vec2(0., t.y)).rgb;
  c.rgb = max(c.rgb + (c.rgb - around * .25) * 1.1 * live * smoothstep(.9, 1., c.a), 0.);
  c.rgb *= 1. + ((gust - .5) * .2 + near * .07) * live;
  return vec4(min(c.rgb, c.a), c.a);
}

void main() {
  vec4 b = grass(back, p - shift * .5, ${BACK_H.toFixed(5)}, 0.);
  vec4 f = grass(front, p - vec2(0., ${FRONT_TOP.toFixed(5)} - scroll) - shift, ${FRONT_H.toFixed(5)}, 7.3);
  color = f + b * (1. - f.a);
}`;

type Renderer = {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
  /** Sends the hill images to the GPU at the canvas's current size. */
  upload: () => void;
};

/* The scene is 900px wide on phones and drawn at twice that at most, so 3x screens need no larger file. */
const SIZES = '(max-width: 900px) and (min-resolution: 2.5dppx) 600px, (max-width: 900px) 900px, 100vw';

const canvasWidth = (el: HTMLElement) => Math.round(Math.min(el.clientWidth * Math.min(devicePixelRatio, 2), 2400));

async function createRenderer(): Promise<Omit<Renderer, 'upload'> | null> {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  /* Let the driver compile in the background instead of blocking the page on the result. */
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const attribute = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(attribute);
  gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

  const uniforms = Object.fromEntries(
    ['back', 'front', 'time', 'lean', 'touch', 'scroll', 'live', 'mouse', 'shift'].map((n) => [n, gl.getUniformLocation(program, n)]),
  );
  gl.uniform1i(uniforms.back, 0);
  gl.uniform1i(uniforms.front, 1);
  return { canvas, gl, uniforms };
}

/**
 * Full-width grass hills. The still images render first; once they load, WebGL
 * redraws them with wind that leans toward the pointer. Without WebGL or with
 * reduced motion the stills stay. The parent supplies the sky and clips overflow.
 */
export function Hills({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLImageElement>(null);
  const frontRef = useRef<HTMLImageElement>(null);
  const renderer = useRef<Renderer | null>(null);
  const loaded = useRef([false, false]);
  const wind = useRef({ lean: 0, touch: 0, x: 0.5, y: 0.2, sx: 0, sy: 0, live: 0 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.dataset.still = '';
      return;
    }
    let stop: (() => void) | undefined;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /* Behind the opening screen nobody is waiting on the page, so there the work can start at once. */
    const intro = document.getElementById('intro');
    const introShowing = priority && intro !== null && !intro.dataset.done;
    /* Otherwise compile shaders only when the hills are near the screen and the page has settled. */
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(async () => {
        const made = await createRenderer();
        if (!made) {
          el.dataset.still = '';
          return;
        }
        if (cancelled) made.gl.getExtension('WEBGL_lose_context')?.loseContext();
        else stop = startWind(el, made);
      }, introShowing ? 0 : 600);
    }, { rootMargin: '300px' });
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      clearTimeout(timer);
      stop?.();
    };
  }, [priority]);

  function startWind(el: HTMLDivElement, made: Omit<Renderer, 'upload'>) {
    const { canvas, gl } = made;
    canvas.className = 'absolute inset-x-0 top-0 w-full';
    canvas.style.aspectRatio = `1 / ${SCENE_H}`;
    el.append(canvas);

    const images = [backRef.current, frontRef.current].map((img, unit) => {
      const texture = gl.createTexture();
      return async () => {
        if (!img?.complete || !img.naturalWidth) return;
        /* Decode and resize off the main thread; the bitmap arrives with premultiplied alpha. */
        const bitmap = await createImageBitmap(img, {
          premultiplyAlpha: 'premultiply',
          resizeWidth: Math.min(img.naturalWidth, canvasWidth(el)),
          resizeQuality: 'high',
        }).catch(() => null);
        if (!bitmap) return;
        if (renderer.current?.gl === gl && !gl.isContextLost()) {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          loaded.current[unit] = true;
        }
        bitmap.close();
      };
    });
    const upload = () => images.forEach((send) => send());
    renderer.current = { ...made, upload };
    wind.current.live = 0;
    backRef.current?.addEventListener('load', upload);
    frontRef.current?.addEventListener('load', upload);
    const sources = [backRef.current, frontRef.current];
    upload();

    const lost = () => {
      renderer.current = null;
      canvas.remove();
      delete el.dataset.live;
    };
    canvas.addEventListener('webglcontextlost', lost);

    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      sources.forEach((img) => img?.removeEventListener('load', upload));
      loaded.current = [false, false];
      lost();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }

  useFrame(root, (dt, now) => {
    const el = root.current;
    const r = renderer.current;
    if (!el || !r || !loaded.current[0] || !loaded.current[1]) return;
    const { canvas, gl, uniforms } = r;

    const rect = el.getBoundingClientRect();
    const width = canvasWidth(el);
    if (canvas.width !== width) {
      /* The first pass already uploaded at this size; later ones follow a resize. */
      if (el.dataset.live !== undefined) r.upload();
      canvas.width = width;
      canvas.height = Math.round(width * SCENE_H);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    const w = wind.current;
    const mx = pointer.active ? pointer.x / innerWidth - 0.5 : 0;
    const my = pointer.active ? pointer.y / innerHeight - 0.5 : 0;
    const sway = Math.sin(now / 1900) * 0.0022 + Math.sin(now / 770) * 0.0008;
    w.lean += (mx * 0.026 + sway - w.lean) * ease(4, dt);
    w.touch += ((pointer.active ? 1 : 0) - w.touch) * ease(4, dt);
    w.x += ((pointer.x - rect.left) / rect.width - w.x) * ease(7, dt);
    w.y += ((pointer.y - rect.top) / rect.width - w.y) * ease(7, dt);
    w.sx += (-mx * 0.014 - w.sx) * ease(4, dt);
    w.sy += (-my * 0.007 - w.sy) * ease(4, dt);

    gl.uniform1f(uniforms.live, w.live * w.live * (3 - 2 * w.live));
    w.live = Math.min(1, w.live + dt / 1.6);

    gl.uniform1f(uniforms.time, now / 1000);
    gl.uniform1f(uniforms.lean, w.lean);
    gl.uniform1f(uniforms.touch, w.touch);
    gl.uniform1f(uniforms.scroll, (Math.min(scrollY / 900, 1) * 36) / rect.width);
    gl.uniform2f(uniforms.mouse, w.x, w.y);
    gl.uniform2f(uniforms.shift, w.sx, w.sy);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    el.dataset.live = '';
  });

  /* The shader shows the middle 95.5% of each image's width, to hide the sway at the edges. Match it. */
  const imageClass = 'absolute inset-x-0 w-full scale-x-[1.0471] group-data-live/hills:opacity-0';
  return (
    <div ref={root} data-hills={priority ? 'banner' : ''} aria-hidden="true" className={`group/hills pointer-events-none relative left-1/2 aspect-[100/38] w-[max(100.4%,900px)] -translate-x-1/2 ${className}`}>
      <Image ref={backRef} src={hillsBack} alt="" sizes={SIZES} priority={priority} fetchPriority={priority ? 'high' : undefined} quality={75} className={`${imageClass} top-0`} />
      <Image ref={frontRef} src={hillsFront} alt="" sizes={SIZES} priority={priority} fetchPriority={priority ? 'high' : undefined} quality={75} className={`${imageClass} hero-front top-[22%]`} />
    </div>
  );
}
