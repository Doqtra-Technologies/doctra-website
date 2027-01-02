import Image from 'next/image';
import coast from '@/assets/scenes/coconut-coast.webp';
import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { Reveal } from './Reveal';
import { Icon } from './ui';

export function LocationSection({ lang }: LangProps) {
  const { about: text } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[80rem] px-5 pb-16 sm:pb-24 sm:px-8 lg:pb-32">
      <div className="flex flex-col items-center text-center">
        <h2 className="max-w-[16em] text-title">{text.locationTitle}</h2>
        <div className="mt-5 max-w-[40rem]">
          <p className="text-lead text-body">
            {text.locationText}
          </p>
          <a href={text.locationUrl} className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-fern underline-offset-4 hover:underline">
            <Icon name="pin" />
            {text.locationLink}
          </a>
        </div>
      </div>
      <Reveal className="mt-10 overflow-hidden rounded-tile lg:mt-14">
        <Image src={coast} alt="" sizes="(max-width: 1792px) 100vw, 1792px" className="h-80 w-full object-cover object-top sm:h-auto sm:max-h-[44rem]" />
      </Reveal>
    </section>
  );
}
