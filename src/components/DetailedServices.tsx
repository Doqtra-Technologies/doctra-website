import Link from 'next/link';
import { servicePath } from '@/data/services';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { Chevron, FeatureList, Icon, moreLink, type IconName } from './ui';

export function DetailedServices({ lang }: LangProps) {
  const { services: text, servicePages, art } = getDictionary(lang);
  const services = [
    { key: 'web' as const, id: 'web-development', icon: 'build' as IconName, art: <BuildArt text={art} />, ...text.web },
    { key: 'erp' as const, id: 'erp-systems', icon: 'chart' as IconName, art: <ErpArt text={art} />, ...text.erp },
    { key: 'automation' as const, id: 'automated-workflows', icon: 'clock' as IconName, art: <AutomateArt />, ...text.automation },
    { key: 'ai' as const, id: 'ai-integration', icon: 'innovation' as IconName, view: 'reeds' as const, art: <AiArt text={art} />, ...text.ai },
  ];
  return (
    <section className="mx-auto max-w-[80rem] space-y-16 px-5 sm:space-y-24 py-16 sm:py-24 sm:px-8 lg:space-y-32 lg:py-32">
      <nav aria-label={text.title} className="sticky top-17 z-40 mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-cream/75 p-1.5 shadow-float ring-1 ring-ink/5 backdrop-blur-xl [scrollbar-width:none]">
        {services.map((service) => (
          <a key={service.id} href={`#${service.id}`} className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:bg-mist">
            <Icon name={service.icon} className="size-4.5 text-fern max-sm:hidden" />
            {service.title}
          </a>
        ))}
      </nav>
      {services.map((service, index) => (
        <div key={service.id} id={service.id} className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <ScenePanel view={'view' in service ? service.view : undefined} className={`flex min-h-80 flex-col justify-center px-6 sm:min-h-96 sm:px-8 pb-20 pt-10 lg:min-h-[36rem] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
            {service.art}
          </ScenePanel>
          <div className="self-center">
            <h2 className="max-w-[10em] text-title">{service.title}</h2>
            <p className="mt-5 max-w-[38rem] text-lead text-body">{service.text}</p>
            <h3 className="mb-3 mt-8">{text.features}</h3>
            <FeatureList items={service.features} />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <BookButton>{text.start}</BookButton>
              <Link href={localePath(lang, servicePath(service.key))} className={moreLink}>
                {servicePages.more} {service.title}<Chevron />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
