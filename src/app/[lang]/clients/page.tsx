import { ClientsHero } from "@/components/ClientsHero";
import { ClientsGrid } from "@/components/ClientsGrid";
// import { ProjectsSection } from "@/components/ProjectsSection";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { PageData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  return pageMetadata(lang, "/clients", getDictionary(lang).meta.clients);
}

export default async function Clients({ params }: PageParams) {
  const { lang } = await params;
  return (
    <>
      <PageData lang={lang} path="/clients" name={getDictionary(lang).clients.title} description={getDictionary(lang).meta.clients.description} type="CollectionPage" />
      <ClientsHero lang={lang} />
      <ClientsGrid lang={lang} />
      {/* Hidden until the clients confirm we can show their websites. Also restore the import above and the names in data/clients.ts.
      <ProjectsSection lang={lang} /> */}
      <CallToAction {...getDictionary(lang).cta} />
      <LetsTalkSection lang={lang} />
    </>
  );
}
