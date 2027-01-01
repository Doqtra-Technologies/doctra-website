import type { ReactNode } from 'react';
import { brands, icons, type BrandName, type IconName } from './icons';

export type { IconName };

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  const shape: { line: string; tone?: string } = icons[name];
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      {shape.tone && <path d={shape.tone} opacity={0.25} />}
      <path d={shape.line} />
    </svg>
  );
}

export function BrandIcon({ name, className = 'size-5' }: { name: BrandName; className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brands[name]} />
    </svg>
  );
}

/** Square button shared by links and actions. */
export const buttonClass = {
  fern: 'bg-fern text-cream hover:bg-pine',
  cream: 'bg-cream text-ink hover:bg-mint',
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
          <Icon name="check" className="mt-1 size-4 text-fern" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
