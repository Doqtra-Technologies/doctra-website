import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { SectionHeading } from './ui';

export default function LetsTalkSection({ lang }: LangProps) {
  const { talk: text } = getDictionary(lang);
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto max-w-[80rem] px-5 py-16 sm:py-24 sm:px-8 lg:py-28">
        <SectionHeading title={text.title} description={text.description} />
        <ol className="mt-9 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {text.steps.map((step, index) => (
            <li key={step.title} className="rounded-tile bg-cream/7 p-7 sm:p-9">
              <span className="text-title font-semibold text-mint">{index + 1}</span>
              <h3 className="mt-6 text-subtitle">{step.title}</h3>
              <p className="mt-3 max-w-[32rem] leading-relaxed text-cream/75">{step.text}</p>
            </li>
          ))}
        </ol>
        <BookButton tone="cream" className="mt-10">{text.book}</BookButton>
      </div>
    </section>
  );
}
