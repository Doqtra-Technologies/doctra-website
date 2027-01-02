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
import { PageData } from './StructuredData';
import { FeatureList, SectionHeading } from './ui';

const paths = { nonprofits: '/markets/nonprofits', faithBased: '/markets/faith-based', enterprises: '/markets/enterprises' };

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
      <PageData lang={lang} path={paths[market]} name={title} description={intro} />
      <PageHero title={title} description={intro}>
        <BookButton>{text.consult}</BookButton>
      </PageHero>

      <section className="mx-auto max-w-[80rem] px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-28">
        <h2 className="mx-auto max-w-[16em] text-title">{challenge.title}</h2>
        <p className="mx-auto mt-5 max-w-[44rem] text-lead text-body">{challenge.text}</p>
        <Reveal className="mt-10 overflow-hidden rounded-tile sm:mt-14">
          <Image src={scenes[market]} alt="" sizes="(max-width: 1792px) 100vw, 1792px" className="h-80 w-full object-cover object-top sm:h-auto sm:max-h-[44rem]" />
        </Reveal>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-[80rem] px-5 py-16 sm:py-24 sm:px-8 lg:py-32">
          <SectionHeading title={text.solutions} description={solutionsIntro} />
          <div className="mt-9 grid sm:mt-14 gap-5 md:grid-cols-2">
            {items.map((solution) => (
              <Reveal key={solution.title} className="flex flex-col rounded-tile bg-cream p-7 sm:p-10">
                <h3 className="text-subtitle">{solution.title}</h3>
                <p className="mb-8 mt-3 max-w-[34rem] leading-relaxed text-body">{solution.text}</p>
                <h4 className="mb-3 mt-auto">{text.features}</h4>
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
