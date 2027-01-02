/** The one address search engines should index. */
export const SITE_URL = 'https://www.doqtra.com';

export const languages = ['en', 'de'] as const;
export type Lang = (typeof languages)[number];

/** Remembers a choice made with the language switcher. */
export const LANG_COOKIE = 'doqtra-lang';

export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);

/** English pages live at the root, German ones under /de. */
export function localePath(lang: Lang, path: string) {
  if (lang === 'en') return path;
  return path === '/' ? '/de' : `/de${path}`;
}

/** Removes a leading language segment: /de/about becomes /about. */
export const stripLang = (pathname: string) => pathname.replace(/^\/(en|de)(?=\/|$)/, '') || '/';

export interface LangProps {
  lang: Lang;
}

/** Props of every page under app/[lang]. The middleware and layout guarantee a supported language. */
export interface PageParams {
  params: Promise<LangProps>;
}
