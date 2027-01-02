import Link from 'next/link';
import { clientNames } from '@/data/clients';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { Hills } from './Hills';
import { WorkflowWindow } from './WorkflowWindow';
import { Chevron, moreLink } from './ui';

/* Enough copies for one half of the loop to outrun an ultrawide screen. */
const LOOP_COPIES = 12;

function ClientMarquee({ lang }: LangProps) {
  return (
    <div className="marquee pointer-events-auto text-xl font-semibold tracking-tight sm:text-2xl">
      <p className="sr-only">{getDictionary(lang).hero.clients}</p>
      <div className="marquee-track">
        {Array.from({ length: LOOP_COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center gap-12 pr-12 sm:gap-24 sm:pr-24">
            {clientNames.map((client) => (
              <li key={client}><Link href={localePath(lang, '/clients')} tabIndex={copy > 0 ? -1 : undefined} className="inline-block whitespace-nowrap py-2 hover:text-blush">{client}</Link></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function HeroSection({ lang }: LangProps) {
  const { hero: text, workflow } = getDictionary(lang);
  return (
    <section className="relative overflow-hidden bg-blush text-ink">
      <div className="stagger-in mx-auto max-w-4xl px-5 pt-[4.25rem] text-center sm:pt-24">
        <h1 className="text-display max-sm:text-[min(2.25rem,9vw)]">
          {text.titleTop} <br className="hidden sm:block" />
          {text.titleBottom}
        </h1>
        <p className="mx-auto mt-3 max-w-[46rem] text-pretty text-lead leading-normal text-body max-sm:text-[1.0625rem] sm:mt-5 sm:leading-relaxed">
          {text.text}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-0.5 sm:mt-7">
          <BookButton>{text.book}</BookButton>
          <Link href={localePath(lang, '/services')} className={moreLink}>
            {text.services}<Chevron />
          </Link>
        </div>
      </div>

      <div className="relative mt-4 sm:mt-6 lg:mt-5">
        {/* Below lg the window is as tall as its steps and the hills overlap only the empty strip under them. */}
        <WorkflowWindow text={workflow} />
        <div className="pointer-events-none relative -mt-39 sm:-mt-32 lg:mt-0 lg:pt-[max(6rem,15rem-10vw)]">
          <Hills priority />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine to-transparent pb-8 pt-28 text-cream">
          <ClientMarquee lang={lang} />
        </div>
      </div>
    </section>
  );
}
