import { getDictionary } from '@/i18n';
import type { LangProps } from '@/i18n/config';
import { PageHero } from './Scene';

export function AboutHero({ lang }: LangProps) {
  const { title, text } = getDictionary(lang).about;
  return <PageHero title={title} description={text} />;
}
