import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "LJ University — Ahmedabad | World-Class Education Since 1982",
    template: "%s | LJ University",
  },
  description:
    "Lok Jagruti Kendra University — A research-driven, future-focused university in Ahmedabad offering 70+ programs across Engineering, Business, Health Sciences, Design and more.",
  keywords: [
    "LJ University",
    "LJKU",
    "Ahmedabad university",
    "engineering college Gujarat",
    "MBA Ahmedabad",
    "BCA university",
    "medical university Gujarat",
  ],
  authors: [{ name: "LJ University" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ljku.edu.in",
    siteName: "LJ University",
    title: "LJ University — Ahmedabad | World-Class Education Since 1982",
    description:
      "A research-driven, future-focused university in Ahmedabad offering 70+ programs across Engineering, Business, Health Sciences, Design and more.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LJ University — Ahmedabad",
    description: "Research-driven university with 70+ programs. Admissions open.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050810] text-[#f1f5f9]">
        {children}
      </body>
    </html>
  );
}
