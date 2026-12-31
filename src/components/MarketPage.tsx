import { BookButton } from './BookButton';
import { CallToAction } from './CallToAction';
import { Footer } from './Footer';
import { Reveal } from './Reveal';
import { PageHero } from './Scene';
import { FeatureList, SectionHeading } from './ui';

interface MarketPageProps {
  title: string;
  intro: string;
  challenge: { title: string; description: string };
  solutionsIntro: string;
  solutions: { title: string; description: string; features: string[] }[];
  cta: { title: string; description: string };
}

export function MarketPage({ title, intro, challenge, solutionsIntro, solutions, cta }: MarketPageProps) {
  return (
    <div className="min-h-screen">
      <PageHero title={title} description={intro}>
        <BookButton tone="night" icon>Get Free Consultation</BookButton>
      </PageHero>

      <section className="mx-auto grid max-w-[112rem] gap-8 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <h2 className="max-w-[10em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{challenge.title}</h2>
        <p className="max-w-[38rem] self-end text-xl leading-relaxed text-body lg:justify-self-end">{challenge.description}</p>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading title="Our Solutions" description={solutionsIntro} />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {solutions.map((solution) => (
              <Reveal key={solution.title} className="flex flex-col bg-white p-7 sm:p-10">
                <h3 className="text-2xl font-medium tracking-tight">{solution.title}</h3>
                <p className="mb-8 mt-3 max-w-[34rem] leading-relaxed text-body">{solution.description}</p>
                <h4 className="mb-3 mt-auto font-medium">Key Features</h4>
                <FeatureList items={solution.features} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 lg:pt-32">
        <CallToAction title={cta.title} description={cta.description} buttonText="Get Started Today" />
      </div>
      <Footer />
    </div>
  );
}
