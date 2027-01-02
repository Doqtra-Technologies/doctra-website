import { notFound } from "next/navigation";
import { ServicePage } from "@/components/ServicePage";
import { serviceFromSlug, serviceKeys, servicePath, serviceSlugs } from "@/data/services";
import { getDictionary } from "@/i18n";
import type { LangProps } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

interface ServiceParams {
  params: Promise<LangProps & { service: string }>;
}

export const generateStaticParams = () => serviceKeys.map((key) => ({ service: serviceSlugs[key] }));

export async function generateMetadata({ params }: ServiceParams) {
  const { lang, service } = await params;
  const key = serviceFromSlug(service);
  if (!key) notFound();
  const { metaTitle, metaDescription } = getDictionary(lang).servicePages[key];
  return pageMetadata(lang, servicePath(key), { title: metaTitle, description: metaDescription });
}

export default async function Service({ params }: ServiceParams) {
  const { lang, service } = await params;
  const key = serviceFromSlug(service);
  if (!key) notFound();
  return <ServicePage lang={lang} service={key} />;
}
