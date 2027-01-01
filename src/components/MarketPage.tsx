import Image, { type StaticImageData } from 'next/image';
import loneTree from '@/assets/scenes/lone-tree.webp';
import meadow from '@/assets/scenes/meadow.webp';
import teaTerraces from '@/assets/scenes/tea-terraces.webp';
import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { BookButton } from './BookButton';
import { CallToAction } from './CallToAction';
import { Reveal } from './Reveal';
import { PageHero } from './Scene';
import { FeatureList, SectionHeading } from './ui';

interface MarketPageProps extends LangProps {
  market: 'nonprofits' | 'faithBased' | 'enterprises';
}

const scenes: Record<MarketPageProps['market'], StaticImageData> = {
  nonprofits: meadow,
  faithBased: loneTree,
  enterprises: teaTerraces,
};

export function MarketPage({ lang, market }: MarketPageProps) {
  const { markets: text } = getDictionary(lang);
  const { title, intro, challenge, solutionsIntro, items, cta } = text[market];
  return (
    <>
      <PageHero title={title} description={intro}>
        <BookButton icon>{text.consult}</BookButton>
      </PageHero>

      <section className="mx-auto grid max-w-[112rem] gap-8 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <h2 className="max-w-[10em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{challenge.title}</h2>
        <p className="max-w-[38rem] self-end text-xl leading-relaxed text-body lg:justify-self-end">{challenge.text}</p>
        <Reveal className="mt-4 overflow-hidden lg:col-span-2 lg:mt-8">
          <Image src={scenes[market]} alt="" sizes="(max-width: 1792px) 100vw, 1792px" className="h-80 w-full object-cover object-top sm:h-auto sm:max-h-[44rem]" />
        </Reveal>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading title={text.solutions} description={solutionsIntro} />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {items.map((solution) => (
              <Reveal key={solution.title} className="flex flex-col bg-cream p-7 sm:p-10">
                <h3 className="text-2xl font-medium tracking-tight">{solution.title}</h3>
                <p className="mb-8 mt-3 max-w-[34rem] leading-relaxed text-body">{solution.text}</p>
                <h4 className="mb-3 mt-auto font-medium">{text.features}</h4>
                <FeatureList items={solution.features} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 lg:pt-32">
        <CallToAction title={cta.title} text={cta.text} button={text.start} />
      </div>
    </>
  );
}
