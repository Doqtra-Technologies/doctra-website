import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { Hills } from './Hills';
import { Icon, buttonBase, buttonClass } from './ui';

const email = 'nikhilbajantri86@gmail.com';

export function ContactHero({ lang }: LangProps) {
  const { contact: text } = getDictionary(lang);
  return (
    <section className="relative overflow-hidden bg-blush text-ink">
      <div className="mx-auto grid max-w-[112rem] gap-12 px-5 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[7fr_5fr] lg:items-end">
        <div>
          <h1 className="max-w-[9em] text-[clamp(2.7rem,6.2vw,5.2rem)]">{text.title}</h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-body">
            {text.text}
          </p>
        </div>
        <div className="relative z-10 bg-cream p-7 text-ink shadow-2xl shadow-pine/25 sm:p-9">
          <ul className="divide-y divide-line">
            <li>
              <a href={`mailto:${email}`} className="flex items-center gap-4 pb-5 hover:text-fern">
                <Icon name="mail" className="size-6 text-fern" />
                <span className="min-w-0 wrap-anywhere text-lg">{email}</span>
              </a>
            </li>
            <li>
              <a href="tel:+918904445302" className="flex items-center gap-4 py-5 hover:text-fern">
                <Icon name="phone" className="size-6 text-fern" />
                <span className="text-lg">+91 89044 45302</span>
              </a>
            </li>
          </ul>
          <a href={`mailto:${email}`} className={`${buttonBase} ${buttonClass.fern} mt-2 w-full`}>
            <Icon name="mail" className="size-[1.1rem]" />
            {text.email}
          </a>
        </div>
      </div>
      <div className="-mb-[9%] mt-10">
        <Hills priority />
      </div>
    </section>
  );
}
