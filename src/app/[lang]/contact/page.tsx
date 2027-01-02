import { ContactHero } from "@/components/ContactHero";
import { PageData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  return pageMetadata(lang, "/contact", getDictionary(lang).meta.contact);
}

export default async function Contact({ params }: PageParams) {
  const { lang } = await params;
  return (
    <>
      <PageData lang={lang} path="/contact" name={getDictionary(lang).contact.title} description={getDictionary(lang).meta.contact.description} type="ContactPage" />
      <ContactHero lang={lang} />
    </>
  );
}
