import type { Metadata } from "next";
import RateCardPrintSheet from "@/components/rate-card/RateCardPrintSheet";

export const metadata: Metadata = {
  title: "Print Rate Card 2026 | Yuliagus M. Yunus",
  description:
    "Versi cetak A4 Neobrutalism Media Kit & Rate Card 2026 Yuliagus M. Yunus.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RateCardPrintPage() {
  return <RateCardPrintSheet />;
}
