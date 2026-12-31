import type { ReactNode } from 'react';
import { Hills } from './Hills';

interface PageHeroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-sky text-white">
      <div className="stagger-in mx-auto max-w-4xl px-5 pt-16 text-center sm:pt-24">
        <h1 className="text-[clamp(2.7rem,6.2vw,5.2rem)]">{title}</h1>
        <p className="mx-auto mt-6 max-w-[42rem] text-lg leading-relaxed text-white/90">{description}</p>
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
      <div className="-mb-[9%] mt-10">
        <Hills priority />
      </div>
    </section>
  );
}
