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

/** Pill button shared by links and actions. */
export const buttonClass = {
  fern: 'bg-fern text-cream hover:bg-pine',
  cream: 'bg-cream text-ink hover:bg-mint',
};

export const buttonBase =
  'inline-flex min-h-11 items-center justify-center rounded-full px-5.5 py-2.5 text-base font-semibold leading-[1.3] transition-[background-color,scale] duration-200 active:scale-95 sm:whitespace-nowrap';

/** A quiet link with a small chevron, used beside a button or under a tile's text. */
export const moreLink = 'group/more inline-flex min-h-11 items-center gap-1.5 font-medium text-fern underline-offset-4 hover:underline';

export const Chevron = () => <Icon name="down" className="size-3 -rotate-90 transition-transform group-hover/more:translate-x-0.5" />;

/** The headline runs straight on into its description, set at the same size in a softer tone. */
export function SectionHeading({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <div className="max-w-[54rem] text-pretty text-title">
      <h2 className="inline">{/[.?!]$/.test(title) || !description ? title : `${title}.`}</h2>
      {description && <p className="inline font-semibold opacity-65"> {description}</p>}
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
