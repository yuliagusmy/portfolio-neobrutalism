import type { Metadata } from "next";
import RateCardClient from "@/components/rate-card/RateCardClient";

export const metadata: Metadata = {
  title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
  description:
    "Rate card resmi Content Creator Makassar (6.2K+ followers lokal, 9.3K+ median views, 4.1M+ views/30 hari, 3.79M+ top viral views). Cek layanan IG Reels, Feed, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
  openGraph: {
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (6.2K+ followers lokal, 9.3K+ median views, 4.1M+ views/30 hari, 3.79M+ top viral views). Cek layanan IG Reels, Feed, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (6.2K+ followers lokal, 9.3K+ median views, 4.1M+ views/30 hari, 3.79M+ top viral views). Cek layanan IG Reels, Feed, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
  },
};

export default function RateCardPage() {
  return <RateCardClient />;
}
