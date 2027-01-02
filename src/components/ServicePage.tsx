import Link from 'next/link';
import { serviceKeys, servicePath, type ServiceKey } from '@/data/services';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { CallToAction } from './CallToAction';
import LetsTalkSection from './LetsTalkSection';
import { Reveal } from './Reveal';
import { PageHero } from './Scene';
import { ScenePanel } from './ScenePanel';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { PageData } from './StructuredData';
import { FeatureList, Icon, SectionHeading } from './ui';

export function ServicePage({ lang, service }: LangProps & { service: ServiceKey }) {
  const { services, servicePages: text, nav, cta, art } = getDictionary(lang);
  const { title, intro, builds, faqs } = text[service];
  const figures = { web: <BuildArt text={art} />, erp: <ErpArt text={art} />, automation: <AutomateArt />, ai: <AiArt text={art} /> };
  return (
    <>
      <PageData lang={lang} path={servicePath(service)} name={title} description={intro} parents={[{ name: nav.services, path: '/services' }]} service faqs={faqs} />
      <PageHero
        title={title}
        description={intro}
        trail={
          <nav aria-label={text.breadcrumb} className="mb-4 text-sm font-medium text-fern">
            <ol className="flex flex-wrap items-center justify-center gap-x-2">
              <li><Link href={localePath(lang, '/services')} className="inline-block py-2 underline-offset-4 hover:underline">{nav.services}</Link></li>
              <li aria-hidden="true"><Icon name="down" className="size-3 -rotate-90" /></li>
              <li aria-current="page" className="text-body">{services[service].title}</li>
            </ol>
          </nav>
        }
      >
        <BookButton>{cta.button}</BookButton>
      </PageHero>

      <section className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
        <SectionHeading title={text.builds} />
        <div className="mt-9 grid gap-5 sm:mt-14 md:grid-cols-2">
          {builds.map((item) => (
            <Reveal key={item.title} className="rounded-tile bg-mist p-7 sm:p-10">
              <h3 className="text-subtitle">{item.title}</h3>
              <p className="mt-3 max-w-[34rem] leading-relaxed text-body">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[80rem] gap-8 px-5 pb-16 sm:px-8 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:pb-32">
        <ScenePanel view={service === 'ai' ? 'reeds' : undefined} className="flex min-h-80 flex-col justify-center px-6 pb-20 pt-10 sm:min-h-96 sm:px-8 lg:min-h-[32rem]">
          {figures[service]}
        </ScenePanel>
        <div className="self-center">
          <h2 className="text-title">{services.features}</h2>
          <p className="mb-7 mt-4 max-w-[38rem] text-lead text-body">{services[service].text}</p>
          <FeatureList items={services[service].features} />
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-[56rem] px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <h2 className="text-title">{text.faq}</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group/faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[length:inherit]">{question}</h3>
                  <Icon name="down" className="size-4 text-fern transition-transform group-open/faq:rotate-180" />
                </summary>
                <p className="max-w-[44rem] pb-6 leading-relaxed text-body">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <h2 className="text-title">{text.related}</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {serviceKeys.filter((key) => key !== service).map((key) => (
            <li key={key}>
              <Link href={localePath(lang, servicePath(key))} className="group flex h-full items-center justify-between gap-4 rounded-tile bg-blush p-7 text-lg font-semibold leading-snug sm:p-8">
                {text[key].title}
                <Icon name="arrow" className="size-5 text-fern transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CallToAction {...cta} />
      <LetsTalkSection lang={lang} />
    </>
  );
}
