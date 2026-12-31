"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n";
import { localePath, stripLang, type Lang } from "@/i18n/config";
import { BookButton } from "./BookButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Icon } from "./ui";

interface NavbarProps {
  lang: Lang;
  text: Dictionary["nav"];
}

export function CustomNavbar({ lang, text }: NavbarProps) {
  const links = [
    [text.about, "/about"],
    [text.work, "/clients"],
    [text.services, "/services"],
  ];
  const markets = [
    [text.nonprofits, "/markets/nonprofits"],
    [text.faithBased, "/markets/faith-based"],
    [text.enterprises, "/markets/enterprises"],
  ];
  const [marketsOpen, setMarketsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setMarketsOpen(false);
    setMenuOpen(false);
  };

  useEffect(closeAll, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!dropdownRef.current?.contains(target)) setMarketsOpen(false);
      if (!navRef.current?.contains(target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const current = (href: string) => (stripLang(pathname) === href ? ("page" as const) : undefined);
  const linkClass = "underline-offset-8 decoration-1 hover:underline aria-[current=page]:underline";

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 bg-sky text-white"
      aria-label={text.label}
      onKeyDown={(event) => event.key === "Escape" && closeAll()}
    >
      <div className="flex h-[4.75rem] items-center gap-12 px-5 sm:px-8">
        <Link href={localePath(lang, "/")} className="flex items-center gap-3.5">
          <Image src="/doqtra-mark-white.png" alt="" width={491} height={397} priority className="h-11 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="text-xl font-semibold tracking-tight">DOQTRA</span>
            <span className="mt-1 text-xs text-white/90">Technologies</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-[0.95rem] font-medium lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={localePath(lang, href)} aria-current={current(href)} className={linkClass}>{label}</Link>
          ))}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMarketsOpen((open) => !open)}
              aria-expanded={marketsOpen}
              aria-controls="markets-menu"
              className={`flex items-center gap-1.5 ${linkClass}`}
            >
              {text.markets}
              <Icon name="down" className={`size-3.5 transition-transform ${marketsOpen ? "rotate-180" : ""}`} />
            </button>
            {marketsOpen && (
              <ul id="markets-menu" className="absolute left-0 top-full mt-5 w-72 bg-white p-2 text-ink shadow-2xl shadow-night/30">
                {markets.map(([label, href]) => (
                  <li key={href}>
                    <Link href={localePath(lang, href)} onClick={closeAll} aria-current={current(href)} className="block px-4 py-3 hover:bg-mist aria-[current=page]:text-sky">{label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="ml-auto hidden items-center gap-5 lg:flex">
          <LanguageSwitcher lang={lang} label={text.language} />
          <BookButton tone="white" icon className="!px-5 !py-3">{text.contact}</BookButton>
        </div>

        <button
          type="button"
          className="-mr-2 ml-auto p-2 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? text.closeMenu : text.openMenu}
        >
          <Icon name={menuOpen ? "close" : "menu"} className="size-7" />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto bg-white px-5 pb-8 pt-3 text-ink shadow-2xl shadow-night/30 lg:hidden">
          <ul className="divide-y divide-line text-lg">
            {[...links, ...markets].map(([label, href]) => (
              <li key={href}>
                <Link href={localePath(lang, href)} onClick={closeAll} aria-current={current(href)} className="block py-3.5 aria-[current=page]:text-sky">{label}</Link>
              </li>
            ))}
          </ul>
          <BookButton icon className="mt-6 w-full">{text.contact}</BookButton>
          <LanguageSwitcher lang={lang} label={text.language} className="mt-5 justify-center" />
        </div>
      )}
    </nav>
  );
}
