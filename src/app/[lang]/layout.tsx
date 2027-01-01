import { Outfit } from "next/font/google";
import "../globals.css";
import { CustomNavbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import { isLang, languages } from "@/i18n/config";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const param = (await params).lang;
  /* Only a missing file such as /x/y.txt gets here without a language; it still needs a page shell for its 404. */
  const lang = isLang(param) ? param : "en";
  const { nav } = getDictionary(lang);

  return (
    <html lang={lang}>
      <head>
        <StructuredData lang={lang} />
      </head>
      <body
        className={`${outfit.variable} antialiased`}
      >
        <CustomNavbar lang={lang} text={nav} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
