import { MarketPage } from "@/components/MarketPage";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  const { metaTitle, metaDescription } = getDictionary(lang).markets.enterprises;
  return pageMetadata(lang, "/markets/enterprises", { title: metaTitle, description: metaDescription });
}

export default async function EnterprisesPage({ params }: PageParams) {
  const { lang } = await params;
  return <MarketPage lang={lang} market="enterprises" />;
}
