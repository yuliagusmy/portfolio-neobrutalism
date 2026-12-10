import type { Metadata } from "next";
import RateCardClient from "@/components/rate-card/RateCardClient";

export const metadata: Metadata = {
  title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
  description:
    "Rate card resmi Content Creator Makassar (3.7K+ followers lokal, 10.5K+ median views, 4.79M+ views/30 hari, 3.3M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
  openGraph: {
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (3.7K+ followers lokal, 10.5K+ median views, 4.79M+ views/30 hari, 3.3M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (3.7K+ followers lokal, 10.5K+ median views, 4.79M+ views/30 hari, 3.3M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
  },
};

export default function RateCardPage() {
  return <RateCardClient />;
}
