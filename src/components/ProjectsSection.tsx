import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { Reveal } from './Reveal';
import { Icon, SectionHeading } from './ui';

/** Websites we have built. Pass `limit` for a short selection that links to the full list. */
export function ProjectsSection({ lang, limit }: LangProps & { limit?: number }) {
  const { projects: text } = getDictionary(lang);
  const shown = projects.slice(0, limit);
  return (
    <section className="mx-auto max-w-[80rem] px-5 pb-16 sm:pb-24 sm:px-8 lg:pb-32">
      <SectionHeading
        title={text.title}
        description={text.description}
      />
      <div className="mt-9 grid sm:mt-14 gap-x-5 gap-y-14 lg:grid-cols-12">
        {shown.map((project, i) => (
          /* Wide and narrow swap sides on every row; an odd one out fills its row. */
          <Reveal key={project.name} style={{ transitionDelay: `${(i % 2) * 100}ms` }} className={i === shown.length - 1 && i % 2 === 0 ? 'lg:col-span-12' : i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}>
            <div className={`group h-64 overflow-hidden rounded-tile bg-mint sm:h-96 ${i === shown.length - 1 && i % 2 === 0 ? 'lg:h-[44rem]' : 'lg:h-[28rem]'}`}>
              <Image
                src={project.image}
                alt={`${text.alt} ${project.name}`}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="size-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-5 text-subtitle">{project.name}</h3>
            <p className="mt-1 font-medium text-fern">{project.kind}</p>
            <p className="mt-3 max-w-[36rem] leading-relaxed text-body">{project.description}</p>
          </Reveal>
        ))}
      </div>
      {limit && (
        <Link href={localePath(lang, '/clients')} className="mt-14 inline-flex items-center gap-3 border-b border-ink pb-1 text-lg font-medium hover:border-fern hover:text-fern">
          {text.all}
          <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}
