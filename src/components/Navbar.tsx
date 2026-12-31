"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookButton } from "./BookButton";
import { Icon } from "./ui";

const links = [
  ["About", "/about"],
  ["Our Work", "/clients"],
  ["Services", "/services"],
];

const markets = [
  ["Nonprofits & Charities", "/markets/nonprofits"],
  ["Faith-Based Organizations", "/markets/faith-based"],
  ["Small to Mid-Sized Enterprises", "/markets/enterprises"],
];

export function CustomNavbar() {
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

  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const linkClass = "underline-offset-8 decoration-1 hover:underline aria-[current=page]:underline";

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 bg-sky text-white"
      aria-label="Main navigation"
      onKeyDown={(event) => event.key === "Escape" && closeAll()}
    >
      <div className="flex h-[4.75rem] items-center gap-12 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3.5" aria-label="Doqtra Home">
          <Image src="/doqtra-mark-white.png" alt="" width={491} height={397} priority className="h-11 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="text-xl font-semibold tracking-tight">DOQTRA</span>
            <span className="mt-1 text-xs text-white/90">Technologies</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-[0.95rem] font-medium md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href)} className={linkClass}>{label}</Link>
          ))}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMarketsOpen((open) => !open)}
              aria-expanded={marketsOpen}
              aria-controls="markets-menu"
              className={`flex items-center gap-1.5 ${linkClass}`}
            >
              Markets
              <Icon name="down" className={`size-3.5 transition-transform ${marketsOpen ? "rotate-180" : ""}`} />
            </button>
            {marketsOpen && (
              <ul id="markets-menu" className="absolute left-0 top-full mt-5 w-72 bg-white p-2 text-ink shadow-2xl shadow-night/30">
                {markets.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} onClick={closeAll} aria-current={current(href)} className="block px-4 py-3 hover:bg-mist aria-[current=page]:text-sky">{label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <BookButton tone="white" icon className="ml-auto !hidden !px-5 !py-3 md:!inline-flex">Contact Us</BookButton>

        <button
          type="button"
          className="-mr-2 ml-auto p-2 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <Icon name={menuOpen ? "close" : "menu"} className="size-7" />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto bg-white px-5 pb-8 pt-3 text-ink shadow-2xl shadow-night/30 md:hidden">
          <ul className="divide-y divide-line text-lg">
            {[...links, ...markets].map(([label, href]) => (
              <li key={href}>
                <Link href={href} onClick={closeAll} aria-current={current(href)} className="block py-3.5 aria-[current=page]:text-sky">{label}</Link>
              </li>
            ))}
          </ul>
          <BookButton icon className="mt-6 w-full">Contact Us</BookButton>
        </div>
      )}
    </nav>
  );
}
