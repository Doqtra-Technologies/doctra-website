import Link from 'next/link';
import { clientNames } from '@/data/clients';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { Hills } from './Hills';
import { WorkflowWindow } from './WorkflowWindow';
import { Icon, buttonBase, buttonClass } from './ui';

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
              <li key={client}><Link href={localePath(lang, '/clients')} tabIndex={copy > 0 ? -1 : undefined} className="whitespace-nowrap hover:text-straw">{client}</Link></li>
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
    <section className="relative overflow-hidden bg-sky text-white">
      <div className="stagger-in mx-auto max-w-4xl px-5 pt-10 text-center sm:pt-12">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-white/35 py-1.5 pl-1.5 pr-4 text-left text-[0.8rem] font-medium">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-sky"><Icon name="bolt" className="size-4" /></span>
          {text.badge}
        </p>
        <h1 className="mt-6 text-[clamp(2.9rem,6.4vw,5.2rem)]">
          {text.titleTop} <br className="hidden sm:block" />
          {text.titleBottom}
        </h1>
        <p className="mx-auto mt-6 max-w-[41rem] text-lg leading-relaxed text-white/90">
          {text.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookButton tone="night" icon>{text.book}</BookButton>
          <Link href={localePath(lang, '/services')} className={`${buttonBase} ${buttonClass.outline}`}>
            {text.services}
          </Link>
        </div>
      </div>

      <div className="relative mt-10">
        <WorkflowWindow text={workflow} />
        <div className="pointer-events-none relative pt-44">
          <Hills priority />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06300f] to-transparent pb-8 pt-28">
          <ClientMarquee lang={lang} />
        </div>
      </div>
    </section>
  );
}
