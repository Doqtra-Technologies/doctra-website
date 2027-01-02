import { AboutHero } from "@/components/AboutHero";
import { CompanyValues } from "@/components/CompanyValues";
import { LocationSection } from "@/components/LocationSection";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { PageData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  return pageMetadata(lang, "/about", getDictionary(lang).meta.about);
}

export default async function About({ params }: PageParams) {
  const { lang } = await params;
  return (
    <>
      <PageData lang={lang} path="/about" name={getDictionary(lang).about.title} description={getDictionary(lang).meta.about.description} type="AboutPage" />
      <AboutHero lang={lang} />
      <CompanyValues lang={lang} />
      <LocationSection lang={lang} />
      <CallToAction {...getDictionary(lang).cta} />
      <LetsTalkSection lang={lang} />
    </>
  );
}
