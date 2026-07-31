import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AEGIS — AI Decision Intelligence for Trusted Global Digital Public Infrastructure",
  description:
    "AEGIS is an AI Decision Intelligence Operating System that enables secure, intelligent, and interoperable collaboration across Digital Public Infrastructure ecosystems worldwide.",
  keywords: [
    "AEGIS",
    "AI Decision Intelligence",
    "Digital Public Infrastructure",
    "DPI",
    "Cross-border",
    "Government AI",
    "India Singapore",
    "Interoperability",
  ],
  openGraph: {
    title: "AEGIS — AI Decision Intelligence for Trusted Global DPI",
    description:
      "Building trusted AI for global digital public infrastructure. Secure, intelligent, and interoperable collaboration across DPI ecosystems.",
    type: "website",
    siteName: "AEGIS",
  },
  twitter: {
    card: "summary_large_image",
    title: "AEGIS — AI Decision Intelligence for Trusted Global DPI",
    description:
      "Building trusted AI for global digital public infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${ibmPlexSans.variable} antialiased`}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          backgroundColor: "#FFFFFF",
          color: "#0A2540",
        }}
      >
        {children}
      </body>
    </html>
  );
}
