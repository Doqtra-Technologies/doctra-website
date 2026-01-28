import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CustomNavbar } from "@/components/Navbar";
import { CalendlyScript } from "@/components/CalendlyScript";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Doqtra - Web, AI, Automated Workflows",
  description: "Doqtra provides innovative web solutions, AI integration, and automated workflows for modern businesses.",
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
