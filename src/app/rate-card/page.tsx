import type { Metadata } from "next";
import RateCardClient from "@/components/rate-card/RateCardClient";

export const metadata: Metadata = {
  title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
  description:
    "Rate card resmi Content Creator Makassar (3.3K+ followers lokal, 2.7M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
  openGraph: {
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (3.3K+ followers lokal, 2.7M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/profile-black.jpg",
        width: 1200,
        height: 1500,
        alt: "Yuliagus M. Yunus - Media Kit & Rate Card 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Kit & Rate Card 2026 | Yuliagus M. Yunus",
    description:
      "Rate card resmi Content Creator Makassar (3.3K+ followers lokal, 2.7M+ top viral views). Cek layanan IG Reels, Story, UGC, paket bundling, add-ons, dan estimasi kolaborasi.",
    images: ["/images/profile-black.jpg"],
  },
};

export default function RateCardPage() {
  return <RateCardClient />;
}
