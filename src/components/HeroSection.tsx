import Link from 'next/link';
import { clientNames } from '@/data/clients';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { Hills } from './Hills';
import { WorkflowWindow } from './WorkflowWindow';
import { buttonBase, buttonClass } from './ui';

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
      <div className="stagger-in mx-auto max-w-4xl px-5 pt-4 text-center sm:pt-9">
        <h1 className="text-display">
          {text.titleTop} <br className="hidden sm:block" />
          {text.titleBottom}
        </h1>
        <p className="mx-auto mt-4 max-w-[46rem] sm:mt-5 text-lead text-body">
          {text.text}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-7">
          <BookButton icon className="max-sm:px-4.5! max-sm:[&>svg]:hidden">{text.book}</BookButton>
          <Link href={localePath(lang, '/services')} className={`${buttonBase} ${buttonClass.cream} max-sm:px-4.5!`}>
            {text.services}
          </Link>
        </div>
      </div>

      <div className="relative mt-5">
        <WorkflowWindow text={workflow} />
        <div className="pointer-events-none relative pt-26 sm:pt-40 lg:pt-24">
          <Hills priority />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine to-transparent pb-8 pt-28 text-cream">
          <ClientMarquee lang={lang} />
        </div>
      </div>
    </section>
  );
}
