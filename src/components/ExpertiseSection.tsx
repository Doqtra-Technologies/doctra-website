import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { ScenePanel } from './ScenePanel';
import { SectionHeading } from './ui';

function CardText({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-md text-center">
      <h3 className="text-subtitle">{title}</h3>
      <p className="mt-2 leading-relaxed text-body">{text}</p>
    </div>
  );
}

const tile = 'flex min-h-[28rem] flex-col justify-between gap-8 p-6 pb-10 pt-9 sm:min-h-[33rem] sm:p-10 sm:pb-14';

export function ExpertiseSection({ lang }: LangProps) {
  const { expertise: text, art } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
      <SectionHeading title={text.title} description={text.description} />
      <div className="mt-9 grid gap-5 sm:mt-14 lg:grid-cols-8">
        <ScenePanel className={`${tile} lg:col-span-3`}>
          <CardText {...text.automation} />
          <AutomateArt />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className={`${tile} lg:col-span-5`}>
          <CardText {...text.web} />
          <BuildArt text={art} />
        </ScenePanel>
        <ScenePanel view="reeds" className={`${tile} lg:col-span-5`}>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-blush via-blush/85 via-60% to-transparent" />
          <CardText {...text.ai} />
          <AiArt text={art} />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className={`${tile} lg:col-span-3`}>
          <CardText {...text.erp} />
          <ErpArt text={art} />
        </ScenePanel>
      </div>
    </section>
  );
}
