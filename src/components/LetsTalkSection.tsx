import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { SectionHeading } from './ui';

export default function LetsTalkSection({ lang }: LangProps) {
  const { talk: text } = getDictionary(lang);
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading title={text.title} description={text.description} />
        <ol className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-0">
          {text.steps.map((step, index) => (
            <li key={step.title} className="lg:pr-12">
              <div className="flex items-center lg:-mr-12">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-fern text-lg font-medium text-cream">{index + 1}</span>
                <span aria-hidden="true" className={`h-px flex-1 bg-sage/60 ${index === text.steps.length - 1 ? 'lg:hidden' : ''}`} />
              </div>
              <h3 className="mt-7 max-w-[17em] text-2xl font-medium leading-tight tracking-tight">{step.title}</h3>
              <p className="mt-4 max-w-[32rem] leading-relaxed text-body">{step.text}</p>
            </li>
          ))}
        </ol>
        <BookButton icon className="mt-14">{text.book}</BookButton>
      </div>
    </section>
  );
}
