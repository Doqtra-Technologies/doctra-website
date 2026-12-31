import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { FeatureList } from './ui';

export function DetailedServices({ lang }: LangProps) {
  const { services: text, art } = getDictionary(lang);
  const services = [
    { id: 'web-development', art: <BuildArt text={art} />, ...text.web },
    { id: 'erp-systems', art: <ErpArt text={art} />, ...text.erp },
    { id: 'automated-workflows', art: <AutomateArt />, ...text.automation },
    { id: 'ai-integration', view: 'reeds' as const, art: <AiArt text={art} />, ...text.ai },
  ];
  return (
    <section className="mx-auto max-w-[112rem] space-y-24 px-5 py-24 sm:px-8 lg:space-y-32 lg:py-32">
      {services.map((service, index) => (
        <div key={service.id} id={service.id} className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <ScenePanel view={'view' in service ? service.view : undefined} className={`flex min-h-96 flex-col justify-center px-8 pb-20 pt-10 lg:min-h-[36rem] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
            {service.art}
          </ScenePanel>
          <div className="self-center">
            <h2 className="max-w-[10em] text-[clamp(2.2rem,3.8vw,3.4rem)]">{service.title}</h2>
            <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-body">{service.text}</p>
            <h3 className="mb-3 mt-8 font-medium">{text.features}</h3>
            <FeatureList items={service.features} />
            <BookButton className="mt-8">{text.start}</BookButton>
          </div>
        </div>
      ))}
    </section>
  );
}
