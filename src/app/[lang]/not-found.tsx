"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { buttonBase, buttonClass } from "@/components/ui";

/* Next.js passes no params here, so the language is read in the browser. */
const texts = {
  en: { title: "Page not found", text: "This page does not exist or has moved.", home: "Go to the home page", href: "/" },
  de: { title: "Seite nicht gefunden", text: "Diese Seite existiert nicht oder wurde verschoben.", home: "Zur Startseite", href: "/de" },
};

export default function NotFound() {
  const text = texts[useParams().lang === "de" ? "de" : "en"];
  return (
    <section className="mx-auto max-w-[112rem] px-5 py-32 text-center sm:px-8">
      <h1 className="text-[clamp(2.4rem,4.6vw,4.1rem)]">{text.title}</h1>
      <p className="mt-5 text-lg text-body">{text.text}</p>
      <Link href={text.href} className={`${buttonBase} ${buttonClass.fern} mt-9`}>{text.home}</Link>
    </section>
  );
}
