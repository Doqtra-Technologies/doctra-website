import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { Reveal } from './Reveal';
import { Icon, SectionHeading } from './ui';

/** Websites we have built. Pass `limit` for a short selection that links to the full list. */
export function ProjectsSection({ limit }: { limit?: number }) {
  const shown = projects.slice(0, limit);
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <SectionHeading
        title="Websites we have built"
        description="Restaurants and bars run their menus, events, bookings and enquiries on sites from our team."
      />
      <div className="mt-14 grid gap-x-5 gap-y-14 lg:grid-cols-12">
        {shown.map((project, i) => (
          /* Wide and narrow swap sides on every row; an odd one out fills its row. */
          <Reveal key={project.name} style={{ transitionDelay: `${(i % 2) * 100}ms` }} className={i === shown.length - 1 && i % 2 === 0 ? 'lg:col-span-12' : i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}>
            <div className={`group h-64 overflow-hidden bg-night sm:h-96 ${i === shown.length - 1 && i % 2 === 0 ? 'lg:h-[44rem]' : 'lg:h-[28rem]'}`}>
              <Image
                src={project.image}
                alt={`Home page of the ${project.name} website`}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="size-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-5 text-2xl font-medium tracking-tight">{project.name}</h3>
            <p className="mt-1 font-medium text-sky">{project.kind}</p>
            <p className="mt-3 max-w-[36rem] leading-relaxed text-body">{project.description}</p>
          </Reveal>
        ))}
      </div>
      {limit && (
        <Link href="/clients" className="mt-14 inline-flex items-center gap-3 border-b border-ink pb-1 text-lg font-medium hover:border-sky hover:text-sky">
          See all our work
          <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}
