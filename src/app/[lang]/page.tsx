import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { OurServicesSection } from "@/components/OurServicesSection";
// import { ProjectsSection } from "@/components/ProjectsSection";
import LetsTalkSection from "@/components/LetsTalkSection";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

/* A missing file such as /llms.txt would otherwise be taken for a language. */
export const dynamicParams = false;

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  return pageMetadata(lang, "/", getDictionary(lang).meta.home);
}

export default async function Home({ params }: PageParams) {
  const { lang } = await params;
  return (
    <>
      <HeroSection lang={lang} />
      <ExpertiseSection lang={lang} />
      <OurServicesSection lang={lang} />
      {/* Hidden until the clients confirm we can show their websites. Also restore the import above and the names in data/clients.ts.
      <ProjectsSection lang={lang} limit={4} /> */}
      <LetsTalkSection lang={lang} />
    </>
  );
}
