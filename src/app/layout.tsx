import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { canonicalOrigin, isPublicBuild } from "@/lib/seo.mjs";
import { THEME_INIT } from "@/lib/theme.mjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  metadataBase: new URL(canonicalOrigin),
  ...(!isPublicBuild(process.env) ? { robots: { index: false, follow: false } } : {}),
  title: {
    default: "Masaki Kono | Coffee Professional | Business & Technology",
    template: "%s | Masaki Kono",
  },
  description: "Masaki Kono | STORK COFFEE. Free coffee tools, brewing and roasting guides, and a career across four countries. 無料コーヒーツール・抽出と焙煎の実践ガイド。",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Masaki Kono",
  url: canonicalOrigin,
  jobTitle: "Coffee Professional | Business & Technology",
  workLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "JP" } },
  sameAs: [
    "https://github.com/masakikono",
    "https://www.linkedin.com/in/konomasaki/",
    "https://www.instagram.com/masaki_kono_3.0/",
    "https://note.com/masaki_19931015",
    "https://substack.com/@masakikono",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth overflow-x-hidden">
      <head><script dangerouslySetInnerHTML={{ __html: THEME_INIT }} /></head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col font-light selection:bg-action selection:text-on-action overflow-x-hidden w-full`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <div className="relative w-full overflow-x-hidden flex flex-col min-h-screen">
            <Header />
            <div className="flex-1 w-full flex flex-col">
              {children}
            </div>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}

