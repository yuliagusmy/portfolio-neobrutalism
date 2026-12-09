import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BottomNav from "@/components/BottomNav";
import AppEnhancements from "@/components/ui/AppEnhancements";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yuliagusmyunus.is-a.dev"),
  title: "Yuliagus M. Yunus | Portfolio",
  description:
    "Portfolio Yuliagus M. Yunus - Front-End Web Developer, Social Media Designer, dan Typography Enthusiast dari Makassar.",
  keywords: [
    "Yuliagus",
    "Portfolio",
    "Web Developer",
    "Front-End",
    "Designer",
    "Makassar",
  ],
  openGraph: {
    title: "Yuliagus M. Yunus | Portfolio",
    description:
      "Portfolio Yuliagus M. Yunus - Front-End Web Developer, Content Creator, dan Social Media Designer dari Makassar.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuliagus M. Yunus | Portfolio",
    description:
      "Portfolio Yuliagus M. Yunus - Front-End Web Developer, Content Creator, dan Social Media Designer dari Makassar.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        <meta
          name="impact-site-verification"
          content="a195eb88-209d-485a-96ae-30194c566a37"
          {...({ value: "a195eb88-209d-485a-96ae-30194c566a37" } as Record<string, string>)}
        />
      </head>
      <body className="min-h-screen antialiased bg-[#e0d1ff] text-black selection:bg-[#ffdb58] selection:text-black flex flex-col pb-20 md:pb-0">
        <AppEnhancements>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#ffdb58] focus:text-black focus:font-black focus:text-sm focus:border-2.5 focus:border-black focus:rounded-xl focus:shadow-[3px_3px_0px_#000] focus:outline-none"
          >
            Loncat ke konten utama
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 pt-1 sm:pt-4 md:pt-24 focus:outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <BottomNav />
        </AppEnhancements>
      </body>
    </html>
  );
}
