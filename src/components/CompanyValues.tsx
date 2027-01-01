import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { Reveal } from './Reveal';
import { Icon, type IconName } from './ui';

/* Same order as the values in the dictionary. */
const styles: { icon: IconName; className: string; iconClass: string }[] = [
  {
    icon: 'dedication',
    className: 'bg-blush text-ink',
    iconClass: 'bg-cream text-fern',
  },
  {
    icon: 'innovation',
    className: 'bg-mint text-ink',
    iconClass: 'bg-cream text-fern',
  },
  {
    icon: 'partnership',
    className: 'bg-sage text-ink',
    iconClass: 'bg-cream text-fern',
  },
];

export function CompanyValues({ lang }: LangProps) {
  const { about: text } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
      <h2 className="text-[clamp(2.4rem,4.6vw,4.1rem)]">{text.valuesTitle}</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {text.values.map((value, i) => (
          <Reveal key={value.title} style={{ transitionDelay: `${i * 100}ms` }} className={`flex min-h-[24rem] flex-col justify-between p-8 ${styles[i].className}`}>
            <span className={`flex size-16 items-center justify-center rounded-full ${styles[i].iconClass}`}>
              <Icon name={styles[i].icon} className="size-8" />
            </span>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{value.title}</h3>
              <p className="mt-3 leading-relaxed">{value.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
