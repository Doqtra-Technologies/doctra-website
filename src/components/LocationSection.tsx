import Image from 'next/image';
import coast from '@/assets/scenes/coconut-coast.webp';
import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { Reveal } from './Reveal';
import { Icon } from './ui';

export function LocationSection({ lang }: LangProps) {
  const { about: text } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="grid gap-8 border-t border-line pt-14 lg:grid-cols-2">
        <h2 className="max-w-[9em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{text.locationTitle}</h2>
        <div className="max-w-[36rem] lg:justify-self-end">
          <p className="text-lg leading-relaxed text-body">
            {text.locationText}
          </p>
          <a href={text.locationUrl} className="mt-7 inline-flex items-center gap-3 border-b border-ink pb-1 font-medium hover:border-fern hover:text-fern">
            <Icon name="pin" />
            {text.locationLink}
          </a>
        </div>
      </div>
      <Reveal className="mt-12 overflow-hidden lg:mt-16">
        <Image src={coast} alt="" sizes="(max-width: 1792px) 100vw, 1792px" className="h-80 w-full object-cover object-top sm:h-auto sm:max-h-[44rem]" />
      </Reveal>
    </section>
  );
}
