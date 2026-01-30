import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CustomNavbar } from "@/components/Navbar";
import { CalendlyScript } from "@/components/CalendlyScript";
import { StructuredData } from "@/components/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: 'DOQTRA - Digital Solutions for Nonprofits, Faith-Based Organizations & Enterprises',
    template: '%s | DOQTRA Digital Solutions'
  },
  description: 'Transform your digital presence with DOQTRA. Expert web development, AI integration, and automated workflows for nonprofits, faith-based organizations, and small to mid-sized enterprises. Book a free consultation today.',
  keywords: [
    'DOQTRA',
    'DOQTRA digital solutions',
    'web development',
    'AI integration',
    'automated workflows',
    'nonprofit technology',
    'faith-based technology solutions',
    'enterprise software development',
    'digital transformation',
    'business automation',
    'custom web applications',
    'AI consulting',
    'workflow automation',
    'nonprofit web development',
    'church technology solutions',
    'small business digital solutions'
  ],
  authors: [{ name: 'DOQTRA Digital Solutions', url: 'https://doqtra.com' }],
  creator: 'DOQTRA',
  publisher: 'DOQTRA Digital Solutions',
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
    title: 'DOQTRA - Digital Solutions for Nonprofits & Enterprises',
    description: 'Transform your digital presence with expert web development, AI integration, and automated workflows. Serving nonprofits, faith-based organizations, and enterprises.',
    url: 'https://doqtratechnology.netlify.app',
    siteName: 'DOQTRA Digital Solutions',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DOQTRA - Transform Your Digital Presence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DOQTRA - Digital Solutions',
    description: 'Transform your digital presence with expert web development, AI integration, and automated workflows.',
    creator: '@doqtra',
    images: ['/og-image.png'],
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
  classification: 'Business Services, Technology Solutions, Digital Transformation',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://db.onlinewebfonts.com/c/2fcd723a1a012506da3928146b19364d?family=Clash+Display+Variable" rel="stylesheet" />
        <StructuredData />
      </head>
      <body
        className={`${inter.variable} font-inter antialiased`}
      >
        <CalendlyScript />
        <CustomNavbar />
        {children}
      </body>
    </html>
  );
}
