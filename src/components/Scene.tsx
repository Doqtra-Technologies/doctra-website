import type { ReactNode } from 'react';
import { Hills } from './Hills';

interface PageHeroProps {
  title: string;
  description: string;
  /** Breadcrumb shown above the title. */
  trail?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ title, description, trail, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-blush text-ink">
      <div className="stagger-in mx-auto max-w-4xl px-5 pt-28 text-center sm:pt-36">
        {trail}
        <h1 className="text-display">{title}</h1>
        <p className="mx-auto mt-6 max-w-[42rem] text-lead text-body">{description}</p>
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
      <div className="-mb-[9%] mt-10">
        <Hills priority />
      </div>
    </section>
  );
}
