import type { Lang } from './config';
import { de } from './de';
import { en, type Dictionary } from './en';

export type { Dictionary };

const dictionaries: Record<Lang, Dictionary> = { en, de };

/** Server components only: importing this in a client component would ship both languages. */
export const getDictionary = (lang: Lang) => dictionaries[lang];
