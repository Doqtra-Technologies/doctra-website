import type { ReactNode } from 'react';

export const icons = {
  bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  bulb: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  calendar: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  heart: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  people: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  pin: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  mail: 'M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  box: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9',
  cart: 'M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01',
  chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  check: 'M5 13l4 4L19 7',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  down: 'M19 9l-7 7-7-7',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 18L18 6M6 6l12 12',
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

/** Square button shared by links and actions. */
export const buttonClass = {
  night: 'bg-night text-white hover:bg-black',
  white: 'bg-white text-ink hover:bg-straw',
  sky: 'bg-sky text-white hover:bg-deep',
  outline: 'border border-white/40 text-white hover:bg-white/10',
};

export const buttonBase =
  'inline-flex items-center justify-center gap-2.5 px-6 sm:whitespace-nowrap py-3.5 text-[0.95rem] font-medium transition-colors duration-200 active:translate-y-px';

export function SectionHeading({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <h2 className="max-w-[15em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{title}</h2>
      {description && <p className="max-w-[27rem] text-lg leading-relaxed text-body">{description}</p>}
    </div>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 py-3 text-body">
          <Icon name="check" className="mt-1 size-4 text-grass" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
