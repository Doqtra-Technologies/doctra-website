"use client";

import { usePathname } from "next/navigation";
import { LANG_COOKIE, languages, localePath, stripLang, type Lang } from "@/i18n/config";

const names: Record<Lang, string> = { en: "English", de: "Deutsch" };
const YEAR = 60 * 60 * 24 * 365;

const remember = (lang: Lang) => {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${YEAR}; samesite=lax`;
};

/** Opens the same page in the other language and remembers the choice over the visitor's region. */
export function LanguageSwitcher({ lang, label, className = "" }: { lang: Lang; label: string; className?: string }) {
  const path = stripLang(usePathname());
  return (
    <div role="group" aria-label={label} className={`flex items-center gap-1 text-sm font-medium ${className}`}>
      {languages.map((code) => (
        /* A full page load, so the middleware sees the new cookie and no cached redirect is reused. */
        <a
          key={code}
          href={localePath(code, path)}
          hrefLang={code}
          lang={code}
          title={names[code]}
          aria-current={code === lang ? "true" : undefined}
          onClick={() => remember(code)}
          className="px-4 py-3 uppercase lg:px-2 lg:py-1.5 underline-offset-8 decoration-1 hover:underline aria-[current=true]:underline"
        >
          {code}<span className="sr-only"> {names[code]}</span>
        </a>
      ))}
    </div>
  );
}
