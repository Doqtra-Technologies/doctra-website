import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { PageHero } from './Scene';

export function ClientsHero({ lang }: LangProps) {
  const { title, text } = getDictionary(lang).clients;
  return <PageHero title={title} description={text} />;
}
