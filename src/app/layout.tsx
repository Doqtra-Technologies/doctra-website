import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import { CustomNavbar } from "@/components/Navbar";
import { CalendlyScript } from "@/components/CalendlyScript";
import { StructuredData } from "@/components/StructuredData";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: 'Doqtra Technologies | Websites, ERP Systems, Automation & AI',
    template: '%s | Doqtra Technologies'
  },
  description: 'Doqtra Technologies builds custom websites, ERP systems and full stack applications, automates workflows, and integrates AI chatbots and models. Book a free call.',
  keywords: [
    'Doqtra Technologies',
    'DOQTRA',
    'custom web development',
    'website development',
    'ERP systems',
    'custom ERP development',
    'full stack development',
    'workflow automation',
    'n8n automation',
    'AI integration',
    'AI chatbots',
    'custom AI solutions',
    'restaurant website development',
  ],
  authors: [{ name: 'Doqtra Technologies', url: 'https://doqtra.com' }],
  creator: 'DOQTRA',
  publisher: 'Doqtra Technologies',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://doqtratechnology.netlify.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Doqtra Technologies | Websites, ERP Systems, Automation & AI',
    description: 'Doqtra Technologies builds custom websites, ERP systems and full stack applications, automates workflows, and integrates AI chatbots and models. Book a free call.',
    url: 'https://doqtratechnology.netlify.app',
    siteName: 'Doqtra Technologies',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/doqtra.jpg',
        width: 1080,
        height: 1063,
        alt: 'Doqtra Technologies logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Doqtra Technologies | Websites, ERP Systems, Automation & AI',
    description: 'Doqtra Technologies builds custom websites, ERP systems and full stack applications, automates workflows, and integrates AI chatbots and models. Book a free call.',
    creator: '@doqtra',
    images: ['/doqtra.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
  classification: 'Web Development, ERP Systems, Workflow Automation, AI Integration',
  referrer: 'origin-when-cross-origin',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body
        className={`${geist.variable} ${newsreader.variable} antialiased`}
      >
        <CalendlyScript />
        <CustomNavbar />
        {children}
      </body>
    </html>
  );
}
