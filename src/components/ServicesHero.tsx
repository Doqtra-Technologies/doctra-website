import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { PageHero } from './Scene';

export function ServicesHero({ lang }: LangProps) {
  const { title, text } = getDictionary(lang).services;
  return <PageHero title={title} description={text} />;
}
