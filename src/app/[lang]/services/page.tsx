import { ServicesHero } from "@/components/ServicesHero";
import { DetailedServices } from "@/components/DetailedServices";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { PageData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  return pageMetadata(lang, "/services", getDictionary(lang).meta.services);
}

export default async function Services({ params }: PageParams) {
  const { lang } = await params;
  return (
    <>
      <PageData lang={lang} path="/services" name={getDictionary(lang).services.title} description={getDictionary(lang).meta.services.description} type="CollectionPage" />
      <ServicesHero lang={lang} />
      <DetailedServices lang={lang} />
      <CallToAction {...getDictionary(lang).cta} />
      <LetsTalkSection lang={lang} />
    </>
  );
}
