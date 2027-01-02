import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { ScenePanel } from './ScenePanel';
import { SectionHeading } from './ui';

function CardText({ title, text, className = '' }: { title: string; text: string; className?: string }) {
  return (
    <div className={`text-cream ${className}`}>
      <h3 className="text-subtitle">{title}</h3>
      <p className="mt-2.5 leading-relaxed">{text}</p>
    </div>
  );
}

export function ExpertiseSection({ lang }: LangProps) {
  const { expertise: text, art } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[112rem] px-5 py-16 sm:py-24 sm:px-8 lg:py-32">
      <SectionHeading
        title={text.title}
        description={text.description}
      />
      <div className="mt-9 grid sm:mt-14 gap-5 lg:grid-cols-8">
        <ScenePanel className="lg:col-span-3 flex min-h-[26rem] flex-col justify-between gap-8 p-6 pt-10 sm:min-h-[31rem] sm:p-8 sm:pt-12 text-center">
          <AutomateArt />
          <CardText
            {...text.automation}
            className="mx-auto max-w-sm"
          />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className="lg:col-span-5 flex min-h-[26rem] flex-col justify-between gap-8 p-6 pt-10 sm:min-h-[31rem] sm:p-8 sm:pt-12 text-center">
          <BuildArt text={art} />
          <CardText
            {...text.web}
            className="mx-auto max-w-lg"
          />
        </ScenePanel>
        <ScenePanel view="reeds" className="lg:col-span-5 flex min-h-[26rem] flex-col justify-between gap-8 p-6 pt-10 sm:min-h-[31rem] sm:p-8 sm:pt-12">
          <AiArt text={art} />
          <CardText
            {...text.ai}
            className="max-w-lg"
          />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className="lg:col-span-3 flex min-h-[26rem] flex-col justify-between gap-8 p-6 pt-10 sm:min-h-[31rem] sm:p-8 sm:pt-12 text-center">
          <ErpArt text={art} />
          <CardText
            {...text.erp}
            className="mx-auto max-w-sm"
          />
        </ScenePanel>
      </div>
    </section>
  );
}
