import { MarketPage } from "@/components/MarketPage";
import { getDictionary } from "@/i18n";
import type { PageParams } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  const { title, intro } = getDictionary(lang).markets.nonprofits;
  return pageMetadata(lang, "/markets/nonprofits", { title, description: intro });
}

export default async function NonprofitsPage({ params }: PageParams) {
  const { lang } = await params;
  return <MarketPage lang={lang} market="nonprofits" />;
}
